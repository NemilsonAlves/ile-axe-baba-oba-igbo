import { useEffect, useState } from 'react'
import { getBranding, setLogo, setWatermark, setWatermarkOpacity, setWatermarkScale, setLoginHero } from '../../lib/branding'
import { Card, Button } from '../../components/ui'

export default function Branding() {
  const [logoUrl, setLogoUrl] = useState<string | undefined>()
  const [wmUrl, setWmUrl] = useState<string | undefined>()
  const [wmOpacity, setOp] = useState<number>(0.22)
  const [wmScale, setSc] = useState<number>(64)
  const [loginHero, setLoginHeroUrl] = useState<string | undefined>()

  useEffect(() => {
    const b = getBranding()
    setLogoUrl(b.logo)
    setWmUrl(b.watermark)
    setLoginHeroUrl(b.loginHero)
    if (b.wmOpacity) setOp(b.wmOpacity)
    if (b.wmScale) setSc(b.wmScale)
  }, [])

  function readFile(file: File, setter: (u: string) => void) {
    const r = new FileReader()
    r.onload = () => { setter(String(r.result)) }
    r.readAsDataURL(file)
  }

  return (
    <section className="ax-card" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
      <Card variant="glass" style={{ maxWidth: 800, margin: '0 auto' }}>
        <h2 style={{ marginBottom: 24, fontSize: 28, fontWeight: 700 }}>Configurações de Identidade</h2>

        <div style={{ display: 'grid', gap: 24 }}>
          {/* Logo */}
          <Card variant="elevated">
            <h3 style={{ marginBottom: 16, fontSize: 18, fontWeight: 600 }}>Logo</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              {logoUrl && (
                <div style={{
                  padding: 12,
                  background: 'var(--ax-gray-100)',
                  borderRadius: 'var(--radius-md)',
                  display: 'inline-block'
                }}>
                  <img src={logoUrl} alt="Logo" style={{ height: 48, display: 'block' }} />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={e => {
                  const f = e.target.files?.[0]
                  if (f) readFile(f, (u) => { setLogo(u); setLogoUrl(u) })
                }}
                style={{ flex: 1, minWidth: 200 }}
              />
              <Button variant="danger" size="sm" onClick={() => { setLogo(''); setLogoUrl(undefined) }}>
                Remover
              </Button>
            </div>
          </Card>

          {/* Login Hero */}
          <Card variant="elevated">
            <h3 style={{ marginBottom: 16, fontSize: 18, fontWeight: 600 }}>Imagem de Entrada</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              {loginHero && (
                <div style={{
                  padding: 12,
                  background: 'var(--ax-gray-100)',
                  borderRadius: 'var(--radius-md)',
                  display: 'inline-block'
                }}>
                  <img src={loginHero} alt="Hero" style={{ height: 64, display: 'block' }} />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={e => {
                  const f = e.target.files?.[0]
                  if (f) readFile(f, (u) => { setLoginHero(u); setLoginHeroUrl(u) })
                }}
                style={{ flex: 1, minWidth: 200 }}
              />
              <Button variant="danger" size="sm" onClick={() => { setLoginHero(''); setLoginHeroUrl(undefined) }}>
                Remover
              </Button>
            </div>
          </Card>

          {/* Marca d'água */}
          <Card variant="elevated">
            <h3 style={{ marginBottom: 16, fontSize: 18, fontWeight: 600 }}>Marca d'água do Dashboard</h3>
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                {wmUrl && (
                  <div style={{
                    padding: 12,
                    background: 'var(--ax-gray-100)',
                    borderRadius: 'var(--radius-md)',
                    display: 'inline-block'
                  }}>
                    <img src={wmUrl} alt="Watermark" style={{ height: 64, display: 'block' }} />
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={e => {
                    const f = e.target.files?.[0]
                    if (f) readFile(f, (u) => { setWatermark(u); setWmUrl(u) })
                  }}
                  style={{ flex: 1, minWidth: 200 }}
                />
                <Button variant="danger" size="sm" onClick={() => { setWatermark(''); setWmUrl(undefined) }}>
                  Remover
                </Button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
                    Opacidade: {(wmOpacity * 100).toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={wmOpacity}
                    onChange={e => {
                      const v = parseFloat(e.target.value)
                      setOp(v)
                      setWatermarkOpacity(v)
                    }}
                    style={{ width: '100%' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
                    Escala: {wmScale}vw
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    step="1"
                    value={wmScale}
                    onChange={e => {
                      const v = parseInt(e.target.value)
                      setSc(v)
                      setWatermarkScale(v)
                    }}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Botão de Reset */}
          <div style={{ textAlign: 'center', paddingTop: 16 }}>
            <Button
              variant="ghost"
              onClick={() => {
                if (confirm('Deseja restaurar as configurações padrão?')) {
                  setLogo('')
                  setWatermark('')
                  setLoginHero('')
                  setWatermarkOpacity(0.22)
                  setWatermarkScale(64)
                  setLogoUrl(undefined)
                  setWmUrl(undefined)
                  setLoginHeroUrl(undefined)
                  setOp(0.22)
                  setSc(64)
                }
              }}
            >
              Restaurar Padrões
            </Button>
          </div>
        </div>
      </Card>
    </section>
  )
}
