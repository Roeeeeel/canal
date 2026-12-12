import {useLive} from '../services/serialService.js';import {useData} from '../services/useData.js';import {getSeries,getSnapshot} from '../services/dataService.js'
import {useSettings} from '../services/settings.js'
import SensorChart from '../components/SensorChart.jsx';import StatusBadge,{Card,Gate,Sim,when} from '../components/StatusBadge.jsx'
const t=(name,tone,text)=>({name,tone,text}),sw=(n,v,live)=>t(live?`${n} (LIVE)`:n,v?'ok':'off',v?'Pressed':'Open')
export default function Monitoring(){const L=useLive(),S=useSettings(),lv=L.connected&&L.last,r=useData(async()=>({series:await getSeries(1),snap:await getSnapshot()}))
 return <Gate r={r}>{({series,snap:s})=>{const kg=lv&&lv.weight!=null?lv.weight:null
  const tiles=[sw('Upper limit switch',lv?lv.upper:s.limits.upper,!!lv),sw('Lower limit switch',lv?lv.lower:s.limits.lower,!!lv),
   t('Water flow',s.flow?'ok':'off',s.flow?'Flow detected':'No flow'),t('Debris detection',s.debris?'ok':'off',s.debris?'Debris detected':'Clear'),
   lv?t('Ultrasonic (LIVE)',lv.water!=null?'ok':'crit',lv.water!=null?`${lv.water} cm`:'No echo'):t('Ultrasonic','off','Simulated'),
   kg!=null?t(`Load cell ${S.weightMax} kg (LIVE)`,kg>S.weightMax?'crit':kg>=S.weightWarn?'warn':'ok',kg>S.weightMax?`${kg.toFixed(2)} kg OVERLOAD`:`${kg.toFixed(2)} kg`):t(`Load cell ${S.weightMax} kg`,'off',lv?'No reading':'Simulated')]
  return <><div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-semibold">Live monitoring</h2>{lv?<span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-800">LIVE + DEMO</span>:<Sim/>}<span className="text-sm text-slate-500">Last update {when(s.updated)}</span></div>
  <Card title="Sensor status" right={lv?<span className="text-xs text-emerald-700">Live items updated by ESP32</span>:<Sim/>}><div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{tiles.map(x=>
   <div key={x.name} className="rounded-lg border border-slate-200 p-3"><p className="text-sm text-slate-500">{x.name}</p><StatusBadge tone={x.tone}>{x.text}</StatusBadge></div>)}</div></Card>
  <div className="grid gap-4 lg:grid-cols-2">
  {lv&&<SensorChart live title="Live water level (ESP32 ultrasonic)" unit="cm" data={L.history} dataKey="water" color="#0f6b4f"/>}
  {kg!=null&&<SensorChart live title="Live debris weight (5 kg load cell)" unit="kg" data={L.history} dataKey="weight" color="#8b6b3d" domain={[0,S.weightMax+0.5]} limit={S.weightMax}/>}
  <SensorChart title="Water level" unit="cm" data={series} dataKey="water"/><SensorChart title="Debris weight" unit="kg" data={series} dataKey="weight" color="#8b6b3d" domain={[0,S.weightMax+0.5]} limit={S.weightMax}/>
  <SensorChart title="Battery level" unit="%" data={series} dataKey="battery" color="#0f6b4f" domain={[0,100]}/><SensorChart title="Motor current" unit="A" data={series} dataKey="current" color="#5b7fa6"/></div></>}}</Gate>}
