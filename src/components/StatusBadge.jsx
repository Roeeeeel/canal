import React from 'react'

const tones = {
  ok: 'bg-emerald-100 text-emerald-800', warn: 'bg-amber-100 text-amber-800',
  crit: 'bg-red-100 text-red-800', off: 'bg-slate-200 text-slate-600',
  info: 'bg-sky-100 text-sky-800'
}

export default class StatusBadge extends React.Component {
  render() {
    const tone = this.props.tone || 'off'
    return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{this.props.children}</span>
  }
}

export class Card extends React.Component {
  render() {
    const {title, right, children, className = ''} = this.props
    return <section className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}>
      {(title || right) && <div className="mb-3 flex items-center justify-between gap-2"><h2 className="font-semibold text-navy-800">{title}</h2>{right}</div>}
      {children}
    </section>
  }
}

export class Sim extends React.Component {
  render() {
    return <span title="Simulated readings, not from hardware" className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-800">DEMO DATA</span>
  }
}

export class Gate extends React.Component {
  render() {
    const {r, children} = this.props
    if (r.error) return <p className="rounded-lg bg-red-50 p-4 text-red-700">Could not load data. Reload the page to try again.</p>
    if (!r.data) return <p className="p-4 text-slate-500">Loading simulated data…</p>
    return children(r.data)
  }
}

export const when = timestamp => new Date(timestamp).toLocaleString([], {month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'})
