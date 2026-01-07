import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Button, Input, Badge, LoadingSkeleton } from '../../components/ui'

interface HistoryItem {
    id: string
    tipo: 'EBO' | 'BUZIOS' | 'FEITURA' | 'OBRIGACAO' | 'ATENDIMENTO' | 'NOTA'
    descricao: string
    valor: number | null
    data: string
}

export default function MemberHistory() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [history, setHistory] = useState<HistoryItem[]>([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState<string>('all')
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
        tipo: 'NOTA' as HistoryItem['tipo'],
        descricao: '',
        valor: '',
        data: new Date().toISOString().split('T')[0]
    })

    useEffect(() => {
        fetchHistory()
    }, [id, filter])

    async function fetchHistory() {
        try {
            setLoading(true)
            const token = localStorage.getItem('token')
            const params = filter !== 'all' ? `?tipo=${filter}` : ''
            const res = await fetch(`http://localhost:4000/api/members/${id}/history${params}`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            if (res.ok) {
                const data = await res.json()
                setHistory(data)
            }
        } catch (error) {
            console.error('Erro ao buscar histórico:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            const token = localStorage.getItem('token')
            const res = await fetch(`http://localhost:4000/api/members/${id}/history`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    tipo: formData.tipo,
                    descricao: formData.descricao,
                    valor: formData.valor ? parseFloat(formData.valor) : null,
                    data: formData.data
                })
            })

            if (res.ok) {
                setShowForm(false)
                setFormData({
                    tipo: 'NOTA',
                    descricao: '',
                    valor: '',
                    data: new Date().toISOString().split('T')[0]
                })
                fetchHistory()
            }
        } catch (error) {
            console.error('Erro ao adicionar histórico:', error)
        }
    }

    function getTipoLabel(tipo: string) {
        const labels: Record<string, string> = {
            EBO: 'Ebó',
            BUZIOS: 'Búzios',
            FEITURA: 'Feitura',
            OBRIGACAO: 'Obrigação',
            ATENDIMENTO: 'Atendimento',
            NOTA: 'Nota'
        }
        return labels[tipo] || tipo
    }

    function getTipoColor(tipo: string): 'success' | 'warning' | 'danger' | 'info' {
        const colors: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
            EBO: 'danger',
            BUZIOS: 'info',
            FEITURA: 'success',
            OBRIGACAO: 'warning',
            ATENDIMENTO: 'info',
            NOTA: 'info'
        }
        return colors[tipo] || 'info'
    }

    function formatDate(date: string) {
        return new Date(date).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value)
    }

    return (
        <div style={{ padding: '24px', maxWidth: 1000, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`/members/${id}`)}
                    style={{ marginBottom: 16 }}
                >
                    ← Voltar
                </Button>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                    <h1 style={{
                        fontSize: 32,
                        fontWeight: 700,
                        color: 'var(--ax-brown-700)'
                    }}>
                        Histórico
                    </h1>

                    <Button
                        variant="primary"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? 'Cancelar' : '+ Adicionar'}
                    </Button>
                </div>
            </div>

            {/* Formulário */}
            {showForm && (
                <Card style={{ marginBottom: 24 }}>
                    <form onSubmit={handleSubmit} style={{ padding: 24 }}>
                        <h3 style={{ marginBottom: 16, fontSize: 18, fontWeight: 600 }}>
                            Novo Registro
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 500 }}>
                                        Tipo *
                                    </label>
                                    <select
                                        value={formData.tipo}
                                        onChange={(e) => setFormData({ ...formData, tipo: e.target.value as any })}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            borderRadius: 'var(--radius-md)',
                                            border: '1px solid var(--ax-border)',
                                            fontSize: 14
                                        }}
                                    >
                                        <option value="EBO">Ebó</option>
                                        <option value="BUZIOS">Búzios</option>
                                        <option value="FEITURA">Feitura</option>
                                        <option value="OBRIGACAO">Obrigação</option>
                                        <option value="ATENDIMENTO">Atendimento</option>
                                        <option value="NOTA">Nota</option>
                                    </select>
                                </div>

                                <Input
                                    label="Data *"
                                    type="date"
                                    value={formData.data}
                                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                                    required
                                    fullWidth
                                />

                                <Input
                                    label="Valor (R$)"
                                    type="number"
                                    step="0.01"
                                    value={formData.valor}
                                    onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                                    fullWidth
                                />
                            </div>

                            <Input
                                label="Descrição"
                                value={formData.descricao}
                                onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                                fullWidth
                            />

                            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit" variant="primary">
                                    Salvar
                                </Button>
                            </div>
                        </div>
                    </form>
                </Card>
            )}

            {/* Filtros */}
            <Card style={{ marginBottom: 24, padding: 16 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <Button
                        variant={filter === 'all' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('all')}
                    >
                        Todos
                    </Button>
                    <Button
                        variant={filter === 'EBO' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('EBO')}
                    >
                        Ebó
                    </Button>
                    <Button
                        variant={filter === 'BUZIOS' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('BUZIOS')}
                    >
                        Búzios
                    </Button>
                    <Button
                        variant={filter === 'FEITURA' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('FEITURA')}
                    >
                        Feitura
                    </Button>
                    <Button
                        variant={filter === 'OBRIGACAO' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('OBRIGACAO')}
                    >
                        Obrigação
                    </Button>
                    <Button
                        variant={filter === 'ATENDIMENTO' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('ATENDIMENTO')}
                    >
                        Atendimento
                    </Button>
                    <Button
                        variant={filter === 'NOTA' ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => setFilter('NOTA')}
                    >
                        Nota
                    </Button>
                </div>
            </Card>

            {/* Timeline */}
            {loading ? (
                <LoadingSkeleton variant="card" count={3} />
            ) : history.length === 0 ? (
                <Card>
                    <div style={{ padding: 48, textAlign: 'center', color: 'var(--ax-text-secondary)' }}>
                        <p>Nenhum registro encontrado</p>
                    </div>
                </Card>
            ) : (
                <div style={{ position: 'relative', paddingLeft: 32 }}>
                    {/* Linha vertical */}
                    <div style={{
                        position: 'absolute',
                        left: 12,
                        top: 0,
                        bottom: 0,
                        width: 2,
                        background: 'var(--ax-border)'
                    }} />

                    {/* Items */}
                    {history.map((item) => (
                        <div
                            key={item.id}
                            style={{
                                position: 'relative',
                                marginBottom: 24
                            }}
                        >
                            {/* Ponto na timeline */}
                            <div style={{
                                position: 'absolute',
                                left: -26,
                                top: 20,
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                background: 'var(--ax-gold-700)',
                                border: '2px solid white',
                                boxShadow: '0 0 0 2px var(--ax-border)'
                            }} />

                            <Card hover>
                                <div style={{ padding: 20 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                                        <Badge variant={getTipoColor(item.tipo)}>
                                            {getTipoLabel(item.tipo)}
                                        </Badge>
                                        <span style={{ fontSize: 14, color: 'var(--ax-text-secondary)' }}>
                                            {formatDate(item.data)}
                                        </span>
                                    </div>

                                    {item.descricao && (
                                        <p style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 12 }}>
                                            {item.descricao}
                                        </p>
                                    )}

                                    {item.valor && (
                                        <div style={{
                                            fontSize: 16,
                                            fontWeight: 600,
                                            color: 'var(--ax-green-700)'
                                        }}>
                                            {formatCurrency(item.valor)}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
