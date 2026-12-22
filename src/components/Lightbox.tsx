// Visor de imágenes: al tocar cualquier imagen del portafolio, se abre sola en pantalla.
// Escucha los clics en toda la página, así sirve para los tres modelos sin tocar cada imagen.
// Las imágenes de un mismo grupo (el elemento más cercano con data-gallery) se recorren con flechas.
import { useCallback, useEffect, useRef, useState } from 'react'
import './lightbox.css'

type Item = { src: string; alt: string; w: number; h: number }

function toItem(img: HTMLImageElement): Item {
  return { src: img.currentSrc || img.src, alt: img.alt, w: img.naturalWidth, h: img.naturalHeight }
}

export function Lightbox() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [items, setItems] = useState<Item[]>([])
  const [index, setIndex] = useState(0)

  const go = useCallback(
    (step: number) => setIndex((i) => (items.length ? (i + step + items.length) % items.length : 0)),
    [items.length],
  )

  // Clic en una imagen: se abre el visor. Va en fase de captura para adelantarse a otros
  // clics (por ejemplo, la carpeta del modelo 2 que abre la ficha del proyecto).
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const img = (e.target as Element | null)?.closest?.('img.shot') as HTMLImageElement | null
      if (!img || img.closest('.lb')) return
      e.preventDefault()
      e.stopPropagation()
      const group = img.closest('[data-gallery]')
      const imgs = group ? Array.from(group.querySelectorAll<HTMLImageElement>('img.shot')) : [img]
      setItems(imgs.map(toItem))
      setIndex(Math.max(0, imgs.indexOf(img)))
      dialog.current?.showModal()
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  // Flechas del teclado mientras está abierto (Escape lo cierra el propio <dialog>).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!dialog.current?.open) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  // Deslizar con el dedo en el celular.
  const touchX = useRef<number | null>(null)

  const item = items[index]
  const many = items.length > 1

  return (
    <dialog
      ref={dialog}
      className="lb"
      aria-label="Imagen ampliada"
      onClose={() => setItems([])}
      onClick={(e) => {
        // Tocar el fondo (fuera de la imagen y los botones) cierra el visor.
        if (e.target === e.currentTarget || (e.target as Element).classList.contains('lb__stage')) dialog.current?.close()
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null || !many) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      {item && (
        <>
          <div className="lb__stage">
            <img
              key={item.src}
              className="lb__img"
              src={item.src}
              alt={item.alt}
              // Cabe en pantalla a lo ancho y a lo alto, y no pasa del doble de su tamaño real
              // (más grande se vería borrosa). El alto sale solo, sin deformarla.
              style={{
                width: item.w
                  ? `min(${item.w * 2}px, 100%, calc((100dvh - 10rem) * ${(item.w / item.h).toFixed(4)}))`
                  : undefined,
              }}
            />
          </div>

          <div className="lb__bar">
            <p className="lb__caption">{item.alt}</p>
            {many && (
              <p className="lb__count" aria-live="polite">
                {index + 1} / {items.length}
              </p>
            )}
          </div>

          {many && (
            <>
              <button type="button" className="lb__nav lb__nav--prev" onClick={() => go(-1)} aria-label="Imagen anterior">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button type="button" className="lb__nav lb__nav--next" onClick={() => go(1)} aria-label="Imagen siguiente">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <button type="button" className="lb__close" onClick={() => dialog.current?.close()} autoFocus>
            Cerrar
          </button>
        </>
      )}
    </dialog>
  )
}
