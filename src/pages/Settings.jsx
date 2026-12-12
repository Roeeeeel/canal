import {useState} from 'react'
import {useSettings,saveSettings,resetSettings,DEFAULTS} from '../services/settings.js'
import {Card} from '../components/StatusBadge.jsx'
const F=[['waterHigh','High water level threshold','cm'],['weightWarn','Debris weight warning level','kg'],['weightMax','Load cell capacity (overload above)','kg'],['staleSec','Mark data stale after','s']]
export default function Settings(){const S=useSettings(),[d,setD]=useState({...S}),[msg,setMsg]=useState('')
 const save=()=>{const n=Object.fromEntries(F.map(([k])=>[k,Number(d[k])]))
  if(F.some(([k])=>!(n[k]>0)))return setMsg('All values must be numbers greater than 0.')
  if(n.weightWarn>n.weightMax)return setMsg('The warning level cannot be higher than the capacity.')
  saveSettings(n);setMsg('Saved in this browser.')}
 return <><div><h2 className="text-xl font-semibold">Settings</h2><p className="text-sm text-slate-500">Thresholds used for live alerts, gauges and the data-health strip. Stored in this browser only.</p></div>
 <Card title="Thresholds"><div className="grid gap-3 sm:grid-cols-2">{F.map(([k,l,u])=><label key={k} className="block text-sm">{l} ({u})
 <input type="number" step="any" min="0" value={d[k]} onChange={e=>setD({...d,[k]:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1.5"/></label>)}</div>
 <div className="mt-4 flex flex-wrap items-center gap-2"><button onClick={save} className="rounded-lg bg-canal-green px-3 py-1.5 text-sm font-medium text-white">Save</button>
 <button onClick={()=>{resetSettings();setD({...DEFAULTS});setMsg('Defaults restored.')}} className="rounded-lg bg-slate-200 px-3 py-1.5 text-sm">Reset to defaults</button><span className="text-sm text-slate-600" role="status">{msg}</span></div></Card>
 <p className="text-xs text-slate-500">Sensor mounting height and load-cell calibration are set in the ESP32 sketch, not here.</p></>}
