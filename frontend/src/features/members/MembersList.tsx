import { useState, useEffect } from 'react'
import { Card, Button, Input, Badge, LoadingSkeleton } from '../../components/ui'
import { useNavigate } from 'react-router-dom'

interface Member {
    id: string
    nomeCompleto: string
    cargo: 'ABIA' | 'IAO' | 'OGA' | 'OUTRO'
    status: 'ATIVO' | 'AFASTADO'
    valorMensalidade: number
    dataEntrada: string
    _count?: {
        mensalidades: number
        historicos: number
    }
}

export default function MembersList() {
    const [members, setMembers] = useState<Member[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [cargoFilter, setCargoFilter] = useState<string>('all')
    const navigate = useNavigate()

    useEffect(() => {
        fetchMembers()
    }, [statusFilter, cargoFilter])

    async function fetchMembers() {
        try {
            setLoading(true)
            const params = new URLSearchParams()
            if (statusFilter !== 'all') params.append('status', statusFilter)
            if (cargoFilter !== 'all') params.append('cargo', cargoFilter)
            if (search) params.append('search', search)

            const token = localStorage.getItem('token')
            const res = await fetch(`http://localhost:4000/api/members?${params}`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            if (res.ok) {
                const data = await res.json()
                setMembers(data)
            }
        } catch (error) {
            console.error('Erro ao buscar membros:', error)
        } finally {
            setLoading(false)
        }
    }

    function handleSearch(e: React.FormEvent) {
        e.preventDefault()
        fetchMembers()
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

    function formatDate(date: string) {
        return new Date(date).toLocaleDateString('pt-BR')
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value)
    }

    return (
        <div style={{ padding: '24px', maxWidth: 1400, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
                <h1 style={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: 'var(--ax-brown-700)',
                    marginBottom: 8
                }}>
                    Filhos de Santo
                </h1>
                <p style={{ color: 'var(--ax-text-secondary)' }}>
                    Gestão completa dos membros da casa
                </p>
            </div>

            {/* Filtros e Busca */}
            <Card style={{ marginBottom: 24, padding: 24 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 16,
                    marginBottom: 16
                }}>
                    {/* Busca */}
                    <form onSubmit={handleSearch} style={{ gridColumn: '1 / -1' }}>
                        <Input
                            label="Buscar por nome"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Digite o nome..."
                            fullWidth
                        />
                    </form>

                    {/* Filtro Status */}
                    <div>
                        <label style={{
                            display: 'block',
                            fontSize: 14,
                            fontWeight: 500,
                            marginBottom: 8,
                            color: 'var(--ax-text)'
                        }}>
                            Status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--ax-border)',
                                fontSize: 14,
                                background: 'white'
                            }}
                        >
                            <option value="all">Todos</option>
                            <option value="ATIVO">Ativo</option>
                            <option value="AFASTADO">Afastado</option>
                        </select>
                    </div>

                    {/* Filtro Cargo */}
                    <div>
                        <label style={{
                            display: 'block',
                            fontSize: 14,
                            fontWeight: 500,
                            marginBottom: 8,
                            color: 'var(--ax-text)'
                        }}>
                            Cargo
                        </label>
                        <select
                            value={cargoFilter}
                            onChange={(e) => setCargoFilter(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--ax-border)',
                                fontSize: 14,
                                background: 'white'
                            }}
                        >
                            <option value="all">Todos</option>
                            <option value="ABIA">Abiã</option>
                            <option value="IAO">Iaô</option>
                            <option value="OGA">Ogã</option>
                            <option value="OUTRO">Outro</option>
                        </select>
                    </div>

                    {/* Botão Novo */}
                    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                        <Button
                            variant="primary"
                            onClick={() => navigate('/members/new')}
                            style={{ width: '100%' }}
                        >
                            + Novo Membro
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Tabela */}
            <Card>
                {loading ? (
                    <LoadingSkeleton variant="table" count={5} />
                ) : members.length === 0 ? (
                    <div style={{
                        padding: 48,
                        textAlign: 'center',
                        color: 'var(--ax-text-secondary)'
                    }}>
                        <p style={{ fontSize: 18, marginBottom: 8 }}>Nenhum membro encontrado</p>
                        <p style={{ fontSize: 14 }}>Tente ajustar os filtros ou adicione um novo membro</p>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{
                            width: '100%',
                            borderCollapse: 'collapse'
                        }}>
                            <thead>
                                <tr style={{
                                    borderBottom: '2px solid var(--ax-border)',
                                    background: 'var(--ax-bg-secondary)'
                                }}>
                                    <th style={thStyle}>Nome</th>
                                    <th style={thStyle}>Cargo</th>
                                    <th style={thStyle}>Status</th>
                                    <th style={thStyle}>Mensalidade</th>
                                    <th style={thStyle}>Entrada</th>
                                    <th style={thStyle}>Registros</th>
                                    <th style={thStyle}>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {members.map((member) => (
                                    <tr
                                        key={member.id}
                                        style={{
                                            borderBottom: '1px solid var(--ax-border)',
                                            transition: 'background var(--transition-base)'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--ax-bg-secondary)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <td style={tdStyle}>
                                            <strong>{member.nomeCompleto}</strong>
                                        </td>
                                        <td style={tdStyle}>{getCargoLabel(member.cargo)}</td>
                                        <td style={tdStyle}>
                                            <Badge variant={member.status === 'ATIVO' ? 'success' : 'danger'}>
                                                {member.status}
                                            </Badge>
                                        </td>
                                        <td style={tdStyle}>{formatCurrency(member.valorMensalidade)}</td>
                                        <td style={tdStyle}>{formatDate(member.dataEntrada)}</td>
                                        <td style={tdStyle}>
                                            <div style={{ fontSize: 12, color: 'var(--ax-text-secondary)' }}>
                                                {member._count?.mensalidades || 0} mensalidades<br />
                                                {member._count?.historicos || 0} históricos
                                            </div>
                                        </td>
                                        <td style={tdStyle}>
                                            <div style={{ display: 'flex', gap: 8 }}>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => navigate(`/members/${member.id}`)}
                                                >
                                                    Ver
                                                </Button>
                                                <Button
                                                    variant="secondary"
                                                    size="sm"
                                                    onClick={() => navigate(`/members/${member.id}/edit`)}
                                                >
                                                    Editar
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            {/* Resumo */}
            {!loading && members.length > 0 && (
                <div style={{
                    marginTop: 16,
                    padding: 16,
                    background: 'var(--ax-bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    gap: 24,
                    fontSize: 14,
                    color: 'var(--ax-text-secondary)'
                }}>
                    <div>
                        <strong style={{ color: 'var(--ax-text)' }}>{members.length}</strong> membros encontrados
                    </div>
                    <div>
                        <strong style={{ color: 'var(--ax-green-700)' }}>
                            {members.filter(m => m.status === 'ATIVO').length}
                        </strong> ativos
                    </div>
                    <div>
                        <strong style={{ color: 'var(--ax-red-700)' }}>
                            {members.filter(m => m.status === 'AFASTADO').length}
                        </strong> afastados
                    </div>
                </div>
            )}
        </div>
    )
}

const thStyle: React.CSSProperties = {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'var(--ax-text-secondary)'
}

const tdStyle: React.CSSProperties = {
    padding: '16px',
    fontSize: 14,
    color: 'var(--ax-text)'
}
