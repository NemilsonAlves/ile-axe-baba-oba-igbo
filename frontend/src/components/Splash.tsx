import logo from '../assets/logo.svg'

export default function Splash(){
  return (
    <div className="ax-splash" role="dialog" aria-label="Bem-vindo">
      <div className="ax-splash-inner">
        <img className="ax-splash-logo" src={logo} alt="Símbolo" />
        <div className="ax-splash-title">Ilê Axé Babá Obá Igbô</div>
      </div>
    </div>
  )
}
