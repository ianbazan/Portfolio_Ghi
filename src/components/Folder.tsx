// Carpeta transparente con piezas (flyers, posts, fotos) asomando por arriba.
// Al pasar el cursor por una pieza, sube un poco más fuera de la carpeta.
// La usan los modelos 2 y 3; cada uno le da su propio tamaño y estilo con una clase.
import type { CSSProperties, ReactNode } from 'react'
import { hasShot } from './images'
import { Shot } from './Shot'
import './folder.css'

export type FolderItem = { img: string; alt: string; brand?: string; tint?: Tint }
export type Tint = { ground: string; ink: string; accent: string }

type Props = {
  items: FolderItem[]
  tab: ReactNode // texto de la pestaña
  tint: Tint // colores de la marca: pintan la pestaña y los flyers de muestra
  brand?: string // nombre que se ve en los flyers de muestra mientras faltan imágenes
  className?: string
  children?: ReactNode // lo que va impreso sobre el plástico del frente
}

// Reparte las piezas en abanico: posición, giro y altura de cada una.
function layout(n: number, i: number) {
  const width = n <= 3 ? 42 : n <= 4 ? 38 : n <= 5 ? 33 : 30 // % del ancho de la carpeta
  // Margen a cada lado para que las piezas de los extremos, ya giradas, no se salgan de la carpeta
  const edge = 7
  const span = 100 - width - edge * 2
  const x = n === 1 ? (100 - width) / 2 : edge + (span * i) / (n - 1)
  const mid = (n - 1) / 2
  const r = (i - mid) * (n > 4 ? 2.4 : 3.4) + (i % 2 ? 1 : -1)
  const y = Math.abs(i - mid) * 3 + (i % 2 ? 4 : 0)
  return { width, x, r, y }
}

// Flyer de muestra: ocupa el lugar de la pieza hasta que llegue la imagen real.
// Si la pieza trae su propia marca (carpetas que mezclan marcas), usa sus colores.
function Mock({ item, brand, i }: { item: FolderItem; brand?: string; i: number }) {
  const style = item.tint
    ? ({ '--ground': item.tint.ground, '--ink': item.tint.ink, '--accent': item.tint.accent } as CSSProperties)
    : undefined
  return (
    <div className={`fd-mock fd-mock--${i % 3}`} style={style} role="img" aria-label={item.alt}>
      <span className="fd-mock__brand">{item.brand ?? brand}</span>
      <span className="fd-mock__shape" aria-hidden="true" />
      <span className="fd-mock__lines" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="fd-mock__file">{item.img}.jpg</span>
    </div>
  )
}

export function Folder({ items, tab, tint, brand, className = '', children }: Props) {
  const style = {
    '--ground': tint.ground,
    '--ink': tint.ink,
    '--accent': tint.accent,
  } as CSSProperties

  return (
    <div className={`fd ${className}`} style={style} data-gallery>
      <div className="fd__back" aria-hidden="true" />

      <ul className="fd__pieces">
        {items.map((item, i) => {
          const { width, x, r, y } = layout(items.length, i)
          const pos = {
            '--w': `${width}%`,
            '--x': `${x}%`,
            '--r': `${r}deg`,
            '--y': `${y}%`,
            '--d': `${i * 70}ms`,
          } as CSSProperties
          return (
            <li className="fd__piece" style={pos} key={item.img}>
              {hasShot(item.img) ? <Shot name={item.img} alt={item.alt} /> : <Mock item={item} brand={brand} i={i} />}
            </li>
          )
        })}
      </ul>

      <div className="fd__front">
        <span className="fd__tab">{tab}</span>
        {children}
      </div>
    </div>
  )
}
