export function IconLeaf(props:{size?:number,className?:string}){
  const s=props.size||20
  return(<svg width={s} height={s} viewBox="0 0 24 24" className={props.className} xmlns="http://www.w3.org/200/svg"><path d="M5 19c7-1 9-6 14-12-1 6-4 11-11 12-2 0-3-1-3-2 0-2 2-4 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>)
}
export function IconBeads(props:{size?:number,className?:string}){
  const s=props.size||20
  return(<svg width={s} height={s} viewBox="0 0 24 24" className={props.className} xmlns="http://www.w3.org/200/svg"><circle cx="6" cy="12" r="3" stroke="currentColor" fill="none" strokeWidth="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" fill="none" strokeWidth="2"/><circle cx="18" cy="12" r="3" stroke="currentColor" fill="none" strokeWidth="2"/></svg>)
}
export function IconCoin(props:{size?:number,className?:string}){
  const s=props.size||20
  return(<svg width={s} height={s} viewBox="0 0 24 24" className={props.className} xmlns="http://www.w3.org/200/svg"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M9 13c1 1 5 1 6-1" stroke="currentColor" strokeWidth="2" fill="none"/></svg>)
}
