import { useEffect, useMemo, useState } from 'react'
import { Card, Badge, LoadingSkeleton } from '../../components/ui'
import { api } from '../../lib/api'

type Mensalidade = { status: 'PAGO' | 'PENDENTE' | 'ATRASADO'; mesAno: string; valor: number }
type Filho = { id: string; nomeCompleto: string; valorMensalidade: number; mensalidades: Mensalidade[] }

export default function Mensalidades() {
  const [data, setData] = useState<Filho[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api('/api/members')
      .then(response => {
        // Ensure data is always an array
        const members = Array.isArray(response) ? response : []
        setData(members)
      })
      .catch(() => {
        setData([]) // Set empty array on error
      })
      .finally(() => setLoading(false))
  }, [])

  const resumo = useMemo(() => {
    const total = data.length
    const pendentes = data.reduce((s, f) => {
      const mensalidades = f.mensalidades || []
      return s + mensalidades.filter(m => m.status !== 'PAGO').length
    }, 0)
    const pagos = data.reduce((s, f) => {
      const mensalidades = f.mensalidades || []
      return s + mensalidades.filter(m => m.status === 'PAGO').length
    }, 0)
    return { total, pendentes, pagos }
  }, [data])

  const getStatusBadge = (status: string) => {
    const variants = {
      'PAGO': 'success' as const,
      'PENDENTE': 'warning' as const,
      'ATRASADO': 'danger' as const
    }
    return <Badge variant={variants[status as keyof typeof variants] || 'info'}>{status}</Badge>
  }

  return (
    <section className="ax-card" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
      <Card variant="glass" style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 24, fontSize: 28, fontWeight: 700 }}>Mensalidades</h2>

        {loading ? (
          <div style={{ display: 'grid', gap: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
              <LoadingSkeleton variant="card" count={3} />
            </div>
            <LoadingSkeleton variant="table" count={5} />
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 24 }}>
            {/* Cards de Resumo */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
              <Card variant="elevated" hover>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--gradient-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24
                  }}>
                    👥
                  </div>
                  <strong style={{ fontSize: 15, color: 'var(--ax-brown-700)' }}>Membros</strong>
                </div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-brown-700)' }}>{resumo.total}</div>
              </Card>

              <Card variant="elevated" hover>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(135deg, var(--ax-green-700), var(--ax-green-500))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24
                  }}>
                    ✓
                  </div>
                  <strong style={{ fontSize: 15, color: 'var(--ax-green-700)' }}>Pagas</strong>
                </div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-green-700)' }}>{resumo.pagos}</div>
              </Card>

              <Card variant="elevated" hover>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(135deg, var(--ax-red-700), var(--ax-red-500))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24
                  }}>
                    ⚠
                  </div>
                  <strong style={{ fontSize: 15, color: 'var(--ax-red-700)' }}>Pendentes/Atrasadas</strong>
                </div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ax-red-700)' }}>{resumo.pendentes}</div>
              </Card>
            </div>

            {/* Tabela */}
            <Card variant="default">
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '2px solid var(--ax-gold-700)', color: 'var(--ax-brown-700)', fontWeight: 600 }}>Nome</th>
                      <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '2px solid var(--ax-gold-700)', color: 'var(--ax-brown-700)', fontWeight: 600 }}>Mensalidade</th>
                      <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '2px solid var(--ax-gold-700)', color: 'var(--ax-brown-700)', fontWeight: 600 }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map(f => {
                      const mensalidades = f.mensalidades || []
                      const ultimo = mensalidades.at(-1)
                      const status = ultimo ? ultimo.status : 'PENDENTE'
                      return (
                        <tr
                          key={f.id}
                          style={{
                            transition: 'all var(--transition-base)',
                            cursor: 'pointer'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(179,139,42,0.05)'
                            e.currentTarget.style.transform = 'scale(1.01)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent'
                            e.currentTarget.style.transform = 'scale(1)'
                          }}
                        >
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--ax-gray-100)' }}>
                            <strong>{f.nomeCompleto}</strong>
                          </td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--ax-gray-100)', color: 'var(--ax-muted)' }}>
                            R$ {Number(f.valorMensalidade || 0).toFixed(2)}
                          </td>
                          <td style={{ padding: '16px', borderBottom: '1px solid var(--ax-gray-100)' }}>
                            {getStatusBadge(status)}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </Card>
    </section>
  )
}
