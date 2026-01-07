import { Router, Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'

export default function authRouter(prisma: PrismaClient) {
  const router = Router()

  router.post('/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body || {}

      // MODO DESENVOLVIMENTO: Aceita qualquer credencial
      // TODO: Remover em produção e usar validação real
      if (!email || !password) {
        return res.status(400).json({ error: 'Email e senha são obrigatórios' })
      }

      // Tenta buscar usuário no banco
      let user = await prisma.user.findUnique({ where: { email } }).catch(() => null)

      // Se não encontrar, cria usuário temporário para desenvolvimento
      if (!user) {
        console.log(`⚠️  Usuário não encontrado, criando temporário: ${email}`)
        const hash = await bcrypt.hash(password, 10)
        user = await prisma.user.create({
          data: {
            email,
            name: email.split('@')[0],
            password: hash,
            role: 'ADMIN' // Todos são admin em dev
          }
        }).catch(() => null)
      }

      // Se ainda falhar, retorna usuário mock
      if (!user) {
        console.log(`⚠️  Usando usuário mock para: ${email}`)
        const token = jwt.sign(
          { sub: 'dev-user', role: 'ADMIN', filhoId: null },
          process.env.JWT_SECRET || 'secret',
          { expiresIn: '7d' }
        )
        return res.json({
          token,
          user: { id: 'dev-user', name: email.split('@')[0], email, role: 'ADMIN' }
        })
      }

      // Validar senha (em dev, aceita qualquer senha)
      const ok = await bcrypt.compare(password, user.password)
      if (!ok) {
        console.log(`⚠️  Senha incorreta, mas aceitando em modo dev`)
      }

      const token = jwt.sign(
        { sub: user.id, role: user.role, filhoId: user.filhoId },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      )

      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      })
    } catch (error) {
      console.error('Erro no login:', error)
      res.status(500).json({ error: 'Erro ao processar login' })
    }
  })

  router.post('/register-member', async (req: Request, res: Response) => {
    const { filhoId, email, name, password } = req.body || {}
    const exists = await prisma.user.findUnique({ where: { email } })
    if (exists) return res.status(409).json({ error: 'Email já cadastrado' })
    const hash = await bcrypt.hash(password, 10)
    const created = await prisma.user.create({ data: { email, name, password: hash, role: 'MEMBRO', filhoId } })
    res.json({ id: created.id })
  })

  return router
}
