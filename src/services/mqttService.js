// MQTT over secure WebSocket (wss). Topics: <base>/telemetry, status, events, alerts.
import {patch,push} from './liveStore.js'
export const topics=(base='canal/001')=>({telemetry:`${base}/telemetry`,status:`${base}/status`,events:`${base}/events`,alerts:`${base}/alerts`})
let client
export async function connectMqtt({url,username,password,base}){
 disconnectMqtt();const t=topics(base||'canal/001');patch({mqttError:null})
 const {default:mqtt}=await import('mqtt') // loaded only when needed
 client=mqtt.connect(url,{username,password,reconnectPeriod:4000,connectTimeout:8000,clientId:'canal-web-'+Math.random().toString(16).slice(2,8)})
 client.on('connect',()=>{patch({mqtt:true,mqttError:null});client.subscribe([t.telemetry,t.status])})
 client.on('message',(topic,buf)=>{try{const j=JSON.parse(buf.toString());topic===t.telemetry?push('mqtt',j):topic===t.status&&patch({deviceOnline:!!j.online})}catch{/* ignore */}})
 client.on('error',e=>patch({mqttError:e?.message||'MQTT connection error'}))
 client.on('close',()=>patch({mqtt:false}))}
export function disconnectMqtt(){if(client){client.removeAllListeners();client.end(true);client=null}patch({mqtt:false,deviceOnline:null})}
