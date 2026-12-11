import React from 'react'
import {Menu, Usb} from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'
import {serialService, supported, connect, disconnect} from '../services/serialService.js'

export default class Header extends React.Component {
  constructor(props) {
    super(props)
    this.state = {now: new Date(), live: serialService.getSnapshot()}
  }

  componentDidMount() {
    this.clock = setInterval(() => this.setState({now: new Date()}), 1000)
    this.unsubscribe = serialService.subscribe(() => this.setState({live: serialService.getSnapshot()}))
  }

  componentWillUnmount() {
    clearInterval(this.clock)
    this.unsubscribe?.()
  }

  render() {
    const live = this.state.live
    return <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 bg-white px-4 py-3">
      <button className="md:hidden" aria-label="Open navigation" onClick={this.props.onMenu}><Menu /></button>
      <div><h1 className="font-bold text-navy-800">C.A.N.A.L. <span className="font-normal text-slate-500">· CANAL-001</span></h1>
        <p className="hidden text-xs text-slate-500 sm:block">Curb Inlet Automated Network for Adaptive Litter-Lifting</p></div>
      <div className="ml-auto flex flex-wrap items-center gap-2">
        <StatusBadge tone={live.connected ? 'ok' : 'warn'}>{live.connected ? 'LIVE: ESP32 (USB) + DEMO' : 'DEMO MODE'}</StatusBadge>
        <button onClick={live.connected ? disconnect : connect} disabled={!supported()} className="flex items-center gap-1.5 rounded-lg bg-canal-green px-3 py-1 text-sm font-medium text-white disabled:bg-slate-300"><Usb size={15} />{live.connected ? 'Disconnect' : 'Connect device'}</button>
        {!supported() && <span className="text-xs text-red-600">Use Chrome or Edge (Brave: enable Web Serial in brave://flags)</span>}
        {live.error && <span className="text-xs text-red-600">{live.error}</span>}
        <span className="text-sm tabular-nums text-slate-600">{this.state.now.toLocaleString()}</span>
      </div>
    </header>
  }
}
