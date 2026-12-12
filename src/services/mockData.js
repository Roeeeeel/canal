// SIMULATED DATA ONLY. Replace via dataService.js in Stage 2.
export const DEVICE_ID='CANAL-001'
const BASE=new Date('2026-12-08T09:00:00').getTime(), STEP=30*60000, N=336 // 7 days, 30-min samples
let seed=42;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
const fmt=t=>{const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
let w=0
export const SERIES=Array.from({length:N},(_,i)=>{const ts=BASE-(N-1-i)*STEP,h=new Date(ts).getHours()+new Date(ts).getMinutes()/60
 const rain=Math.max(0,Math.sin((i/48)*Math.PI*0.9+1))
 w+=rnd()*0.12*(1+rain);if(w>4.2)w=0.3
 return{ts,label:fmt(ts),water:+(6+rain*14+rnd()*2).toFixed(1),weight:+w.toFixed(2),
 battery:+(Math.min(100,Math.max(25,62+32*Math.sin(((h-8)/24)*2*Math.PI))+rnd()*2)).toFixed(0),
 current:+(0.35+(rnd()>0.93?1.6+rnd()*0.8:rnd()*0.15)).toFixed(2)}})
export const STATES=[
['initializing','Initializing',1500],['idle','Idle',1500],['monitoring','Active Monitoring',1800],['safety','Safety Check',1500],
['lifting','Lifting',2200],['shaking','Shaking',2600],['unloading','Unloading Position',1500],['gate_opening','Gate Opening',1500],
['discharging','Discharging',2200],['gate_closing','Gate Closing',1500],['returning','Returning',2200],['completed','Cycle Completed',1500],['fault','Fault',1500]
].map(([id,label,ms])=>({id,label,ms}))
export const SEQUENCE=['idle','monitoring','safety','lifting','shaking','unloading','gate_opening','discharging','gate_closing','returning','completed','monitoring']
export const SNAPSHOT={device:DEVICE_ID,mode:'Automatic (simulated)',mechState:'Active Monitoring',wifi:'Connected (simulated)',fault:'None',updated:BASE,
 limits:{upper:false,lower:true},flow:true,debris:false}
export const CYCLES={total:128,success:121,failed:7,avgSeconds:94}
export const ALERTS=[
['High Water Level','warning','active','Water level above the demo threshold of 18 cm.',20],
['Heavy Debris Load','warning','active','Simulated debris weight above 80% of the 5 kg load-cell capacity.',55],
['Low Battery','warning','resolved','Battery dropped below 30% overnight, recovered after solar charging.',600],
['Motor Overcurrent','critical','active','Actuator current spike above the demo limit during lifting.',130],
['Lifting Timeout','critical','resolved','Lift did not reach the upper limit within the demo time window.',1500],
['Upper Limit Switch Failure','critical','resolved','No upper limit signal after lift command (simulated).',2900],
['Lower Limit Switch Failure','critical','resolved','No lower limit signal after return (simulated).',4100],
['Wi-Fi Disconnection','info','resolved','Simulated link dropped for 3 minutes and reconnected.',800],
['System Fault','critical','resolved','Generic simulated fault; cycle aborted and system reset.',5200]
].map(([title,severity,status,desc,min],i)=>({id:i+1,title,severity,status,desc,ts:BASE-min*60000}))
export const EVENTS=[['System initialized',9000],['Water flow detected',480],['Active monitoring started',470],['Debris threshold reached',95],['Lifting cycle completed',60],['Warning detected: High Water Level',20]]
 .map(([text,s],i)=>({id:i+1,text,ts:BASE-s*60000}))
export const DEVICES=[
['Microcontroller','ESP32','Processes sensor inputs and runs control logic.','Available','Central controller; future source of telemetry.'],
['Sensors','Water-flow detection sensor','Detects water flow into the inlet.','Simulated','Triggers active monitoring.'],
['Sensors','Ultrasonic water-level sensor (JSN-SR04T)','Measures water level.','Available','Provides the water-level reading.'],
['Sensors','Debris detection sensor','Detects accumulated debris.','Simulated','Signals when a lifting cycle may be needed.'],
['Sensors','Load cell (5 kg capacity)','Measures debris weight in the collector.','Available','Provides the debris-weight reading; warning near 80% of capacity, overload above 5 kg.'],
['Sensors','Upper / lower limit switches','Detect end positions of the collector.','Available','Confirm travel limits for safe movement.'],
['Sensors','Motor-current sensor (INA226, I2C)','Measures current in the actuator power path.','Planned','Supports overcurrent detection.'],
['Sensors','Rain sensor module','Detects rain or wet conditions.','Planned','Possible wet-condition input (exact role to be confirmed).'],
['Sensors','Battery monitoring','Reports battery level.','Simulated','Shows power availability.'],
['Actuators','Linear actuator','Raises, lowers and shakes the collector.','Planned','Vertical collector movement.'],
['Actuators','Motor driver (BTS7960 / IBT-2)','Drives the 12 V linear actuator from ESP32 PWM, direction and enable signals.','Planned','Controls actuator lifting and lowering.'],
['Actuators','Servo motor','Opens and closes the hinged section.','Planned','Releases debris into the storage container.'],
['Power','Main 12 V input and fuses','12 V supply input with main, actuator and logic fuses.','Planned','Protects and distributes system power.'],
['Power','Regulated 5 V supply (LM2576)','Steps the 12 V input down to 5 V for logic and sensors.','Planned','Powers the ESP32 and sensor electronics.'],
['Power','Solar panel','Charges the battery.','Planned','Supports off-grid operation.'],
['Power','Rechargeable battery','Stores energy for the system.','Planned','Powers electronics and actuators.'],
['Other','Debris collector','Collects debris at the curb inlet.','Planned','Main collection body.'],
['Other','Hinged collector section','Backside gate of the collector.','Planned','Opens to discharge debris.'],
['Other','Separate storage container','Holds discharged debris.','Planned','Keeps collected debris apart from the inlet.']
].map(([group,name,fn,status,role])=>({group,name,fn,status,role}))
