import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { authenticate as authMiddleware } from '../middleware/auth'

export default function membersRouter(prisma: PrismaClient) {
  const router = Router()

  // Listar todos os membros com filtros
  router.get('/', authMiddleware, async (req, res) => {
    try {
      const { status, cargo, search } = req.query

      const where: any = {}

      if (status) where.status = status
      if (cargo) where.cargo = cargo
      if (search) {
        where.nomeCompleto = {
          contains: search as string,
          mode: 'insensitive'
        }
      }

      const members = await prisma.filhoDeSanto.findMany({
        where,
        include: {
          mensalidades: {
            orderBy: { mesAno: 'desc' },
            take: 12
          },
          historicos: {
            orderBy: { data: 'desc' },
            take: 10
          },
          _count: {
            select: {
              mensalidades: true,
              historicos: true,
              planejamentos: true
            }
          }
        },
        orderBy: { nomeCompleto: 'asc' }
      })

      res.json(members)
    } catch (error) {
      console.error('Erro ao listar membros:', error)
      res.status(500).json({ error: 'Erro ao listar membros' })
    }
  })

  // Buscar membro por ID
  router.get('/:id', authMiddleware, async (req, res) => {
    try {
      const { id } = req.params

      const member = await prisma.filhoDeSanto.findUnique({
        where: { id },
        include: {
          mensalidades: {
            orderBy: { mesAno: 'desc' }
          },
          historicos: {
            orderBy: { data: 'desc' }
          },
          planejamentos: {
            orderBy: { dataPrevista: 'desc' }
          },
          user: {
            select: {
              email: true,
              role: true
            }
          }
        }
      })

      if (!member) {
        return res.status(404).json({ error: 'Membro não encontrado' })
      }

      res.json(member)
    } catch (error) {
      console.error('Erro ao buscar membro:', error)
      res.status(500).json({ error: 'Erro ao buscar membro' })
    }
  })

  // Criar novo membro
  router.post('/', authMiddleware, async (req, res) => {
    try {
      const { nomeCompleto, dataEntrada, cargo, status, valorMensalidade, email } = req.body

      // Validações
      if (!nomeCompleto || !dataEntrada || !cargo || !valorMensalidade) {
        return res.status(400).json({ error: 'Campos obrigatórios faltando' })
      }

      // Verificar se já existe
      const existing = await prisma.filhoDeSanto.findFirst({
        where: { nomeCompleto }
      })

      if (existing) {
        return res.status(400).json({ error: 'Já existe um membro com este nome' })
      }

      const member = await prisma.filhoDeSanto.create({
        data: {
          nomeCompleto,
          dataEntrada: new Date(dataEntrada),
          cargo,
          status: status || 'ATIVO',
          valorMensalidade: parseFloat(valorMensalidade)
        }
      })

      // Se forneceu email, tentar criar usuário associado (não bloquear se falhar)
      if (email) {
        try {
          const bcrypt = require('bcrypt')
          const defaultPassword = await bcrypt.hash('123456', 10)

          await prisma.user.create({
            data: {
              email,
              name: nomeCompleto,
              password: defaultPassword,
              role: 'MEMBRO',
              filhoId: member.id
            }
          })
        } catch (userError) {
          console.warn('Aviso: Não foi possível criar usuário para o membro:', userError)
          // Continua mesmo se falhar a criação do usuário
        }
      }

      res.status(201).json(member)
    } catch (error) {
      console.error('Erro ao criar membro:', error)
      res.status(500).json({ error: 'Erro ao criar membro' })
    }
  })

  // Atualizar membro
  router.put('/:id', authMiddleware, async (req, res) => {
    try {
      const { id } = req.params
      const { nomeCompleto, dataEntrada, cargo, status, valorMensalidade } = req.body

      const member = await prisma.filhoDeSanto.update({
        where: { id },
        data: {
          ...(nomeCompleto && { nomeCompleto }),
          ...(dataEntrada && { dataEntrada: new Date(dataEntrada) }),
          ...(cargo && { cargo }),
          ...(status && { status }),
          ...(valorMensalidade && { valorMensalidade: parseFloat(valorMensalidade) })
        }
      })

      res.json(member)
    } catch (error) {
      console.error('Erro ao atualizar membro:', error)
      res.status(500).json({ error: 'Erro ao atualizar membro' })
    }
  })

  // Excluir membro (soft delete - apenas marca como AFASTADO)
  router.delete('/:id', authMiddleware, async (req, res) => {
    try {
      const { id } = req.params

      const member = await prisma.filhoDeSanto.update({
        where: { id },
        data: { status: 'AFASTADO' }
      })

      res.json({ message: 'Membro marcado como afastado', member })
    } catch (error) {
      console.error('Erro ao excluir membro:', error)
      res.status(500).json({ error: 'Erro ao excluir membro' })
    }
  })

  // Estatísticas do membro
  router.get('/:id/stats', authMiddleware, async (req, res) => {
    try {
      const { id } = req.params

      const stats = await prisma.filhoDeSanto.findUnique({
        where: { id },
        select: {
          _count: {
            select: {
              mensalidades: true,
              historicos: true,
              planejamentos: true
            }
          },
          mensalidades: {
            where: { status: 'PAGO' },
            select: { valor: true }
          }
        }
      })

      if (!stats) {
        return res.status(404).json({ error: 'Membro não encontrado' })
      }

      const totalPago = stats.mensalidades.reduce((sum, m) => sum + Number(m.valor), 0)

      res.json({
        totalMensalidades: stats._count.mensalidades,
        totalHistoricos: stats._count.historicos,
        totalPlanejamentos: stats._count.planejamentos,
        totalPago
      })
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error)
      res.status(500).json({ error: 'Erro ao buscar estatísticas' })
    }
  })

  return router
}

