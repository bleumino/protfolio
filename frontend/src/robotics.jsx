
import React from 'react'
import { createRoot } from 'react-dom/client'

import RoboticsPage from './pages/RoboticsPage'

import './index.css'
import './App.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RoboticsPage />
  </React.StrictMode>
)
