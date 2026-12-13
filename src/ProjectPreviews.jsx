import { useRef, useState } from 'react'
import { Button, Dialog, DialogTitle, DialogContent, IconButton } from '@mui/material'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X, ZoomIn } from 'lucide-react'
import './previews.css'

export default function ProjectPreview({ project }) {
  const { name, screens } = project
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const touch = useRef(null)
  const current = screens[index]

  function step(by) {
    setIndex(i => (i + by + screens.length) % screens.length)
  }

  function onKeyDown(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  const swipe = {
    onTouchStart(event) {
      touch.current = event.touches.length === 1 ? event.touches[0] : null
    },
    onTouchEnd(event) {
      if (!touch.current) return
      const dx = event.changedTouches[0].clientX - touch.current.clientX
      const dy = event.changedTouches[0].clientY - touch.current.clientY
      touch.current = null
      if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy))) step(dx < 0 ? 1 : -1)
    },
  }

  const controls = <div className="screen-controls">
    <span aria-live="polite" aria-atomic="true">
      <span className="screen-count">{index + 1} / {screens.length}</span>
      {current.title}
    </span>
    <IconButton color="inherit" onClick={() => step(-1)} aria-label={`Previous ${name} screenshot`}>
      <ChevronLeft size={20} />
    </IconButton>
    <IconButton color="inherit" onClick={() => step(1)} aria-label={`Next ${name} screenshot`}>
      <ChevronRight size={20} />
    </IconButton>
  </div>

  return <>
    <div className="gallery" data-project={name} role="group" aria-label={`${name} screenshots`} onKeyDown={onKeyDown}>
      <button className="screen" aria-label={`Enlarge ${name} screenshot and view project details`}
        aria-haspopup="dialog" onClick={() => setOpen(true)} {...swipe}>
        {screens.map((screen, i) => (
          <img key={screen.image} src={screen.image} alt={screen.alt} width="1800" height="1260"
            loading="lazy" decoding="async" aria-hidden={i !== index} />
        ))}
        <span className="expand"><Expand size={17} /></span>
      </button>
      {controls}
    </div>
    <Dialog open={open} onClose={() => setOpen(false)} onKeyDown={onKeyDown}
      aria-labelledby={`${name}-detail`} fullWidth maxWidth="md" className="screen-dialog">
      <DialogTitle id={`${name}-detail`}>
        {name}
        <IconButton color="inherit" aria-label="Close gallery" onClick={() => setOpen(false)}><X /></IconButton>
      </DialogTitle>
      <DialogContent>
        <a className="full-shot" href={current.image} target="_blank" rel="noopener noreferrer"
          aria-label={`Open ${current.title} screenshot at full resolution`} {...swipe}>
          <img src={current.image} width="1800" height="1260" alt={current.alt} />
          <span className="expand"><ZoomIn size={18} /></span>
        </a>
        {controls}
        <p>{project.details}</p>
        <Button href={project.site} target="_blank" rel="noopener noreferrer" variant="contained"
          endIcon={<ArrowUpRight />}>View live site</Button>
      </DialogContent>
    </Dialog>
  </>
}
