import React, { useEffect, useState } from 'react'
import MacTerminal from './MacTerminal'
import './MacGithub.scss'


const GitProjects = ({ data={id:1,image:"",title:"",description:"",tech:[],github:"",live:""}})=>{
  return <div className="card">
  <img src={data.image} alt="Project Image" />
  <h1>{data.title}</h1>
  <p>{data.description}</p>
  <div className="techs">
    {data.tech.map((tech,ind)=><p key={ind}className='tech'>{tech}</p>)}
  </div>
  <div className="urls">
    <a href={data.github}>Github</a>
    <a href={data.live}>Live</a>
  </div>
  </div>
}

const MacGithub = () => {

  const [githubdata, setGithubdata] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  fetch('/Projects/github.json')
    .then(res => res.json())
    .then(data => {
      console.log(data)
      setGithubdata(data)
      setLoading(false)
    })
    .catch(err => console.log(err))
}, [])
  
  return (
    <MacTerminal>
    <div className="cards">
    {loading ? (<div className="loading">Loading...</div>) : (githubdata.map((project)=>{
      return <GitProjects key={project.id} data={project}/>
      })
      )}
    </div>
    </MacTerminal>
  )
}

export default MacGithub