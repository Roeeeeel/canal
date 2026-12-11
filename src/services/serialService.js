// USB fallback: reads JSON lines from the ESP32 over Web Serial (Chrome/Edge).
import {patch,push,useLive} from './liveStore.js'
export {useLive}
let port,reader,pipe
export const supported=()=>typeof navigator!=='undefined'&&'serial' in navigator
const parse=l=>{try{push('usb',JSON.parse(l.trim()))}catch{/* partial line */}}
export async function connect(){
 try{port=await navigator.serial.requestPort();await port.open({baudRate:115200})
  const dec=new TextDecoderStream();pipe=port.readable.pipeTo(dec.writable).catch(()=>{});reader=dec.readable.getReader()
  patch({usb:true,usbError:null});let buf=''
  for(;;){const{value,done}=await reader.read();if(done)break;buf+=value;const p=buf.split('\n');buf=p.pop();p.forEach(parse)}
 }catch(e){if(e.name!=='NotFoundError')patch({usbError:'Could not open the port. Close the Arduino Serial Monitor or other programs using it.'})}
 patch({usb:false})}
export async function disconnect(){try{await reader?.cancel();await pipe;await port?.close()}catch{}patch({usb:false})}
