import { useRef, useState } from 'react'
import { Button, Dialog, DialogTitle, DialogContent, IconButton, useMediaQuery } from '@mui/material'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X, ZoomIn } from 'lucide-react'
import './previews.css'

// Measure the stationary button so the tilted image never changes its own hit area.
function tiltScreen({ currentTarget, pointerType, clientX, clientY }) {
  if (pointerType !== 'mouse') return
  const rect = currentTarget.getBoundingClientRect()
  const x = Math.min((clientX - rect.left) / rect.width, 1) - 0.5
  const y = Math.min((clientY - rect.top) / rect.height, 1) - 0.5
  currentTarget.style.setProperty('--tilt', `rotateX(${-6 * y}deg) rotateY(${7 * x}deg)`)
}

function resetScreen(event) {
  event.currentTarget.style.removeProperty('--tilt')
}

export default function ProjectPreview({ project, priority = false }) {
  const { name, screens } = project
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const touch = useRef(null)
  const current = screens[index]
  const canTilt = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

  function step(by) {
    setIndex(i => (i + by + screens.length) % screens.length)
  }

  function openGallery() {
    // Release focus before the modal hides the rest of the page from assistive technology.
    trigger.current.blur()
    setOpen(true)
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

  const images = screens.map((screen, i) => (
    <img key={screen.image} src={screen.image} alt={screen.alt} width="1800" height="1260"
      loading={priority && i === 0 ? 'eager' : 'lazy'} decoding="async" aria-hidden={i !== index} />
  ))

  const controls = <div className="screen-controls">
    <span aria-live="polite" aria-atomic="true">
      <span className="screen-count">{index + 1} / {screens.length}</span>
      <span className="screen-title" key={index}>{current.title}</span>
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
        ref={trigger} aria-haspopup="dialog" onClick={openGallery} {...swipe}
        onPointerMove={canTilt ? tiltScreen : undefined}
        onPointerLeave={resetScreen} onPointerCancel={resetScreen}>
        <span className="screen-plane">
          {images}
          <span className="expand"><Expand size={17} /></span>
        </span>
      </button>
      {controls}
    </div>
    <Dialog open={open} onClose={() => setOpen(false)} onKeyDown={onKeyDown}
      slotProps={{ transition: { onExited: () => trigger.current?.focus({ preventScroll: true }) } }}
      aria-labelledby={`${project.slug}-detail`} fullWidth maxWidth="md" className="screen-dialog">
      <DialogTitle id={`${project.slug}-detail`}>
        {name}
        <IconButton autoFocus color="inherit" aria-label="Close gallery" onClick={() => setOpen(false)}><X /></IconButton>
      </DialogTitle>
      <DialogContent>
        <a className="full-shot" href={current.image} target="_blank" rel="noopener noreferrer"
          aria-label={`Open ${current.title} screenshot at full resolution`} {...swipe}>
          {images}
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
