// Portafolio · Carpetas
// Fondo negro y un archivo de carpetas transparentes: una por marca, con sus piezas asomando.
// Al hacer clic en una carpeta se abre la ficha del proyecto con todas las piezas.
import { useRef, useState } from 'react'
import { Folder, type FolderItem, type Tint } from './components/Folder'
import { Shot } from './components/Shot'
import { contact, expertise, intro, jobs, languages, person, photoProjects, tools, type Job } from './data'
import './portfolio.css'

const NEUTRAL: Tint = { ground: '#2a2a2a', ink: '#f2f2f2', accent: '#8a8a8a' }

// Lo mejor de cada marca, para la carpeta de la portada.
const HERO_ITEMS: FolderItem[] = jobs.map((j) => {
  const p = j.pieces.find((x) => x.frame === 'polaroid') ?? j.pieces[0]
  return { img: p.img, alt: p.alt, brand: j.company, tint: j.brand }
})

function year(job: Job) {
  const a = job.start.slice(0, 4)
  const b = job.end ? job.end.slice(0, 4) : 'hoy'
  return a === b ? a : `${a} – ${b}`
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<Job | null>(null)

  function show(job: Job) {
    setOpen(job)
    dialog.current?.showModal()
  }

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
          <a href="#m2-archivo">Proyectos</a>
          <a href="#m2-foto">Fotografía</a>
          <a href="#m2-contacto">Contacto</a>
        </nav>
      </header>

      <main id="m2-main">
        {/* ——— Portada ——— */}
        <section className="m2-hero" id="m2-top" aria-labelledby="m2-name">
          <div className="m2-hero__text">
            <p className="m2-kicker">Portafolio 2026</p>
            <h1 id="m2-name">
              Ghire
              <br />
              Gago
            </h1>
            <p className="m2-lede">
              {person.title} en {person.city}. Branding, campañas para redes y fotografía para marcas de Perú, Italia
              y Estados Unidos.
            </p>
            <a className="m2-btn" href="#m2-archivo">
              Abrir el archivo
            </a>
          </div>
          <Folder className="m2-hero__folder" items={HERO_ITEMS} tab="Selección 2024 – 2026" tint={NEUTRAL} brand="Ghire Gago">
            <p className="m2-front__big">6 marcas · 3 países</p>
            <p className="m2-front__small">
              <span className="m2-hint--mouse">Pasa el cursor por las piezas</span>
              <span className="m2-hint--touch">Toca una pieza para verla</span>
            </p>
          </Folder>
        </section>

        {/* ——— Archivo de proyectos ——— */}
        <section className="m2-archive" id="m2-archivo" aria-labelledby="m2-archive-t">
          <div className="m2-sec-head">
            <h2 id="m2-archive-t">Archivo de proyectos</h2>
            <p>Cada carpeta es una marca. Ábrela para ver el proyecto completo.</p>
          </div>

          <ul className="m2-grid">
            {jobs.map((job, i) => (
              <li key={job.id}>
                {/* Toda la tarjeta abre la ficha con el mouse; el botón de abajo es el acceso con teclado */}
                <article className="m2-card" onClick={() => show(job)} aria-label={job.company}>
                  <Folder
                    items={job.pieces.map((p) => ({ img: p.img, alt: p.alt }))}
                    tab={`${String(i + 1).padStart(2, '0')} · ${year(job)}`}
                    tint={job.brand}
                    brand={job.company}
                  >
                    <span className="m2-front__name">{job.company}</span>
                    <span className="m2-front__role">{job.role}</span>
                  </Folder>
                  <div className="m2-card__foot">
                    <span>
                      {job.where} · {job.mode}
                    </span>
                    <button type="button" className="m2-card__open" aria-haspopup="dialog">
                      Abrir proyecto <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ——— Fotografía ——— */}
        <section className="m2-photo" id="m2-foto" aria-labelledby="m2-photo-t">
          <div className="m2-sec-head">
            <h2 id="m2-photo-t">Fotografía</h2>
            <p>Proyectos personales: conciertos, retratos de artistas y una serie sobre la infancia.</p>
          </div>
          <ul className="m2-grid m2-grid--3">
            {photoProjects.map((proj) => (
              <li key={proj.id}>
                <Folder
                  items={proj.photos.slice(0, 4).map((ph, i) => ({ img: ph, alt: `${proj.title}, foto ${i + 1}` }))}
                  tab={`${proj.photos.length} fotos`}
                  tint={NEUTRAL}
                  brand={proj.title}
                >
                  <span className="m2-front__name">{proj.title}</span>
                </Folder>
                <p className="m2-photo__note">{proj.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ——— Sobre mí ——— */}
        <section className="m2-about" aria-labelledby="m2-about-t">
          <div className="m2-about__pic">
            <Shot name="ghire-foto" alt="Ghire dibujando junto a su gato negro" />
          </div>
          <div>
            <h2 id="m2-about-t">Sobre mí</h2>
            <p className="m2-about__intro">{intro}</p>
            <dl className="m2-facts">
              <div>
                <dt>Hago</dt>
                <dd>{expertise.join(', ')}</dd>
              </div>
              <div>
                <dt>Uso</dt>
                <dd>{tools.map((t) => t.name).join(', ')}</dd>
              </div>
              <div>
                <dt>Idiomas</dt>
                <dd>{languages}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ——— Contacto ——— */}
        <section className="m2-contact" id="m2-contacto" aria-labelledby="m2-contact-t">
          <h2 id="m2-contact-t">¿Armamos la próxima carpeta?</h2>
          <div className="m2-contact__links">
            <a className="m2-btn" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp {contact.phone}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="m2-foot">
        <span>{person.name}, 2026</span>
        <a href="#m2-top">Volver arriba</a>
      </footer>

      {/* ——— Ficha del proyecto ——— */}
      <dialog
        ref={dialog}
        className="m2-dialog"
        aria-labelledby="m2-dialog-t"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close() // clic fuera de la ficha
        }}
      >
        {open && (
          <div className="m2-dialog__body" style={{ ['--accent' as string]: open.brand.accent }}>
            <button type="button" className="m2-dialog__close" onClick={() => dialog.current?.close()}>
              Cerrar
            </button>
            <p className="m2-kicker">
              {open.where} · {open.mode} · {year(open)}
            </p>
            <h2 id="m2-dialog-t">{open.company}</h2>
            <ul className="m2-dialog__roles">
              {open.roles.map((r) => (
                <li key={r.title}>
                  {r.title} <span>{r.period}</span>
                </li>
              ))}
            </ul>
            <ul className="m2-dialog__points">
              {open.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {open.results.length > 0 && (
              <dl className="m2-dialog__results">
                {open.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.value}</dt>
                    <dd>{r.label}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="m2-dialog__pieces" data-gallery>
              {open.pieces.map((p) => (
                <figure key={p.img} style={{ background: open.brand.ground }}>
                  <Shot name={p.img} alt={p.alt} />
                  <figcaption>{p.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
