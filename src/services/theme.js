import {useSyncExternalStore} from 'react'
const KEY='canal_theme',subs=new Set()
let theme=(()=>{try{const s=localStorage.getItem(KEY);if(s)return s}catch{/* ignore */}return window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'})()
const apply=()=>document.documentElement.classList.toggle('dark',theme==='dark')
apply()
export function toggleTheme(){theme=theme==='dark'?'light':'dark';try{localStorage.setItem(KEY,theme)}catch{/* ignore */}apply();subs.forEach(f=>f())}
export const useTheme=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>theme)
