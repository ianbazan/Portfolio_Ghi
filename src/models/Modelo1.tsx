import { Shot } from '../components/Shot'
import {
  contact,
  intro,
  jobs,
  languages,
  passion,
  photoProjects,
  softSkills,
  tools,
  type Piece,
} from '../data'

const NAME_LINES = ['Ghire', 'Gago', 'Coronel']
const MARQUEE = ['Branding', 'Redes sociales', 'Fotografía', 'Dirección creativa', 'Campañas']

function Asterisk() {
  return (
    <svg className="asterisk" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8" />
    </svg>
  )
}

// Borde de papel rasgado (decorativo).
function Torn({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`torn ${flip ? 'torn--flip' : ''}`}
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 40V18l38 9 31-14 44 11 27-8 52 13 23-15 41 10 36-6 29 12 47-16 33 9 25-5 48 14 30-11 39 7 22-12 51 15 34-9 28 6 45-13 26 10 40-7 33 12 24-14 49 9 31-6 37 11 29-10 43 13 21-9 47 6 35-12 30 10V40Z" />
    </svg>
  )
}

function PieceView({ piece, i }: { piece: Piece; i: number }) {
  if (piece.frame === 'phone') {
    return (
      <figure className="phone" style={{ ['--tilt' as string]: `${i % 2 ? 2 : -2.5}deg` }}>
        <div className="phone__screen">
          <Shot name={piece.img} alt={piece.alt} />
        </div>
      </figure>
    )
  }
  return (
    <figure className="polaroid" style={{ ['--tilt' as string]: `${[-3, 2.5, -1.5, 3.5][i % 4]}deg` }}>
      <span className="tape" aria-hidden="true" />
      <Shot name={piece.img} alt={piece.alt} />
    </figure>
  )
}

export default function Modelo1() {
  return (
    <div className="m1">
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>

      <header className="topbar">
        <a className="topbar__mark" href="#inicio">
          Ghire Gago
        </a>
        <nav aria-label="Secciones">
          <a href="#trabajo">Trabajo</a>
          <a href="#fotografia">Fotografía</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="contenido">
        {/* ——— Portada ——— */}
        <section className="hero" id="inicio" aria-labelledby="hero-name">
          <p className="hand hero__note">portafolio 2026</p>
          <h1 className="hero__name" id="hero-name">
            {NAME_LINES.map((line, i) => (
              <span className="hero__line" style={{ ['--i' as string]: i }} key={line}>
                {line}
              </span>
            ))}
          </h1>

          <div className="hero__portrait">
            <figure className="sheet">
              <span className="tape tape--wide" aria-hidden="true" />
              <Shot name="retrato" alt="Autorretrato ilustrado de Ghire a línea" />
            </figure>
            <p className="hand hero__arrow">
              <svg viewBox="0 0 90 60" aria-hidden="true">
                <path d="M86 52C60 56 30 46 18 14M18 14 8 30M18 14l17 9" />
              </svg>
              esa soy yo
            </p>
          </div>

          <div className="hero__foot">
            <p className="hero__lede">
              Diseñadora gráfica y líder de diseño en Lima. Hago branding, campañas para redes y fotografía.
            </p>
            <a className="btn" href={`mailto:${contact.email}`}>
              Escríbeme
            </a>
          </div>
        </section>

        {/* ——— Cinta ——— */}
        <div className="marquee" aria-label={MARQUEE.join(', ')}>
          <div className="marquee__track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="marquee__group" key={copy}>
                {MARQUEE.map((w) => (
                  <span key={w}>
                    {w}
                    <Asterisk />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ——— Sobre mí ——— */}
        <section className="about" id="sobre-mi" aria-labelledby="about-title">
          <figure className="polaroid polaroid--big" style={{ ['--tilt' as string]: '-4deg' }}>
            <span className="tape" aria-hidden="true" />
            <Shot name="ghire-foto" alt="Ghire dibujando junto a su gato negro" />
            <figcaption className="hand">con mi gato, siempre</figcaption>
          </figure>
          <div className="about__text">
            <h2 id="about-title">¡Hola! Soy Ghire</h2>
            <p>{intro}</p>
            <p>{passion}</p>
            <p className="hand about__sign">Siempre lista para lo próximo.</p>
          </div>
        </section>

        {/* ——— Experiencia ——— */}
        <section className="work" id="trabajo" aria-labelledby="work-title">
          <div className="work__head">
            <h2 id="work-title">Experiencia</h2>
            <p className="hand">6 marcas, 3 países</p>
          </div>

          {jobs.map((job, idx) => (
            <article className={`case ${idx % 2 ? 'case--alt' : ''}`} key={job.id} aria-labelledby={`${job.id}-t`}>
              <div className="case__info">
                <h3 id={`${job.id}-t`}>{job.company}</h3>
                <p className="case__meta">
                  {job.role}
                  <br />
                  {job.where}, {job.mode.toLowerCase()}
                </p>
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="case__collage" data-gallery>
                {job.pieces.map((piece, i) => (
                  <PieceView piece={piece} i={i + idx} key={piece.img} />
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* ——— Fotografía ——— */}
        <section className="photo" id="fotografia" aria-labelledby="photo-title">
          <Torn />
          <div className="photo__inner">
            <div className="photo__head">
              <h2 id="photo-title">Fotografía</h2>
              <p>Proyectos personales: conciertos, retratos de artistas y una serie sobre los barrios donde crecí.</p>
            </div>
            {photoProjects.map((proj) => (
              <article className={`series series--${proj.id}`} key={proj.id} aria-labelledby={`${proj.id}-t`}>
                <h3 id={`${proj.id}-t`}>{proj.title}</h3>
                <div className="series__grid" data-gallery>
                  {proj.photos.map((ph, i) => (
                    <Shot name={ph} alt={`${proj.title}, foto ${i + 1}`} key={ph} />
                  ))}
                </div>
                <p className="series__note">{proj.note}</p>
              </article>
            ))}
          </div>
          <Torn flip />
        </section>

        {/* ——— Herramientas ——— */}
        <section className="kit" aria-labelledby="kit-title">
          <h2 id="kit-title">Con qué trabajo</h2>
          <ul className="kit__tools">
            {tools.map(({ name: t }, i) => (
              <li key={t} style={{ ['--tilt' as string]: `${[-2, 1.5, -1, 2.5, -2.5, 1, -1.5][i % 7]}deg` }}>
                {t}
              </li>
            ))}
          </ul>
          <div className="kit__cols">
            <div>
              <h3>Cómo trabajo</h3>
              <p>{softSkills.join(', ')}.</p>
            </div>
            <div>
              <h3>Idiomas</h3>
              <p>{languages}.</p>
            </div>
          </div>
        </section>

        {/* ——— Contacto ——— */}
        <section className="contact" id="contacto" aria-labelledby="contact-title">
          <p className="contact__pre">El diseño no es solo lo que se ve, sino lo que se siente. Estoy aquí para</p>
          <h2 id="contact-title">crear experiencias que dejen huella.</h2>
          <div className="contact__links">
            <a className="contact__mail" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp {contact.phone}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Ghire Gago Coronel, 2026</span>
        <a href="#inicio">Volver arriba</a>
      </footer>
    </div>
  )
}
