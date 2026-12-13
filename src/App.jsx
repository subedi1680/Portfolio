import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { Button, CssBaseline, IconButton, Menu, MenuItem, ThemeProvider, createTheme, useScrollTrigger } from '@mui/material'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Download, Menu as MenuIcon, Moon, Sun } from 'lucide-react'
import { email, github, linkedin, projects, resume } from './content'
import Projects, { CaseStudy } from './Projects'
import About from './About'
import Desk from './Desk'

const nav = [['Projects', '/#projects'], ['About', '/#about'], ['Experience', '/#experience']]
const readTheme = () => document.documentElement.dataset.theme === 'dark'
const serverTheme = () => false
function subscribeTheme(update) {
  const observer = new MutationObserver(update)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

function Header({ dark, toggle }) {
  const [anchor, setAnchor] = useState(null)
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 12 })
  return <header className={scrolled ? 'scrolled' : ''}>
    <div className="bar wrap">
      <a className="brand" href="/#home" aria-label="Rajan Subedi home">
        <svg viewBox="0 0 40 36" fill="none" aria-hidden="true">
          <path d="M3 5 16 18 3 31M19 30H37" stroke="currentColor" strokeWidth="5.5" strokeLinejoin="round" />
        </svg>rajan<span>.</span>
      </a>
      <nav aria-label="Main">
        {nav.map(([label, url]) => <a key={url} className="nav-link" href={url}>{label}</a>)}
        <a className="nav-link" href={resume} download>Résumé <Download size={16} /></a>
        <IconButton aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle} color="inherit">
          {dark ? <Sun size={22} /> : <Moon size={22} />}
        </IconButton>
        <Button variant="outlined" className="hello" href="#contact">Say hello</Button>
        <IconButton className="mobile" aria-label="Open navigation" aria-haspopup="menu" aria-expanded={Boolean(anchor)}
          onClick={event => setAnchor(event.currentTarget)} color="inherit"><MenuIcon /></IconButton>
        <Menu disableScrollLock open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
          {nav.map(([label, url]) => <MenuItem key={url} component="a" href={url} onClick={() => setAnchor(null)}>{label}</MenuItem>)}
          <MenuItem component="a" href={resume} download onClick={() => setAnchor(null)}>Download résumé</MenuItem>
        </Menu>
      </nav>
    </div>
  </header>
}

function Hero() {
  return <section className="hero">
    <div className="intro">
      <h1>Hi, I’m <span>Rajan Subedi</span>.</h1>
      <p>I’m a frontend developer building responsive web apps in Pokhara, Nepal.</p>
      <div className="actions">
        <Button href="#projects" variant="contained" endIcon={<ArrowDown />}>View projects</Button>
        <Button href={resume} target="_blank" rel="noopener noreferrer" variant="outlined" endIcon={<ArrowUpRight />}>Résumé</Button>
      </div>
    </div>
    <Desk />
  </section>
}

function BackToTop() {
  const visible = useScrollTrigger({ disableHysteresis: true, threshold: 510 })
  return <IconButton className={`to-top${visible ? ' shown' : ''}`} href="#home"
    aria-label="Back to top" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
    <ArrowUp size={20} />
  </IconButton>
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
      <span suppressHydrationWarning>© {new Date().getFullYear()} Rajan Subedi</span>
      <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
    </div>
  </footer>
}

export default function App({ pathname }) {
  const path = pathname.replace(/\/(index\.html)?$/, '')
  const study = projects.find(project => path === `/projects/${project.slug}`)
  const dark = useSyncExternalStore(subscribeTheme, readTheme, serverTheme)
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
    const blocks = document.querySelectorAll('.skills article, .work, .timeline li, .contact')
    blocks.forEach(block => observer.observe(block))
    return () => observer.disconnect()
  }, [])

  return <ThemeProvider theme={theme}>
    <CssBaseline />
    <a href="#main" className="skip">Skip to content</a>
    <Header dark={dark} toggle={toggle} />
    <main id="main">
      {study ? <CaseStudy project={study} /> : <><Hero /><Projects /><About /></>}
    </main>
    <BackToTop />
    <Contact />
  </ThemeProvider>
}
