import StatusBadge,{when} from './StatusBadge.jsx'
const TONE={critical:'crit',warning:'warn',info:'info'}
export default function AlertCard({a}){return <li className={`rounded-lg border-l-4 bg-white p-3 shadow-sm ${a.severity==='critical'?'border-red-500':a.severity==='warning'?'border-amber-400':'border-sky-400'}`}>
 <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-medium">{a.title}</span>
 <span className="flex gap-2"><StatusBadge tone={TONE[a.severity]}>{a.severity}</StatusBadge><StatusBadge tone={a.status==='active'?'warn':'off'}>{a.status}</StatusBadge></span></div>
 <p className="mt-1 text-sm text-slate-600">{a.desc}</p><p className="mt-1 text-xs text-slate-400">{when(a.ts)} · {a.live?'live threshold alert':'sample alert'}</p></li>}
