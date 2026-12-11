import React from 'react'
import {Download} from 'lucide-react'
import DataLoader from '../services/useData.js'
import {getSeries, getCycles, getEvents} from '../services/dataService.js'
import SensorChart from '../components/SensorChart.jsx'
import {Card, Gate, Sim, when} from '../components/StatusBadge.jsx'

export default class Analytics extends React.Component {
  constructor(props) {
    super(props)
    this.state = {days: 7}
  }

  exportCsv(rows) {
    const header = 'timestamp,water_cm,debris_kg,battery_pct,motor_current_a,source\n'
    const body = rows.map(row => `${new Date(row.ts).toISOString()},${row.water},${row.weight},${row.battery},${row.current},SIMULATED`).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([header + body], {type: 'text/csv'}))
    link.download = `canal-001-demo-${this.state.days}d.csv`
    link.click()
  }

  render() {
    const load = async () => ({series: await getSeries(this.state.days), c: await getCycles(), ev: await getEvents()})
    return <>
      <div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-semibold">Analytics & history</h2><Sim />
        <select value={this.state.days} onChange={event => this.setState({days: +event.target.value})} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm" aria-label="Date range">{[1, 3, 7].map(days => <option key={days} value={days}>Last {days} day{days > 1 ? 's' : ''}</option>)}</select>
      </div>
      <DataLoader loader={load} dependencies={[this.state.days]}>{result => <>
        <Gate r={result}>{({series, c, ev}) => <>
          {result.data && <button onClick={() => this.exportCsv(series)} className="mb-4 flex items-center gap-1.5 rounded-lg bg-canal-green px-3 py-1.5 text-sm font-medium text-white"><Download size={15} />Export CSV</button>}
          <div className="grid gap-4 lg:grid-cols-2"><SensorChart title="Water level" unit="cm" data={series} dataKey="water" /><SensorChart title="Debris weight" unit="kg" data={series} dataKey="weight" color="#8b6b3d" /><SensorChart title="Battery performance" unit="%" data={series} dataKey="battery" color="#0f6b4f" domain={[0, 100]} /><SensorChart title="Motor current" unit="A" data={series} dataKey="current" color="#5b7fa6" /></div>
          <div className="grid gap-4 lg:grid-cols-2"><Card title="Lifting cycle statistics" right={<Sim />}><div className="grid grid-cols-4 text-center">{[['Total', c.total], ['Successful', c.success], ['Failed', c.failed], ['Avg duration', `${c.avgSeconds}s`]].map(([key, value]) => <div key={key}><p className="text-xl font-semibold">{value}</p><p className="text-xs text-slate-500">{key}</p></div>)}</div></Card>
            <Card title="System event history" right={<Sim />}><ul className="divide-y divide-slate-100 text-sm">{ev.map(event => <li key={event.id} className="flex justify-between py-1.5"><span>{event.text}</span><span className="text-slate-400">{when(event.ts)}</span></li>)}</ul></Card></div>
        </>}</Gate>
      </>}</DataLoader>
    </>
  }
}
