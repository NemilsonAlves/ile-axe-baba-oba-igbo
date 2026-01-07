import { Router, Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'

export default function eboRouter(prisma: PrismaClient) {
  const router = Router()

  router.get('/', async (_req: Request, res: Response) => {
    const list = await prisma.ebo.findMany({ include: { items: true }, orderBy: { createdAt: 'desc' } })
    res.json(list)
  })

  router.post('/', async (req: Request, res: Response) => {
    const { items, valorRecebido } = req.body || {}
    if (!Array.isArray(items)) return res.status(400).json({ error: 'Items inválidos' })
    const totalGasto = items.reduce((s: number, i: any) => s + Number(i.valor || 0), 0)
    const receb = Number(valorRecebido || 0)
    const lucro = receb - totalGasto
    const ebo = await prisma.ebo.create({
      data: {
        totalGasto,
        valorRecebido: receb,
        lucro,
        items: {
          create: items.map((i: any) => ({ nome: i.nome, quantidade: Number(i.quantidade || 0), valor: Number(i.valor || 0) }))
        }
      },
      include: { items: true }
    })

    const webhook = process.env.N8N_EBO_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${process.env.N8N_TOKEN || ''}` },
          body: JSON.stringify({
            tipo: 'EBO_FINALIZADO',
            ebo: {
              id: ebo.id,
              totalGasto,
              valorRecebido: receb,
              lucro,
              createdAt: ebo.createdAt,
              items: ebo.items
            }
          })
        })
      } catch (e) {
        console.error('Falha webhook n8n', e)
      }
    }

    res.json(ebo)
  })

  return router
}
