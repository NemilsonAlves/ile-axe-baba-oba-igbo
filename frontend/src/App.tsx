import { Route, Routes, BrowserRouter, useLocation } from 'react-router-dom'
import './design/theme.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Dashboard from './features/dashboard/Dashboard'
import Mensalidades from './features/mensalidades/Mensalidades'
import Campanhas from './features/campanhas/Campanhas'
import Login from './features/auth/Login'
import MinhaArea from './features/member/MinhaArea'
import MembersList from './features/members/MembersList'
import MemberForm from './features/members/MemberForm'
import MemberTabs from './features/members/MemberTabs'
import MemberHistory from './features/members/MemberHistory'
import Splash from './components/Splash'
import EboVoice from './features/ebo/EboVoice'
import Relatorios from './features/reports/Relatorios'
import Branding from './features/admin/Branding'
import Protected from './components/Protected'
import InstallPWA from './components/InstallPWA'
import ConnectionStatus from './components/ConnectionStatus'
import Offline from './features/offline/Offline'

function Shell() {
  const loc = useLocation()
  return (
    <div className="ax-app">
      <Splash />
      {loc.pathname !== '/login' && <Header />}
      <ConnectionStatus />
      <main className={`ax-main ${loc.pathname === '/login' ? 'ax-no-grid' : ''}`}>
        <Routes>
          <Route path="/" element={<Protected><Dashboard /></Protected>} />
          <Route path="/ebo" element={<Protected><EboVoice /></Protected>} />
          <Route path="/mensalidades" element={<Protected><Mensalidades /></Protected>} />
          <Route path="/campanhas" element={<Protected><Campanhas /></Protected>} />
          <Route path="/relatorios" element={<Protected><Relatorios /></Protected>} />
          <Route path="/login" element={<Login />} />
          <Route path="/minha-area" element={<Protected><MinhaArea /></Protected>} />
          <Route path="/members" element={<Protected><MembersList /></Protected>} />
          <Route path="/members/new" element={<Protected><MemberForm /></Protected>} />
          <Route path="/members/:id" element={<Protected><MemberTabs /></Protected>} />
          <Route path="/members/:id/edit" element={<Protected><MemberForm /></Protected>} />
          <Route path="/members/:id/history" element={<Protected><MemberHistory /></Protected>} />
          <Route path="/config" element={<Protected><Branding /></Protected>} />
          <Route path="/offline" element={<Offline />} />
        </Routes>
      </main>
      {loc.pathname !== '/login' && <Footer />}
      <InstallPWA />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}

export default App
