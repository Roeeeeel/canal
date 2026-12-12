import {useState} from 'react'
import {Download} from 'lucide-react'
import {useSettings} from '../services/settings.js'
import {useData} from '../services/useData.js';import {getSeries,getCycles,getEvents} from '../services/dataService.js'
import SensorChart from '../components/SensorChart.jsx';import {Card,Gate,Sim,when} from '../components/StatusBadge.jsx'
export default function Analytics(){const[days,setDays]=useState(7),S=useSettings()
 const r=useData(async()=>({series:await getSeries(days),c:await getCycles(),ev:await getEvents()}),[days])
 const exportCsv=rows=>{const h='timestamp,water_cm,debris_kg,battery_pct,motor_current_a,source\n',b=rows.map(x=>`${new Date(x.ts).toISOString()},${x.water},${x.weight},${x.battery},${x.current},SIMULATED`).join('\n')
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h+b],{type:'text/csv'}));a.download=`canal-001-demo-${days}d.csv`;a.click()}
 return <><div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-semibold">Analytics & history</h2><Sim/>
 <select value={days} onChange={e=>setDays(+e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm" aria-label="Date range">{[1,3,7].map(d=><option key={d} value={d}>Last {d} day{d>1?'s':''}</option>)}</select>
 {r.data&&<button onClick={()=>exportCsv(r.data.series)} className="ml-auto flex items-center gap-1.5 rounded-lg bg-canal-green px-3 py-1.5 text-sm font-medium text-white"><Download size={15}/>Export CSV</button>}</div>
 <Gate r={r}>{({series,c,ev})=><><div className="grid gap-4 lg:grid-cols-2"><SensorChart title="Water level" unit="cm" data={series} dataKey="water"/><SensorChart title="Debris weight" unit="kg" data={series} dataKey="weight" color="#8b6b3d" domain={[0,S.weightMax+0.5]} limit={S.weightMax}/>
 <SensorChart title="Battery performance" unit="%" data={series} dataKey="battery" color="#0f6b4f" domain={[0,100]}/><SensorChart title="Motor current" unit="A" data={series} dataKey="current" color="#5b7fa6"/></div>
 <div className="grid gap-4 lg:grid-cols-2"><Card title="Lifting cycle statistics" right={<Sim/>}><div className="grid grid-cols-4 text-center">{[['Total',c.total],['Successful',c.success],['Failed',c.failed],['Avg duration',`${c.avgSeconds}s`]].map(([k,v])=><div key={k}><p className="text-xl font-semibold">{v}</p><p className="text-xs text-slate-500">{k}</p></div>)}</div></Card>
 <Card title="System event history" right={<Sim/>}><ul className="divide-y divide-slate-100 text-sm">{ev.map(e=><li key={e.id} className="flex justify-between py-1.5"><span>{e.text}</span><span className="text-slate-400">{when(e.ts)}</span></li>)}</ul></Card></div></>}</Gate></>}
