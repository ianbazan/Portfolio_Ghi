// Modelo 3 · Seis identidades
// Muestra su punto fuerte, la gestión multimarca: cada marca ocupa una pantalla con su propio color,
// sus piezas y su resultado medible. Una línea de tiempo arriba resume el recorrido.
import type { CSSProperties } from 'react'
import { Shot } from '../components/Shot'
import {
  certifications,
  contact,
  education,
  expertise,
  jobs,
  languages,
  person,
  photoProjects,
  softSkills,
  tools,
} from '../data'
import './modelo3.css'

const TL_START = { y: 2024, m: 1 }
const TL_END = { y: 2026, m: 12 } // "hoy"
const months = (s: string | null) => {
  const [y, m] = (s ?? `${TL_END.y}-${TL_END.m}`).split('-').map(Number)
  return (y - TL_START.y) * 12 + (m - TL_START.m)
}
const SPAN = months(null) + 1

function Timeline() {
  const ordered = [...jobs].reverse() // de la más antigua a la más reciente
  return (
    <div className="m3-tl">
      <div className="m3-tl__years" aria-hidden="true">
        <span>2024</span>
        <span>2025</span>
        <span>2026</span>
      </div>
      <ol className="m3-tl__rows" aria-label="Recorrido de 2024 a hoy">
      {ordered.map((job, i) => {
        const left = (months(job.start) / SPAN) * 100
        const width = ((months(job.end) - months(job.start) + 1) / SPAN) * 100
        const style = {
          '--left': `${left}%`,
          '--width': `${width}%`,
          '--g': job.brand.ground,
          '--ink': job.brand.ink,
          '--i': i,
        } as CSSProperties
        return (
          <li className="m3-tl__row" style={style} key={job.id}>
            <a className="m3-tl__link" href={`#m3-${job.id}`}>
              <span className="m3-tl__name">{job.company}</span>
              <span className="m3-tl__track" aria-hidden="true">
                <span className="m3-tl__bar" />
              </span>
              <span className="m3-sr">, {job.roles.map((r) => r.period).join(' y ')}</span>
            </a>
          </li>
        )
      })}
      </ol>
    </div>
  )
}

export default function Modelo3() {
  const photoPicks = ['solista-1', 'artistas-1', 'infancia-2', 'solista-2', 'infancia-5', 'artistas-3']

  return (
    <div className="m3">
      <a className="m3-skip" href="#m3-main">
        Saltar al contenido
      </a>

      <header className="m3-head">
        <a className="m3-mark" href="#m3-top">
          {person.short}
        </a>
        <nav aria-label="Secciones">
          <a href="#m3-marcas">Marcas</a>
          <a href="#m3-fotos">Fotografía</a>
          <a href="#m3-perfil">Perfil</a>
          <a className="m3-btn m3-btn--small" href="#m3-contacto">
            Contactar
          </a>
        </nav>
      </header>

      <main id="m3-main">
        <section className="m3-hero m3-wrap" id="m3-top" aria-labelledby="m3-title">
          <div className="m3-hero__copy" data-enter>
            <h1 id="m3-title">Una diseñadora, seis identidades.</h1>
            <p>
              Soy Ghire Gago, lead designer en Lima. Llevo el branding, las redes y las campañas de marcas en Perú,
              Italia y Estados Unidos, y adapto mi trabajo a la voz de cada una.
            </p>
            <div className="m3-actions">
              <a className="m3-btn" href="#m3-marcas">
                Ver las marcas
              </a>
              <a className="m3-btn m3-btn--ghost" href={`mailto:${contact.email}`}>
                Escríbeme
              </a>
            </div>
          </div>
          <Timeline />
        </section>

        <div id="m3-marcas">
          {jobs.map((job) => {
            const style = {
              '--g': job.brand.ground,
              '--ink': job.brand.ink,
              '--a': job.brand.accent,
            } as CSSProperties
            const [lead, ...rest] = job.pieces
            return (
              <section className="m3-brand" id={`m3-${job.id}`} style={style} key={job.id} aria-labelledby={`m3-${job.id}-t`}>
                <div className="m3-wrap m3-brand__grid">
                  <div className="m3-brand__info">
                    <h2 id={`m3-${job.id}-t`}>{job.company}</h2>
                    <ul className="m3-roles">
                      {job.roles.map((r) => (
                        <li key={r.title}>
                          {r.title} <span>{r.period}</span>
                        </li>
                      ))}
                      <li>
                        {job.where}, {job.mode.toLowerCase()}
                      </li>
                    </ul>
                    {job.results[0] && (
                      <p className="m3-result">
                        <strong>{job.results[0].value}</strong>
                        <span>{job.results[0].label}</span>
                      </p>
                    )}
                    <ul className="m3-points">
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="m3-brand__work">
                    <figure className="m3-tile m3-tile--lead">
                      <Shot name={lead.img} alt={lead.alt} />
                    </figure>
                    {rest.slice(0, 2).map((p) => (
                      <figure className="m3-tile" key={p.img}>
                        <Shot name={p.img} alt={p.alt} />
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        <section className="m3-photo m3-wrap" id="m3-fotos" aria-labelledby="m3-photo-t">
          <div className="m3-photo__text">
            <h2 id="m3-photo-t">También fotografío.</h2>
            <p>
              Estudié fotografía en Fuera de Foco y la uso en mi trabajo comercial. Fuera de él retrato música en vivo y
              los barrios donde crecí.
            </p>
            <ul className="m3-series">
              {photoProjects.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>
                  <span>{p.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="m3-photo__grid">
            {photoPicks.map((ph, i) => (
              <figure className="m3-tile" key={ph}>
                <Shot name={ph} alt={`Fotografía personal ${i + 1}`} />
              </figure>
            ))}
          </div>
        </section>

        <section className="m3-profile" id="m3-perfil" aria-labelledby="m3-profile-t">
          <div className="m3-wrap">
            <h2 id="m3-profile-t">Perfil</h2>
            <div className="m3-profile__grid">
              <div>
                <h3>Lo que hago</h3>
                <p>{expertise.join(', ')}.</p>
                <h3>Cómo trabajo</h3>
                <p>{softSkills.join(', ')}.</p>
                <h3>Idiomas</h3>
                <p>{languages}.</p>
              </div>
              <div>
                <h3>Herramientas</h3>
                <ul className="m3-tools">
                  {tools.map((t) => (
                    <li key={t.name}>
                      <span>{t.name}</span>
                      <span>{t.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Formación</h3>
                <ul className="m3-edu">
                  {[...education, ...certifications].map((e) => (
                    <li key={e.title}>
                      <strong>{e.title}</strong>
                      <span>
                        {e.place}, {e.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="m3-contact" id="m3-contacto" aria-labelledby="m3-contact-t">
          <div className="m3-wrap">
            <h2 id="m3-contact-t">Cuéntame de tu marca.</h2>
            <a className="m3-contact__mail" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p className="m3-contact__more">
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {contact.phone}
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="m3-foot m3-wrap">
        <span>{person.name}, 2026</span>
        <a href="#m3-top">Volver arriba</a>
      </footer>
    </div>
  )
}
