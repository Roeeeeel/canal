// Shared live-data store. USB serial and MQTT both push readings here; pages read via useLive().
import {useSyncExternalStore} from 'react'
let state={usb:false,mqtt:false,connected:false,usbError:null,mqttError:null,deviceOnline:null,last:null,history:[]}
const subs=new Set()
export function patch(p){const n={...state,...p};n.connected=n.usb||n.mqtt;state=n;subs.forEach(f=>f())}
export function push(source,j){const t=Date.now()
 const pt={ts:t,label:new Date(t).toLocaleTimeString(),water:j.water_cm??null,weight:j.weight_kg??null,upper:!!j.upper,lower:!!j.lower,source,raw:JSON.stringify(j)}
 patch({last:pt,history:[...state.history,pt].slice(-120)})}
export const useLive=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>state)
