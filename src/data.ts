// Contenido del portafolio. Fuentes: deck "Ghire Gago - Portafolio 2026" (Figma) y su CV.
// Las imágenes se buscan en src/assets/work/ por nombre: p. ej. "padrino-1" → padrino-1.jpg / .png / .webp

export type Piece = {
  img: string
  alt: string
  frame?: 'phone' | 'polaroid'
}

export type Result = {
  value: string
  label: string
}

export type Role = {
  title: string
  period: string
}

export type Job = {
  id: string
  company: string
  role: string // rol principal (el más reciente)
  roles: Role[] // todos los roles en la marca, del más reciente al más antiguo
  where: string
  mode: string
  start: string // AAAA-MM, para la línea de tiempo
  end: string | null // null = actualmente
  points: string[]
  results: Result[]
  brand: { ground: string; ink: string; accent: string } // colores tomados de las piezas de la marca
  pieces: Piece[]
}

export const person = {
  name: 'Ariana Ghire Gago Coronel',
  short: 'Ghire Gago',
  title: 'Lead designer y diseñadora gráfica',
  city: 'Lima, Perú',
}

export const contact = {
  email: 'ghiregc@gmail.com',
  phone: '+51 936 478 667',
  whatsapp: 'https://wa.me/51936478667',
  linkedin: 'https://www.linkedin.com/in/ghire-gago',
}

export const intro =
  'Diseñadora gráfica y diseñadora líder con más de 3 años de experiencia en dirección creativa, branding y gestión multimarca. Lidero equipos de diseño, ordeno flujos de trabajo y desarrollo identidades visuales y campañas multimedia para marcas de Perú, Italia y Estados Unidos.'

export const passion =
  'Mi pasión por el diseño y la fotografía me empuja a asumir retos, salir de mi zona de confort y probar nuevas tendencias que le den valor real a cada propuesta.'

