import { Router, Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { authenticate, requireRole } from '../middleware/auth'

export default function meRouter(prisma: PrismaClient) {
  const router = Router()
  router.use(authenticate)
  router.use(requireRole('MEMBRO'))

  router.get('/profile', async (req: Request, res: Response) => {
    const { filhoId } = (req as any).user || {}
    if (!filhoId) return res.status(400).json({ error: 'Perfil não vinculado' })
    const f = await prisma.filhoDeSanto.findUnique({ where: { id: String(filhoId) }, include: { mensalidades: true } })
    res.json(f)
  })

  router.get('/historico', async (req: Request, res: Response) => {
    const { filhoId } = (req as any).user || {}
    const list = await prisma.historico.findMany({ where: { filhoId: String(filhoId) }, orderBy: { data: 'desc' } })
    res.json(list)
  })

  router.get('/mensalidades', async (req: Request, res: Response) => {
    const { filhoId } = (req as any).user || {}
    const list = await prisma.mensalidade.findMany({ where: { filhoId: String(filhoId) }, orderBy: { mesAno: 'desc' } })
    res.json(list)
  })

  router.post('/mensalidades/:id/pay', async (req: Request, res: Response) => {
    const id = String(req.params.id)
    const updated = await prisma.mensalidade.update({ where: { id }, data: { status: 'PAGO', paidAt: new Date() } })
    res.json(updated)
  })

  router.get('/planejamentos', async (req: Request, res: Response) => {
    const { filhoId } = (req as any).user || {}
    const list = await prisma.planejamento.findMany({ where: { filhoId: String(filhoId) }, orderBy: { dataPrevista: 'asc' } })
    res.json(list)
  })

  router.post('/planejamentos', async (req: Request, res: Response) => {
    const { filhoId } = (req as any).user || {}
    const { titulo, descricao, dataPrevista } = req.body || {}
    const created = await prisma.planejamento.create({ data: { titulo, descricao, dataPrevista: new Date(dataPrevista), filhoId: String(filhoId) } })
    res.json(created)
  })

  router.patch('/planejamentos/:id', async (req: Request, res: Response) => {
    const id = String(req.params.id)
    const { status } = req.body || {}
    const updated = await prisma.planejamento.update({ where: { id }, data: { status } })
    res.json(updated)
  })

  return router
}
