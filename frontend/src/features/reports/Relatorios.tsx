import { useEffect, useMemo, useState } from 'react'
import { api } from '../../lib/api'

export default function Relatorios() {
  const [ebos, setEbos] = useState<any[]>([])
  const [members, setMembers] = useState<any[]>([])
  useEffect(() => {
    (async () => {
      const e = await api('/api/ebo')
      const m = await api('/api/members')
      setEbos(e); setMembers(m)
    })()
  }, [])
  const totals = useMemo(() => {
    const gasto = ebos.reduce((s, e) => s + Number(e.totalGasto || 0), 0)
    const recebido = ebos.reduce((s, e) => s + Number(e.valorRecebido || 0), 0)
    const lucro = ebos.reduce((s, e) => s + Number(e.lucro || 0), 0)
    const atrasadas = members.reduce((s, f) => s + (f.mensalidades || []).filter((m: any) => m.status === 'ATRASADO').length, 0)
    return { gasto, recebido, lucro, atrasadas }
  }, [ebos, members])
  return (
    <section className="ax-card">
      <h2 className="ax-section-title">Relatórios</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
        <div className="ax-card"><strong>Total gasto</strong><div style={{ fontSize: 26 }}>R$ {totals.gasto.toFixed(2)}</div></div>
        <div className="ax-card"><strong>Total recebido</strong><div style={{ fontSize: 26 }}>R$ {totals.recebido.toFixed(2)}</div></div>
        <div className="ax-card"><strong>Lucro</strong><div style={{ fontSize: 26, color: 'var(--ax-green)' }}>R$ {totals.lucro.toFixed(2)}</div></div>
        <div className="ax-card"><strong>Mensalidades atrasadas</strong><div style={{ fontSize: 26, color: 'var(--ax-red)' }}>{totals.atrasadas}</div></div>
      </div>
    </section>
  )
}
