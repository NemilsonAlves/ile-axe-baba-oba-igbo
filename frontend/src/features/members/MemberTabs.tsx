import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Badge, Tabs, LoadingSkeleton } from '../../components/ui'
import { api } from '../../lib/api'
import HistoryForm from './HistoryForm'
import HistoryTimeline from './HistoryTimeline'

interface Member {
    id: string
    nomeCompleto: string
    cargo: string
    status: string
    valorMensalidade: number
    dataEntrada: string
    user?: { email: string; role: string }
    mensalidades: Array<{ id: string; mesAno: string; status: string; valor: number }>
    historicos: Array<{ id: string; tipo: string; descricao: string; valor: number | null; data: string }>
}

interface Stats {
    totalMensalidades: number
    totalHistoricos: number
    totalPlanejamentos: number
    totalPago: number
}

export default function MemberTabs() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [member, setMember] = useState<Member | null>(null)
    const [stats, setStats] = useState<Stats | null>(null)
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        fetchData()
    }, [id])

    async function fetchData() {
        setLoading(true)
        try {
            const [memberData, statsData] = await Promise.all([
                api(`/api/members/${id}`),
                api(`/api/members/${id}/stats`)
            ])
            setMember(memberData)
            setStats(statsData)
        } catch (error) {
            console.error('Erro ao carregar dados:', error)
        } finally {
            setLoading(false)
        }
    }

    function formatDate(date: string) {
        return new Date(date).toLocaleDateString('pt-BR')
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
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

    if (loading) {
        return (
            <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
                <LoadingSkeleton variant="card" count={3} />
            </div>
        )
    }

    if (!member) {
        return (
            <div style={{ padding: 24, textAlign: 'center' }}>
                <p>Membro não encontrado</p>
                <Button onClick={() => navigate('/members')}>Voltar</Button>
            </div>
        )
    }

    const historicos = member.historicos || []

    const tabs = [
        {
            id: 'overview',
            label: 'Visão Geral',
            icon: '📊',
            content: (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                    {/* Informações Pessoais */}
                    <Card>
                        <div style={{ padding: 24 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: 'var(--ax-brown-700)' }}>
                                Informações Pessoais
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div>
                                    <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)', marginBottom: 4 }}>Email</div>
                                    <div style={{ fontWeight: 500 }}>{member.user?.email || 'Não informado'}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)', marginBottom: 4 }}>Data de Entrada</div>
                                    <div style={{ fontWeight: 500 }}>{formatDate(member.dataEntrada)}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)', marginBottom: 4 }}>Mensalidade</div>
                                    <div style={{ fontWeight: 500, color: 'var(--ax-green-700)' }}>{formatCurrency(member.valorMensalidade)}</div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Estatísticas */}
                    <Card>
                        <div style={{ padding: 24 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: 'var(--ax-brown-700)' }}>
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
                                        <strong style={{ color: 'var(--ax-green-700)' }}>{formatCurrency(stats.totalPago)}</strong>
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            )
        },
        {
            id: 'ebos',
            label: 'Ebós',
            icon: '🌿',
            content: (
                <div>
                    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ax-green-700)' }}>Ebós Realizados</h3>
                        <Button onClick={() => setShowForm(true)}>+ Adicionar Ebó</Button>
                    </div>
                    {showForm ? (
                        <HistoryForm
                            memberId={member.id}
                            onSuccess={() => {
                                setShowForm(false)
                                fetchData()
                            }}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <HistoryTimeline items={historicos} filterType="EBO" />
                    )}
                </div>
            )
        },
        {
            id: 'buzios',
            label: 'Búzios',
            icon: '🔮',
            content: (
                <div>
                    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ax-gold-700)' }}>Jogos de Búzios</h3>
                        <Button onClick={() => setShowForm(true)}>+ Adicionar Consulta</Button>
                    </div>
                    {showForm ? (
                        <HistoryForm
                            memberId={member.id}
                            onSuccess={() => {
                                setShowForm(false)
                                fetchData()
                            }}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <HistoryTimeline items={historicos} filterType="BUZIOS" />
                    )}
                </div>
            )
        },
        {
            id: 'feituras',
            label: 'Feituras',
            icon: '⭐',
            content: (
                <div>
                    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ax-brown-700)' }}>Feituras e Iniciações</h3>
                        <Button onClick={() => setShowForm(true)}>+ Adicionar Feitura</Button>
                    </div>
                    {showForm ? (
                        <HistoryForm
                            memberId={member.id}
                            onSuccess={() => {
                                setShowForm(false)
                                fetchData()
                            }}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <HistoryTimeline items={historicos} filterType="FEITURA" />
                    )}
                </div>
            )
        },
        {
            id: 'obrigacoes',
            label: 'Obrigações',
            icon: '🕯️',
            content: (
                <div>
                    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ax-red-700)' }}>Obrigações</h3>
                        <Button onClick={() => setShowForm(true)}>+ Adicionar Obrigação</Button>
                    </div>
                    {showForm ? (
                        <HistoryForm
                            memberId={member.id}
                            onSuccess={() => {
                                setShowForm(false)
                                fetchData()
                            }}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <HistoryTimeline items={historicos} filterType="OBRIGACAO" />
                    )}
                </div>
            )
        },
        {
            id: 'atendimentos',
            label: 'Atendimentos',
            icon: '🙏',
            content: (
                <div>
                    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ax-blue-700)' }}>Atendimentos Espirituais</h3>
                        <Button onClick={() => setShowForm(true)}>+ Adicionar Atendimento</Button>
                    </div>
                    {showForm ? (
                        <HistoryForm
                            memberId={member.id}
                            onSuccess={() => {
                                setShowForm(false)
                                fetchData()
                            }}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <HistoryTimeline items={historicos} filterType="ATENDIMENTO" />
                    )}
                </div>
            )
        },
        {
            id: 'notas',
            label: 'Notas',
            icon: '📝',
            content: (
                <div>
                    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ax-gray-700)' }}>Anotações Gerais</h3>
                        <Button onClick={() => setShowForm(true)}>+ Adicionar Nota</Button>
                    </div>
                    {showForm ? (
                        <HistoryForm
                            memberId={member.id}
                            onSuccess={() => {
                                setShowForm(false)
                                fetchData()
                            }}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <HistoryTimeline items={historicos} filterType="NOTA" />
                    )}
                </div>
            )
        }
    ]

    return (
        <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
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
                        <h1 style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-brown-700)', marginBottom: 8 }}>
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

                    <Button variant="primary" onClick={() => navigate(`/members/${id}/edit`)}>
                        Editar
                    </Button>
                </div>
            </div>

            {/* Tabs */}
            <Tabs tabs={tabs} defaultTab="overview" />
        </div>
    )
}
