// Cursor propio: un punto que sigue al mouse y un anillo que lo persigue con suavidad.
// Cambia según lo que hay debajo: crece sobre enlaces y botones, y sobre una imagen
// muestra "Ver". Solo con mouse o trackpad; en pantallas táctiles queda el de siempre.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './cursor.css'

type Mode = 'default' | 'link' | 'view'

const CLICKABLE = 'a, button, [role="button"], .m2-card, label, summary'

function canUse() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

// El cursor tiene que estar dentro del diálogo abierto de más arriba (ficha o visor):
// los diálogos se dibujan por encima de todo y lo taparían.
function topLayer(): HTMLElement {
  const open = document.querySelectorAll<HTMLDialogElement>('dialog[open]')
  return open.length ? open[open.length - 1] : document.body
}

export function Cursor() {
  const [enabled] = useState(canUse)
  const [mode, setMode] = useState<Mode>('default')
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [host, setHost] = useState<HTMLElement>(() => document.body)

  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -100, y: -100 })
  const trail = useRef({ x: -100, y: -100 })
  const shown = useRef(false)

  // Oculta la flecha del sistema mientras el cursor propio está activo.
  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    return () => document.documentElement.classList.remove('has-cursor')
  }, [enabled])

  // Movimiento: el punto va pegado al mouse, el anillo se acerca un poco en cada cuadro.
  useEffect(() => {
    if (!enabled) return
    const ease = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.2
    let frame = 0

    function tick() {
      const m = mouse.current
      const t = trail.current
      t.x += (m.x - t.x) * ease
      t.y += (m.y - t.y) * ease
      if (dot.current) dot.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${t.x}px, ${t.y}px, 0)`
      frame = requestAnimationFrame(tick)
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      if (!shown.current) {
        trail.current = { x: e.clientX, y: e.clientY } // al entrar, el anillo aparece donde está el mouse
        shown.current = true
        setVisible(true)
      }
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    function onOver(e: PointerEvent) {
      const el = e.target as Element | null
      if (!el?.closest) return
      const next: Mode = el.closest('img.shot') ? 'view' : el.closest(CLICKABLE) ? 'link' : 'default'
      setMode(next)
    }
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => {
      shown.current = false
      setVisible(false)
    }

    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  // Sigue al diálogo que esté abierto encima de todo.
  useEffect(() => {
    if (!enabled) return
    const observer = new MutationObserver(() => setHost(topLayer()))
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
    return () => observer.disconnect()
  }, [enabled])

  if (!enabled) return null

  const cls = ['cur', `cur--${mode}`, pressed && 'cur--down', visible && 'cur--on'].filter(Boolean).join(' ')
  return createPortal(
    <div className={cls} aria-hidden="true">
      <div className="cur__ring" ref={ring}>
        <span className="cur__shape">
          <span className="cur__label">Ver</span>
        </span>
      </div>
      <div className="cur__dot" ref={dot} />
    </div>,
    host,
  )
}
