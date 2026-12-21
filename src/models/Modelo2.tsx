// Modelo 2 · Hoja de contactos
// El portafolio como la hoja de contactos de una fotógrafa: tiras de película sobre papel,
// cuadros numerados y marcas de lápiz graso que señalan lo mejor.
import type { ReactNode } from 'react'
import { Shot } from '../components/Shot'
import {
  certifications,
  contact,
  education,
  expertise,
  intro,
  jobs,
  languages,
  person,
  photoProjects,
  tools,
} from '../data'
import './modelo2.css'

type Frame = { img: string; alt: string }

// Círculo de lápiz graso dibujado a mano alrededor de un cuadro.
function Circle() {
  return (
    <svg className="m2-circle" viewBox="0 0 200 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M104 8C46 6 8 34 9 80c1 44 44 72 98 70 54-2 86-34 84-74C189 34 150 9 96 12 70 13 52 20 40 30" />
    </svg>
  )
}

function Strip({
  frames,
  start = 1,
  pick,
  label,
}: {
  frames: Frame[]
  start?: number
  pick?: number
  label?: ReactNode
}) {
  return (
    <div className="m2-strip">
      <div className="m2-strip__frames">
        {frames.map((f, i) => (
          <figure className="m2-frame" key={f.img}>
            <span className="m2-frame__img">
              <Shot name={f.img} alt={f.alt} />
            </span>
            <span className="m2-frame__n" aria-hidden="true">
              {start + i}
              {i % 2 ? 'A' : ''}
            </span>
            {pick === i && <Circle />}
          </figure>
        ))}
      </div>
      {label && <p className="m2-strip__edge">{label}</p>}
    </div>
  )
}

export default function Modelo2() {
  const heroFrames: Frame[] = [
    { img: 'solista-1', alt: 'Frickies en concierto, guitarra en mano' },
    { img: 'artistas-1', alt: 'Artista tocando guitarra bajo luz roja' },
    { img: 'solista-2', alt: 'Frickies cantando al micrófono' },
    { img: 'artistas-3', alt: 'Banda en escena' },
    { img: 'solista-3', alt: 'Frickies de perfil con guitarra' },
  ]

  return (
    <div className="m2">
      <a className="m2-skip" href="#m2-main">
        Saltar al contenido
      </a>

      <header className="m2-head">
        <a className="m2-mark" href="#m2-top">
          {person.short}
        </a>
        <nav aria-label="Secciones">
          <a href="#m2-trabajo">Trabajo</a>
          <a href="#m2-fotos">Fotografía</a>
          <a href="#m2-ficha">Ficha</a>
          <a href="#m2-contacto">Contacto</a>
        </nav>
      </header>

      <main id="m2-main">
        <section className="m2-hero" id="m2-top" aria-labelledby="m2-name">
          <div className="m2-wrap m2-hero__text">
            <h1 id="m2-name" className="m2-name">
              <span>Ariana Ghire</span>
              <span>Gago Coronel</span>
            </h1>
            <div className="m2-hero__aside">
              <p className="m2-lede">
                Lead designer y diseñadora gráfica en Lima. Dirijo branding y campañas para marcas de Perú, Italia y
                Estados Unidos, y fotografío música en vivo.
              </p>
              <div className="m2-actions">
                <a className="m2-btn" href={`mailto:${contact.email}`}>
                  Escríbeme
                </a>
                <a className="m2-link" href={contact.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="m2-hero__strip">
            <Strip frames={heroFrames} start={12} pick={2} label="GG 400  LIMA 2026  SAFETY FILM" />
            <p className="m2-note m2-note--hero" aria-hidden="true">
              esta
            </p>
          </div>
        </section>

        <section className="m2-wrap m2-work" id="m2-trabajo" aria-labelledby="m2-work-t">
          <div className="m2-section-head">
            <h2 id="m2-work-t">Trabajo</h2>
            <p className="m2-note">6 marcas, de 2024 a hoy</p>
          </div>

          {jobs.map((job, idx) => (
            <article className="m2-roll" key={job.id} aria-labelledby={`m2-${job.id}`}>
              <header className="m2-roll__head">
                <p className="m2-roll__n">Rollo {String(jobs.length - idx).padStart(2, '0')}</p>
                <h3 id={`m2-${job.id}`}>{job.company}</h3>
                <p className="m2-roll__meta">
                  {job.roles.map((r) => (
                    <span key={r.title}>
                      {r.title}, {r.period}
                    </span>
                  ))}
                  <span>
                    {job.where}, {job.mode.toLowerCase()}
                  </span>
                </p>
              </header>

              <Strip frames={job.pieces} start={1} pick={job.results.length ? 0 : undefined} />

              <div className="m2-roll__body">
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {job.results.length > 0 && (
                  <ul className="m2-results" aria-label="Resultados">
                    {job.results.map((r) => (
                      <li key={r.label}>
                        <strong>{r.value}</strong> {r.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="m2-darkroom" id="m2-fotos" aria-labelledby="m2-photo-t">
          <div className="m2-wrap">
            <div className="m2-section-head">
              <h2 id="m2-photo-t">Fotografía</h2>
              <p className="m2-note">proyectos personales</p>
            </div>
            {photoProjects.map((proj) => (
              <article className="m2-sheet" key={proj.id} aria-labelledby={`m2-${proj.id}`}>
                <div className="m2-sheet__head">
                  <h3 id={`m2-${proj.id}`}>{proj.title}</h3>
                  <p>{proj.note}</p>
                </div>
                <div className={`m2-sheet__grid m2-sheet__grid--${proj.photos.length}`}>
                  {proj.photos.map((ph, i) => (
                    <figure className="m2-frame" key={ph}>
                      <span className="m2-frame__img">
                        <Shot name={ph} alt={`${proj.title}, foto ${i + 1}`} />
                      </span>
                      <span className="m2-frame__n" aria-hidden="true">
                        {i + 1}
                      </span>
                      {i === 0 && (
                        <span className="m2-star" aria-hidden="true">
                          ★
                        </span>
                      )}
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="m2-wrap m2-ficha" id="m2-ficha" aria-labelledby="m2-ficha-t">
          <div className="m2-sleeve">
            <h2 id="m2-ficha-t">Ficha</h2>
            <p className="m2-sleeve__intro">{intro}</p>
            <dl>
              <div>
                <dt>Nombre</dt>
                <dd>{person.name}</dd>
              </div>
              <div>
                <dt>Lo que hago</dt>
                <dd>{expertise.join(', ')}.</dd>
              </div>
              <div>
                <dt>Herramientas</dt>
                <dd>
                  <ul className="m2-tools">
                    {tools.map((t) => (
                      <li key={t.name}>
                        {t.name} <span>{t.level.toLowerCase()}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Formación</dt>
                <dd>
                  {education.map((e) => (
                    <p key={e.title}>
                      {e.title}, {e.place} <span>({e.period})</span>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Certificados</dt>
                <dd>
                  {certifications.map((c) => (
                    <p key={c.title}>
                      {c.title}, {c.place} <span>({c.period})</span>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Idiomas</dt>
                <dd>{languages}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="m2-wrap m2-contact" id="m2-contacto" aria-labelledby="m2-contact-t">
          <h2 id="m2-contact-t">¿Hablamos?</h2>
          <a className="m2-contact__mail" href={`mailto:${contact.email}`}>
            {contact.email}
            <Circle />
          </a>
          <p className="m2-contact__more">
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp {contact.phone}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </section>
      </main>

      <footer className="m2-foot">
        <span>{person.name}, 2026</span>
        <a href="#m2-top">Volver arriba</a>
      </footer>
    </div>
  )
}
