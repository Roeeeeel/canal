// Threshold alerts computed from LIVE readings only (not hardware fault detection). Session history, newest first.
import {useSyncExternalStore} from 'react'
let list=[];const subs=new Set()
export const useAlertList=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>list)
export function evaluate(L,S,now=Date.now()){
 const want={},add=(k,title,severity,desc)=>{want[k]={title,severity,desc}}
 if(L.connected&&L.last){const x=L.last,age=(now-x.ts)/1000
  if(age>S.staleSec)add('stale','No Data From ESP32','warning',`No reading for ${Math.round(age)} s.`)
  else{
   if(x.water==null)add('noecho','Ultrasonic: No Echo','warning','No echo received (check wiring or range).')
   else if(x.water>S.waterHigh)add('water','High Water Level','warning',`Live water level ${x.water} cm is above the ${S.waterHigh} cm threshold.`)
   if(x.weight!=null){if(x.weight>S.weightMax)add('overload','Load Cell Overload','critical',`Live weight ${x.weight.toFixed(2)} kg exceeds the ${S.weightMax} kg capacity.`)
    else if(x.weight>=S.weightWarn)add('heavy','Heavy Debris Load','warning',`Live weight ${x.weight.toFixed(2)} kg is near the ${S.weightMax} kg capacity.`)}
   if(x.upper&&x.lower)add('limits','Limit Switch Conflict','critical','Upper and lower limit switches are both pressed.')}}
 if(L.mqtt&&L.deviceOnline===false)add('offline','ESP32 Offline','warning','The device reported offline over MQTT.')
 const active=new Set(list.filter(a=>a.status==='active').map(a=>a.key));let changed=false
 let next=list.map(a=>{if(a.status==='active'&&!want[a.key]){changed=true;return{...a,status:'resolved'}}return a})
 for(const k in want)if(!active.has(k)){changed=true;next=[{id:`live-${k}-${now}`,key:k,live:true,status:'active',ts:now,...want[k]},...next]}
 if(changed){list=next.slice(0,60);subs.forEach(f=>f())}}
