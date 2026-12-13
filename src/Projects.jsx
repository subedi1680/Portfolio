import { Button } from '@mui/material'
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml } from 'lucide-react'
import { github, projects } from './content'
import ProjectPreview from './ProjectPreviews'

function ProjectLinks({ project }) {
  return <>
    <ul className="stack" aria-label="Technologies">
      {project.stack.map(tool => <li key={tool}>{tool}</li>)}
    </ul>
    <div className="actions">
      <Button variant="contained" href={project.site} target="_blank" rel="noopener noreferrer"
        aria-label={`View ${project.name} live site`} endIcon={<ArrowUpRight />}>View live site</Button>
      <Button href={`${github}/${project.name}`} target="_blank" rel="noopener noreferrer"
        color="inherit" aria-label={`View ${project.name} on GitHub`} startIcon={<CodeXml />}>GitHub</Button>
    </div>
  </>
}

export function CaseStudy({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="study wrap">
    <a className="text-link" href={`/#${project.name}`}><ArrowLeft /> Back to projects</a>
    <div className="study-intro">
      <div className="summary">
        <span className="eyebrow">Case study</span>
        <h1>{project.name}</h1>
        <p>{project.title}</p>
        <ProjectLinks project={project} />
      </div>
      <ProjectPreview project={project} />
    </div>
    <div className="story">
      <section><h2>The problem</h2><p>{project.problem}</p></section>
      <section><h2>My contribution</h2><p>{project.role}</p></section>
      <section><h2>{project.decision}</h2><p>{project.challenge}</p></section>
      <section><h2>Try it yourself</h2>
        <div><p>{project.result}</p>
          <a className="text-link" href={project.site} target="_blank" rel="noopener noreferrer">Open {project.name} <ArrowUpRight /></a>
        </div>
      </section>
      <a className="text-link next-study" href={`/projects/${next.slug}/`}>Next project · {next.name} <ArrowRight /></a>
    </div>
  </article>
}

export default function Projects() {
  return <section className="wrap" id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Selected projects</h2>
    <p>Read how I built each project or try it as a guest.</p>
    {projects.map(project => (
      <article className="work" key={project.name} aria-labelledby={`${project.name}-title`} id={project.name}>
        <ProjectPreview project={project} />
        <div className="summary">
          <h3 id={`${project.name}-title`}>{project.name}</h3>
          <p>{project.description}</p>
          <ProjectLinks project={project} />
          <a className="text-link" href={`/projects/${project.slug}/`} aria-label={`Read the ${project.name} case study`}>
            Read case study <ArrowRight />
          </a>
        </div>
      </article>
    ))}
    <p className="guest-note">The demos use fictional data and may take a minute to load.</p>
  </section>
}
