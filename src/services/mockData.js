// SIMULATED DATA ONLY. Replace via dataService.js in Stage 2.
export class MockDataStore {
  constructor() {
    this.deviceId = 'CANAL-001'
    this.baseTime = new Date('2026-12-08T09:00:00').getTime()
    this.step = 30 * 60000
    this.sampleCount = 336
    this.series = this.createSeries()
  }

  formatTime(timestamp) {
    const date = new Date(timestamp)
    return `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
  }

  createSeries() {
    let seed = 42
    let weight = 0
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({length: this.sampleCount}, (_, index) => {
      const ts = this.baseTime - (this.sampleCount - 1 - index) * this.step
      const hour = new Date(ts).getHours() + new Date(ts).getMinutes() / 60
      const rain = Math.max(0, Math.sin((index / 48) * Math.PI * 0.9 + 1))
      weight += random() * 0.12 * (1 + rain)
      if (weight > 4.2) weight = 0.3
      return {
        ts, label: this.formatTime(ts), water: +(6 + rain * 14 + random() * 2).toFixed(1), weight: +weight.toFixed(2),
        battery: +(Math.min(100, Math.max(25, 62 + 32 * Math.sin(((hour - 8) / 24) * 2 * Math.PI)) + random() * 2)).toFixed(0),
        current: +(0.35 + (random() > 0.93 ? 1.6 + random() * 0.8 : random() * 0.15)).toFixed(2)
      }
    })
  }

  get states() {
    return [['initializing','Initializing',1500],['idle','Idle',1500],['monitoring','Active Monitoring',1800],['safety','Safety Check',1500],['lifting','Lifting',2200],['shaking','Shaking',2600],['unloading','Unloading Position',1500],['gate_opening','Gate Opening',1500],['discharging','Discharging',2200],['gate_closing','Gate Closing',1500],['returning','Returning',2200],['completed','Cycle Completed',1500],['fault','Fault',1500]].map(([id,label,ms]) => ({id,label,ms}))
  }

  get sequence() { return ['idle','monitoring','safety','lifting','shaking','unloading','gate_opening','discharging','gate_closing','returning','completed','monitoring'] }
  get snapshot() { return {device:this.deviceId,mode:'Automatic (simulated)',mechState:'Active Monitoring',wifi:'Connected (simulated)',fault:'None',updated:this.baseTime,limits:{upper:false,lower:true},flow:true,debris:false} }
  get cycles() { return {total:128,success:121,failed:7,avgSeconds:94} }
  get alerts() { return [['High Water Level','warning','active','Water level above the demo threshold of 18 cm.',20],['Heavy Debris Load','warning','active','Simulated debris weight approaching the collector limit.',55],['Low Battery','warning','resolved','Battery dropped below 30% overnight, recovered after solar charging.',600],['Motor Overcurrent','critical','active','Actuator current spike above the demo limit during lifting.',130],['Lifting Timeout','critical','resolved','Lift did not reach the upper limit within the demo time window.',1500],['Upper Limit Switch Failure','critical','resolved','No upper limit signal after lift command (simulated).',2900],['Lower Limit Switch Failure','critical','resolved','No lower limit signal after return (simulated).',4100],['Wi-Fi Disconnection','info','resolved','Simulated link dropped for 3 minutes and reconnected.',800],['System Fault','critical','resolved','Generic simulated fault; cycle aborted and system reset.',5200]].map(([title,severity,status,desc,minutes],index) => ({id:index+1,title,severity,status,desc,ts:this.baseTime-minutes*60000})) }
  get events() { return [['System initialized',9000],['Water flow detected',480],['Active monitoring started',470],['Debris threshold reached',95],['Lifting cycle completed',60],['Warning detected: High Water Level',20]].map(([text,minutes],index) => ({id:index+1,text,ts:this.baseTime-minutes*60000})) }
  get devices() { return [['Microcontroller','ESP32','Processes sensor inputs and runs control logic.','Planned','Central controller; future source of telemetry.'],['Sensors','Water-flow detection sensor','Detects water flow into the inlet.','Simulated','Triggers active monitoring.'],['Sensors','Ultrasonic water-level sensor','Measures water level.','Simulated','Provides the water-level reading.'],['Sensors','Debris detection sensor','Detects accumulated debris.','Simulated','Signals when a lifting cycle may be needed.'],['Sensors','Load cell (if included)','Measures debris weight.','Planned','Optional debris-weight reading.'],['Sensors','Upper / lower limit switches','Detect end positions of the collector.','Simulated','Confirm travel limits for safe movement.'],['Sensors','Motor-current sensor','Measures actuator current.','Simulated','Supports overcurrent detection.'],['Sensors','Battery monitoring','Reports battery level.','Simulated','Shows power availability.'],['Actuators','Linear actuator','Raises, lowers and shakes the collector.','Planned','Vertical collector movement.'],['Actuators','Servo motor','Opens and closes the hinged section.','Planned','Releases debris into the storage container.'],['Power','Solar panel','Charges the battery.','Planned','Supports off-grid operation.'],['Power','Rechargeable battery','Stores energy for the system.','Planned','Powers electronics and actuators.'],['Other','Debris collector','Collects debris at the curb inlet.','Planned','Main collection body.'],['Other','Hinged collector section','Backside gate of the collector.','Planned','Opens to discharge debris.'],['Other','Separate storage container','Holds discharged debris.','Planned','Keeps collected debris apart from the inlet.']].map(([group,name,fn,status,role]) => ({group,name,fn,status,role})) }
}

export const mockData = new MockDataStore()
export const DEVICE_ID = mockData.deviceId
export const SERIES = mockData.series
export const STATES = mockData.states
export const SEQUENCE = mockData.sequence
export const SNAPSHOT = mockData.snapshot
export const CYCLES = mockData.cycles
export const ALERTS = mockData.alerts
export const EVENTS = mockData.events
export const DEVICES = mockData.devices
