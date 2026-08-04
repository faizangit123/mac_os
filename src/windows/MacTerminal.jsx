import React from 'react'
import { Rnd } from 'react-rnd'
import './MacTerminal.scss'

const MacTerminal = ({children, defaultPosition }) => {
  return (
    <Rnd default={defaultPosition || {
    x: window.innerWidth / 2 - 400,
    y: window.innerHeight / 2 - 200,
    width: 800,
    height: 400,
  }} >
      <div className="mac-terminal">
       
      <div className="nav-terminal">
      
      <div className="dots">
        <div className="dot red">
          {/* <span className="cross">
            <img src="/MacNav-Icon/cross.svg" alt="" />
          </span> */}
        </div>
        <div className="dot yellow"></div>
        <div className="dot green"></div>
        
      </div>
      <div className="name">
        <span><img src="/MacNav-Icon/folder.svg" alt="" />faizan - bash - 80x24</span>
      </div>
      </div>
      <div className="main-content">
      {children}
      </div>
    </div>
    </Rnd>
  )
}

export default MacTerminal