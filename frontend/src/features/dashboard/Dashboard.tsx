import { useEffect, useMemo, useState } from 'react'
import { IconCoin, IconLeaf } from '../../components/icons'
import { getBranding } from '../../lib/branding'
import { api } from '../../lib/api'

type Item = { id: string; nome: string; quantidade: number; valor: number }
type Ebo = { id: string; items: Item[]; totalGasto: number; valorRecebido: number; lucro: number; createdAt: string }

export default function Dashboard() {
  const [ebos, setEbos] = useState<Ebo[]>([])
  const [loading, setLoading] = useState(true)
  const [animateCards, setAnimateCards] = useState(false)

  useEffect(() => {
    api('/api/ebo')
      .then(setEbos)
      .catch(() => { })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!loading) setTimeout(() => setAnimateCards(true), 100)
  }, [loading])

  const totals = useMemo(() => {
    const gasto = ebos.reduce((s, e) => s + Number(e.totalGasto || 0), 0)
    const recebido = ebos.reduce((s, e) => s + Number(e.valorRecebido || 0), 0)
    const lucro = ebos.reduce((s, e) => s + Number(e.lucro || 0), 0)
    const margemLucro = recebido > 0 ? (lucro / recebido) * 100 : 0
    return { gasto, recebido, lucro, margemLucro }
  }, [ebos])

  const wmData = useMemo(() => {
    const b = getBranding();
    try {
      return {
        url: new URL('../../assets/marca-dagua.png', import.meta.url).toString(),
        opacity: b.wmOpacity ?? 0.20,
        scale: b.wmScale ?? 64
      }
    } catch {
      return {
        url: b.watermark ? b.watermark : new URL('../../assets/watermark-graphite.svg', import.meta.url).toString(),
        opacity: b.wmOpacity ?? 0.24,
        scale: b.wmScale ?? 64
      }
    }
  }, [])

  const MetricCard = ({ icon, title, value, subtitle, color, delay }: { icon: React.ReactNode; title: string; value: string; subtitle?: string; color: string; delay: number }) => (
    <div
      className={`ax-card ${animateCards ? 'fade-in' : ''}`}
      style={{
        animation: animateCards ? `slideUp 0.6s ease-out ${delay}s backwards` : 'none',
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.6)',
        position: 'relative',
        overflow: 'visible',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) rotateX(5deg)'
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.15)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) rotateX(0deg)'
        e.currentTarget.style.boxShadow = 'var(--shadow-md)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{
          width: 48,
          height: 48,
          borderRadius: 'var(--radius-md)',
          background: `linear-gradient(135deg, ${color}, ${color}dd)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 4px 12px ${color}40`
        }}>
          {icon}
        </div>
        <strong style={{ fontSize: 15, color: 'var(--ax-brown-700)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</strong>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, color: color, marginBottom: 8, fontFamily: '"Cinzel", serif' }}>{value}</div>
      {subtitle && <div style={{ fontSize: 13, color: 'var(--ax-muted)', fontWeight: 500 }}>{subtitle}</div>}
    </div>
  )

  return (
    <div className="ax-main" style={{ padding: 0 }}>
      <section className="ax-card" aria-labelledby="titulo-dashboard" style={{
        background: 'linear-gradient(135deg, rgba(246,243,231,0.95), rgba(235,232,220,0.95))',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.5)'
      }}>
        <h2 id="titulo-dashboard" className="ax-section-title" style={{ marginBottom: 24, fontSize: 28 }}>
          Dashboard Espiritual e Financeiro
        </h2>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="skeleton" style={{ height: 140, borderRadius: 'var(--radius-lg)' }} />
            ))}
          </div>
        ) : (
          <>
            {/* Cards de Métricas com animação */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20, marginBottom: 32 }}>
              <MetricCard
                icon={<IconLeaf className="" size={24} />}
                title="Ebós Realizados"
                value={ebos.length.toString()}
                subtitle="Trabalhos espirituais"
                color="var(--ax-green-700)"
                delay={0}
              />
              <MetricCard
                icon={<IconCoin size={24} />}
                title="Total Gasto"
                value={`R$ ${totals.gasto.toFixed(2)}`}
                subtitle="Investimento em materiais"
                color="var(--ax-red-700)"
                delay={0.1}
              />
              <MetricCard
                icon={<IconCoin size={24} />}
                title="Total Recebido"
                value={`R$ ${totals.recebido.toFixed(2)}`}
                subtitle="Receita total"
                color="var(--ax-gold-700)"
                delay={0.2}
              />
              <MetricCard
                icon={<IconCoin size={24} />}
                title="Lucro Líquido"
                value={`R$ ${totals.lucro.toFixed(2)}`}
                subtitle={`Margem: ${totals.margemLucro.toFixed(1)}%`}
                color="var(--ax-green-500)"
                delay={0.3}
              />
            </div>

            {/* Progress Bar de Performance */}
            <div className={animateCards ? 'fade-in' : ''} style={{
              animation: animateCards ? 'slideUp 0.6s ease-out 0.4s backwards' : 'none',
              background: 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(10px)',
              padding: 24,
              borderRadius: 'var(--radius-lg)',
              border: '1px solid rgba(255,255,255,0.6)',
              boxShadow: 'var(--shadow-md)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <strong style={{ fontSize: 16, color: 'var(--ax-brown-700)' }}>Performance Financeira</strong>
                <span className="badge badge-success">
                  {totals.margemLucro >= 50 ? 'Excelente' : totals.margemLucro >= 30 ? 'Bom' : 'Regular'}
                </span>
              </div>
              <div className="progress-bar" style={{ height: 12 }}>
                <div
                  className="progress-fill"
                  style={{
                    width: animateCards ? `${Math.min(totals.margemLucro, 100)}%` : '0%',
                    transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s'
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 13, color: 'var(--ax-muted)' }}>
                <span>0%</span>
                <span>{totals.margemLucro.toFixed(1)}%</span>
                <span>100%</span>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Marca d'água */}
      <div className="ax-watermark-below">
        <img
          className="ax-watermark-img"
          src={wmData.url}
          alt=""
          aria-hidden="true"
          style={{
            opacity: wmData.opacity,
            width: `min(${wmData.scale}vw, 900px)`,
            filter: 'grayscale(0.9)',
            mixBlendMode: 'multiply'
          }}
        />
      </div>
    </div>
  )
}
