import React from 'react'
import DataLoader from '../services/useData.js'
import {getDevices} from '../services/dataService.js'
import StatusBadge, {Card, Gate} from '../components/StatusBadge.jsx'

export default class DeviceInfo extends React.Component {
  render() {
    return <DataLoader loader={getDevices}>{result => <Gate r={result}>{devices => <>
      <div><h2 className="text-xl font-semibold">Device information</h2><p className="text-sm text-slate-500">Planned components only. No specifications or models are stated until finalized.</p></div>
      {[...new Set(devices.map(device => device.group))].map(group => <Card key={group} title={group}><div className="grid gap-3 md:grid-cols-2">{devices.filter(device => device.group === group).map(device => <div key={device.name} className="rounded-lg border border-slate-200 p-3">
        <div className="flex justify-between gap-2"><p className="font-medium">{device.name}</p><StatusBadge tone={device.status === 'Simulated' ? 'info' : 'off'}>{device.status}</StatusBadge></div>
        <p className="mt-1 text-sm text-slate-600">{device.fn}</p><p className="mt-1 text-xs text-slate-500">Role: {device.role}</p>
      </div>)}</div></Card>)}
    </>}</Gate>}</DataLoader>
  }
}
