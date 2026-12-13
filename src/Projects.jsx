import { Button } from '@mui/material'
import { ArrowUpRight, CodeXml } from 'lucide-react'
import { github, projects } from './content'
import ProjectPreview from './ProjectPreviews'

export default function Projects() {
  return <section className="wrap" id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Selected projects</h2>
    <p>Explore the screenshots or try each app as a guest.</p>
    {projects.map(project => (
      <article className="work" key={project.name} aria-labelledby={project.name}>
        <ProjectPreview project={project} />
        <div className="summary">
          <h3 id={project.name}>{project.name}</h3>
          <p>{project.description}</p>
          <ul className="stack" aria-label="Technologies">
            {project.stack.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
          <div className="actions">
            <Button variant="contained" href={project.site} target="_blank" rel="noopener noreferrer"
              aria-label={`View ${project.name} live site`} endIcon={<ArrowUpRight />}>View live site</Button>
            <Button href={`${github}/${project.name}`} target="_blank" rel="noopener noreferrer"
              color="inherit" aria-label={`View ${project.name} on GitHub`} startIcon={<CodeXml />}>GitHub</Button>
          </div>
        </div>
      </article>
    ))}
    <p className="guest-note">The demos use fictional data and may take a minute to load.</p>
  </section>
}
