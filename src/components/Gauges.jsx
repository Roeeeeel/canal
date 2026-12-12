export function TankGauge({value,max,limit,unit}){const clamp=v=>Math.min(100,Math.max(0,v/max*100)),pct=clamp(value),hi=value>limit,H=134,ly=142-H*clamp(limit)/100
 return <div className="flex items-center gap-5"><svg viewBox="0 0 80 150" className="h-36" role="img" aria-label={`Water level ${value} ${unit}, threshold ${limit} ${unit}`}>
 <rect x="10" y="5" width="60" height="140" rx="6" fill="none" stroke="#94a3b8" strokeWidth="3"/>
 <rect x="13" y={142-H*pct/100} width="54" height={H*pct/100} rx="3" fill={hi?'#f59e0b':'#14a3a8'} opacity=".85" style={{transition:'all .6s'}}/>
 <line x1="6" x2="74" y1={ly} y2={ly} stroke="#dc2626" strokeDasharray="4 3" strokeWidth="2"/></svg>
 <div><p className="text-3xl font-semibold">{Number(value).toFixed(1)}<span className="ml-1 text-base font-normal text-slate-500">{unit}</span></p>
 <p className={`text-sm ${hi?'font-medium text-amber-600':'text-slate-500'}`}>{hi?'Above threshold':'Below threshold'} ({limit} {unit}, red line)</p><p className="text-xs text-slate-400">Gauge scale 0 to {max} {unit}</p></div></div>}
export function CapacityBar({value,max,warn,unit}){const pct=Math.min(100,Math.max(0,value/max*100)),over=value>max,near=value>=warn,col=over?'#dc2626':near?'#f59e0b':'#0f6b4f'
 return <div><p className="text-3xl font-semibold">{Number(value).toFixed(2)}<span className="ml-1 text-base font-normal text-slate-500">/ {max} {unit}</span></p>
 <div className="relative mt-3 h-4 rounded-full bg-slate-200" role="img" aria-label={`${pct.toFixed(0)} percent of capacity`}>
 <div className="h-4 rounded-full" style={{width:`${pct}%`,background:col,transition:'width .6s'}}/><div className="absolute top-[-3px] h-[22px] w-0.5 bg-red-500" style={{left:`${warn/max*100}%`}}/></div>
 <p className={`mt-2 text-sm ${over?'font-medium text-red-600':near?'font-medium text-amber-600':'text-slate-500'}`}>{over?'Overload':near?'Near capacity':'Normal'}: {pct.toFixed(0)}% of capacity (marker at {warn} {unit})</p></div>}
