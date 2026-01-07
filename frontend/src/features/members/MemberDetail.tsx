import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Button, Badge, LoadingSkeleton } from '../../components/ui'

interface Member {
    id: string
    nomeCompleto: string
    cargo: string
    status: string
    valorMensalidade: number
    dataEntrada: string
    user?: {
        email: string
        role: string
    }
    mensalidades: Array<{
        id: string
        mesAno: string
        status: string
        valor: number
    }>
    historicos: Array<{
        id: string
        tipo: string
        descricao: string
        valor: number | null
        data: string
    }>
}

interface Stats {
    totalMensalidades: number
    totalHistoricos: number
    totalPlanejamentos: number
    totalPago: number
}

export default function MemberDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [member, setMember] = useState<Member | null>(null)
    const [stats, setStats] = useState<Stats | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMember()
        fetchStats()
    }, [id])

    async function fetchMember() {
        try {
            const token = localStorage.getItem('token')
            const res = await fetch(`http://localhost:4000/api/members/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            if (res.ok) {
                const data = await res.json()
                setMember(data)
            }
        } catch (error) {
            console.error('Erro ao buscar membro:', error)
        } finally {
            setLoading(false)
        }
    }

    async function fetchStats() {
        try {
            const token = localStorage.getItem('token')
            const res = await fetch(`http://localhost:4000/api/members/${id}/stats`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            if (res.ok) {
                const data = await res.json()
                setStats(data)
            }
        } catch (error) {
            console.error('Erro ao buscar estatísticas:', error)
        }
    }

    function formatDate(date: string) {
        return new Date(date).toLocaleDateString('pt-BR')
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value)
    }

    function getCargoLabel(cargo: string) {
        const labels: Record<string, string> = {
            ABIA: 'Abiã',
            IAO: 'Iaô',
            OGA: 'Ogã',
            OUTRO: 'Outro'
        }
        return labels[cargo] || cargo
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

    if (loading) {
        return (
            <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
                <LoadingSkeleton variant="card" count={3} />
            </div>
        )
    }

    if (!member) {
        return (
            <div style={{ padding: '24px', textAlign: 'center' }}>
                <p>Membro não encontrado</p>
                <Button onClick={() => navigate('/members')}>Voltar</Button>
            </div>
        )
    }

    return (
        <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/members')}
                    style={{ marginBottom: 16 }}
                >
                    ← Voltar
                </Button>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                    <div>
                        <h1 style={{
                            fontSize: 32,
                            fontWeight: 700,
                            color: 'var(--ax-brown-700)',
                            marginBottom: 8
                        }}>
                            {member.nomeCompleto}
                        </h1>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <Badge variant={member.status === 'ATIVO' ? 'success' : 'danger'}>
                                {member.status}
                            </Badge>
                            <span style={{ color: 'var(--ax-text-secondary)' }}>
                                {getCargoLabel(member.cargo)}
                            </span>
                        </div>
                    </div>

                    <Button
                        variant="primary"
                        onClick={() => navigate(`/members/${id}/edit`)}
                    >
                        Editar
                    </Button>
                </div>
            </div>

            {/* Grid de Informações */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 24,
                marginBottom: 24
            }}>
                {/* Informações Pessoais */}
                <Card>
                    <div style={{ padding: 24 }}>
                        <h3 style={{
                            fontSize: 18,
                            fontWeight: 600,
                            marginBottom: 16,
                            color: 'var(--ax-brown-700)'
                        }}>
                            Informações Pessoais
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <div>
                                <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)', marginBottom: 4 }}>
                                    Email
                                </div>
                                <div style={{ fontWeight: 500 }}>
                                    {member.user?.email || 'Não informado'}
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)', marginBottom: 4 }}>
                                    Data de Entrada
                                </div>
                                <div style={{ fontWeight: 500 }}>
                                    {formatDate(member.dataEntrada)}
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)', marginBottom: 4 }}>
                                    Mensalidade
                                </div>
                                <div style={{ fontWeight: 500, color: 'var(--ax-green-700)' }}>
                                    {formatCurrency(member.valorMensalidade)}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Estatísticas */}
                <Card>
                    <div style={{ padding: 24 }}>
                        <h3 style={{
                            fontSize: 18,
                            fontWeight: 600,
                            marginBottom: 16,
                            color: 'var(--ax-brown-700)'
                        }}>
                            Estatísticas
                        </h3>

                        {stats && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--ax-text-secondary)' }}>Mensalidades</span>
                                    <strong>{stats.totalMensalidades}</strong>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--ax-text-secondary)' }}>Históricos</span>
                                    <strong>{stats.totalHistoricos}</strong>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--ax-text-secondary)' }}>Planejamentos</span>
                                    <strong>{stats.totalPlanejamentos}</strong>
                                </div>

                                <div style={{
                                    paddingTop: 12,
                                    marginTop: 12,
                                    borderTop: '1px solid var(--ax-border)',
                                    display: 'flex',
                                    justifyContent: 'space-between'
                                }}>
                                    <span style={{ fontWeight: 600 }}>Total Pago</span>
                                    <strong style={{ color: 'var(--ax-green-700)' }}>
                                        {formatCurrency(stats.totalPago)}
                                    </strong>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>

            {/* Mensalidades Recentes */}
            <Card style={{ marginBottom: 24 }}>
                <div style={{ padding: 24 }}>
                    <h3 style={{
                        fontSize: 18,
                        fontWeight: 600,
                        marginBottom: 16,
                        color: 'var(--ax-brown-700)'
                    }}>
                        Mensalidades Recentes
                    </h3>

                    {member.mensalidades && member.mensalidades.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {member.mensalidades.slice(0, 5).map((m) => (
                                <div
                                    key={m.id}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: 12,
                                        background: 'var(--ax-bg-secondary)',
                                        borderRadius: 'var(--radius-md)'
                                    }}
                                >
                                    <span>{m.mesAno}</span>
                                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                        <span style={{ fontWeight: 500 }}>{formatCurrency(m.valor)}</span>
                                        <Badge variant={
                                            m.status === 'PAGO' ? 'success' :
                                                m.status === 'ATRASADO' ? 'danger' : 'warning'
                                        }>
                                            {m.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--ax-text-secondary)' }}>Nenhuma mensalidade registrada</p>
                    )}
                </div>
            </Card>

            {/* Histórico Recente */}
            <Card>
                <div style={{ padding: 24 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <h3 style={{
                            fontSize: 18,
                            fontWeight: 600,
                            color: 'var(--ax-brown-700)'
                        }}>
                            Histórico Recente
                        </h3>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => navigate(`/members/${id}/history`)}
                        >
                            Ver Todos
                        </Button>
                    </div>

                    {member.historicos && member.historicos.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {member.historicos.slice(0, 5).map((h) => (
                                <div
                                    key={h.id}
                                    style={{
                                        padding: 12,
                                        background: 'var(--ax-bg-secondary)',
                                        borderRadius: 'var(--radius-md)'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <Badge variant="info">{getTipoLabel(h.tipo)}</Badge>
                                        <span style={{ fontSize: 12, color: 'var(--ax-text-secondary)' }}>
                                            {formatDate(h.data)}
                                        </span>
                                    </div>
                                    {h.descricao && (
                                        <p style={{ fontSize: 14, margin: '8px 0' }}>{h.descricao}</p>
                                    )}
                                    {h.valor && (
                                        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ax-green-700)' }}>
                                            {formatCurrency(h.valor)}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--ax-text-secondary)' }}>Nenhum histórico registrado</p>
                    )}
                </div>
            </Card>
        </div>
    )
}
