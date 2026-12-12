// MQTT -> database bridge. Subscribes to <prefix>/telemetry and stores one reading every STORE_EVERY_SEC seconds.
import mqtt from 'mqtt'
const {MQTT_URL='mqtt://localhost:1883',MQTT_USER,MQTT_PASS,TOPIC_PREFIX='canal/001',DEVICE_ID='CANAL-001',SUPABASE_URL,SUPABASE_SECRET_KEY,STORE_EVERY_SEC='10'}=process.env
if(!SUPABASE_URL||!SUPABASE_SECRET_KEY){console.error('Set SUPABASE_URL and SUPABASE_SECRET_KEY in bridge/.env');process.exit(1)}
const headers={apikey:SUPABASE_SECRET_KEY,'Content-Type':'application/json',Prefer:'return=minimal'}
if(SUPABASE_SECRET_KEY.startsWith('eyJ'))headers.Authorization=`Bearer ${SUPABASE_SECRET_KEY}` // legacy JWT keys only
let last=0,stored=0
const client=mqtt.connect(MQTT_URL,{username:MQTT_USER||undefined,password:MQTT_PASS||undefined,clientId:'canal-bridge-'+Math.random().toString(16).slice(2,8),reconnectPeriod:4000})
client.on('connect',()=>{console.log(`[mqtt] connected to ${MQTT_URL}, waiting for ${TOPIC_PREFIX}/telemetry`);client.subscribe(`${TOPIC_PREFIX}/telemetry`)})
client.on('error',e=>console.error('[mqtt]',e.message))
client.on('message',async(_topic,buf)=>{
 const now=Date.now();if(now-last<Number(STORE_EVERY_SEC)*1000)return
 let j;try{j=JSON.parse(buf.toString())}catch{return console.warn('[bridge] ignored a non-JSON message')}
 last=now
 const row={device_id:DEVICE_ID,water_cm:j.water_cm??null,weight_kg:j.weight_kg??null,upper:!!j.upper,lower:!!j.lower,source:'mqtt'}
 try{const r=await fetch(`${SUPABASE_URL}/rest/v1/readings`,{method:'POST',headers,body:JSON.stringify(row)})
  if(!r.ok)console.error('[db] insert failed',r.status,await r.text())
  else{stored++;if(stored%6===1)console.log(`[db] stored ${stored} readings (latest water=${row.water_cm} cm, weight=${row.weight_kg} kg)`)}}
 catch(e){console.error('[db]',e.message)}})
