import { useEffect, useRef } from 'react'

export default function Desk() {
  const host = useRef(null)
  useEffect(() => {
    const element = host.current
    const canvas = element.querySelector('canvas')
    let cancelled = false
    let release
    if (!canvas.getContext('webgl2', {alpha:true, antialias:true})) return
    import('./scene').then(({ buildDesk }) => {
      if (!cancelled) release = buildDesk(canvas)
    }).catch(() => element.classList.remove('ready'))
    return () => { cancelled = true; release?.() }
  }, [])

  return <div className="desk" ref={host} role="img" aria-label="A smiling retro computer, a potted plant and a coffee mug on Rajan’s desk">
    <img className="fallback" src="/desk.svg" alt="" />
    <canvas aria-hidden="true" />
  </div>
}
