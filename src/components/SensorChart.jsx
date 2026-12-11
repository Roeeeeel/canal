import React from 'react'
import {ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip} from 'recharts'
import {Card, Sim} from './StatusBadge.jsx'

export default class SensorChart extends React.Component {
  render() {
    const {title, data, dataKey, unit, color = '#14a3a8', domain, live} = this.props
    return <Card title={`${title} (${unit})`} right={live ? <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-800">LIVE</span> : <Sim />}>
      {data.length ? <div className="h-56"><ResponsiveContainer>
        <LineChart data={data} margin={{left: -12, right: 8, top: 4}}><CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
          <XAxis dataKey="label" tick={{fontSize: 11}} minTickGap={50} /><YAxis tick={{fontSize: 11}} domain={domain} />
          <Tooltip formatter={value => [`${value} ${unit}`, title]} /><Line type="monotone" dataKey={dataKey} stroke={color} dot={false} strokeWidth={2} connectNulls isAnimationActive={!live} />
        </LineChart>
      </ResponsiveContainer></div> : <p className="py-10 text-center text-sm text-slate-500">No records in this range.</p>}
    </Card>
  }
}
