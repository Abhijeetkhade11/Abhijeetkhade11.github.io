"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { motion, MotionConfig, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowRight, ArrowUpRight, ArrowUp, Sun, Moon, Menu, X, Mail, CodeXml, BrainCircuit, Database, GitBranch, GraduationCap, BriefcaseBusiness, Award, Terminal } from "lucide-react"
import { email, github, linkedin, leetcode, education, skills, projects, resume } from "./data"
import { Field } from "./field"

const sections = ["Home","About","Education","Skills","Projects","Experience","Contact"]
const contacts = [
  {label:"GitHub", url:github, icon:GitBranch},
  {label:"LinkedIn", url:linkedin, icon:BriefcaseBusiness},
  {label:"Email", url:"mailto:"+email, icon:Mail}
]

function SocialLinks({full=false}) {
  return <div className={full?"social full":"social"}>
    {contacts.map(({label,url,icon:Icon})=><a key={label} href={url}>
      <Icon size={18}/>{full && label==="Email"?email:label}
    </a>)}
  </div>
}

function Section({title,children}:{title:string,children:ReactNode}) {
  const reduced = useReducedMotion()
  return <section id={title.toLowerCase()} className="wrap block-section">
    <motion.div initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}}
      viewport={{once:true,amount:"some"}} transition={{duration:.55}}>
      <h2><span aria-hidden="true"/> {title==="About"?"About Me":title==="Projects"?"Featured Projects":title==="Experience"?"Experience & Certifications":title}</h2>
      {children}
    </motion.div>
  </section>
}

type Project = typeof projects[number]

function Workflow({project}:{project:Project}) {
  return <div className="workflow" aria-label="Project workflow">
    {project.flow.map((step,i)=><div key={step}>
      {i>0 && <ArrowRight size={15} aria-hidden="true"/>}
      <span>{step}</span>
    </div>)}
  </div>
}

function Tags({items}:{items:string}) {
  return <div className="tags">{items.split(", ").map(item=><span key={item}>{item}</span>)}</div>
}

function Projects() {
  const [selected,setSelected]=useState<Project|null>(null)
  const modal=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    if(selected) modal.current?.showModal()
  },[selected])
  return <>
    <div className="projects">
      {projects.map(project=><article className="card project" key={project.title}>
        <div className="project-copy">
          <div className="eyebrow"><project.icon size={21}/>{project.type}</div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Tags items={project.stack}/>
        </div>
        <Workflow project={project}/>
        <div className="actions">
          <button onClick={()=>setSelected(project)} aria-label={"View details for "+project.title}>View details <ArrowRight size={17}/></button>
          <a href={project.repo} aria-label={project.title+" GitHub repository"}>GitHub <ArrowUpRight size={17}/></a>
        </div>
      </article>)}
    </div>
    <dialog ref={modal} aria-labelledby="project-title" onClose={()=>setSelected(null)}
      onClick={event=>{if(event.target===modal.current) modal.current.close()}}>
      {selected && <div className="detail">
        <button className="icon close" aria-label="Close project" onClick={()=>modal.current?.close()}><X/></button>
        <div className="eyebrow">{selected.type}</div>
        <h3 id="project-title">{selected.title}</h3>
        <h4>Problem</h4><p>{selected.problem}</p>
        <h4>Solution</h4><p>{selected.solution}</p>
        <Workflow project={selected}/>
        <h4>Key features</h4>
        <ul>{selected.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
        <Tags items={selected.stack}/>
        <a className="primary" href={selected.repo}>View repository <ArrowUpRight size={18}/></a>
      </div>}
    </dialog>
  </>
}

function ContactForm() {
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data=new FormData(event.currentTarget)
    const body=data.get("message")+"\n\n"+data.get("name")+"\n"+data.get("email")
    location.href="mailto:"+email+"?subject="+encodeURIComponent(String(data.get("subject")))+"&body="+encodeURIComponent(body)
  }
  return <form onSubmit={submit} className="card">
    <div className="grid sm:grid-cols-2 gap-4">
      <label>Name<input name="name" autoComplete="name" required/></label>
      <label>Email<input name="email" type="email" autoComplete="email" required/></label>
    </div>
    <label>Subject<input name="subject" required/></label>
    <label>Message<textarea name="message" rows={4} required/></label>
    <button className="primary">Open email draft <ArrowUpRight size={18}/></button>
    <small>Your email app will open with a draft for you to send.</small>
  </form>
}

