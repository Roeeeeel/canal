// Editable thresholds, stored in this browser only (localStorage).
import {useSyncExternalStore} from 'react'
export const DEFAULTS={waterHigh:18,weightWarn:4,weightMax:5,staleSec:10}
const KEY='canal_settings',subs=new Set()
let state=(()=>{try{return{...DEFAULTS,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return{...DEFAULTS}}})()
export function saveSettings(p){state={...state,...p};try{localStorage.setItem(KEY,JSON.stringify(state))}catch{/* storage unavailable */}subs.forEach(f=>f())}
export const resetSettings=()=>saveSettings(DEFAULTS)
export const useSettings=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>state)
