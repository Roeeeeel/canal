import {useEffect,useState} from 'react'
import {Menu,Usb,Wifi,Moon,Sun} from 'lucide-react'
import {useTheme,toggleTheme} from '../services/theme.js'
import StatusBadge from './StatusBadge.jsx'
import MqttDialog from './MqttDialog.jsx'
import {useLive,connect,disconnect,supported} from '../services/serialService.js'
import {disconnectMqtt} from '../services/mqttService.js'
export default function Header({onMenu}){const[now,setNow]=useState(new Date()),[dlg,setDlg]=useState(false),L=useLive(),th=useTheme()
 useEffect(()=>{const i=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(i)},[])
 const btn='flex items-center gap-1.5 rounded-lg px-3 py-1 text-sm font-medium text-white disabled:bg-slate-300 '
 const src=[L.usb&&'USB',L.mqtt&&'MQTT'].filter(Boolean).join(' + ')
 return <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 bg-white px-4 py-3">
 <button className="md:hidden" aria-label="Open navigation" onClick={onMenu}><Menu/></button>
 <div><h1 className="font-bold text-navy-800">C.A.N.A.L. <span className="font-normal text-slate-500">· CANAL-001</span></h1>
 <p className="hidden text-xs text-slate-500 sm:block">Curb Inlet Automated Network for Adaptive Litter-Lifting</p></div>
 <div className="ml-auto flex flex-wrap items-center gap-2">
 <StatusBadge tone={L.connected?'ok':'warn'}>{L.connected?`LIVE: ${src} + DEMO`:'DEMO MODE'}</StatusBadge>
 {L.mqtt&&L.deviceOnline!=null&&<StatusBadge tone={L.deviceOnline?'ok':'crit'}>ESP32 {L.deviceOnline?'online':'offline'}</StatusBadge>}
 <button onClick={L.mqtt?disconnectMqtt:()=>setDlg(true)} className={btn+'bg-canal-teal'}><Wifi size={15}/>{L.mqtt?'Disconnect MQTT':'Connect MQTT'}</button>
 <button onClick={L.usb?disconnect:connect} disabled={!supported()} className={btn+'bg-canal-green'}><Usb size={15}/>{L.usb?'Disconnect USB':'Connect USB'}</button>
 {!supported()&&<span className="text-xs text-red-600">USB needs Chrome/Edge</span>}
 {(L.usbError||L.mqttError)&&<span className="text-xs text-red-600">{L.usbError||`MQTT: ${L.mqttError}`}</span>}
 <button onClick={toggleTheme} aria-label="Toggle dark mode" className="rounded-lg border border-slate-300 p-1.5 text-slate-600">{th==='dark'?<Sun size={16}/>:<Moon size={16}/>}</button><span className="text-sm tabular-nums text-slate-600">{now.toLocaleString()}</span></div>
 {dlg&&<MqttDialog onClose={()=>setDlg(false)}/>}</header>}
