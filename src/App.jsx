import { createElement, useEffect, useMemo, useState } from 'react'
import { Button, CssBaseline, IconButton, Menu, MenuItem, ThemeProvider, createTheme } from '@mui/material'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, CodeXml, Copy, Database, Layers, Menu as MenuIcon, Moon, Sun } from 'lucide-react'
import { email, github, linkedin, resume } from './content'
import Projects from './Projects'
import Desk from './Desk'

const nav = [['About', '#about'], ['Projects', '#projects']]

function Header({ dark, toggle }) {
  const [anchor, setAnchor] = useState(null)
  return <header id="home" className="wrap">
    <a className="brand" href="#home" aria-label="Rajan Subedi home">
      <svg viewBox="0 0 40 36" fill="none" aria-hidden="true">
        <path d="M3 5 16 18 3 31M19 30H37" stroke="currentColor" strokeWidth="5.5" strokeLinejoin="round" />
      </svg>rajan<span>.</span>
    </a>
    <nav aria-label="Main">
      {nav.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
      <IconButton aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle} color="inherit">
        {dark ? <Sun size={22} /> : <Moon size={22} />}
      </IconButton>
      <Button variant="outlined" className="hello" href="#contact">Say hello</Button>
      <IconButton className="mobile" aria-label="Open navigation" aria-haspopup="menu" aria-expanded={Boolean(anchor)}
        onClick={event => setAnchor(event.currentTarget)} color="inherit"><MenuIcon /></IconButton>
      <Menu open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
        {nav.map(([label, url]) => <MenuItem key={url} component="a" href={url} onClick={() => setAnchor(null)}>{label}</MenuItem>)}
      </Menu>
    </nav>
  </header>
}

function Hero() {
  return <section className="hero">
    <div className="intro">
      <h1>Hi, I’m <span>Rajan Subedi</span>.</h1>
      <p>I’m a frontend developer based in Pokhara, Nepal.</p>
      <div className="actions">
        <Button href="#projects" variant="contained" endIcon={<ArrowDown />}>View projects</Button>
        <Button href={resume} target="_blank" rel="noopener noreferrer" variant="outlined" endIcon={<ArrowUpRight />}>Résumé</Button>
      </div>
    </div>
    <Desk />
  </section>
}

const skills = [
  [CodeXml, 'Frontend', 'I build responsive layouts and interactive components for the web.', 'React, JavaScript, HTML, CSS, Material UI, Tailwind CSS'],
  [Layers, 'Backend', 'I connect interfaces to APIs and handle what happens after a click.', 'Node.js, Express, PHP, Python, Django'],
  [Database, 'Data & tools', 'I model the data behind each feature and keep track of changes with Git.', 'MongoDB, MySQL, Git, GitHub, VS Code'],
]

function About() {
  return <section id="about">
    <div className="bio">
      <h2>A little about me</h2>
      <p>I graduated in computer engineering from Gandaki College of Engineering and Science in Pokhara in 2026. I like working on the small decisions that make an app easier to use, from saving a job for later to following a conversation.</p>
    </div>
    <div className="skills wrap">
      {skills.map(([icon, title, copy, tools]) => <article key={title}>
        <div className="skill-icon">{createElement(icon, {size:29})}</div>
        <h3>{title}</h3>
        <p>{copy}</p>
        <strong>What I use</strong>
        <p>{tools}</p>
      </article>)}
    </div>
  </section>
}

function Contact() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timeout = setTimeout(() => setStatus(''), 2500)
    return () => clearTimeout(timeout)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy it')
    }
  }
  return <footer id="contact">
    <div className="wrap contact">
      <h2>Let’s work together</h2>
      <div className="address">
        <a href={`mailto:${email}`}>{email}</a>
        <IconButton aria-label="Copy email address" color="inherit" onClick={copy}>
          {status === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
        </IconButton>
        <small role="status">{status}</small>
      </div>
    </div>
    <div className="wrap socials">
      <span>© {new Date().getFullYear()} Rajan Subedi</span>
      <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
      <IconButton href="#home" color="inherit" aria-label="Back to top"><ArrowUp /></IconButton>
    </div>
  </footer>
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const theme = useMemo(() => createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: {main: dark ? '#bcabff' : '#7040ed'},
      background: { default: dark ? '#121324' : '#ffffff', paper: dark ? '#1d1e36' : '#ffffff' },
      text: {primary: dark ? '#f6f5ff' : '#191c38'},
    },
    shape: { borderRadius: 16 },
    typography: {fontFamily: '"Plus Jakarta Sans Variable", sans-serif', button: { textTransform: 'none', fontWeight: 700 }},
    components: { MuiButton: { defaultProps: { disableElevation: true } } },
  }), [dark])

  function toggle() {
    const mode = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = mode
    setDark(!dark)
    try { localStorage.setItem('portfolioTheme', mode) } catch { /* Session only. */ }
  }

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({behavior:'instant'})
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('arrived')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.04 })
    const blocks = document.querySelectorAll('.skills article, .work, .contact')
    blocks.forEach(block => observer.observe(block))
    return () => observer.disconnect()
  }, [])

  return <ThemeProvider theme={theme}>
    <CssBaseline />
    <a href="#main" className="skip">Skip to content</a>
    <Header dark={dark} toggle={toggle} />
    <main id="main"><Hero /><About /><Projects /></main>
    <Contact />
  </ThemeProvider>
}
