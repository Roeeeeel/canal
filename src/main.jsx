import React from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import App from './App.jsx'
import './index.css'

class ApplicationBootstrap {
  constructor(targetId) {
    this.target = document.getElementById(targetId)
  }

  start() {
    createRoot(this.target).render(<HashRouter><App /></HashRouter>)
  }
}

new ApplicationBootstrap('root').start()
