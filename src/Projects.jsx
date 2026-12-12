import { useState } from 'react'
import { Button, Dialog, DialogTitle, DialogContent, IconButton } from '@mui/material'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { github, projects } from './content'
import ProjectPreview from './ProjectPreviews'

function Links({ project }) {
  return <>
    {project.site && <Button variant="outlined" href={project.site} target="_blank" rel="noreferrer"
      aria-label={`Visit ${project.name} site`} endIcon={<ArrowUpRight />}>Visit site</Button>}
    <Button href={`${github}/${project.name}`} target="_blank" rel="noreferrer"
      aria-label={`${project.name} on GitHub`} endIcon={<ArrowUpRight />}>GitHub</Button>
  </>
}

export default function Projects() {
  const [selected, select] = useState(projects[0])
  const [open, setOpen] = useState(false)
  return <section className="wrap" id="projects">
    <h2>Selected projects</h2>
    <p>Try the previews here or visit the guest sites. The demos use sample data and may take a minute to start.</p>
    <div className="grid">
      {projects.map(project => <article className="work" key={project.name}>
        <ProjectPreview name={project.name} />
        <div className="summary">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <button className="details" onClick={() => {select(project); setOpen(true)}} aria-haspopup="dialog"
            aria-label={`Details about ${project.name}`}>Project details <ArrowRight size={17} /></button>
          <div className="actions"><Links project={project} /></div>
        </div>
      </article>)}
    </div>
    <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="detail-title" maxWidth="sm" fullWidth>
      <DialogTitle id="detail-title">{selected.name}
        <IconButton aria-label="Close project" onClick={() => setOpen(false)}><X /></IconButton>
      </DialogTitle>
      <DialogContent className="detail">
        <strong>{selected.stack.join(' · ')}</strong>
        <ul>{selected.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <div className="actions"><Links project={selected} /></div>
      </DialogContent>
    </Dialog>
  </section>
}
