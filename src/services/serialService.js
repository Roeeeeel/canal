// Stage 1 connection test: reads JSON lines from the ESP32 over USB (Web Serial, Chrome/Edge).
// Expected line: {"water_cm":12.4,"upper":0,"lower":1}  (upper/lower: 1 = switch pressed)
import {useSyncExternalStore} from 'react'

export class SerialService {
  constructor() {
    this.port = null
    this.reader = null
    this.pipe = null
    this.state = {connected: false, error: null, last: null, history: []}
    this.subscribers = new Set()
  }

  supported() {
    return typeof navigator !== 'undefined' && 'serial' in navigator
  }

  subscribe(listener) {
    this.subscribers.add(listener)
    return () => this.subscribers.delete(listener)
  }

  getSnapshot() {
    return this.state
  }

  emit(patch) {
    this.state = {...this.state, ...patch}
    this.subscribers.forEach(listener => listener())
  }

  parse(line) {
    try {
      const json = JSON.parse(line.trim())
      const timestamp = Date.now()
      const point = {
        ts: timestamp,
        label: new Date(timestamp).toLocaleTimeString(),
        water: json.water_cm ?? null,
        upper: !!json.upper,
        lower: !!json.lower
      }
      this.emit({last: point, history: [...this.state.history, point].slice(-120)})
    } catch {
      // Ignore partial lines.
    }
  }

  async connect() {
    try {
      this.port = await navigator.serial.requestPort()
      await this.port.open({baudRate: 115200})
      const decoder = new TextDecoderStream()
      this.pipe = this.port.readable.pipeTo(decoder.writable).catch(() => {})
      this.reader = decoder.readable.getReader()
      this.emit({connected: true, error: null, history: [], last: null})
      let buffer = ''
      for (;;) {
        const {value, done} = await this.reader.read()
        if (done) break
        buffer += value
        const parts = buffer.split('\n')
        buffer = parts.pop()
        parts.forEach(line => this.parse(line))
      }
    } catch (error) {
      if (error.name !== 'NotFoundError') {
        this.emit({error: 'Could not open the port. Close the Arduino Serial Monitor or any other program using it, then try again.'})
      }
    }
    this.emit({connected: false})
  }

  async disconnect() {
    try {
      await this.reader?.cancel()
      await this.pipe
      await this.port?.close()
    } catch {
      // The port may already be closed.
    }
    this.emit({connected: false})
  }
}

export const serialService = new SerialService()
export const supported = () => serialService.supported()
export const useLive = () => useSyncExternalStore(
  listener => serialService.subscribe(listener),
  () => serialService.getSnapshot()
)
export const connect = () => serialService.connect()
export const disconnect = () => serialService.disconnect()