// Ordenadas de la más reciente a la más antigua.
export const jobs: Job[] = [
  {
    id: 'hustle',
    company: 'Hustle Project',
    role: 'Diseñadora líder',
    roles: [
      { title: 'Diseñadora líder', period: 'mar 2026 – hoy' },
      { title: 'Diseñadora gráfica', period: 'oct 2025 – mar 2026' },
    ],
    where: 'Florida',
    mode: 'Remoto',
    start: '2025-10',
    end: null,
    points: [
      'Dirección creativa y diseño para 6 marcas distintas.',
      'Supervisión de un equipo de 2 diseñadores y control de calidad de cada entrega.',
      'Uso de herramientas de IA para resolver problemas técnicos de fotografía, reconocido por la dirección.',
    ],
    results: [
      { value: '6', label: 'marcas a su cargo' },
      { value: '+1', label: 'diseñador sumado al equipo por nuevos clientes' },
    ],
    brand: { ground: '#1d1f5c', ink: '#ffffff', accent: '#9b8cff' },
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
    role: 'Coorganizadora y diseñadora',
    roles: [{ title: 'Coorganizadora y diseñadora', period: 'may – ago 2026' }],
    where: 'Lima',
    mode: 'Remoto',
    start: '2026-05',
    end: '2026-08',
    points: [
      'Coorganización y dirección visual de un concierto.',
      'Branding de la productora y campañas multimedia en redes.',
      'Reels, portadas y posts pensados para convertir.',
    ],
    results: [
      { value: 'Sold out', label: 'en el concierto, unas 200 personas' },
      { value: '0 → 400', label: 'seguidores en Instagram' },
    ],
    brand: { ground: '#1f37c9', ink: '#ffffff', accent: '#ff3b30' },
    pieces: [
      { img: 'dilata-1', alt: 'Publicación del evento Dilata en Instagram', frame: 'phone' },
      { img: 'dilata-2', alt: 'Perfil de Dilata con la grilla de eventos', frame: 'phone' },
      { img: 'dilata-3', alt: 'Afiche "¿Qué Chvch4 sale el 22?"', frame: 'polaroid' },
      { img: 'dilata-4', alt: 'Afiche "Pa que vengas solo, 2x 35 soles"', frame: 'polaroid' },
    ],
  },
  {
    id: 'peluche',
    company: 'Mundo Peluche',
    role: 'Diseñadora gráfica freelance',
    roles: [{ title: 'Diseñadora gráfica freelance', period: 'jul 2026' }],
    where: 'Lima',
    mode: 'Remoto',
    start: '2026-07',
    end: '2026-07',
    points: [
      'Rebranding para reemplazar una identidad hecha con IA.',
      'Plantillas y piezas para fidelizar clientes en WhatsApp, su canal de ventas.',
      'Adaptación de la identidad a tarjetas y cajas.',
    ],
    results: [{ value: '3.000 → 6.000', label: 'seguidores en TikTok tras el rebranding' }],
    brand: { ground: '#52c3cc', ink: '#13243a', accent: '#ffd23f' },
    pieces: [
      { img: 'peluche-1', alt: 'Políticas de compra en WhatsApp', frame: 'phone' },
      { img: 'peluche-2', alt: 'Logo de Mundo Peluche, antes y después', frame: 'polaroid' },
      { img: 'peluche-3', alt: 'Tarjetas de presentación con la nueva identidad', frame: 'polaroid' },
      { img: 'peluche-4', alt: 'Caja de envío con la nueva identidad', frame: 'polaroid' },
    ],
  },
  {
    id: 'rugiano',
    company: 'Mice di Rugiano Domenico',
    role: 'Líder de proyecto y gestora de redes',
    roles: [{ title: 'Líder de proyecto y gestora de redes', period: 'may 2025 – ene 2026' }],
    where: 'Italia',
    mode: 'Remoto',
    start: '2025-05',
    end: '2026-01',
    points: [
      'Renovación de marca para el mercado europeo, con una estética clásica y elegante.',
      'Supervisión de un equipo de 2 diseñadoras.',
      'Sistema de archivo gráfico para decenas de muebles, que agilizó el contenido para redes.',
    ],
    results: [{ value: '2', label: 'diseñadoras a su cargo' }],
    brand: { ground: '#5a1c24', ink: '#f6ecdc', accent: '#c9a56a' },
    pieces: [
      { img: 'rugiano-1', alt: 'Escudo de la marca, antes y después del rediseño', frame: 'polaroid' },
      { img: 'rugiano-2', alt: 'Piezas de la campaña "D\'epoca"', frame: 'polaroid' },
      { img: 'rugiano-3', alt: 'Posts "Bellezza con storia"', frame: 'polaroid' },
      { img: 'rugiano-4', alt: 'Post "Segnate questa data" en Instagram', frame: 'phone' },
    ],
  },
  {
    id: 'plenna',
    company: 'Plenna',
    role: 'Diseñadora gráfica',
    roles: [{ title: 'Diseñadora gráfica', period: 'nov 2024 – oct 2025' }],
    where: 'Lima',
    mode: 'Semipresencial',
    start: '2024-11',
    end: '2025-10',
    points: [
      'Gestión autónoma del área creativa.',
      'Producción audiovisual completa: planificación, grabación y edición.',
      'Fotografía comercial de producto y dirección visual de campañas en redes.',
    ],
    results: [],
    brand: { ground: '#7a2f52', ink: '#ffffff', accent: '#f4a6bd' },
    pieces: [
      { img: 'plenna-1', alt: 'Post "HIFU facial" para redes', frame: 'phone' },
      { img: 'plenna-2', alt: 'Post "¿Por qué la limpieza facial es clave en verano?"', frame: 'phone' },
      { img: 'plenna-3', alt: 'Pieza "¿Cuándo fue tu último chequeo ginecológico?"', frame: 'polaroid' },
      { img: 'plenna-4', alt: 'Pieza "Despídete del año cuidando tu salud"', frame: 'polaroid' },
    ],
  },
  {
    // En el CV este puesto aparece como "Plenna, ene – ago 2024"; el deck lo nombra El Padrino Corp.
    id: 'padrino',
    company: 'El Padrino Corp.',
    role: 'Diseñadora gráfica',
    roles: [{ title: 'Diseñadora gráfica', period: 'ene – ago 2024' }],
    where: 'Lima',
    mode: 'Presencial',
    start: '2024-01',
    end: '2024-08',
    points: [
      'Comunicación visual para una cadena de 5 restaurantes y un restobar.',
      'Material para punto de venta: table tents, banners de gran formato y cartas.',
      'Campañas para fechas clave: San Valentín, Día del Padre, Fiestas Patrias.',
    ],
    results: [{ value: '5', label: 'restaurantes y un restobar' }],
    brand: { ground: '#c8201a', ink: '#ffffff', accent: '#ffc928' },
    pieces: [
      { img: 'padrino-1', alt: 'Post de redes "La dupla anima los jueves"', frame: 'phone' },
      { img: 'padrino-2', alt: 'Post de redes "Es jueves" con promoción de pollo a 9.90', frame: 'phone' },
      { img: 'padrino-3', alt: 'Afiche "Feliz día papá" con hamburguesa', frame: 'polaroid' },
      { img: 'padrino-4', alt: 'Afiche de churrasco con chicha morada', frame: 'polaroid' },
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
    title: 'Donde se sienta la infancia',
    note: 'Proyecto final seleccionado para la muestra "Celebremos la Luz" de la Escuela de Fotografía Fuera de Foco, agosto 2025.',
    photos: ['infancia-1', 'infancia-2', 'infancia-3', 'infancia-4', 'infancia-5', 'infancia-6'],
  },
]

export type Tool = { name: string; level: 'Avanzado' | 'Intermedio' | 'Básico' }

export const tools: Tool[] = [
  { name: 'Illustrator', level: 'Avanzado' },
  { name: 'Photoshop', level: 'Avanzado' },
  { name: 'Canva', level: 'Avanzado' },
  { name: 'CapCut', level: 'Avanzado' },
  { name: 'InDesign', level: 'Intermedio' },
  { name: 'Lightroom', level: 'Intermedio' },
  { name: 'Premiere', level: 'Básico' },
]

export const expertise = [
  'Branding',
  'Identidad visual',
  'Dirección de arte',
  'Producción multimedia',
  'Fotografía comercial',
  'Diseño para redes sociales',
  'Gestión de redes',
]

export const softSkills = [
  'Dirección de equipos creativos',
  'Gestión multimarca',
  'Control de calidad visual',
  'Planificación estratégica',
  'Coordinación entre áreas',
  'Adaptabilidad',
]

export const education = [
  {
    title: 'Diseño Profesional Gráfico',
    place: 'Universidad Peruana de Ciencias Aplicadas',
    period: '2021 – 2023, quinto y sexto ciclo',
  },
  {
    title: 'Fotografía Integral I',
    place: 'Escuela de Fotografía Fuera de Foco',
    period: 'ene – abr 2025',
  },
]

export const certifications = [
  { title: 'Redacción Creativa para Redes Sociales (18 horas)', place: 'La Calle Escuela Creativa', period: 'dic 2025' },
  { title: 'Taller de Fotografía Integral I', place: 'Escuela de Fotografía Fuera de Foco', period: 'abr 2025' },
]

export const languages = 'Español nativo, inglés avanzado (certificado por el ICPNA)'
