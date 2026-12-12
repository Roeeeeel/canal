// Stage 1: reads mockData.js. Stage 2: swap bodies for fetch()/WebSocket calls; return shapes stay the same.
import * as M from './mockData.js'
const ok=v=>Promise.resolve(structuredClone(v))
export const getSnapshot=()=>ok({...M.SNAPSHOT,latest:M.SERIES.at(-1),prev:M.SERIES.at(-2),cycles:M.CYCLES,spark:Object.fromEntries(['water','weight','battery','current'].map(k=>[k,M.SERIES.slice(-24).map(x=>x[k])])),events:M.EVENTS.slice().reverse()})
export const getSeries=(days=1)=>ok(M.SERIES.slice(-days*48))
export const getAlerts=()=>ok(M.ALERTS.slice().sort((a,b)=>b.ts-a.ts))
export const getEvents=()=>ok(M.EVENTS.slice().reverse())
export const getCycles=()=>ok(M.CYCLES)
export const getDevices=()=>ok(M.DEVICES)
export const getStates=()=>ok({states:M.STATES,sequence:M.SEQUENCE})
