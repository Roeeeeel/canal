import React from 'react'
import StatusBadge, {when} from './StatusBadge.jsx'

const severityTones = {critical: 'crit', warning: 'warn', info: 'info'}

export default class AlertCard extends React.Component {
  render() {
    const alert = this.props.a
    const border = alert.severity === 'critical' ? 'border-red-500' : alert.severity === 'warning' ? 'border-amber-400' : 'border-sky-400'
    return <li className={`rounded-lg border-l-4 bg-white p-3 shadow-sm ${border}`}>
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-medium">{alert.title}</span>
        <span className="flex gap-2"><StatusBadge tone={severityTones[alert.severity]}>{alert.severity}</StatusBadge><StatusBadge tone={alert.status === 'active' ? 'warn' : 'off'}>{alert.status}</StatusBadge></span>
      </div>
      <p className="mt-1 text-sm text-slate-600">{alert.desc}</p><p className="mt-1 text-xs text-slate-400">{when(alert.ts)} · sample alert</p>
    </li>
  }
}
