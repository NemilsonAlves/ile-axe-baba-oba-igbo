import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

export default function historyRouter(prisma: PrismaClient) {
    const router = Router()

    // Listar histórico de um membro
    router.get('/members/:memberId/history', async (req, res) => {
        try {
            const { memberId } = req.params
            const { tipo, limit = '50' } = req.query

            const where: any = { filhoId: memberId }
            if (tipo) where.tipo = tipo

            const history = await prisma.historico.findMany({
                where,
                orderBy: { data: 'desc' },
                take: parseInt(limit as string)
            })

            res.json(history)
        } catch (error) {
            console.error('Erro ao listar histórico:', error)
            res.status(500).json({ error: 'Erro ao listar histórico' })
        }
    })

    // Adicionar item ao histórico
    router.post('/members/:memberId/history', async (req, res) => {
        try {
            const { memberId } = req.params
            const { tipo, descricao, valor, data } = req.body

            if (!tipo) {
                return res.status(400).json({ error: 'Tipo é obrigatório' })
            }

            const history = await prisma.historico.create({
                data: {
                    tipo,
                    descricao,
                    valor: valor ? parseFloat(valor) : null,
                    data: data ? new Date(data) : new Date(),
                    filhoId: memberId
                }
            })

            res.status(201).json(history)
        } catch (error) {
            console.error('Erro ao criar histórico:', error)
            res.status(500).json({ error: 'Erro ao criar histórico' })
        }
    })

    // Atualizar item do histórico
    router.put('/history/:id', async (req, res) => {
        try {
            const { id } = req.params
            const { tipo, descricao, valor, data } = req.body

            const history = await prisma.historico.update({
                where: { id },
                data: {
                    ...(tipo && { tipo }),
                    ...(descricao !== undefined && { descricao }),
                    ...(valor !== undefined && { valor: valor ? parseFloat(valor) : null }),
                    ...(data && { data: new Date(data) })
                }
            })

            res.json(history)
        } catch (error) {
            console.error('Erro ao atualizar histórico:', error)
            res.status(500).json({ error: 'Erro ao atualizar histórico' })
        }
    })

    // Excluir item do histórico
    router.delete('/history/:id', async (req, res) => {
        try {
            const { id } = req.params

            await prisma.historico.delete({
                where: { id }
            })

            res.json({ message: 'Histórico excluído com sucesso' })
        } catch (error) {
            console.error('Erro ao excluir histórico:', error)
            res.status(500).json({ error: 'Erro ao excluir histórico' })
        }
    })

    // Estatísticas do histórico por tipo
    router.get('/members/:memberId/history/stats', async (req, res) => {
        try {
            const { memberId } = req.params

            const stats = await prisma.historico.groupBy({
                by: ['tipo'],
                where: { filhoId: memberId },
                _count: { tipo: true },
                _sum: { valor: true }
            })

            res.json(stats)
        } catch (error) {
            console.error('Erro ao buscar estatísticas:', error)
            res.status(500).json({ error: 'Erro ao buscar estatísticas' })
        }
    })

    return router
}

