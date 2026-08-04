import React, { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import MacTerminal from './MacTerminal'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atelierDuneDark} from 'react-syntax-highlighter/dist/esm/styles/hljs';
import './MacNote.scss'

const MacNote = () => {

  const [notedata, setNotedata] = useState("")

  useEffect(() => {
    fetch('/note.txt')
    .then(res=>res.text())
    .then(data=>{
      console.log(data)
      setNotedata(data)
  })
  }, [])
  
  return (
    <MacTerminal>
    <div className="note-window">
    {notedata ? <SyntaxHighlighter language='javaScript' style={ atelierDuneDark }>{notedata}</SyntaxHighlighter>:<p className='loading'>Loading...</p>}
    </div>
    </MacTerminal>
  )
}

export default MacNote