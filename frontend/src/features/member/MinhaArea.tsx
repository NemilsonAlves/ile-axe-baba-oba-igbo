import { useEffect, useMemo, useState } from 'react'
import { api } from '../../lib/api'
import { Card, Button, Badge } from '../../components/ui'

type Mensalidade = { id: string; mesAno: string; status: 'PAGO' | 'PENDENTE' | 'ATRASADO'; valor: number; paidAt?: string | null }
type Planejamento = { id: string; titulo: string; descricao?: string; dataPrevista: string; status: 'ABERTO' | 'CONCLUIDO' }

export default function MinhaArea() {
  const [tab, setTab] = useState<'historico' | 'mensalidades' | 'planejamentos'>('mensalidades')
  const [profile, setProfile] = useState<any>(null)
  const [mensalidades, setMensalidades] = useState<Mensalidade[]>([])
  const [planejamentos, setPlanejamentos] = useState<Planejamento[]>([])

  useEffect(() => {
    (async () => {
      const p = await api('/api/me/profile')
      setProfile(p)
      setMensalidades(await api('/api/me/mensalidades'))
      setPlanejamentos(await api('/api/me/planejamentos'))
    })().catch(() => { })
  }, [])

  const resumo = useMemo(() => {
    const pagos = mensalidades.filter(m => m.status === 'PAGO').length
    const pend = mensalidades.filter(m => m.status !== 'PAGO').length
    const valorPend = mensalidades.filter(m => m.status !== 'PAGO').reduce((s, m) => s + Number(m.valor || 0), 0)
    return { pagos, pend, valorPend }
  }, [mensalidades])

  async function pagar(id: string) {
    await api(`/api/me/mensalidades/${id}/pay`, { method: 'POST' })
    setMensalidades(await api('/api/me/mensalidades'))
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      'PAGO': 'success' as const,
      'PENDENTE': 'warning' as const,
      'ATRASADO': 'danger' as const,
      'ABERTO': 'warning' as const,
      'CONCLUIDO': 'success' as const
    }
    return <Badge variant={variants[status as keyof typeof variants] || 'info'}>{status}</Badge>
  }

  return (
    <section className="ax-card" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
      <Card variant="glass">
        <h2 style={{ marginBottom: 24, fontSize: 28, fontWeight: 700 }}>Minha Área</h2>

        {profile && (
          <Card variant="elevated" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                color: 'white'
              }}>
                {profile.nomeCompleto?.charAt(0) || '?'}
              </div>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>{profile.nomeCompleto}</h3>
                <p style={{ color: 'var(--ax-muted)' }}>Mensalidade: <strong>R$ {Number(profile.valorMensalidade || 0).toFixed(2)}</strong></p>
              </div>
            </div>
          </Card>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <Button variant={tab === 'mensalidades' ? 'primary' : 'ghost'} onClick={() => setTab('mensalidades')}>
            Mensalidades
          </Button>
          <Button variant={tab === 'planejamentos' ? 'primary' : 'ghost'} onClick={() => setTab('planejamentos')}>
            Planejamentos
          </Button>
          <Button variant={tab === 'historico' ? 'primary' : 'ghost'} onClick={() => setTab('historico')}>
            Histórico
          </Button>
        </div>

        {/* Mensalidades */}
        {tab === 'mensalidades' && (
          <div style={{ display: 'grid', gap: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
              <Card variant="elevated" hover>
                <div style={{ fontSize: 13, color: 'var(--ax-muted)', marginBottom: 8 }}>Pagas</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-green-700)' }}>{resumo.pagos}</div>
              </Card>
              <Card variant="elevated" hover>
                <div style={{ fontSize: 13, color: 'var(--ax-muted)', marginBottom: 8 }}>Pendentes/Atrasadas</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-red-700)' }}>{resumo.pend}</div>
              </Card>
              <Card variant="elevated" hover>
                <div style={{ fontSize: 13, color: 'var(--ax-muted)', marginBottom: 8 }}>Valor Pendente</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-brown-700)' }}>R$ {resumo.valorPend.toFixed(2)}</div>
              </Card>
            </div>

            <Card variant="default">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Mês</th>
                    <th style={{ textAlign: 'left', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Status</th>
                    <th style={{ textAlign: 'right', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Valor</th>
                    <th style={{ textAlign: 'center', padding: '12px', borderBottom: '2px solid var(--ax-gold-700)', fontWeight: 600 }}>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {mensalidades.map(m => (
                    <tr key={m.id}>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)' }}>{m.mesAno}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)' }}>{getStatusBadge(m.status)}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)', textAlign: 'right' }}>R$ {Number(m.valor).toFixed(2)}</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--ax-gray-100)', textAlign: 'center' }}>
                        {m.status !== 'PAGO' && (
                          <Button variant="primary" size="sm" onClick={() => pagar(m.id)}>Pagar</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {/* Planejamentos */}
        {tab === 'planejamentos' && (
          <div style={{ display: 'grid', gap: 16 }}>
            {planejamentos.map(p => (
              <Card key={p.id} variant="elevated" hover>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <h4 style={{ fontSize: 16, fontWeight: 600 }}>{p.titulo}</h4>
                  {getStatusBadge(p.status)}
                </div>
                {p.descricao && <p style={{ color: 'var(--ax-muted)', marginBottom: 8 }}>{p.descricao}</p>}
                <div style={{ fontSize: 13, color: 'var(--ax-muted)' }}>
                  Previsto para: {new Date(p.dataPrevista).toLocaleDateString('pt-BR')}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Histórico */}
        {tab === 'historico' && (
          <Card variant="default">
            <p style={{ color: 'var(--ax-muted)', textAlign: 'center', padding: 32 }}>
              Histórico em desenvolvimento
            </p>
          </Card>
        )}
      </Card>
    </section>
  )
}
