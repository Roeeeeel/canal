import {useData} from '../services/useData.js';import {getSeries,getSnapshot} from '../services/dataService.js'
import SensorChart from '../components/SensorChart.jsx';import StatusBadge,{Card,Gate,Sim,when} from '../components/StatusBadge.jsx'
export default function Monitoring(){const r=useData(async()=>({series:await getSeries(1),snap:await getSnapshot()}))
 return <Gate r={r}>{({series,snap:s})=><><div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-semibold">Live monitoring</h2><Sim/><span className="text-sm text-slate-500">Last update {when(s.updated)} · readings are simulated, last 24 h</span></div>
 <div className="grid gap-4 lg:grid-cols-2"><SensorChart title="Water level" unit="cm" data={series} dataKey="water"/><SensorChart title="Debris weight" unit="kg" data={series} dataKey="weight" color="#8b6b3d"/>
 <SensorChart title="Battery level" unit="%" data={series} dataKey="battery" color="#0f6b4f" domain={[0,100]}/><SensorChart title="Motor current" unit="A" data={series} dataKey="current" color="#5b7fa6"/></div>
 <Card title="Sensor status" right={<Sim/>}><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['Upper limit switch',s.limits.upper,'Pressed','Open'],['Lower limit switch',s.limits.lower,'Pressed','Open'],['Water flow',s.flow,'Flow detected','No flow'],['Debris detection',s.debris,'Debris detected','Clear']].map(([n,v,a,b])=>
 <div key={n} className="rounded-lg border border-slate-200 p-3"><p className="text-sm text-slate-500">{n}</p><StatusBadge tone={v?'ok':'off'}>{v?a:b}</StatusBadge></div>)}</div></Card></>}</Gate>}
