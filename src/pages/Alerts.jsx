import React from 'react'
import DataLoader from '../services/useData.js'
import {getAlerts} from '../services/dataService.js'
import AlertCard from '../components/AlertCard.jsx'
import {Gate, Sim} from '../components/StatusBadge.jsx'

class SelectFilter extends React.Component {
  render() {
    const {value, onChange, options} = this.props
    return <select value={value} onChange={event => onChange(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm">{options.map(option => <option key={option} value={option}>{option === 'all' ? 'All' : option}</option>)}</select>
  }
}

export default class Alerts extends React.Component {
  constructor(props) {
    super(props)
    this.state = {severity: 'all', status: 'all'}
  }

  render() {
    return <DataLoader loader={getAlerts}>{result => <Gate r={result}>{alerts => {
      const list = alerts.filter(alert => (this.state.severity === 'all' || alert.severity === this.state.severity) && (this.state.status === 'all' || alert.status === this.state.status))
      return <>
        <div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-semibold">Alerts & notifications</h2><Sim />
          <label className="flex items-center gap-1 text-sm">Severity <SelectFilter value={this.state.severity} onChange={severity => this.setState({severity})} options={['all', 'critical', 'warning', 'info']} /></label>
          <label className="flex items-center gap-1 text-sm">Status <SelectFilter value={this.state.status} onChange={status => this.setState({status})} options={['all', 'active', 'resolved']} /></label>
        </div>
        <p className="text-sm text-slate-500">Sample alerts for presentation. Hardware fault detection is not implemented yet.</p>
        {list.length ? <ul className="space-y-2">{list.map(alert => <AlertCard key={alert.id} a={alert} />)}</ul> : <p className="rounded-lg bg-white p-6 text-center text-slate-500">No alerts match these filters. Change the severity or status filter.</p>}
      </>
    }}</Gate>}</DataLoader>
  }
}
