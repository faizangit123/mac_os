import React from 'react'
import './MacResume.scss'
import MacTerminal from './MacTerminal'

const MacResume = () => {
  return (
    <MacTerminal>
    <div className="mac-resume">
<iframe
  title="resume"
  src="/Faizan_Resume.pdf"
  style={{
    width: "100%",
    height: "100%",
    border: "none"
  }}
></iframe>    </div>
    </MacTerminal>
  )
}

export default MacResume