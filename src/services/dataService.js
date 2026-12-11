// Stage 1: reads mockData.js. Stage 2: swap bodies for fetch()/WebSocket calls.
import * as mock from './mockData.js'

export class DataService {
  resolve(value) {
    return Promise.resolve(structuredClone(value))
  }

  getSnapshot() {
    return this.resolve({
      ...mock.SNAPSHOT,
      latest: mock.SERIES.at(-1),
      prev: mock.SERIES.at(-2),
      cycles: mock.CYCLES,
      events: mock.EVENTS.slice().reverse()
    })
  }

  getSeries(days = 1) {
    return this.resolve(mock.SERIES.slice(-days * 48))
  }

  getAlerts() {
    return this.resolve(mock.ALERTS.slice().sort((a, b) => b.ts - a.ts))
  }

  getEvents() {
    return this.resolve(mock.EVENTS.slice().reverse())
  }

  getCycles() {
    return this.resolve(mock.CYCLES)
  }

  getDevices() {
    return this.resolve(mock.DEVICES)
  }

  getStates() {
    return this.resolve({states: mock.STATES, sequence: mock.SEQUENCE})
  }
}

export const dataService = new DataService()
export const getSnapshot = () => dataService.getSnapshot()
export const getSeries = days => dataService.getSeries(days)
export const getAlerts = () => dataService.getAlerts()
export const getEvents = () => dataService.getEvents()
export const getCycles = () => dataService.getCycles()
export const getDevices = () => dataService.getDevices()
export const getStates = () => dataService.getStates()
