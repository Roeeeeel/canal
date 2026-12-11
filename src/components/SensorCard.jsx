import React from 'react'
import StatusBadge, {Card} from './StatusBadge.jsx'
import {TrendingUp, TrendingDown} from 'lucide-react'

export default class SensorCard extends React.Component {
  render() {
    const {name, value, unit, tone = 'ok', label = 'Normal', delta, icon: Icon} = this.props
    return <Card>
      <div className="flex items-start justify-between"><p className="text-sm text-slate-500">{name}</p>{Icon && <Icon size={18} className="text-canal-teal" />}</div>
      <p className="mt-1 text-3xl font-semibold text-navy-800">{value}<span className="ml-1 text-base font-normal text-slate-500">{unit}</span></p>
      <div className="mt-2 flex items-center justify-between"><StatusBadge tone={tone}>{label}</StatusBadge>
        {delta != null && <span className="flex items-center gap-1 text-xs text-slate-500">{delta >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}{delta >= 0 ? '+' : ''}{delta.toFixed(1)}</span>}
      </div>
    </Card>
  }
}