export function Portfolio() {
  const [light,setLight]=useState(false)
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState("Home")
  const toggle=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    setLight(document.documentElement.dataset.theme==="light")
    const nodes=sections.map(name=>document.getElementById(name.toLowerCase())!)
    function track(){
      const index=nodes.filter(node=>node.getBoundingClientRect().top<=innerHeight*.35).length
      setActive(window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?"Contact":sections[Math.max(0,index-1)])
    }
    track()
    window.addEventListener("scroll",track)
    window.addEventListener("resize",track)
    return ()=>{
      window.removeEventListener("scroll",track)
      window.removeEventListener("resize",track)
    }
  },[])
  function changeTheme(){
    const theme=light?"dark":"light"
    document.documentElement.dataset.theme=theme
    setLight(!light)
    try {localStorage.setItem("theme",theme)} catch {}
  }
  return <MotionConfig reducedMotion="user">
    <header onKeyDown={event=>{if(event.key==="Escape" && open){setOpen(false);toggle.current?.focus()}}}
      onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget)) setOpen(false)}}>
      <div className="wrap bar">
        <a href="#home" className="logo" onClick={()=>setOpen(false)}>Abhijeet<span>.</span></a>
        <button ref={toggle} className="icon menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        <nav id="navigation" className={open?"open":""} aria-label="Main">
          {sections.map(name=><a key={name} href={"#"+name.toLowerCase()} aria-current={name===active?"location":undefined} onClick={()=>setOpen(false)}>{name}</a>)}
        </nav>
        <div className="flex gap-3">
          <button className="icon" onClick={changeTheme} aria-label={light?"Switch to dark mode":"Switch to light mode"}>
            <motion.span key={String(light)} initial={{rotate:-60,scale:.6}} animate={{rotate:0,scale:1}}>{light?<Moon size={19}/>:<Sun size={19}/>}</motion.span>
          </button>
        </div>
      </div>
    </header>
    <main>
      <section id="home" className="wrap hero">
        <motion.div className="intro" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
          <div className="eyebrow role"><i/> Aspiring AI/ML Engineer</div>
          <h1>Building Intelligent<br/> Systems with <em>AI,</em><br/> <em>Automation &amp; Code.</em></h1>
          <p>I'm Abhijeet, a Computer Science Engineering student specializing in AI and Machine Learning. I enjoy building intelligent applications using Generative AI, Agentic AI, and modern full-stack technologies. My focus is on solving practical problems through AI-powered systems and automation.</p>
          <div className="buttons">
            <a className="primary" href="#projects">View My Projects <ArrowRight size={18}/></a>
            <a className="secondary" href={resume} target="_blank" rel="noopener noreferrer">
              Resume <ArrowUpRight size={17}/>
            </a>
          </div>
          <SocialLinks/>
        </motion.div>
        <div className="art" aria-hidden="true">
          <Field light={light}/>
          <div className="float brain"><BrainCircuit/></div>
          <div className="float code"><CodeXml/></div>
          <div className="float db"><Database/></div>
        </div>
        <a className="scroll" href="#about" aria-label="Scroll to About"><ArrowDown size={18}/></a>
      </section>
      <Section title="About">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bio">
            <h3>Abhijeet Vishal Khade</h3>
            <p>My interest in AI and machine learning starts with a practical question. How can software help someone find the information they need? I’ve built AI applications that make recordings searchable and multi-agent workflows that turn research into reviewed drafts.</p>
            <p>I focus on generative AI, agentic AI and retrieval-augmented generation (RAG). I’m also learning how to build reliable interfaces and APIs around these systems through full-stack development, OOP and system design.</p>
          </div>
          <div className="card">
            <div className="eyebrow"><Terminal/> Coding profiles</div>
            <h3>300+ problems solved</h3>
            <p>I practice data structures and algorithms on LeetCode to sharpen my problem-solving skills and apply them to software engineering.</p>
            <div className="actions"><a href={leetcode}>LeetCode <ArrowUpRight size={17}/></a><a href={github}>GitHub repositories <ArrowUpRight size={17}/></a></div>
          </div>
        </div>
      </Section>
      <Section title="Education">
        <div className="grid gap-4">{education.map(([title,college,detail,score])=>
          <article className="card education" key={title}>
            <GraduationCap/><div><h3>{title}</h3><p>{college}</p><small>{detail}</small></div><strong>{score}</strong>
          </article>)}</div>
      </Section>
      <Section title="Skills">
        <p className="mb-7">Technologies and concepts I work with or am learning.</p>
        <div className="grid md:grid-cols-2 gap-5">{skills.map(({title,icon:Icon,items})=>
          <article className="card" key={title}><h3><Icon/>{title}</h3><Tags items={items}/></article>)}</div>
      </Section>
      <Section title="Projects"><Projects/></Section>
      <Section title="Experience">
        <div className="grid md:grid-cols-2 gap-5">
          <article className="card"><div className="eyebrow"><BriefcaseBusiness/> Cloud Counselage / IAC</div>
            <h3>Data Analytics Internship</h3>
            <p>I used Pandas and NumPy for exploratory data analysis and built the Student Performance &amp; Career Insights Dashboard in Power BI to visualize patterns in student data.</p>
          </article>
          <article className="card"><div className="eyebrow"><BrainCircuit/> L&amp;T</div>
            <h3>Machine Learning Skill Training</h3><p>Seven-day machine learning skill training program.</p>
          </article>
          <article className="card md:col-span-2"><h3><Award/> Certifications and Workshops</h3>
            <Tags items="Claude 101, Project Management Workshop, New Product Development Workshop, IAC Pledge"/>
          </article>
        </div>
      </Section>
      <Section title="Contact">
        <div className="grid md:grid-cols-2 gap-10">
          <div><h3>Have an interesting idea or opportunity? Let's connect and build something meaningful.</h3><SocialLinks full/></div>
          <ContactForm/>
        </div>
      </Section>
    </main>
    <footer className="wrap flex justify-between items-center">Abhijeet Vishal Khade<a href="#home" className="icon" aria-label="Back to top"><ArrowUp size={18}/></a></footer>
  </MotionConfig>
}
