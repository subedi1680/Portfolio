import { Button } from '@mui/material'
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Languages, UsersRound } from 'lucide-react'
import { projects } from './content'
import ProjectPreview from './ProjectPreviews'

// Preserve existing project bookmarks while allowing multi-word titles.
const projectId = project => project.name.includes(' ') ? project.slug : project.name

function ProjectLinks({ project }) {
  return <>
    <ul className="stack" aria-label="Technologies">
      {project.stack.map(tool => <li key={tool}>{tool}</li>)}
    </ul>
    <div className="actions">
      <Button variant="contained" href={project.site} target="_blank" rel="noopener noreferrer"
        aria-label={`View ${project.name} live site`} endIcon={<ArrowUpRight />}>View live site</Button>
      {project.repo && <Button href={project.repo} target="_blank" rel="noopener noreferrer"
        color="inherit" aria-label={`View ${project.name} on GitHub`} startIcon={<CodeXml />}>GitHub</Button>}
    </div>
  </>
}

export function CaseStudy({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="study wrap">
    <a className="text-link" href={`/#${projectId(project)}`}><ArrowLeft /> Back to projects</a>
    <div className="study-intro">
      <div className="summary">
        <span className="eyebrow">{project.team && 'Team project · '}Case study</span>
        <h1>{project.name}</h1>
        <p>{project.title}</p>
        <ProjectLinks project={project} />
      </div>
      <ProjectPreview project={project} />
    </div>
    <div className="story">
      <section><h2>The problem</h2><p>{project.problem}</p></section>
      <section><h2>{project.team ? 'What we built' : 'What I built'}</h2><p>{project.role}</p></section>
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
    <p>Browse the screenshots, read a case study, or visit a live site.</p>
    {projects.map(project => (
      <article className="work" key={project.slug} aria-labelledby={`${project.slug}-title`} id={projectId(project)}>
        <ProjectPreview project={project} />
        <div className="summary">
          <span className="project-kind">
            {project.team && <><UsersRound /> Team project</>}
            {project.languages && <><Languages /> {project.languages.join(' & ')}</>}
          </span>
          <h3 id={`${project.slug}-title`}>{project.name}</h3>
          <p>{project.description}</p>
          <ProjectLinks project={project} />
          <a className="text-link" href={`/projects/${project.slug}/`} aria-label={`Read the ${project.name} case study`}>
            Read case study <ArrowRight />
          </a>
        </div>
      </article>
    ))}
    <p className="guest-note">The three team demos use fictional data and may take a minute to load.</p>
  </section>
}
