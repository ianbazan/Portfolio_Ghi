// Modelo 3 · Archivero
// Un cajón de archivo sobre fondo negro: cada proyecto es una carpeta grande que, al bajar,
// se apila sobre la anterior y deja a la vista solo su pestaña. Fotografía va en el mismo cajón.
import { Fragment, type CSSProperties } from 'react'
import { Folder, type FolderItem, type Tint } from '../components/Folder'
import { contact, expertise, intro, jobs, languages, person, photoProjects, tools, type Result } from '../data'
import './modelo3.css'

const NEUTRAL: Tint = { ground: '#262626', ink: '#f2f2f2', accent: '#9a9a9a' }

type Entry = {
  id: string
  kind: 'Branding y redes' | 'Fotografía'
  title: string
  sub: string
  meta: string
  points: string[]
  results: Result[]
  items: FolderItem[]
  tint: Tint
}

function years(start: string, end: string | null) {
  const a = start.slice(0, 4)
  const b = end ? end.slice(0, 4) : 'hoy'
  return a === b ? a : `${a}–${b}`
}

const ENTRIES: Entry[] = [
  ...jobs.map<Entry>((j) => ({
    id: j.id,
    kind: 'Branding y redes',
    title: j.company,
    sub: j.roles.map((r) => r.title).join(' · '),
    meta: `${j.where} · ${j.mode} · ${years(j.start, j.end)}`,
    points: j.points,
    results: j.results,
    items: j.pieces.map((p) => ({ img: p.img, alt: p.alt })),
    tint: j.brand,
  })),
  ...photoProjects.map<Entry>((p) => ({
    id: p.id,
    kind: 'Fotografía',
    title: p.title,
    sub: `${p.photos.length} fotografías`,
    meta: 'Proyecto personal',
    points: [p.note],
    results: [],
    items: p.photos.slice(0, 5).map((ph, i) => ({ img: ph, alt: `${p.title}, foto ${i + 1}` })),
    tint: NEUTRAL,
  })),
]

const DRAWERS = [
  { label: 'Branding y redes', entries: ENTRIES.filter((e) => e.kind === 'Branding y redes') },
  { label: 'Fotografía', entries: ENTRIES.filter((e) => e.kind === 'Fotografía') },
]

const HERO_ITEMS: FolderItem[] = [jobs[1], jobs[0], jobs[3], jobs[2], jobs[5]].map((j) => {
  const p = j.pieces.find((x) => x.frame === 'polaroid') ?? j.pieces[0]
  return { img: p.img, alt: p.alt, brand: j.company, tint: j.brand }
})

const num = (i: number) => String(i + 1).padStart(2, '0')

export default function Modelo3() {
  return (
    <div className="m3">
      <a className="m3-skip" href="#m3-main">
        Saltar al contenido
      </a>

      <header className="m3-head">
        <a className="m3-mark" href="#m3-top">
          Archivo / {person.short}
        </a>
        <a className="m3-head__cta" href="#m3-contacto">
          Contacto
        </a>
      </header>

      <main id="m3-main">
        {/* ——— Portada ——— */}
        <section className="m3-hero" id="m3-top" aria-labelledby="m3-name">
          <h1 id="m3-name">
            <span className="m3-hero__small">Portafolio 2026 de</span>
            Ghire Gago Coronel
          </h1>
          <Folder className="m3-hero__folder" items={HERO_ITEMS} tab="Archivo 2024 – 2026" tint={NEUTRAL} brand="Ghire Gago">
            <div className="m3-hero__front">
              <p>{person.title}</p>
              <p className="m3-hero__tags">Branding · Redes sociales · Dirección de arte · Fotografía</p>
            </div>
          </Folder>
        </section>

        {/* ——— Índice ——— */}
        <nav className="m3-index" aria-labelledby="m3-index-t">
          <h2 id="m3-index-t" className="m3-label">
            Índice
          </h2>
          <ol>
            {ENTRIES.map((e, i) => (
              <li key={e.id} style={{ ['--accent' as string]: e.tint.accent }}>
                <a href={`#m3-${e.id}`}>
                  <span className="m3-index__n">{num(i)}</span>
                  <span className="m3-index__t">{e.title}</span>
                  <span className="m3-index__k">{e.kind}</span>
                  <span className="m3-index__m">{e.meta.split(' · ').pop()}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* ——— Cajones: carpetas que se apilan ——— */}
        {DRAWERS.map((d) => (
          <div className="m3-drawer" key={d.label}>
            <p className="m3-label m3-drawer__label">{d.label}</p>
            {d.entries.map((e, k) => {
              const i = ENTRIES.indexOf(e)
              const vars = { '--i': k, '--accent': e.tint.accent } as CSSProperties
              return (
                <Fragment key={e.id}>
                  {/* Ancla fuera de la carpeta pegajosa: marca dónde empieza en el flujo,
                      así el salto desde el índice la deja justo en su lugar de la pila */}
                  <span className="m3-anchor" id={`m3-${e.id}`} style={vars} aria-hidden="true" />
                  <section
                    className="m3-file"
                    aria-labelledby={`m3-${e.id}-t`}
                    style={vars}
                  >
                    <div className="m3-file__strip" aria-hidden="true">
                      <span className="m3-file__n">{num(i)}</span>
                      <span>{e.title}</span>
                      <span className="m3-file__kind">{e.meta.split(' · ').pop()}</span>
                    </div>

                    <div className="m3-file__body">
                      <div className="m3-file__info">
                        <p className="m3-label">{e.meta}</p>
                        <h2 id={`m3-${e.id}-t`}>{e.title}</h2>
                        <p className="m3-file__sub">{e.sub}</p>
                        <ul>
                          {e.points.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                        {e.results.length > 0 && (
                          <dl className="m3-results">
                            {e.results.map((r) => (
                              <div key={r.label}>
                                <dt>{r.value}</dt>
                                <dd>{r.label}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>

                      <Folder
                        className="m3-file__folder"
                        items={e.items}
                        tab={`Exp. ${num(i)}`}
                        tint={e.tint}
                        brand={e.title}
                      >
                        <p className="m3-front__title">{e.title}</p>
                        <p className="m3-front__meta">{e.sub}</p>
                      </Folder>
                    </div>
                  </section>
                </Fragment>
              )
            })}
          </div>
        ))}

        {/* ——— Ficha personal ——— */}
        <section className="m3-about" aria-labelledby="m3-about-t">
          <h2 id="m3-about-t" className="m3-label">
            Sobre mí
          </h2>
          <p className="m3-about__intro">{intro}</p>
          <dl className="m3-about__facts">
            <div>
              <dt className="m3-label">Especialidad</dt>
              <dd>{expertise.join(', ')}</dd>
            </div>
            <div>
              <dt className="m3-label">Herramientas</dt>
              <dd>
                {tools.map((t) => (
                  <span key={t.name}>
                    {t.name} <em>{t.level.toLowerCase()}</em>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="m3-label">Idiomas</dt>
              <dd>{languages}</dd>
            </div>
          </dl>
        </section>

        {/* ——— Contacto ——— */}
        <section className="m3-contact" id="m3-contacto" aria-labelledby="m3-contact-t">
          <h2 id="m3-contact-t">
            Tu proyecto puede ser
            <br />
            el expediente {num(ENTRIES.length)}.
          </h2>
          <ul>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="m3-foot">
        <span>{person.name}</span>
        <span>{person.city}, 2026</span>
      </footer>
    </div>
  )
}
