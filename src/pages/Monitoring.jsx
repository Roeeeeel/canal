import React from 'react'
import {serialService} from '../services/serialService.js'
import DataLoader from '../services/useData.js'
import {getSeries, getSnapshot} from '../services/dataService.js'
import SensorChart from '../components/SensorChart.jsx'
import StatusBadge, {Card, Gate, Sim, when} from '../components/StatusBadge.jsx'

export default class Monitoring extends React.Component {
  constructor(props) {
    super(props)
    this.state = {live: serialService.getSnapshot()}
  }

  componentDidMount() {
    this.unsubscribe = serialService.subscribe(() => this.setState({live: serialService.getSnapshot()}))
  }

  componentWillUnmount() { this.unsubscribe?.() }

  render() {
    const load = async () => ({series: await getSeries(1), snap: await getSnapshot()})
    return <DataLoader loader={load}>{result => <Gate r={result}>{({series, snap}) => {
      const live = this.state.live.connected && this.state.live.last
      return <>
        <div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-semibold">Live monitoring</h2><Sim /><span className="text-sm text-slate-500">Last update {when(snap.updated)} · readings are simulated, last 24 h</span></div>
        <div className="grid gap-4 lg:grid-cols-2"><SensorChart title="Water level" unit="cm" data={series} dataKey="water" /><SensorChart title="Debris weight" unit="kg" data={series} dataKey="weight" color="#8b6b3d" /><SensorChart title="Battery level" unit="%" data={series} dataKey="battery" color="#0f6b4f" domain={[0, 100]} /><SensorChart title="Motor current" unit="A" data={series} dataKey="current" color="#5b7fa6" /></div>
        {live && <SensorChart live title="Live water level (ESP32 ultrasonic)" unit="cm" data={this.state.live.history} dataKey="water" color="#0f6b4f" />}
        <Card title="Sensor status" right={<Sim />}><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[[live ? 'Upper limit switch (LIVE)' : 'Upper limit switch', live ? live.upper : snap.limits.upper, 'Pressed', 'Open'], [live ? 'Lower limit switch (LIVE)' : 'Lower limit switch', live ? live.lower : snap.limits.lower, 'Pressed', 'Open'], ['Water flow', snap.flow, 'Flow detected', 'No flow'], ['Debris detection', snap.debris, 'Debris detected', 'Clear']].map(([name, value, active, inactive]) => <div key={name} className="rounded-lg border border-slate-200 p-3"><p className="text-sm text-slate-500">{name}</p><StatusBadge tone={value ? 'ok' : 'off'}>{value ? active : inactive}</StatusBadge></div>)}</div></Card>
      </>
    }}</Gate>}</DataLoader>
  }
}
