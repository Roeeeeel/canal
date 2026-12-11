import React from 'react'
import {NavLink,Outlet} from 'react-router-dom'
import {LayoutDashboard,Activity,Cog,Bell,BarChart3,Cpu,X} from 'lucide-react'
import Header from './Header.jsx'
const navigation=[['/',LayoutDashboard,'Dashboard'],['/monitoring',Activity,'Live Monitoring'],['/mechanism',Cog,'Mechanism'],['/alerts',Bell,'Alerts'],['/analytics',BarChart3,'Analytics'],['/device',Cpu,'Device Info']]
export default class Layout extends React.Component{constructor(props){super(props);this.state={open:false};this.setOpen=this.setOpen.bind(this)}
setOpen(open){this.setState({open})}
render(){const open=this.state.open
 return <div className="min-h-screen md:pl-56">
 <aside className={`fixed inset-y-0 left-0 z-20 w-56 bg-navy-900 p-4 text-white transition-transform md:translate-x-0 ${open?'':'-translate-x-full'}`}>
 <div className="mb-6 flex items-center justify-between"><div><p className="text-lg font-bold tracking-wide">C.A.N.A.L.</p><p className="text-xs text-teal-300">Stage 1 · Demo prototype</p></div>
 <button className="md:hidden" aria-label="Close navigation" onClick={()=>this.setOpen(false)}><X size={18}/></button></div>
 <nav className="space-y-1">{navigation.map(([to,Icon,l])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>this.setOpen(false)}
 className={({isActive})=>`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive?'bg-canal-green text-white':'text-slate-300 hover:bg-navy-700'}`}><Icon size={17}/>{l}</NavLink>)}</nav></aside>
 {open&&<div className="fixed inset-0 z-10 bg-black/40 md:hidden" onClick={()=>this.setOpen(false)}/>}
 <Header onMenu={()=>this.setOpen(true)}/><main className="space-y-4 p-4"><Outlet/></main></div>}}
