import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { github, projects } from './content'
import ProjectPreview from './ProjectPreviews'

function ProjectLinks({ project }) {
  return (
    <>
      <a className="link" href={`${github}/${project.name}`} target="_blank" rel="noopener noreferrer"
        aria-label={`${project.name} on GitHub`}>GitHub <ArrowUpRight /></a>
      {project.site && <a className="link" href={project.site} target="_blank" rel="noopener noreferrer">
        Visit site <ArrowUpRight />
      </a>}
    </>
  )
}

export default function Projects() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const dialog = useRef(null)

  function viewProject(i) {
    setIndex(i)
    if (!dialog.current.open) dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <section id="projects">
      <div className="projects-heading">
        <h2>Selected projects</h2>
        <p>Interactive previews use sample data.</p>
      </div>
      {projects.map((item, i) => (
        <article key={item.name}>
          <div className="project-info">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p className="stack">{item.stack.join(' · ')}</p>
            <div className="project-links">
              <button className="link" aria-haspopup="dialog" aria-label={`Details about ${item.name}`}
                onClick={() => viewProject(i)}>Details <ArrowRight /></button>
              <ProjectLinks project={item} />
            </div>
          </div>
          <ProjectPreview name={item.name} />
        </article>
      ))}
      <dialog ref={dialog} aria-labelledby="project-name" onClick={event => {
        if (event.target === dialog.current) dialog.current.close()
      }}>
        <div className="detail">
          <button className="icon-button close" aria-label="Close project" onClick={() => dialog.current.close()}><X /></button>
          <h2 id="project-name" aria-live="polite">{project.name}</h2>
          <p>{project.description}</p>
          <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <p className="stack">{project.stack.join(' · ')}</p>
          <div className="actions">
            <ProjectLinks project={project} />
            <button className="link" onClick={() => viewProject((index + 1) % projects.length)}>Next project <ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
