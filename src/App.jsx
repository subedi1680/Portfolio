import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Moon, Sun } from 'lucide-react'
import { email, github, linkedin, resume } from './content'
import Projects from './Projects'

function ExternalLink({ href, children }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight />
    </a>
  )
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('portfolioTheme', theme)
    } catch {
      // The current tab still works when browser storage is disabled.
    }
  }

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button className="icon-button theme" onClick={toggleTheme} aria-label={label} title={label}>
      {dark ? <Sun /> : <Moon />}
    </button>
  )
}

function Header() {
  return (
    <header id="home">
      <a href="#home" aria-label="Rajan Subedi home" className="brand">
        <svg viewBox="0 0 40 36" fill="none" aria-hidden="true">
          <path d="M3 5 16 18 3 31M19 30H37" stroke="currentColor" strokeWidth="5.5" strokeLinejoin="round" />
        </svg>
        rajan<span>.</span>
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <ExternalLink href={resume}>Résumé</ExternalLink>
      </nav>
      <ThemeToggle />
    </header>
  )
}

function SocialLinks() {
  return (
    <div className="social">
      <ExternalLink href={github}>GitHub</ExternalLink>
      <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
    </div>
  )
}

function Intro() {
  return (
    <section className="intro" aria-labelledby="name">
      <h1 id="name">Rajan Subedi</h1>
      <p>I’m a frontend developer based in Pokhara, Nepal. I build responsive websites and web apps with React and JavaScript.</p>
      <div className="actions">
        <a className="button" href={`mailto:${email}`}><Mail /> Get in touch</a>
        <SocialLinks />
      </div>
    </section>
  )
}

const skills = [
  ['Frontend', 'React, JavaScript, HTML, CSS, Tailwind CSS'],
  ['Backend', 'Node.js, Express, PHP, Python, Django'],
  ['Databases', 'MongoDB, MySQL'],
  ['Tools', 'Git, GitHub, VS Code'],
]

function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <div className="about-columns">
        <div>
          <p>I studied computer engineering at Gandaki College of Engineering and Science in Pokhara and graduated in 2026.</p>
          <p>I enjoy working out how an interface should behave, from helping job seekers track applications to making it easy to follow a conversation. I also build the APIs and databases behind my projects.</p>
          <ExternalLink href={resume}>View résumé</ExternalLink>
        </div>
        <div id="skills">
          <h3>Skills and tools</h3>
          <dl id="experience">
            {skills.map(([area, tools]) => (
              <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 2500)
    return () => clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy it')
    }
  }

  return (
    <section id="contact">
      <h2>Get in touch</h2>
      <div className="contact-links">
        <div className="address">
          <a href={`mailto:${email}`}>{email}</a>
          <button className="icon-button" onClick={copyEmail} aria-label="Copy email address">
            {status === 'Copied' ? <Check /> : <Copy />}
          </button>
          <span role="status">{status}</span>
        </div>
        <SocialLinks />
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Intro />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Rajan Subedi</span>
        <a className="link" href="#home">Back to top <ArrowUp /></a>
      </footer>
    </>
  )
}
