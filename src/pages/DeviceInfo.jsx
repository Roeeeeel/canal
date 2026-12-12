import {useData} from '../services/useData.js';import {getDevices} from '../services/dataService.js'
import StatusBadge,{Card,Gate} from '../components/StatusBadge.jsx'
export default function DeviceInfo(){const r=useData(getDevices)
 return <Gate r={r}>{d=><><div><h2 className="text-xl font-semibold">Device information</h2><p className="text-sm text-slate-500">Parts from the current schematic. Available = ready for testing, Planned = not yet integrated. Ratings appear only where the schematic labels them.</p></div>
 {[...new Set(d.map(x=>x.group))].map(g=><Card key={g} title={g}><div className="grid gap-3 md:grid-cols-2">{d.filter(x=>x.group===g).map(x=><div key={x.name} className="rounded-lg border border-slate-200 p-3">
 <div className="flex justify-between gap-2"><p className="font-medium">{x.name}</p><StatusBadge tone={x.status==='Simulated'?'info':x.status==='Available'?'ok':'off'}>{x.status}</StatusBadge></div>
 <p className="mt-1 text-sm text-slate-600">{x.fn}</p><p className="mt-1 text-xs text-slate-500">Role: {x.role}</p></div>)}</div></Card>)}</>}</Gate>}
