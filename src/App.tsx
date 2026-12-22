import { Cursor } from './components/Cursor'
import { Lightbox } from './components/Lightbox'
import Modelo1 from './models/Modelo1'
import Modelo2 from './models/Modelo2'
import Modelo3 from './models/Modelo3'
import './models/switcher.css'

// Propuestas de portafolio para comparar. Se elige con ?modelo=1|2|3 en la URL.
// El 1 es el aprobado por la clienta; el 2 y el 3 son variantes con carpetas transparentes.
const MODELS = [
  { id: '1', name: 'Collage', View: Modelo1 },
  { id: '2', name: 'Carpetas', View: Modelo2 },
  { id: '3', name: 'Archivero', View: Modelo3 },
]

function currentModel() {
  const id = new URLSearchParams(window.location.search).get('modelo')
  return MODELS.find((m) => m.id === id) ?? MODELS[0]
}

export default function App() {
  const model = currentModel()
  const { View } = model

  return (
    <>
      <View />
      <Lightbox />
      <Cursor />
      <nav className="switcher" aria-label="Elegir modelo de portafolio">
        <span className="switcher__label">Modelo</span>
        {MODELS.map((m) => (
          <a
            key={m.id}
            href={`?modelo=${m.id}`}
            aria-current={m.id === model.id ? 'page' : undefined}
            title={m.name}
          >
            <span className="switcher__num">{m.id}</span>
            <span className="switcher__name">{m.name}</span>
          </a>
        ))}
      </nav>
    </>
  )
}
