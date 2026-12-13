# Portfolio_Ghi

Portafolio web de Ghire Gago Coronel, diseñadora gráfica. Hecho con React, TypeScript y Vite.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # versión final en dist/
```

## Dónde está cada cosa

- `src/data.ts`: todos los textos (experiencias, proyectos de fotografía, herramientas, contacto).
- `src/App.tsx`: estructura de la página.
- `src/index.css`: estilos.
- `src/assets/work/`: imágenes de los trabajos.

## Imágenes

Cada imagen se busca por su nombre en `src/assets/work/` (`.jpg`, `.png`, `.webp` o `.avif`).
Mientras falte, la página muestra un recuadro con trama y el nombre de archivo que espera,
por ejemplo `padrino-1.jpg`, `retrato.jpg` o `infancia-3.jpg`. Basta con exportar la imagen
con ese nombre a la carpeta para que aparezca.
