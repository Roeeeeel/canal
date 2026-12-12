import {useSettings} from '../services/settings.js';import {Droplets,Weight,BatteryMedium,Zap} from 'lucide-react'
import {useLive} from '../services/serialService.js';import {useData} from '../services/useData.js';import {getSnapshot} from '../services/dataService.js'
import SensorCard from '../components/SensorCard.jsx';import StatusBadge,{Card,Gate,Sim,when} from '../components/StatusBadge.jsx'
export default function Dashboard(){const r=useData(getSnapshot),L=useLive(),S=useSettings(),lv=L.connected&&L.last&&L.last.water!=null?L.last:null,lw=L.connected&&L.last&&L.last.weight!=null?L.last:null
 return <Gate r={r}>{s=>{const l=s.latest,p=s.prev,c=s.cycles,dw=lw?lw.weight:l.weight
 return <><div className="flex items-center gap-2"><h2 className="text-xl font-semibold">Overview</h2><Sim/></div>
 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
 <SensorCard name={lv?'Water level (LIVE)':'Water level'} value={lv?lv.water:l.water} unit="cm" icon={Droplets} delta={lv?undefined:l.water-p.water} tone={(lv?lv.water:l.water)>S.waterHigh?'warn':'ok'} label={lv?'Live ultrasonic':(l.water>S.waterHigh?'High':'Normal')}/>
 <SensorCard name={lw?'Debris weight (LIVE)':'Debris weight'} value={dw.toFixed(2)} unit={'/ '+S.weightMax+' kg'} icon={Weight} delta={lw?undefined:l.weight-p.weight} tone={dw>S.weightMax?'crit':dw>=S.weightWarn?'warn':'ok'} label={dw>S.weightMax?'Overload':dw>=S.weightWarn?'Near capacity':lw?'Live load cell':'Normal'}/>
 <SensorCard name="Battery" value={l.battery} unit="%" icon={BatteryMedium} delta={l.battery-p.battery} tone={l.battery<30?'warn':'ok'} label={l.battery<30?'Low':'Normal'}/>
 <SensorCard name="Motor current" value={l.current} unit="A" icon={Zap} delta={l.current-p.current} tone={l.current>1.5?'warn':'ok'} label={l.current>1.5?'Elevated':'Normal'}/></div>
 <div className="grid gap-4 lg:grid-cols-3">
 <Card title="System status"><dl className="space-y-2 text-sm">{[['Mode',s.mode],['Mechanism state',s.mechState],['Wi-Fi',s.wifi],['Fault status',s.fault],['Last updated',when(s.updated)]].map(([k,v])=><div key={k} className="flex justify-between"><dt className="text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></Card>
 <Card title="Mechanism summary"><p className="text-sm text-slate-600">A linear actuator lifts and shakes the collector; a servo opens the hinged back to release debris into the storage bin, then the collector returns to its normal position.</p>
 <div className="mt-3 flex items-center gap-2"><StatusBadge tone="ok">{s.mechState}</StatusBadge><span className="text-xs text-slate-400">simulated</span></div></Card>
 <Card title="Cycle summary" right={<Sim/>}><div className="grid grid-cols-3 text-center">{[['Total',c.total],['Successful',c.success],['Failed',c.failed]].map(([k,v])=><div key={k}><p className="text-2xl font-semibold">{v}</p><p className="text-xs text-slate-500">{k}</p></div>)}</div></Card></div>
 <Card title="Recent activities" right={<Sim/>}><ul className="divide-y divide-slate-100 text-sm">{s.events.map(e=><li key={e.id} className="flex justify-between py-2"><span>{e.text}</span><span className="text-slate-400">{when(e.ts)}</span></li>)}</ul></Card></>}}</Gate>}
