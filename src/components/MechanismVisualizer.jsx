import React from 'react'

const poses = {
  initializing: {}, idle: {}, monitoring: {}, safety: {}, lifting: {lift: 1}, shaking: {lift: 1, shake: 1}, unloading: {lift: 1},
  gate_opening: {lift: 1, gate: 65}, discharging: {lift: 1, gate: 65, drop: 1}, gate_closing: {lift: 1, gate: 0}, returning: {lift: 0}, completed: {}, fault: {fault: 1}
}

export default class MechanismVisualizer extends React.Component {
  render() {
    const state = this.props.state
    const pose = {lift: 0, gate: 0, ...poses[state]}
    const y = -pose.lift * 110
    const color = pose.fault ? '#dc2626' : '#14a3a8'
    return <svg viewBox="0 0 420 330" className="w-full rounded-lg bg-slate-50" role="img" aria-label={`Mechanism state: ${state}`}>
      <rect x="0" y="300" width="420" height="30" fill="#cbd5e1" />
      <rect x="40" y="10" width="30" height="40" rx="4" fill="#0d2340" /><text x="55" y="64" fontSize="10" textAnchor="middle" fill="#475569">Linear actuator</text>
      <g style={{transform: `translateY(${y}px)`, transition: 'transform 1.6s ease-in-out'}}><g className={pose.shake ? 'shake' : ''}>
        <rect x="52" y="50" width="6" height="150" fill="#64748b" /><rect x="80" y="170" width="150" height="100" rx="4" fill="#e0f2f1" stroke={color} strokeWidth="3" />
        <text x="155" y="225" fontSize="11" textAnchor="middle" fill="#0d2340">Collector</text>
        {!pose.drop && pose.gate === 0 && [0, 1, 2, 3].map(index => <circle key={index} cx={105 + index * 28} cy={255} r="7" fill="#8b6b3d" />)}
        <rect x="236" y="150" width="22" height="22" rx="3" fill="#0f6b4f" /><text x="247" y="144" fontSize="10" textAnchor="middle" fill="#475569">Servo</text>
        <g style={{transform: `rotate(${pose.gate}deg)`, transformOrigin: '230px 270px', transition: 'transform 1.2s'}}><rect x="227" y="170" width="6" height="100" fill="#f59e0b" /></g>
        {pose.drop && [0, 1, 2].map(index => <circle key={index} className="drop" style={{animationDelay: `${index * 0.3}s`}} cx={262 + index * 14} cy={270} r="6" fill="#8b6b3d" />)}
      </g></g>
      <rect x="270" y="236" width="120" height="64" rx="4" fill="#fff" stroke="#0d2340" strokeWidth="2" /><text x="330" y="272" fontSize="11" textAnchor="middle" fill="#0d2340">Storage bin</text>
      <circle cx="20" cy="40" r="7" fill={pose.lift === 1 ? '#16a34a' : '#94a3b8'} /><text x="30" y="30" fontSize="9" fill="#475569">Upper limit</text>
      <circle cx="20" cy="285" r="7" fill={pose.lift === 0 ? '#16a34a' : '#94a3b8'} /><text x="30" y="275" fontSize="9" fill="#475569">Lower limit</text>
      <text x="410" y="20" fontSize="10" textAnchor="end" fill="#b45309">SIMULATED ILLUSTRATION</text>
    </svg>
  }
}
