import { useMemo, useRef, useState, useEffect } from 'react'
import { getBranding } from '../../lib/branding'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const formRef = useRef<HTMLDivElement | null>(null)

  const ilustracao = useMemo(() => {
    try {
      return new URL('../../assets/ilustracao-ancestral.png', import.meta.url).toString()
    } catch {
      const b = getBranding();
      const def = new URL('../../assets/watermark-graphite.svg', import.meta.url).toString()
      return (b.loginHero && b.loginHero.length > 0) ? b.loginHero : ((b.watermark && b.watermark.length > 0) ? b.watermark : def)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('http://localhost:4000/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
      if (!res.ok) throw new Error('Credenciais inválidas')
      const data = await res.json()
      localStorage.setItem('token', data.token)
      location.href = '/minha-area'
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login')
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, var(--ax-white) 0%, var(--ax-white-soft) 100%)' }}>
      {/* Hero Section com Parallax */}
      <div className="ax-hero fade-in" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Background com gradiente animado */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(15,63,47,0.05), rgba(179,139,42,0.08))',
          zIndex: 0
        }} />

        {/* Banda superior */}
        <div className="ax-hero-band" style={{ position: 'relative', zIndex: 2 }}>
          <div className="ax-hero-title" style={{
            animation: 'slideUp 0.8s ease-out',
            textShadow: '0 2px 4px rgba(0,0,0,0.2), 0 4px 8px rgba(0,0,0,0.1)'
          }}>
            ILÊ AXÉ BABÁ OBÁ IGBÔ
          </div>
        </div>

        {/* Ilustração com parallax */}
        <div className="ax-hero-art" style={{
          position: 'relative',
          zIndex: 1,
          transform: `translateY(${scrollY * 0.3}px)`,
          transition: 'transform 0.1s ease-out'
        }}>
          <img
            src={ilustracao}
            alt="Ancestralidade e Sabedoria"
            className="ax-hero-img-inline"
            style={{
              opacity: 0.35,
              filter: 'grayscale(0.8) contrast(1.1)',
              mixBlendMode: 'multiply',
              animation: 'fadeIn 1.2s ease-out'
            }}
          />

          {/* Badge com citação - glassmorphism */}
          <figure className="ax-quote-badge glass" style={{
            background: 'rgba(0,0,0,0.25)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            animation: 'fadeIn 1.5s ease-out 0.3s backwards'
          }}>
            <blockquote style={{
              fontFamily: '"Cinzel", serif',
              fontSize: 'clamp(13px, 2.2vw, 17px)',
              letterSpacing: '0.03em',
              lineHeight: 1.6
            }}>
              "Pega essa energia toda e investe em você"
            </blockquote>
            <figcaption className="ax-sign" style={{
              color: 'var(--ax-gold-300)',
              fontWeight: 500
            }}>
              — Mestra Ritinha
            </figcaption>
          </figure>
        </div>

        {/* Botão de ação premium */}
        <div className="ax-hero-actions" style={{ position: 'relative', zIndex: 2, animation: 'slideUp 1s ease-out 0.5s backwards' }}>
          <button
            className="ax-btn"
            onClick={() => {
              setShowForm(true);
              setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
            }}
            style={{
              background: 'var(--gradient-primary)',
              color: 'white',
              padding: '14px 32px',
              fontSize: '16px',
              fontWeight: 600,
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              border: 'none',
              boxShadow: '0 4px 16px rgba(179,139,42,0.3)',
              transition: 'all var(--transition-base)',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(179,139,42,0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(179,139,42,0.3)'
            }}
          >
            Entrar no Sistema
          </button>
        </div>
      </div>

      {/* Formulário de Login - Glassmorphism Premium */}
      {showForm && (
        <section
          ref={formRef}
          id="login"
          className="ax-card glass slide-up"
          style={{
            maxWidth: 460,
            margin: '32px auto',
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.4)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08)',
            padding: '32px'
          }}
        >
          <h2 className="ax-section-title" style={{ marginBottom: '24px', fontSize: '26px' }}>
            Acesso ao Sistema
          </h2>

          <form onSubmit={submit} style={{ display: 'grid', gap: 20 }}>
            {/* Input Email com label flutuante */}
            <div style={{ position: 'relative' }}>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                required
                placeholder=" "
                id="email-input"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  fontSize: '15px',
                  border: '2px solid var(--ax-gray-300)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'all var(--transition-base)',
                  background: 'white'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--ax-gold-500)'
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(179,139,42,0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'var(--ax-gray-300)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
              <label
                htmlFor="email-input"
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: email ? '-10px' : '14px',
                  fontSize: email ? '12px' : '15px',
                  color: email ? 'var(--ax-gold-700)' : 'var(--ax-muted)',
                  background: 'white',
                  padding: '0 6px',
                  transition: 'all var(--transition-base)',
                  pointerEvents: 'none',
                  fontWeight: email ? 600 : 400
                }}
              >
                Email
              </label>
            </div>

            {/* Input Senha com label flutuante */}
            <div style={{ position: 'relative' }}>
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                required
                placeholder=" "
                id="password-input"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  fontSize: '15px',
                  border: '2px solid var(--ax-gray-300)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'all var(--transition-base)',
                  background: 'white'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--ax-gold-500)'
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(179,139,42,0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'var(--ax-gray-300)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
              <label
                htmlFor="password-input"
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: password ? '-10px' : '14px',
                  fontSize: password ? '12px' : '15px',
                  color: password ? 'var(--ax-gold-700)' : 'var(--ax-muted)',
                  background: 'white',
                  padding: '0 6px',
                  transition: 'all var(--transition-base)',
                  pointerEvents: 'none',
                  fontWeight: password ? 600 : 400
                }}
              >
                Senha
              </label>
            </div>

            {/* Mensagem de erro */}
            {error && (
              <div className="fade-in" style={{
                color: 'var(--ax-red-700)',
                background: 'var(--ax-red-100)',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--ax-red-300)',
                fontSize: '14px',
                fontWeight: 500
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* Botão de submit premium */}
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? 'var(--ax-gray-400)' : 'var(--gradient-primary)',
                color: 'white',
                padding: '16px',
                fontSize: '16px',
                fontWeight: 600,
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                boxShadow: loading ? 'none' : '0 4px 16px rgba(179,139,42,0.3)',
                transition: 'all var(--transition-base)',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              {loading ? (
                <>
                  <span className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }}></span>
                  Entrando...
                </>
              ) : (
                'Acessar'
              )}
            </button>
          </form>
        </section>
      )}
    </div>
  )
}
