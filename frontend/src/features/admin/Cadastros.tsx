import { useState } from 'react'

export default function Cadastros(){
  const [nomeCompleto,setNome]=useState('')
  const [dataEntrada,setData]=useState('')
  const [cargo,setCargo]=useState('ABIA')
  const [valorMensalidade,setValor]=useState('0')
  const [status,setStatus]=useState('ATIVO')
  const [msg,setMsg]=useState('')
  async function submit(e:React.FormEvent){
    e.preventDefault()
    setMsg('')
    const res = await fetch('http://localhost:4000/api/members',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nomeCompleto,dataEntrada,cargo,status,valorMensalidade})})
    if(!res.ok){ setMsg('Erro ao cadastrar'); return }
    setMsg('Cadastrado com sucesso')
    setNome('');setData('');setValor('0')
  }
  return (
    <section className="ax-card" style={{maxWidth:640,margin:'0 auto'}}>
      <h2 className="ax-section-title">Cadastros</h2>
      <form onSubmit={submit} style={{display:'grid',gap:12}}>
        <label>Nome completo<input value={nomeCompleto} onChange={e=>setNome(e.target.value)} required/></label>
        <label>Data de entrada<input type="date" value={dataEntrada} onChange={e=>setData(e.target.value)} required/></label>
        <label>Cargo<select value={cargo} onChange={e=>setCargo(e.target.value)}><option>ABIA</option><option>IAO</option><option>OGA</option><option>OUTRO</option></select></label>
        <label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option>ATIVO</option><option>AFASTADO</option></select></label>
        <label>Mensalidade<input type="number" step="0.01" value={valorMensalidade} onChange={e=>setValor(e.target.value)}/></label>
        {msg && <div>{msg}</div>}
        <button type="submit">Salvar</button>
      </form>
    </section>
  )
}
