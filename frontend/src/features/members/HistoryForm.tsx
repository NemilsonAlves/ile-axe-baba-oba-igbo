import { useState } from 'react'
import { Button, Input } from '../../components/ui'
import { api } from '../../lib/api'

interface HistoryFormProps {
    memberId: string
    onSuccess: () => void
    onCancel: () => void
}

type HistoricoTipo = 'EBO' | 'BUZIOS' | 'FEITURA' | 'OBRIGACAO' | 'ATENDIMENTO' | 'NOTA'

export default function HistoryForm({ memberId, onSuccess, onCancel }: HistoryFormProps) {
    const [tipo, setTipo] = useState<HistoricoTipo>('EBO')
    const [descricao, setDescricao] = useState('')
    const [valor, setValor] = useState('')
    const [data, setData] = useState(new Date().toISOString().split('T')[0])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const tipoOptions: { value: HistoricoTipo; label: string; icon: string; color: string }[] = [
        { value: 'EBO', label: 'Ebó', icon: '🌿', color: 'var(--ax-green-700)' },
        { value: 'BUZIOS', label: 'Búzios', icon: '🔮', color: 'var(--ax-gold-700)' },
        { value: 'FEITURA', label: 'Feitura', icon: '⭐', color: 'var(--ax-brown-700)' },
        { value: 'OBRIGACAO', label: 'Obrigação', icon: '🕯️', color: 'var(--ax-red-700)' },
        { value: 'ATENDIMENTO', label: 'Atendimento', icon: '🙏', color: 'var(--ax-blue-700)' },
        { value: 'NOTA', label: 'Nota', icon: '📝', color: 'var(--ax-gray-700)' }
    ]

    const selectedTipo = tipoOptions.find(t => t.value === tipo)!

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await api(`/api/members/${memberId}/history`, {
                method: 'POST',
                body: JSON.stringify({
                    tipo,
                    descricao,
                    valor: valor ? parseFloat(valor) : null,
                    data: new Date(data).toISOString()
                })
            })

            onSuccess()
        } catch (err: any) {
            setError(err.message || 'Erro ao salvar histórico')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{
            background: 'var(--ax-bg-secondary)',
            padding: 24,
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--ax-border)'
        }}>
            <h3 style={{
                fontSize: 20,
                fontWeight: 600,
                marginBottom: 20,
                color: 'var(--ax-brown-700)'
            }}>
                Adicionar Registro ao Histórico
            </h3>

            {error && (
                <div style={{
                    padding: 12,
                    background: 'var(--ax-red-50)',
                    border: '1px solid var(--ax-red-200)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--ax-red-700)',
                    marginBottom: 16
                }}>
                    {error}
                </div>
            )}

            {/* Tipo */}
            <div style={{ marginBottom: 16 }}>
                <label style={{
                    display: 'block',
                    marginBottom: 8,
                    fontWeight: 500,
                    color: 'var(--ax-text-primary)'
                }}>
                    Tipo de Registro
                </label>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                    gap: 8
                }}>
                    {tipoOptions.map(option => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => setTipo(option.value)}
                            style={{
                                padding: '12px 16px',
                                border: tipo === option.value ? `2px solid ${option.color}` : '2px solid var(--ax-border)',
                                background: tipo === option.value ? `${option.color}10` : 'white',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                transition: 'all var(--transition-base)',
                                fontSize: 14,
                                fontWeight: tipo === option.value ? 600 : 500,
                                color: tipo === option.value ? option.color : 'var(--ax-text-secondary)'
                            }}
                        >
                            <div>{option.icon}</div>
                            <div style={{ marginTop: 4 }}>{option.label}</div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Data */}
            <div style={{ marginBottom: 16 }}>
                <label style={{
                    display: 'block',
                    marginBottom: 8,
                    fontWeight: 500,
                    color: 'var(--ax-text-primary)'
                }}>
                    Data
                </label>
                <Input
                    type="date"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    required
                />
            </div>

            {/* Descrição */}
            <div style={{ marginBottom: 16 }}>
                <label style={{
                    display: 'block',
                    marginBottom: 8,
                    fontWeight: 500,
                    color: 'var(--ax-text-primary)'
                }}>
                    Descrição
                </label>
                <textarea
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    placeholder={`Descreva o ${selectedTipo.label.toLowerCase()}...`}
                    rows={4}
                    style={{
                        width: '100%',
                        padding: 12,
                        border: '1px solid var(--ax-border)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: 14,
                        fontFamily: 'inherit',
                        resize: 'vertical'
                    }}
                />
            </div>

            {/* Valor (opcional) */}
            <div style={{ marginBottom: 20 }}>
                <label style={{
                    display: 'block',
                    marginBottom: 8,
                    fontWeight: 500,
                    color: 'var(--ax-text-primary)'
                }}>
                    Valor (opcional)
                </label>
                <Input
                    type="number"
                    step="0.01"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    placeholder="0.00"
                />
            </div>

            {/* Botões */}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    disabled={loading}
                >
                    {loading ? 'Salvando...' : 'Salvar'}
                </Button>
            </div>
        </form>
    )
}
