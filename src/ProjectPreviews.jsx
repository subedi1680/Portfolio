import { lazy, Suspense, useRef, useState } from 'react'
import { IconButton, useMediaQuery } from '@mui/material'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import './previews.css'

const GalleryDialog = lazy(() => import('./GalleryDialog'))
const originals = import.meta.glob('./assets/projects/*.webp', { eager: true, import: 'default' })
const compact = import.meta.glob('./assets/projects/compact/*.webp', { eager: true, import: 'default' })
const previews = new Map(Object.entries(originals).map(([file, url]) =>
  [url, compact[file.replace('/projects/', '/projects/compact/')]]))

// Keep the last loaded image in place until the requested slide can crossfade in.
function Slides({ screens, index, priority, full }) {
  const [loaded, setLoaded] = useState([])
  const [last, setLast] = useState(index)
  const shown = loaded.includes(index) ? index : last
  if (shown !== last) setLast(shown)
  return screens.map(({ image, alt }, i) => {
    if (i !== index && i !== shown && !loaded.includes(i)) return null
    const small = !full && previews.get(image)
    return <img key={image} src={image} alt={alt} width="1800" height="1260"
      srcSet={small ? `${small} 860w, ${image} 1800w` : undefined}
      sizes={small ? '(max-width: 650px) 88vw, (max-width: 950px) 600px, min(46vw, 590px)' : undefined}
      loading={priority || full || i !== shown ? 'eager' : 'lazy'} decoding="async"
      aria-hidden={i !== shown} onLoad={() => setLoaded(ids => ids.includes(i) ? ids : [...ids, i])} />
  })
}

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
  const [open, setOpen] = useState()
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
          <Slides screens={screens} index={index} priority={priority} />
          <span className="expand"><Expand size={17} /></span>
        </span>
      </button>
      {controls}
    </div>
    {open !== undefined && <Suspense fallback={null}>
      <GalleryDialog open={open} onClose={() => setOpen(false)} onKeyDown={onKeyDown}
        restoreFocus={() => trigger.current?.focus({ preventScroll: true })}
        project={project} current={current} swipe={swipe} controls={controls}>
        <Slides screens={screens} index={index} full />
      </GalleryDialog>
    </Suspense>}
  </>
}
