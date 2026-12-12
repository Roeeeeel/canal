// Reads recorded history from the database (Supabase REST). Disabled until the two VITE_ variables are set.
const URL=import.meta.env.VITE_SUPABASE_URL,KEY=import.meta.env.VITE_SUPABASE_KEY
export const DB_ENABLED=!!(URL&&KEY)
const BUCKET={1:'10 minutes',3:'30 minutes',7:'1 hour'}
const headers=()=>{const h={apikey:KEY,'Content-Type':'application/json'};if(KEY.startsWith('eyJ'))h.Authorization=`Bearer ${KEY}`;return h}
const pad=n=>String(n).padStart(2,'0')
export async function getHistory(days){
 const res=await fetch(`${URL}/rest/v1/rpc/readings_bucketed`,{method:'POST',headers:headers(),
  body:JSON.stringify({p_device:'CANAL-001',p_from:new Date(Date.now()-days*864e5).toISOString(),p_bucket:BUCKET[days]||'1 hour'})})
 if(!res.ok)throw new Error(`Database error ${res.status}`)
 return (await res.json()).map(r=>{const d=new Date(r.bucket)
  return{ts:d.getTime(),label:`${d.getMonth()+1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`,water:r.water_cm,weight:r.weight_kg,battery:null,current:null}})}
