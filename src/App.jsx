import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Monitoring from './pages/Monitoring.jsx'
import Mechanism from './pages/Mechanism.jsx'
import Alerts from './pages/Alerts.jsx'
import Analytics from './pages/Analytics.jsx'
import DeviceInfo from './pages/DeviceInfo.jsx'

export default class App extends React.Component {
  render() {
    return (
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="mechanism" element={<Mechanism />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="device" element={<DeviceInfo />} />
          <Route path="*" element={<p className="p-6">Page not found.</p>} />
        </Route>
      </Routes>
    )
  }
}
