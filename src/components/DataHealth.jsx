import {useEffect,useState} from 'react'
import StatusBadge from './StatusBadge.jsx'
import {useLive} from '../services/liveStore.js';import {useSettings} from '../services/settings.js'
export default function DataHealth(){const L=useLive(),S=useSettings(),[now,setNow]=useState(Date.now()),[raw,setRaw]=useState(false)
 useEffect(()=>{const i=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(i)},[])
 if(!L.connected)return <div className="flex flex-wrap items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900"><StatusBadge tone="warn">DEMO DATA</StatusBadge>All values are simulated. Use Connect USB or Connect MQTT in the header for live readings.</div>
 const x=L.last,age=x?(now-x.ts)/1000:null,stale=age==null||age>S.staleSec,rate=L.history.filter(h=>now-h.ts<10000).length/10
 const src=[L.usb&&'USB',L.mqtt&&'MQTT'].filter(Boolean).join(' + ')
 return <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"><div className="flex flex-wrap items-center gap-x-4 gap-y-1">
 <StatusBadge tone={stale?'warn':'ok'}>{stale?'STALE':'LIVE'}: {src}</StatusBadge>
 <span>Last reading: {x?`${age.toFixed(0)} s ago`:'waiting for first reading…'}</span><span>Rate: {rate.toFixed(1)}/s</span>
 {L.mqtt&&<span>ESP32: {L.deviceOnline==null?'unknown':L.deviceOnline?'online':'offline'}</span>}
 <button className="ml-auto text-xs text-canal-teal underline" onClick={()=>setRaw(!raw)}>{raw?'Hide':'Show'} raw data</button></div>
 {raw&&<pre className="mt-2 overflow-x-auto rounded bg-slate-900 p-2 text-xs text-green-300">{x?x.raw:'(no data yet)'}</pre>}</div>}
