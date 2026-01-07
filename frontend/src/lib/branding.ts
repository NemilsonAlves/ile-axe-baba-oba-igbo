export type Branding = { logo?: string; watermark?: string; wmOpacity?: number; wmScale?: number; loginHero?: string }
export function getBranding(): Branding {
  try{ return JSON.parse(localStorage.getItem('branding')||'{}') }catch{ return {} }
}
export function setBranding(next: Branding){
  localStorage.setItem('branding', JSON.stringify(next))
}
export function setLogo(dataUrl: string){
  const cur = getBranding(); cur.logo = dataUrl; setBranding(cur)
}
export function setWatermark(dataUrl: string){
  const cur = getBranding(); cur.watermark = dataUrl; setBranding(cur)
}
export function setWatermarkOpacity(op:number){
  const cur = getBranding(); cur.wmOpacity = op; setBranding(cur)
}
export function setWatermarkScale(sc:number){
  const cur = getBranding(); cur.wmScale = sc; setBranding(cur)
}
export function setLoginHero(dataUrl: string){
  const cur = getBranding(); cur.loginHero = dataUrl; setBranding(cur)
}
