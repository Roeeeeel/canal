import React from 'react'
import {Play, Pause, RotateCcw} from 'lucide-react'
import DataLoader from '../services/useData.js'
import {getStates} from '../services/dataService.js'
import MechanismVisualizer from '../components/MechanismVisualizer.jsx'
import StatusBadge, {Card, Gate} from '../components/StatusBadge.jsx'

export default class Mechanism extends React.Component {
  render() {
    return <DataLoader loader={getStates}>{result => <Gate r={result}>{data => <MechanismDemo {...data} />}</Gate>}</DataLoader>
  }
}

class MechanismDemo extends React.Component {
  constructor(props) {
    super(props)
    this.state = {index: 0, running: false, manual: null}
  }

  componentDidMount() { this.scheduleNext() }

  componentDidUpdate(previousProps, previousState) {
    if (previousState.index !== this.state.index || previousState.running !== this.state.running || previousState.manual !== this.state.manual) {
      this.scheduleNext()
    }
  }

  componentWillUnmount() { clearTimeout(this.timer) }

  scheduleNext() {
    clearTimeout(this.timer)
    const {states, sequence} = this.props
    const currentId = this.state.manual || sequence[this.state.index]
    const current = states.find(state => state.id === currentId)
    if (this.state.running && !this.state.manual) {
      this.timer = setTimeout(() => this.setState({index: (this.state.index + 1) % sequence.length}), current.ms)
    }
  }

  render() {
    const {states, sequence} = this.props
    const byId = Object.fromEntries(states.map(state => [state.id, state]))
    const currentId = this.state.manual || sequence[this.state.index]
    const current = byId[currentId]
    const button = 'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium'
    return <>
      <div><h2 className="text-xl font-semibold">Mechanism monitoring</h2><p className="text-sm text-slate-500">Proposed demonstration sequence. Animation is illustrative and does not represent verified physical performance or timing.</p></div>
      <div className="grid gap-4 lg:grid-cols-3"><Card className="lg:col-span-2" title="Collector visualization" right={<StatusBadge tone={currentId === 'fault' ? 'crit' : 'ok'}>{current.label}</StatusBadge>}>
        <MechanismVisualizer state={currentId} />
        <div className="mt-3 flex flex-wrap gap-2"><button className={`${button} bg-canal-green text-white`} onClick={() => this.setState({manual: null, running: true})}><Play size={15} />Start</button>
          <button className={`${button} bg-slate-200`} onClick={() => this.setState({running: false})}><Pause size={15} />Pause</button>
          <button className={`${button} bg-slate-200`} onClick={() => this.setState({running: false, manual: null, index: 0})}><RotateCcw size={15} />Reset</button></div>
        <div className="mt-3 h-2 rounded bg-slate-200"><div className="h-2 rounded bg-canal-teal transition-all" style={{width: `${this.state.manual ? 0 : (this.state.index / (sequence.length - 1)) * 100}%`}} /></div>
        <p className="mt-1 text-xs text-slate-500">{this.state.manual ? 'Previewing a selected state' : `Sequence step ${this.state.index + 1} of ${sequence.length}${this.state.running ? '' : ' (paused)'}`}</p>
      </Card>
      <Card title="Operating states"><p className="mb-2 text-xs text-slate-500">Select a state to preview it (pauses the sequence).</p><div className="flex flex-wrap gap-1.5">{states.map(state => <button key={state.id} onClick={() => this.setState({running: false, manual: state.id})} className={`rounded-md border px-2 py-1 text-xs ${currentId === state.id ? 'border-canal-teal bg-teal-50 font-semibold' : 'border-slate-200'}`}>{state.label}</button>)}</div></Card></div>
    </>
  }
}
