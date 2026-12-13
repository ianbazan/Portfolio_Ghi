// Contenido del portafolio (tomado del deck "Ghire Gago - Portafolio 2026").
// Las imágenes se buscan en src/assets/work/ por nombre: p. ej. "padrino-1" → padrino-1.jpg / .png / .webp

export type Piece = {
  img: string
  alt: string
  frame?: 'phone' | 'polaroid'
}

export type Job = {
  id: string
  company: string
  role: string
  where: string
  mode: string
  points: string[]
  pieces: Piece[]
}

export const contact = {
  email: 'arianagcoronel@gmail.com',
  phone: '936 478 667',
  whatsapp: 'https://wa.me/51936478667',
}

export const intro =
  'Diseñadora gráfica y diseñadora líder con más de 3 años de experiencia en dirección creativa, branding y gestión multimarca. Lidero equipos de diseño, ordeno flujos de trabajo y desarrollo identidades visuales y campañas multimedia para marcas de Perú, Italia y Estados Unidos.'

export const passion =
  'Mi pasión por el diseño y la fotografía me empuja a asumir retos, salir de mi zona de confort y probar nuevas tendencias que le den valor real a cada propuesta.'

export const jobs: Job[] = [
  {
    id: 'padrino',
    company: 'El Padrino Corp.',
    role: 'Diseñadora gráfica',
    where: 'Lima',
    mode: 'Presencial',
    points: [
      'Piezas impresas y digitales: flyers, banners, afiches y cartas.',
      'Campañas para fechas clave: San Valentín, Día del Padre, Fiestas Patrias.',
      'Coordinación con marketing y producción para campañas y promociones.',
    ],
    pieces: [
      { img: 'padrino-1', alt: 'Post de redes "La dupla anima los jueves"', frame: 'phone' },
      { img: 'padrino-2', alt: 'Post de redes "Es jueves" con promoción de pollo a 9.90', frame: 'phone' },
      { img: 'padrino-3', alt: 'Afiche "Feliz día papá" con hamburguesa', frame: 'polaroid' },
      { img: 'padrino-4', alt: 'Afiche de churrasco con chicha morada', frame: 'polaroid' },
    ],
  },
  {
    id: 'plenna',
    company: 'Plenna',
    role: 'Diseñadora gráfica',
    where: 'Lima',
    mode: 'Semipresencial',
    points: [
      'Material gráfico para medios físicos y digitales.',
      'Producción audiovisual: fotografía y video promocional.',
      'Mallas de contenido y gestión de redes sociales.',
      'Apoyo creativo a marketing en campañas y lanzamientos.',
    ],
    pieces: [
      { img: 'plenna-1', alt: 'Post "HIFU facial" para redes', frame: 'phone' },
      { img: 'plenna-2', alt: 'Post "¿Por qué la limpieza facial es clave en verano?"', frame: 'phone' },
      { img: 'plenna-3', alt: 'Pieza "¿Cuándo fue tu último chequeo ginecológico?"', frame: 'polaroid' },
      { img: 'plenna-4', alt: 'Pieza "Despídete del año cuidando tu salud"', frame: 'polaroid' },
    ],
  },
  {
    id: 'rugiano',
    company: 'Domenico Rugiano',
    role: 'Líder de proyecto',
    where: 'Italia',
    mode: 'Remoto',
    points: [
      'Rediseño de la identidad visual en redes, con una estética clásica y elegante.',
      'Coordinación de un equipo de diseño de 2 personas y revisión de entregables.',
      'Dirección de la producción visual para Instagram y Facebook.',
      'Coherencia y calidad gráfica en todas las piezas.',
    ],
    pieces: [
      { img: 'rugiano-1', alt: 'Escudo de la marca, antes y después del rediseño', frame: 'polaroid' },
      { img: 'rugiano-2', alt: 'Piezas de la campaña "D\'epoca"', frame: 'polaroid' },
      { img: 'rugiano-3', alt: 'Posts "Bellezza con storia"', frame: 'polaroid' },
      { img: 'rugiano-4', alt: 'Post "Segnate questa data" en Instagram', frame: 'phone' },
    ],
  },
  {
    id: 'peluche',
    company: 'Mundo Peluche',
    role: 'Líder · diseñadora gráfica',
    where: 'Perú',
    mode: 'Remoto',
    points: [
      'Nueva identidad visual y rebranding para reemplazar un logo hecho con IA.',
      'Plantillas y piezas informativas para sus clientes.',
      'Adaptación de la identidad a soportes físicos: tarjetas y cajas.',
    ],
    pieces: [
      { img: 'peluche-1', alt: 'Políticas de compra en WhatsApp', frame: 'phone' },
      { img: 'peluche-2', alt: 'Logo de Mundo Peluche, antes y después', frame: 'polaroid' },
      { img: 'peluche-3', alt: 'Tarjetas de presentación con la nueva identidad', frame: 'polaroid' },
      { img: 'peluche-4', alt: 'Caja de envío con la nueva identidad', frame: 'polaroid' },
    ],
  },
  {
    id: 'hustle',
    company: 'Hustle Project',
    role: 'Líder de equipo de diseño',
    where: 'Florida',
    mode: 'Remoto',
    points: [
      'Piezas gráficas para distintas marcas.',
      'Supervisión de un equipo de 2 diseñadores: tareas y control de calidad.',
      'Coordinación con los demás equipos de la empresa.',
    ],
    pieces: [
      { img: 'hustle-1', alt: 'Pieza "Wisdom teeth removal" para clínica dental', frame: 'polaroid' },
      { img: 'hustle-2', alt: 'Pieza "25 days left" de temporada de fútbol', frame: 'polaroid' },
      { img: 'hustle-3', alt: 'Pieza "Drive the upgrade" para concesionario', frame: 'polaroid' },
      { img: 'hustle-4', alt: 'Post "Hustle social media" en Instagram', frame: 'phone' },
    ],
  },
  {
    id: 'dilata',
    company: 'Dilata',
    role: 'Coorganizadora y diseñadora gráfica',
    where: 'Lima',
    mode: 'Remoto',
    points: [
      'Branding de la productora y estilo gráfico de cada evento.',
      'Material gráfico para medios físicos y digitales.',
      'Campañas multimedia en redes sociales.',
      'Contenido multimedia: reels, portadas y posts.',
    ],
    pieces: [
      { img: 'dilata-1', alt: 'Publicación del evento Dilata en Instagram', frame: 'phone' },
      { img: 'dilata-2', alt: 'Perfil de Dilata con la grilla de eventos', frame: 'phone' },
      { img: 'dilata-3', alt: 'Afiche "¿Qué Chvch4 sale el 22?"', frame: 'polaroid' },
      { img: 'dilata-4', alt: 'Afiche "Pa que vengas solo, 2x 35 soles"', frame: 'polaroid' },
    ],
  },
]

