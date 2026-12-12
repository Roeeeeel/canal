import StatusBadge,{Card} from './StatusBadge.jsx'
import {TrendingUp,TrendingDown} from 'lucide-react'
const Spark=({d})=>{if(!d||d.length<2)return null;const mn=Math.min(...d),mx=Math.max(...d),r=mx-mn||1
 return <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="mt-2 h-7 w-full" aria-hidden="true"><polyline points={d.map((v,i)=>`${i/(d.length-1)*100},${26-(v-mn)/r*24}`).join(' ')} fill="none" stroke="#14a3a8" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/></svg>}
export default function SensorCard({name,value,unit,tone='ok',label='Normal',delta,icon:Icon,spark}){
 return <Card><div className="flex items-start justify-between"><p className="text-sm text-slate-500">{name}</p>{Icon&&<Icon size={18} className="text-canal-teal"/>}</div>
 <p className="mt-1 text-3xl font-semibold text-navy-800">{value}<span className="ml-1 text-base font-normal text-slate-500">{unit}</span></p><Spark d={spark}/>
 <div className="mt-2 flex items-center justify-between"><StatusBadge tone={tone}>{label}</StatusBadge>
 {delta!=null&&<span className="flex items-center gap-1 text-xs text-slate-500">{delta>=0?<TrendingUp size={14}/>:<TrendingDown size={14}/>}{delta>=0?'+':''}{delta.toFixed(1)}</span>}</div></Card>}
