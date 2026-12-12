import {useLive} from '../services/liveStore.js'
const T={ok:'bg-emerald-100 text-emerald-800',warn:'bg-amber-100 text-amber-800',crit:'bg-red-100 text-red-800',off:'bg-slate-200 text-slate-600',info:'bg-sky-100 text-sky-800'}
export default function StatusBadge({tone='off',children}){return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${T[tone]}`}><span className="h-1.5 w-1.5 rounded-full bg-current"/>{children}</span>}
export const Card=({title,right,children,className=''})=><section className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}>{(title||right)&&<div className="mb-3 flex items-center justify-between gap-2"><h2 className="font-semibold text-navy-800">{title}</h2>{right}</div>}{children}</section>
// Shown only while live data is connected, to mark what is still simulated. The banner covers the all-demo case.
export function Sim(){const L=useLive();return L.connected?<span title="Simulated readings, not from hardware" className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-800">DEMO DATA</span>:null}
export function Gate({r,children}){if(r.error)return <p className="rounded-lg bg-red-50 p-4 text-red-700">Could not load data. Reload the page to try again.</p>
 if(!r.data)return <p className="p-4 text-slate-500">Loading simulated data…</p>;return children(r.data)}
export const when=t=>new Date(t).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})
export const DemoTag=()=><span title="Simulated data" className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-800">DEMO DATA</span>
