import Modelo1 from './models/Modelo1'
import Modelo2 from './models/Modelo2'
import Modelo3 from './models/Modelo3'
import './models/switcher.css'

// Tres propuestas de portafolio para comparar. Se elige con ?modelo=1|2|3 en la URL.
const MODELS = [
  { id: '1', name: 'Collage', View: Modelo1 },
  { id: '2', name: 'Hoja de contactos', View: Modelo2 },
  { id: '3', name: 'Seis identidades', View: Modelo3 },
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
