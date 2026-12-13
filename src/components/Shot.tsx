// Muestra una imagen de src/assets/work/ por su nombre (sin extensión).
// Si la imagen aún no existe, dibuja un marcador con trama de líneas
// y el nombre de archivo esperado, para saber qué exportar desde Figma.

const files = import.meta.glob('../assets/work/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const byName: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '')
  byName[base] = url
}

type Props = {
  name: string
  alt: string
  className?: string
}

export function Shot({ name, alt, className = '' }: Props) {
  const src = byName[name]
  if (src) {
    return <img className={`shot ${className}`} src={src} alt={alt} loading="lazy" decoding="async" />
  }
  return (
    <div className={`shot shot--empty ${className}`} role="img" aria-label={alt}>
      <span className="shot__file">{name}.jpg</span>
    </div>
  )
}
