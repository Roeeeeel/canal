// Stage 1 connection test: reads JSON lines from the ESP32 over USB (Web Serial, Chrome/Edge).
// Expected line: {"water_cm":12.4,"upper":0,"lower":1}  (upper/lower: 1 = switch pressed)
import {useSyncExternalStore} from 'react'
let port,reader,pipe,state={connected:false,error:null,last:null,history:[]}
const subs=new Set(),emit=p=>{state={...state,...p};subs.forEach(f=>f())}
export const supported=()=>typeof navigator!=='undefined'&&'serial' in navigator
export const useLive=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>state)
function parse(line){try{const j=JSON.parse(line.trim()),t=Date.now()
 const pt={ts:t,label:new Date(t).toLocaleTimeString(),water:j.water_cm??null,upper:!!j.upper,lower:!!j.lower}
 emit({last:pt,history:[...state.history,pt].slice(-120)})}catch{/* ignore partial lines */}}
export async function connect(){
 try{port=await navigator.serial.requestPort();await port.open({baudRate:115200})
  const dec=new TextDecoderStream();pipe=port.readable.pipeTo(dec.writable).catch(()=>{});reader=dec.readable.getReader()
  emit({connected:true,error:null,history:[],last:null});let buf=''
  for(;;){const{value,done}=await reader.read();if(done)break;buf+=value;const parts=buf.split('\n');buf=parts.pop();parts.forEach(parse)}
 }catch(e){if(e.name!=='NotFoundError')emit({error:'Could not open the port. Close the Arduino Serial Monitor or any other program using it, then try again.'})}
 emit({connected:false})}
export async function disconnect(){try{await reader?.cancel();await pipe;await port?.close()}catch{}emit({connected:false})}
