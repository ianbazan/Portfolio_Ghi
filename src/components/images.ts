// Índice de imágenes de src/assets/work/ por nombre de archivo (sin extensión).

const files = import.meta.glob('../assets/work/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

export const byName: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '')
  byName[base] = url
}

// ¿Ya existe la imagen con ese nombre?
export function hasShot(name: string) {
  return name in byName
}
