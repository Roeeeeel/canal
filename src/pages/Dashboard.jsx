import React from 'react'
import {Droplets, Weight, BatteryMedium, Zap} from 'lucide-react'
import {serialService} from '../services/serialService.js'
import DataLoader from '../services/useData.js'
import {getSnapshot} from '../services/dataService.js'
import SensorCard from '../components/SensorCard.jsx'
import StatusBadge, {Card, Gate, Sim, when} from '../components/StatusBadge.jsx'

export default class Dashboard extends React.Component {
  constructor(props) {
    super(props)
    this.state = {live: serialService.getSnapshot()}
  }

  componentDidMount() {
    this.unsubscribe = serialService.subscribe(() => this.setState({live: serialService.getSnapshot()}))
  }

  componentWillUnmount() {
    this.unsubscribe?.()
  }

  render() {
    return <DataLoader loader={getSnapshot}>{result => <Gate r={result}>{snapshot => {
      const latest = snapshot.latest
      const previous = snapshot.prev
      const live = this.state.live.connected && this.state.live.last && this.state.live.last.water != null ? this.state.live.last : null
      return <>
        <div className="flex items-center gap-2"><h2 className="text-xl font-semibold">Overview</h2><Sim /></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SensorCard name={live ? 'Water level (LIVE)' : 'Water level'} value={live ? live.water : latest.water} unit="cm" icon={Droplets} delta={live ? undefined : latest.water - previous.water} tone={(live ? live.water : latest.water) > 18 ? 'warn' : 'ok'} label={live ? 'Live ultrasonic' : latest.water > 18 ? 'High' : 'Normal'} />
          <SensorCard name="Debris weight" value={latest.weight} unit="kg" icon={Weight} delta={latest.weight - previous.weight} tone={latest.weight > 3.5 ? 'warn' : 'ok'} label={latest.weight > 3.5 ? 'Heavy' : 'Normal'} />
          <SensorCard name="Battery" value={latest.battery} unit="%" icon={BatteryMedium} delta={latest.battery - previous.battery} tone={latest.battery < 30 ? 'warn' : 'ok'} label={latest.battery < 30 ? 'Low' : 'Normal'} />
          <SensorCard name="Motor current" value={latest.current} unit="A" icon={Zap} delta={latest.current - previous.current} tone={latest.current > 1.5 ? 'warn' : 'ok'} label={latest.current > 1.5 ? 'Elevated' : 'Normal'} />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card title="System status"><dl className="space-y-2 text-sm">{[['Mode', snapshot.mode], ['Mechanism state', snapshot.mechState], ['Wi-Fi', snapshot.wifi], ['Fault status', snapshot.fault], ['Last updated', when(snapshot.updated)]].map(([key, value]) => <div key={key} className="flex justify-between"><dt className="text-slate-500">{key}</dt><dd className="font-medium">{value}</dd></div>)}</dl></Card>
          <Card title="Mechanism summary"><p className="text-sm text-slate-600">A linear actuator lifts and shakes the collector; a servo opens the hinged back to release debris into the storage bin, then the collector returns to its normal position.</p><div className="mt-3 flex items-center gap-2"><StatusBadge tone="ok">{snapshot.mechState}</StatusBadge><span className="text-xs text-slate-400">simulated</span></div></Card>
          <Card title="Cycle summary" right={<Sim />}><div className="grid grid-cols-3 text-center">{[['Total', snapshot.cycles.total], ['Successful', snapshot.cycles.success], ['Failed', snapshot.cycles.failed]].map(([key, value]) => <div key={key}><p className="text-2xl font-semibold">{value}</p><p className="text-xs text-slate-500">{key}</p></div>)}</div></Card>
        </div>
        <Card title="Recent activities" right={<Sim />}><ul className="divide-y divide-slate-100 text-sm">{snapshot.events.map(event => <li key={event.id} className="flex justify-between py-2"><span>{event.text}</span><span className="text-slate-400">{when(event.ts)}</span></li>)}</ul></Card>
      </>
    }}</Gate>}</DataLoader>
  }
}
