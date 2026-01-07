export function getToken(){
  return localStorage.getItem('token')||''
}

export async function api(path:string, init?:RequestInit){
  const headers = new Headers(init?.headers||{})
  if(getToken()) headers.set('Authorization', `Bearer ${getToken()}`)
  headers.set('Content-Type','application/json')
  const res = await fetch(`http://localhost:4000${path}`, { ...init, headers })
  if(!res.ok) throw new Error(await res.text())
  return res.json()
}
