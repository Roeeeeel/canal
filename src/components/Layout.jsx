import {Suspense,useEffect,useState} from 'react'
import {NavLink,Outlet} from 'react-router-dom'
import {LayoutDashboard,Activity,Cog,Bell,BarChart3,Cpu,Settings,Info,X} from 'lucide-react'
import Header from './Header.jsx';import Logo from './Logo.jsx';import DataHealth from './DataHealth.jsx'
import {useLive} from '../services/liveStore.js';import {useSettings} from '../services/settings.js';import {evaluate,useAlertList} from '../services/alertEngine.js'
const NAV=[['/',LayoutDashboard,'Dashboard'],['/monitoring',Activity,'Live Monitoring'],['/mechanism',Cog,'Mechanism'],['/alerts',Bell,'Alerts'],['/analytics',BarChart3,'Analytics'],['/device',Cpu,'Device Info'],['/settings',Settings,'Settings'],['/about',Info,'About']]
function AlertEngine(){const L=useLive(),S=useSettings();useEffect(()=>{evaluate(L,S);const i=setInterval(()=>evaluate(L,S),1000);return()=>clearInterval(i)},[L,S]);return null}
export default function Layout(){const[open,setOpen]=useState(false),act=useAlertList().filter(a=>a.status==='active'),crit=act.some(a=>a.severity==='critical')
 return <div className="min-h-screen md:pl-56"><AlertEngine/>
 <aside className={`fixed inset-y-0 left-0 z-20 w-56 bg-navy-900 p-4 text-white transition-transform md:translate-x-0 ${open?'':'-translate-x-full'}`}>
 <div className="mb-6 flex items-center justify-between"><div className="flex items-center gap-2"><Logo/><div><p className="text-lg font-bold tracking-wide">C.A.N.A.L.</p><p className="text-xs text-teal-300">Stage 1 · Prototype</p></div></div>
 <button className="md:hidden" aria-label="Close navigation" onClick={()=>setOpen(false)}><X size={18}/></button></div>
 <nav className="space-y-1">{NAV.map(([to,Icon,l])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}
 className={({isActive})=>`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive?'bg-canal-green text-white':'text-slate-300 hover:bg-navy-700'}`}><Icon size={17}/>{l}
 {to==='/alerts'&&act.length>0&&<span className="ml-auto rounded-full bg-red-600 px-1.5 text-xs text-white">{act.length}</span>}</NavLink>)}</nav></aside>
 {open&&<div className="fixed inset-0 z-10 bg-black/40 md:hidden" onClick={()=>setOpen(false)}/>}
 <Header onMenu={()=>setOpen(true)}/><main className="space-y-4 p-4"><DataHealth/>
 {act.length>0&&<div role="alert" className={`rounded-lg px-4 py-2 text-sm ${crit?'bg-red-100 text-red-800':'bg-amber-100 text-amber-800'}`}><b>Live alert:</b> {act.map(a=>a.title).join(' · ')}</div>}
 <Suspense fallback={<p className="p-4 text-slate-500">Loading…</p>}><Outlet/></Suspense></main></div>}