export type PhotoProject = {
  id: string
  title: string
  note: string
  photos: string[]
}

export const photoProjects: PhotoProject[] = [
  {
    id: 'solista',
    title: 'Solista musical',
    note: 'Fotografías a Frickies en Ritual Virtual.',
    photos: ['solista-1', 'solista-2', 'solista-3'],
  },
  {
    id: 'artistas',
    title: 'Artistas musicales',
    note: 'Fotografías a Invisia, Nakosan y Marcelo de Claustrofóbicos (banda).',
    photos: ['artistas-1', 'artistas-2', 'artistas-3', 'artistas-4'],
  },
  {
    id: 'infancia',
    title: 'Donde se sienta mi infancia',
    note: 'Proyecto elegido para la exposición "Callejeando la Luz" en Fuera de Foco.',
    photos: ['infancia-1', 'infancia-2', 'infancia-3', 'infancia-4', 'infancia-5', 'infancia-6'],
  },
]

export const tools = [
  'Illustrator',
  'Photoshop',
  'InDesign',
  'Lightroom',
  'Premiere',
  'Canva',
  'CapCut',
]

export const softSkills = [
  'Comunicación',
  'Trabajo en equipo',
  'Gestión del tiempo',
  'Empatía',
  'Adaptabilidad',
  'Creatividad',
]

export const languages = 'Español nativo, inglés avanzado'
