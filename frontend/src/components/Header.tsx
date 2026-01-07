import { NavLink } from 'react-router-dom'
import defaultLogo from '../assets/logo-horizontal.svg'
import { useEffect, useState } from 'react'
import { getBranding } from '../lib/branding'
import { Button } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [logo, setLogo] = useState<string>(defaultLogo)
  const [authed, setAuthed] = useState<boolean>(!!localStorage.getItem('token'))

  useEffect(() => {
    const b = getBranding()
    if (b.logo) setLogo(b.logo)
  }, [])

  useEffect(() => {
    const onStorage = () => setAuthed(!!localStorage.getItem('token'))
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function logout() {
    localStorage.removeItem('token')
    setAuthed(false)
    location.href = '/login'
  }

  function toggleContrast() {
    const el = document.body
    const v = el.getAttribute('data-contrast') === 'high' ? null : 'high'
    if (v) el.setAttribute('data-contrast', v)
    else el.removeAttribute('data-contrast')
  }

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(246,243,231,0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0,0,0,0.08)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
    }}>
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap'
      }}>
        {/* Logo */}
        <img
          src={logo}
          alt="Logo Ilê Axé"
          style={{
            height: 40,
            objectFit: 'contain',
            flexShrink: 0
          }}
        />

        {/* Spacer */}
        <div style={{ flex: 1, minWidth: 20 }} />

        {/* Menu Toggle (Mobile) */}
        <button
          onClick={() => setOpen(v => !v)}
          style={{
            display: 'none',
            padding: '8px 16px',
            background: 'var(--ax-brown-700)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
          className="menu-toggle"
        >
          ☰ Menu
        </button>

        {/* Navegação */}
        {authed && (
          <nav
            data-open={open ? 'true' : 'false'}
            style={{
              display: 'flex',
              gap: 4,
              alignItems: 'center',
              flexWrap: 'wrap'
            }}
            className="main-nav"
          >
            <NavLink to="/" style={({ isActive }) => ({
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 14,
              transition: 'all var(--transition-base)',
              background: isActive ? 'var(--gradient-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--ax-brown-700)',
              whiteSpace: 'nowrap'
            })}>Dashboard</NavLink>

            <NavLink to="/ebo" style={({ isActive }) => ({
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 14,
              transition: 'all var(--transition-base)',
              background: isActive ? 'var(--gradient-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--ax-brown-700)',
              whiteSpace: 'nowrap'
            })}>Ebó</NavLink>

            <NavLink to="/mensalidades" style={({ isActive }) => ({
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 14,
              transition: 'all var(--transition-base)',
              background: isActive ? 'var(--gradient-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--ax-brown-700)',
              whiteSpace: 'nowrap'
            })}>Mensalidades</NavLink>

            <NavLink to="/campanhas" style={({ isActive }) => ({
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 14,
              transition: 'all var(--transition-base)',
              background: isActive ? 'var(--gradient-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--ax-brown-700)',
              whiteSpace: 'nowrap'
            })}>Campanhas</NavLink>

            <NavLink to="/minha-area" style={({ isActive }) => ({
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 14,
              transition: 'all var(--transition-base)',
              background: isActive ? 'var(--gradient-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--ax-brown-700)',
              whiteSpace: 'nowrap'
            })}>Minha Área</NavLink>

            <NavLink to="/config" style={({ isActive }) => ({
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 14,
              transition: 'all var(--transition-base)',
              background: isActive ? 'var(--gradient-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--ax-brown-700)',
              whiteSpace: 'nowrap'
            })}>Config</NavLink>
          </nav>
        )}

        {/* Botões de ação */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
          <Button variant="ghost" size="sm" onClick={toggleContrast}>Contraste</Button>
          {!authed ? (
            <NavLink to="/login" style={{ textDecoration: 'none' }}>
              <Button variant="primary" size="sm">Entrar</Button>
            </NavLink>
          ) : (
            <Button variant="danger" size="sm" onClick={logout}>Sair</Button>
          )}
        </div>
      </div>

      {/* CSS para responsividade */}
      <style>{`
        @media (max-width: 900px) {
          .menu-toggle { display: block !important; }
          .main-nav {
            position: absolute !important;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(246,243,231,0.98);
            backdrop-filter: blur(10px);
            padding: 16px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            flex-direction: column;
            align-items: stretch;
            display: none !important;
          }
          .main-nav[data-open="true"] { display: flex !important; }
          .main-nav a { width: 100%; text-align: center; }
        }
      `}</style>
    </header>
  )
}
