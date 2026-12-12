import {lazy} from 'react'
import {Routes,Route} from 'react-router-dom'
import Layout from './components/Layout.jsx'
const Dashboard=lazy(()=>import('./pages/Dashboard.jsx')),Monitoring=lazy(()=>import('./pages/Monitoring.jsx')),Mechanism=lazy(()=>import('./pages/Mechanism.jsx')),
 Alerts=lazy(()=>import('./pages/Alerts.jsx')),Analytics=lazy(()=>import('./pages/Analytics.jsx')),DeviceInfo=lazy(()=>import('./pages/DeviceInfo.jsx')),
 Settings=lazy(()=>import('./pages/Settings.jsx')),About=lazy(()=>import('./pages/About.jsx'))
export default function App(){return(<Routes><Route element={<Layout/>}>
<Route index element={<Dashboard/>}/><Route path="monitoring" element={<Monitoring/>}/><Route path="mechanism" element={<Mechanism/>}/>
<Route path="alerts" element={<Alerts/>}/><Route path="analytics" element={<Analytics/>}/><Route path="device" element={<DeviceInfo/>}/>
<Route path="settings" element={<Settings/>}/><Route path="about" element={<About/>}/>
<Route path="*" element={<p className="p-6">Page not found.</p>}/></Route></Routes>)}
