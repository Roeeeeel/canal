import {ResponsiveContainer,LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ReferenceLine} from 'recharts'
import {Card,Sim} from './StatusBadge.jsx'
export default function SensorChart({title,data,dataKey,unit,color='#14a3a8',domain,live,limit,db}){
 return <Card title={`${title} (${unit})`} right={live?<span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-800">LIVE</span>:db?<span className="rounded bg-sky-100 px-1.5 py-0.5 text-xs font-medium text-sky-800">DATABASE</span>:<Sim/>}>{data.length?<div className="h-56"><ResponsiveContainer>
 <LineChart data={data} margin={{left:-12,right:8,top:4}}><CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3"/>
 <XAxis dataKey="label" tick={{fontSize:11}} minTickGap={50}/><YAxis tick={{fontSize:11}} domain={domain}/>
 <Tooltip formatter={v=>[`${v} ${unit}`,title]}/>
 {limit!=null&&<ReferenceLine y={limit} stroke="#dc2626" strokeDasharray="4 4" label={{value:`${limit} ${unit} capacity`,fontSize:10,fill:'#dc2626',position:'insideTopRight'}}/>}
 <Line type="monotone" dataKey={dataKey} stroke={color} dot={false} strokeWidth={2} connectNulls isAnimationActive={!live}/></LineChart></ResponsiveContainer></div>
 :<p className="py-10 text-center text-sm text-slate-500">No records in this range.</p>}</Card>}
