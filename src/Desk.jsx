import { useEffect, useRef } from 'react'
import still from './assets/desk.webp'

export default function Desk() {
  const host = useRef(null)
  useEffect(() => {
    const element = host.current
    const canvas = element.querySelector('canvas')
    const hero = element.closest('.hero')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0 }
    const fine = window.matchMedia('(any-pointer: fine)')
    let visible = false
    let requested = false
    let release
    let cancelled = false

    // Only pay for Three.js when someone can interact with the visible illustration.
    function activate() {
      if (!visible || requested || motion.matches || !fine.matches || navigator.connection?.saveData) return
      requested = true
      if (!canvas.getContext('webgl2', { alpha: true, antialias: true })) return
      import('./scene').then(({ buildDesk }) => {
        if (!cancelled) release = buildDesk(canvas, pointer, motion)
      }).catch(() => element.classList.remove('ready'))
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(element)

    function aim(x, y) {
      pointer.x = x
      pointer.y = y
      // Keep a small response while the interactive scene loads.
      if (!element.classList.contains('ready')) {
        element.querySelector('.fallback').style.translate = `${x * 0.7}% ${y * 0.8}%`
      }
    }

    function center() {
      aim(0, 0)
      element.querySelector('.fallback').style.removeProperty('translate')
    }

    function track(event) {
      if (event.pointerType === 'touch' || motion.matches) return
      activate()
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      // Ease into the limits when the pointer moves beyond the desk itself.
      const dx = (event.clientX - rect.left) / rect.width - 0.5
      const dy = (event.clientY - rect.top) / rect.height - 0.45
      aim(Math.tanh(dx * 2.4), Math.tanh(dy * 2.1))
    }

    hero.addEventListener('pointermove', track, { passive: true })
    hero.addEventListener('pointerleave', center)
    hero.addEventListener('pointercancel', center)
    window.addEventListener('blur', center)
    motion.addEventListener('change', center)

    return () => {
      cancelled = true
      observer.disconnect()
      release?.()
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', center)
      hero.removeEventListener('pointercancel', center)
      window.removeEventListener('blur', center)
      motion.removeEventListener('change', center)
    }
  }, [])

  return <div className="desk" ref={host} role="img" aria-label="A smiling retro computer, a potted plant and a coffee mug on Rajan’s desk">
    <img className="fallback" src={still} fetchPriority="high" alt="" />
    <canvas aria-hidden="true" />
  </div>
}
