import React from 'react'
import './MacNav.scss'
import DateTime from './DateTime'

const MacNav = () => {
  return (
    <nav>
      <div className="left-nav">
      <div className="apple-icon">
        <img src="/MacNav-Icon/apple.svg" alt="apple" />
        <div className="nav-items">
          <p>Faizan</p>
        </div>
        <div className="nav-items">
          <p>File</p>
        </div>
        <div className="nav-items">
          <p>Window</p>
        </div>
        <div className="nav-items">
          <p>Terminal</p>
        </div>
        <div className="nav-items">
          <p>Help</p>
        </div>
      </div>
      </div>
      <div className="right-nav">
      <div className="wifi-icon">
        <img src="/MacNav-Icon/wifi.svg" alt="" />
        <img src="/MacNav-Icon/battery-charging.svg" alt="" />
        <img src="/MacNav-Icon/search.svg" alt="" />
        <div className="nav-items">
          <DateTime/>
        </div>
      </div>
      </div>
    </nav>
  )
}

export default MacNav