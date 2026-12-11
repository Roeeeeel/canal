import {useState} from 'react'
import {connectMqtt} from '../services/mqttService.js'
const get=k=>{try{return sessionStorage.getItem('canal_'+k)||''}catch{return ''}}
const set=(k,v)=>{try{sessionStorage.setItem('canal_'+k,v)}catch{/* ignore */}}
export default function MqttDialog({onClose}){
 const[f,setF]=useState({url:get('url'),username:get('user'),password:get('pass'),base:get('base')||'canal/001'})
 const up=k=>e=>setF({...f,[k]:e.target.value}),inp='w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm'
 const go=()=>{set('url',f.url);set('user',f.username);set('pass',f.password);set('base',f.base);connectMqtt(f);onClose()}
 return <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4"><div className="w-full max-w-md space-y-3 rounded-xl bg-white p-5 shadow-xl">
 <h2 className="font-semibold text-navy-800">Connect to MQTT broker</h2>
 <label className="block text-sm">WebSocket URL<input className={inp} placeholder="wss://YOUR-HOST:8884/mqtt" value={f.url} onChange={up('url')}/></label>
 <label className="block text-sm">Username<input className={inp} value={f.username} onChange={up('username')}/></label>
 <label className="block text-sm">Password<input type="password" className={inp} value={f.password} onChange={up('password')}/></label>
 <label className="block text-sm">Topic prefix<input className={inp} value={f.base} onChange={up('base')}/></label>
 <p className="text-xs text-slate-500">Use wss:// for cloud brokers (ws:// works only for localhost). Use a subscribe-only credential if the broker has logins. Details are kept for this browser tab only (session storage), not in the site code.</p>
 <div className="flex justify-end gap-2"><button onClick={onClose} className="rounded-lg bg-slate-200 px-3 py-1.5 text-sm">Cancel</button>
 <button disabled={!/^(wss:\/\/|ws:\/\/(localhost|127\.0\.0\.1))/.test(f.url)} onClick={go} className="rounded-lg bg-canal-green px-3 py-1.5 text-sm font-medium text-white disabled:bg-slate-300">Connect</button></div></div></div>}
