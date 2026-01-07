import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Button, Input, Badge } from '../../components/ui'

interface FormData {
    nomeCompleto: string
    email: string
    dataEntrada: string
    cargo: 'ABIA' | 'IAO' | 'OGA' | 'OUTRO'
    status: 'ATIVO' | 'AFASTADO'
    valorMensalidade: string
}

export default function MemberForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEdit = !!id

    const [formData, setFormData] = useState<FormData>({
        nomeCompleto: '',
        email: '',
        dataEntrada: new Date().toISOString().split('T')[0],
        cargo: 'ABIA',
        status: 'ATIVO',
        valorMensalidade: '0'
    })

    const [errors, setErrors] = useState<Partial<FormData>>({})
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    useEffect(() => {
        if (isEdit) {
            fetchMember()
        }
    }, [id])

    async function fetchMember() {
        try {
            const token = localStorage.getItem('token')
            const res = await fetch(`http://localhost:4000/api/members/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            if (res.ok) {
                const data = await res.json()
                setFormData({
                    nomeCompleto: data.nomeCompleto,
                    email: data.user?.email || '',
                    dataEntrada: data.dataEntrada.split('T')[0],
                    cargo: data.cargo,
                    status: data.status,
                    valorMensalidade: data.valorMensalidade.toString()
                })
            }
        } catch (error) {
            console.error('Erro ao buscar membro:', error)
        }
    }

    function validate(): boolean {
        const newErrors: Partial<FormData> = {}

        if (!formData.nomeCompleto.trim()) {
            newErrors.nomeCompleto = 'Nome é obrigatório'
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido'
        }

        if (!formData.dataEntrada) {
            newErrors.dataEntrada = 'Data de entrada é obrigatória'
        }

        const valor = parseFloat(formData.valorMensalidade)
        if (isNaN(valor) || valor < 0) {
            newErrors.valorMensalidade = 'Valor inválido'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!validate()) return

        try {
            setLoading(true)
            const token = localStorage.getItem('token')

            const payload = {
                nomeCompleto: formData.nomeCompleto,
                email: formData.email || undefined,
                dataEntrada: formData.dataEntrada,
                cargo: formData.cargo,
                status: formData.status,
                valorMensalidade: formData.valorMensalidade
            }

            const url = isEdit
                ? `http://localhost:4000/api/members/${id}`
                : 'http://localhost:4000/api/members'

            const method = isEdit ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            })

            if (res.ok) {
                setSuccess(true)
                setTimeout(() => navigate('/members'), 1500)
            } else {
                const error = await res.json()
                const errorMessage = error.error || 'Erro ao salvar membro'

                // Se for erro de duplicação, dar opção de ver o membro existente
                if (errorMessage.includes('Já existe')) {
                    const confirmView = window.confirm(
                        `${errorMessage}\n\nDeseja ver a lista de membros para encontrar o cadastro existente?`
                    )
                    if (confirmView) {
                        navigate('/members')
                    }
                } else {
                    alert(errorMessage)
                }
            }
        } catch (error) {
            console.error('Erro ao salvar:', error)
            alert('Erro ao salvar membro')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ padding: '24px', maxWidth: 800, margin: '0 auto' }}>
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

                <h1 style={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: 'var(--ax-brown-700)',
                    marginBottom: 8
                }}>
                    {isEdit ? 'Editar Membro' : 'Novo Membro'}
                </h1>
                <p style={{ color: 'var(--ax-text-secondary)' }}>
                    Preencha os dados do filho de santo
                </p>
            </div>

            {/* Success Message */}
            {success && (
                <Card style={{
                    marginBottom: 24,
                    padding: 16,
                    background: 'var(--ax-green-50)',
                    border: '1px solid var(--ax-green-700)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Badge variant="success">✓</Badge>
                        <span style={{ color: 'var(--ax-green-700)', fontWeight: 500 }}>
                            Membro {isEdit ? 'atualizado' : 'cadastrado'} com sucesso!
                        </span>
                    </div>
                </Card>
            )}

            {/* Form */}
            <Card>
                <form onSubmit={handleSubmit} style={{ padding: 24 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        {/* Nome Completo */}
                        <Input
                            label="Nome Completo *"
                            value={formData.nomeCompleto}
                            onChange={(e) => setFormData({ ...formData, nomeCompleto: e.target.value })}
                            error={errors.nomeCompleto}
                            fullWidth
                            required
                        />

                        {/* Email */}
                        <Input
                            label="Email (opcional)"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            error={errors.email}
                            fullWidth
                        />

                        {/* Data de Entrada */}
                        <Input
                            label="Data de Entrada *"
                            type="date"
                            value={formData.dataEntrada}
                            onChange={(e) => setFormData({ ...formData, dataEntrada: e.target.value })}
                            error={errors.dataEntrada}
                            fullWidth
                            required
                        />

                        {/* Grid para Cargo e Status */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: 16
                        }}>
                            {/* Cargo */}
                            <div>
                                <label style={{
                                    display: 'block',
                                    fontSize: 14,
                                    fontWeight: 500,
                                    marginBottom: 8,
                                    color: 'var(--ax-text)'
                                }}>
                                    Cargo *
                                </label>
                                <select
                                    value={formData.cargo}
                                    onChange={(e) => setFormData({ ...formData, cargo: e.target.value as any })}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--ax-border)',
                                        fontSize: 14,
                                        background: 'white'
                                    }}
                                >
                                    <option value="ABIA">Abiã</option>
                                    <option value="IAO">Iaô</option>
                                    <option value="OGA">Ogã</option>
                                    <option value="OUTRO">Outro</option>
                                </select>
                            </div>

                            {/* Status */}
                            <div>
                                <label style={{
                                    display: 'block',
                                    fontSize: 14,
                                    fontWeight: 500,
                                    marginBottom: 8,
                                    color: 'var(--ax-text)'
                                }}>
                                    Status *
                                </label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--ax-border)',
                                        fontSize: 14,
                                        background: 'white'
                                    }}
                                >
                                    <option value="ATIVO">Ativo</option>
                                    <option value="AFASTADO">Afastado</option>
                                </select>
                            </div>
                        </div>

                        {/* Valor da Mensalidade */}
                        <Input
                            label="Valor da Mensalidade (R$) *"
                            type="number"
                            step="0.01"
                            min="0"
                            value={formData.valorMensalidade}
                            onChange={(e) => setFormData({ ...formData, valorMensalidade: e.target.value })}
                            error={errors.valorMensalidade}
                            fullWidth
                            required
                        />

                        {/* Botões */}
                        <div style={{
                            display: 'flex',
                            gap: 12,
                            justifyContent: 'flex-end',
                            paddingTop: 16,
                            borderTop: '1px solid var(--ax-border)'
                        }}>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => navigate('/members')}
                                disabled={loading}
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                variant="primary"
                                loading={loading}
                            >
                                {isEdit ? 'Atualizar' : 'Cadastrar'}
                            </Button>
                        </div>
                    </div>
                </form>
            </Card>
        </div>
    )
}
