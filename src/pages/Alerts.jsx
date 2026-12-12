import {useState} from 'react'
import {useAlertList} from '../services/alertEngine.js'
import {useData} from '../services/useData.js';import {getAlerts} from '../services/dataService.js'
import AlertCard from '../components/AlertCard.jsx';import {Gate,Sim} from '../components/StatusBadge.jsx'
const Sel=({v,set,opts})=><select value={v} onChange={e=>set(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm">{opts.map(o=><option key={o} value={o}>{o==='all'?'All':o}</option>)}</select>
export default function Alerts(){const r=useData(getAlerts),live=useAlertList(),[sev,setSev]=useState('all'),[stat,setStat]=useState('all')
 return <Gate r={r}>{base=>{const list=[...live,...base].filter(a=>(sev==='all'||a.severity===sev)&&(stat==='all'||a.status===stat))
 return <><div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-semibold">Alerts & notifications</h2><Sim/>
 <label className="flex items-center gap-1 text-sm">Severity <Sel v={sev} set={setSev} opts={['all','critical','warning','info']}/></label>
 <label className="flex items-center gap-1 text-sm">Status <Sel v={stat} set={setStat} opts={['all','active','resolved']}/></label></div>
 <p className="text-sm text-slate-500">Live threshold alerts come from real ESP32 readings; the rest are samples. Hardware fault detection is not implemented yet.</p>
 {list.length?<ul className="space-y-2">{list.map(a=><AlertCard key={a.id} a={a}/>)}</ul>:<p className="rounded-lg bg-white p-6 text-center text-slate-500">No alerts match these filters. Change the severity or status filter.</p>}</>}}</Gate>}
