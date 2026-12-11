import {useEffect,useState} from 'react'
import {Play,Pause,RotateCcw} from 'lucide-react'
import {useData} from '../services/useData.js';import {getStates} from '../services/dataService.js'
import MechanismVisualizer from '../components/MechanismVisualizer.jsx';import StatusBadge,{Card,Gate} from '../components/StatusBadge.jsx'
export default function Mechanism(){const r=useData(getStates);return <Gate r={r}>{d=><Demo {...d}/>}</Gate>}
function Demo({states,sequence}){const[i,setI]=useState(0),[run,setRun]=useState(false),[manual,setManual]=useState(null)
 const byId=Object.fromEntries(states.map(s=>[s.id,s])),cur=manual||sequence[i],st=byId[cur]
 useEffect(()=>{if(!run||manual)return;const t=setTimeout(()=>setI(x=>(x+1)%sequence.length),st.ms);return()=>clearTimeout(t)},[run,i,manual]) // eslint-disable-line
 const btn='flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium'
 return <><div><h2 className="text-xl font-semibold">Mechanism monitoring</h2><p className="text-sm text-slate-500">Proposed demonstration sequence. Animation is illustrative and does not represent verified physical performance or timing.</p></div>
 <div className="grid gap-4 lg:grid-cols-3"><Card className="lg:col-span-2" title="Collector visualization" right={<StatusBadge tone={cur==='fault'?'crit':'ok'}>{st.label}</StatusBadge>}><MechanismVisualizer state={cur}/>
 <div className="mt-3 flex flex-wrap gap-2"><button className={`${btn} bg-canal-green text-white`} onClick={()=>{setManual(null);setRun(true)}}><Play size={15}/>Start</button>
 <button className={`${btn} bg-slate-200`} onClick={()=>setRun(false)}><Pause size={15}/>Pause</button>
 <button className={`${btn} bg-slate-200`} onClick={()=>{setRun(false);setManual(null);setI(0)}}><RotateCcw size={15}/>Reset</button></div>
 <div className="mt-3 h-2 rounded bg-slate-200"><div className="h-2 rounded bg-canal-teal transition-all" style={{width:`${(manual?0:i/(sequence.length-1))*100}%`}}/></div>
 <p className="mt-1 text-xs text-slate-500">{manual?'Previewing a selected state':`Sequence step ${i+1} of ${sequence.length}${run?'':' (paused)'}`}</p></Card>
 <Card title="Operating states"><p className="mb-2 text-xs text-slate-500">Select a state to preview it (pauses the sequence).</p><div className="flex flex-wrap gap-1.5">{states.map(s=>
 <button key={s.id} onClick={()=>{setRun(false);setManual(s.id)}} className={`rounded-md border px-2 py-1 text-xs ${cur===s.id?'border-canal-teal bg-teal-50 font-semibold':'border-slate-200'}`}>{s.label}</button>)}</div></Card></div></>}
