import {useEffect,useState} from 'react'
import {Menu,Usb} from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'
import {useLive,connect,disconnect,supported} from '../services/serialService.js'
export default function Header({onMenu}){const[now,setNow]=useState(new Date()),L=useLive();useEffect(()=>{const i=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(i)},[])
 return <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 bg-white px-4 py-3">
 <button className="md:hidden" aria-label="Open navigation" onClick={onMenu}><Menu/></button>
 <div><h1 className="font-bold text-navy-800">C.A.N.A.L. <span className="font-normal text-slate-500">· CANAL-001</span></h1>
 <p className="hidden text-xs text-slate-500 sm:block">Curb Inlet Automated Network for Adaptive Litter-Lifting</p></div>
 <div className="ml-auto flex flex-wrap items-center gap-2">
 <StatusBadge tone={L.connected?'ok':'warn'}>{L.connected?'LIVE: ESP32 (USB) + DEMO':'DEMO MODE'}</StatusBadge>
 <button onClick={L.connected?disconnect:connect} disabled={!supported()} className="flex items-center gap-1.5 rounded-lg bg-canal-green px-3 py-1 text-sm font-medium text-white disabled:bg-slate-300"><Usb size={15}/>{L.connected?'Disconnect':'Connect device'}</button>
 {!supported()&&<span className="text-xs text-red-600">Use Chrome or Edge (Brave: enable Web Serial in brave://flags)</span>}
 {L.error&&<span className="text-xs text-red-600">{L.error}</span>}
 <span className="text-sm tabular-nums text-slate-600">{now.toLocaleString()}</span></div></header>}
