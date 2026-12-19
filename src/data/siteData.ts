export interface GalleryImage {
  src: string;
  caption: string;
}

export type ProjectCategory =
  | 'Todos'
  | 'Institucional y Salud'
  | 'Comercial'
  | 'Educativo'
  | 'Residencial y Corporativo';

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  summary: string;
  cover: string;
  images: GalleryImage[];
}

export type ProductTabId = 'ventanas' | 'puertas' | 'fachadas' | 'hierro-acero';

export interface ProductCategoryData {
  id: ProductTabId;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
  featuredImage: GalleryImage;
  gallery: GalleryImage[];
}

export interface ClientLogo {
  name: string;
  logo: string;
  url: string;
  /** Some legacy PNG logos are dark charcoal while others are white; normalize all on dark surface */
  invertOnDark: boolean;
}

export const COMPANY_INFO = {
  name: 'Soluciones Alumtec',
  legalName: 'Soluciones Alumtec Internacional S.A.S',
  tagline: 'Tecnología y Calidad Duraderas',
  heroDescription:
    'Ventanas, puertas, fachadas y diseños especiales en aluminio, hierro y acero para el sector de la construcción.',
  address: 'Calle 68a No 86a 40',
  city: 'Bogotá, Colombia',
  fullAddress: 'Calle 68a No 86a 40, Bogotá, Colombia',
  phoneLandline: '601 804 5958',
  phoneLandlineHref: 'tel:+576018045958',
  phoneMobile: '316 467 4271',
  phoneMobileDisplay: '+57 316 467 4271',
  phoneMobileHref: 'tel:+573164674271',
  email: 'auxventas@solucionesalumtec.com',
  whatsappUrl:
    'https://wa.me/573164674271?text=Hola%2C%20quisiera%20solicitar%20una%20cotizaci%C3%B3n%20para%20un%20proyecto%20con%20Soluciones%20Alumtec.',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63624.43073608378!2d-74.16200514181831!3d4.678073725704378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9b43769600fd%3A0xfb5b9a19c02221aa!2sSoluciones%20Alumtec%20Internacional%20S.A.S!5e0!3m2!1ses!2sco!4v1675105544392!5m2!1ses!2sco',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Soluciones+Alumtec+Internacional+S.A.S+Calle+68a+No+86a+40+Bogota',
  copyrightYear: 2026,
};

export const ABOUT_CONTENT = {
  quienesSomos: {
    title: 'Quiénes Somos',
    body: 'Una empresa comprometida el 100% con la satisfacción del cliente. Brindamos calidad y oportunidad, aplicando la mejor tecnología en cada una de las soluciones arquitectónicas relacionadas con aluminio, vidrio y acero, acorde a las expectativas técnicas, económicas, funcionales y estéticas.',
  },
  mision: {
    title: 'Misión',
    body: 'Soluciones Alumtec es una empresa dedicada a brindar soluciones arquitectónicas al sector de la construcción, relacionadas con la carpintería en aluminio, vidrio y acero. Contamos con la tecnología y el recurso humano idóneo, poniendo al servicio de nuestros clientes toda nuestra creatividad y capacidad para desarrollar soluciones acordes a las expectativas técnicas, económicas, funcionales y de estética. Para Soluciones Alumtec es fundamental el bienestar de sus colaboradores, el bienestar de la comunidad de influencia y el aprovechamiento responsable de los recursos.',
  },
  vision: {
    title: 'Visión 2030',
    body: 'Para el año 2030 Soluciones Alumtec será una de las empresas más reconocidas a nivel nacional, brindando soluciones rápidas a los constructores. Logrará ser también una empresa certificada en Calidad ISO 9001 y generará una nueva infraestructura, con el propósito de ser sostenibles y trascender en el tiempo.',
  },
};

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: 'Amarilo',
    logo: '/images/clients/amarilo.png',
    url: 'https://www.amarilo.com.co/',
    invertOnDark: false,
  },
  {
    name: 'INCOL',
    logo: '/images/clients/incol.png',
    url: 'https://incol.com.co/',
    invertOnDark: true,
  },
  {
    name: 'Tríada',
    logo: '/images/clients/triada.png',
    url: 'https://www.triada.com.co/',
    invertOnDark: false,
  },
  {
    name: 'Coninsa',
    logo: '/images/clients/coninsa.png',
    url: 'https://www.coninsa.co/',
    invertOnDark: true,
  },
  {
    name: 'Constructora Obreval',
    logo: '/images/clients/obreval.png',
    url: 'https://www.obreval.com/',
    invertOnDark: true,
  },
];

export const PRODUCT_CATEGORIES: ProductCategoryData[] = [
  {
    id: 'ventanas',
    label: 'Ventanas',
    headline: 'Ventanería arquitectónica en aluminio para apartamentos, casas y empresas',
    description:
      'Fabricación e instalación de sistemas corredizos, proyectantes, ventanales multiformas, ventanas circulares y persianas en aluminio con desempeño acústico, térmico y durabilidad comprobada en obra.',
    highlights: [
      'Sistemas corredizos y proyectantes de alto desempeño',
      'Ventanales multiformas, circulares y de gran formato',
      'Persianas arquitectónicas y ventilación natural en aluminio',
      'Perfilería certificada y vidrio templado o de seguridad',
    ],
    featuredImage: {
      src: '/images/products/ventanas-arquitectonicas.jpg',
      caption: 'Ventanería arquitectónica en aluminio de gran formato',
    },
    gallery: [
      {
        src: '/images/projects/cdi-icbf/02-ventanales-multiformas.jpg',
        caption: 'Ventanales multiformas en aluminio',
      },
      {
        src: '/images/projects/cdi-icbf/05-ventanas-circulares.jpg',
        caption: 'Ventanas circulares de precisión',
      },
      {
        src: '/images/projects/colegio-chiloe/05-ventanales-aulas.png',
        caption: 'Ventanales proyectantes para aulas educativas',
      },
      {
        src: '/images/projects/creta-santorini/01-ventanas-aluminio.jpg',
        caption: 'Ventanas residenciales en aluminio, Girardot',
      },
      {
        src: '/images/projects/biblioteca-ciudad-verde/01-ventanas-persianas-exteriores.jpg',
        caption: 'Ventanas y persianas exteriores institucionales',
      },
    ],
  },
  {
    id: 'puertas',
    label: 'Puertas',
    headline: 'Puertas en aluminio, vidrio templado, tipo banco y de seguridad',
    description:
      'Diseñamos y ensamblamos puertas de alto tráfico para edificios institucionales, centros comerciales y proyectos residenciales: corredizas, batientes, tipo banco y puertas con barra antipánico certificada.',
    highlights: [
      'Puertas tipo banco y accesos comerciales en vidrio templado',
      'Puertas corredizas para balcones y accesos de gran luz',
      'Puertas batientes en aluminio y correderas en acero',
      'Puertas de emergencia con cierre antipánico certificado',
    ],
    featuredImage: {
      src: '/images/products/puertas-automaticas-aluminio.jpg',
      caption: 'Instalación de puertas comerciales de acceso en aluminio y vidrio',
    },
    gallery: [
      {
        src: '/images/projects/compensar-cll26-suba/09-puertas-tipo-banco.jpg',
        caption: 'Puertas tipo banco en aluminio y vidrio templado',
      },
      {
        src: '/images/projects/compensar-cll26-suba/07-puertas-batientes.jpg',
        caption: 'Puertas batientes en vidrio templado con película frost',
      },
      {
        src: '/images/projects/el-prado/04-puertas-cierre-antipanico.jpg',
        caption: 'Puertas con cierre antipánico de seguridad',
      },
      {
        src: '/images/projects/creta-santorini/03-puertas-balcones.jpg',
        caption: 'Puertas corredizas para balcones residenciales',
      },
      {
        src: '/images/projects/pan-pa-ya/01-divisiones-puertas-tipo-banco.jpg',
        caption: 'Divisiones y puertas tipo banco en locales comerciales',
      },
    ],
  },
  {
    id: 'fachadas',
    label: 'Fachadas',
    headline: 'Fachadas en aluminio y vidrio para proyectos empresariales y urbanos',
    description:
      'Envolventes arquitectónicas con vidrio templado serigrafiado, frentes comerciales y fachadas flotantes ejecutadas con andamios certificados y equipos manlift para trabajo seguro en altura.',
    highlights: [
      'Fachadas corporativas e institucionales en vidrio templado',
      'Vidrio con serigrafía arquitectónica y control solar',
      'Fachadas para locales comerciales y centros comerciales',
      'Instalación en altura con manlift y andamios certificados',
    ],
    featuredImage: {
      src: '/images/products/fachadas-vidrio-aluminio.jpg',
      caption: 'Fachada arquitectónica empresarial en aluminio y vidrio',
    },
    gallery: [
      {
        src: '/images/projects/aeropuerto-business/02-instalacion-fachadas.jpg',
        caption: 'Instalación de fachadas corporativas en Aeropuerto Business',
      },
      {
        src: '/images/projects/cc-prado-verde/00-fachada-principal-olimpica.jpg',
        caption: 'Fachada comercial principal en Centro Comercial Prado Verde',
      },
      {
        src: '/images/projects/cc-prado-verde/07-fachadas-puestos-comerciales.png',
        caption: 'Fachadas de locales y puestos comerciales',
      },
      {
        src: '/images/projects/compensar-153/05-vidrio-templado-serigrafia.jpg',
        caption: 'Fachada en vidrio templado con serigrafía, Compensar 153',
      },
      {
        src: '/images/projects/aeropuerto-business/03-utilizacion-manlift.jpg',
        caption: 'Montaje especializado en altura con equipo manlift',
      },
    ],
  },
  {
    id: 'hierro-acero',
    label: 'Hierro y Acero',
    headline: 'Estructuras especiales, barandas, pasamanos, divisiones y cielos rasos',
    description:
      'Fabricamos estructuras arquitectónicas a medida en hierro, acero inoxidable, aluminio y vidrio: barandas reforzadas para escaleras y balcones, divisiones de oficina y baño, marquesinas y cielos rasos metálicos.',
    highlights: [
      'Barandas para escaleras y balcones en acero, aluminio y vidrio',
      'Divisiones interiores corporativas en vidrio con película frost',
      'Cielos rasos en aluminio y diseños arquitectónicos especiales',
      'Pasamanos en aluminio, cubículos y divisiones de baño en vidrio',
    ],
    featuredImage: {
      src: '/images/products/divisiones-interiores-vidrio.jpg',
      caption: 'Divisiones interiores en vidrio templado y cielo raso metálico',
    },
    gallery: [
      {
        src: '/images/projects/moraika/08-barandas-escaleras-acero.jpg',
        caption: 'Barandas para escaleras en acero inoxidable y vidrio',
      },
      {
        src: '/images/projects/el-prado/01-barandas-acero.jpg',
        caption: 'Barandas reforzadas en acero arquitectónico',
      },
      {
        src: '/images/projects/compensar-153/03-vidrio-acero-1.jpg',
        caption: 'Sistemas combinados en vidrio templado y acero',
      },
      {
        src: '/images/projects/cc-prado-verde/06-barandas.png',
        caption: 'Barandas y celosías metálicas interiores',
      },
      {
        src: '/images/projects/pan-pa-ya/02-cielos-rasos-aluminio.jpg',
        caption: 'Cielos rasos en aluminio y acabados especiales',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aeropuerto-business',
    name: 'Aeropuerto Business - REM',
    location: 'Bogotá',
    category: 'Residencial y Corporativo',
    summary:
      'Instalación de fachadas en vidrio templado con serigrafía y montaje de gran altura mediante equipos manlift y andamios certificados.',
    cover: '/images/projects/aeropuerto-business/cover.png',
    images: [
      {
        src: '/images/projects/aeropuerto-business/01-vidrio-templado-serigrafia.jpg',
        caption: 'Vidrio templado con serigrafía',
      },
      {
        src: '/images/projects/aeropuerto-business/02-instalacion-fachadas.jpg',
        caption: 'Instalación de fachadas',
      },
      {
        src: '/images/projects/aeropuerto-business/03-utilizacion-manlift.jpg',
        caption: 'Utilización de equipo manlift en altura',
      },
      {
        src: '/images/projects/aeropuerto-business/04-andamios-certificados.jpg',
        caption: 'Andamios certificados en instalación',
      },
      {
        src: '/images/projects/aeropuerto-business/cover.png',
        caption: 'Vista general Aeropuerto Business - REM',
      },
    ],
  },
  {
    id: 'compensar-153',
    name: 'Compensar 153',
    location: 'Bogotá',
    category: 'Institucional y Salud',
    summary:
      'Carpintería arquitectónica en aluminio, vidrio templado con serigrafía, divisiones con película frost y acabados en acero.',
    cover: '/images/projects/compensar-153/cover.png',
    images: [
      {
        src: '/images/projects/compensar-153/01-vidrio-pelicula-frost.jpg',
        caption: 'Vidrio con película frost',
      },
      {
        src: '/images/projects/compensar-153/02-aluminio-vidrio-templado.jpg',
        caption: 'Aluminio y vidrio templado',
      },
      {
        src: '/images/projects/compensar-153/03-vidrio-acero-1.jpg',
        caption: 'Vidrio y acero arquitectónico',
      },
      {
        src: '/images/projects/compensar-153/04-vidrio-acero-2.jpg',
        caption: 'Detalle de ensamble en vidrio y acero',
      },
      {
        src: '/images/projects/compensar-153/05-vidrio-templado-serigrafia.jpg',
        caption: 'Vidrio templado con serigrafía',
      },
      {
        src: '/images/projects/compensar-153/cover.png',
        caption: 'Vista panorámica Compensar 153',
      },
    ],
  },
  {
    id: 'cc-prado-verde',
    name: 'Centro Comercial Prado Verde',
    location: 'Ciudad Verde, Bogotá',
    category: 'Comercial',
    summary:
      'Fachadas integrales para locales comerciales, ventanales exteriores de gran formato, celosías metálicas y barandas de seguridad.',
    cover: '/images/projects/cc-prado-verde/00-fachada-principal-olimpica.jpg',
    images: [
      {
        src: '/images/projects/cc-prado-verde/00-fachada-principal-olimpica.jpg',
        caption: 'Fachada comercial principal en aluminio y vidrio',
      },
      {
        src: '/images/projects/cc-prado-verde/01-disenos-exteriores.png',
        caption: 'Diseños exteriores en aluminio',
      },
      {
        src: '/images/projects/cc-prado-verde/02-diseno-ventanales.png',
        caption: 'Diseño de ventanales',
      },
      {
        src: '/images/projects/cc-prado-verde/03-fachadas-1.png',
        caption: 'Fachadas exteriores',
      },
      {
        src: '/images/projects/cc-prado-verde/04-fachadas-2.png',
        caption: 'Modulación de fachadas en aluminio',
      },
      {
        src: '/images/projects/cc-prado-verde/05-ventanales-exteriores.png',
        caption: 'Ventanales exteriores',
      },
      {
        src: '/images/projects/cc-prado-verde/06-barandas.png',
        caption: 'Barandas y celosías interiores',
      },
      {
        src: '/images/projects/cc-prado-verde/07-fachadas-puestos-comerciales.png',
        caption: 'Fachadas de puestos comerciales',
      },
      {
        src: '/images/projects/cc-prado-verde/08-fachada-locales-comerciales.jpg',
        caption: 'Fachada de locales comerciales en esquina',
      },
      {
        src: '/images/projects/cc-prado-verde/09-ventaneria-comercial.jpg',
        caption: 'Ventanería comercial de alto tráfico',
      },
      {
        src: '/images/projects/cc-prado-verde/10-acceso-principal.jpg',
        caption: 'Acceso y vitrinas comerciales',
      },
      {
        src: '/images/projects/cc-prado-verde/11-estructura-aluminio.jpg',
        caption: 'Estructura de ventanería en aluminio',
      },
      {
        src: '/images/projects/cc-prado-verde/12-detalle-fachada.jpg',
        caption: 'Detalle de fachada comercial',
      },
      {
        src: '/images/projects/cc-prado-verde/cover.png',
        caption: 'Identidad exterior Centro Comercial Prado Verde',
      },
    ],
  },
  {
    id: 'colegio-chiloe',
    name: 'Colegio Chiloé Ciudad Verde',
    location: 'Bogotá',
    category: 'Educativo',
    summary:
      'Ventanales proyectantes para aulas, persianas en aluminio para ventilación cruzada y carpintería de alta durabilidad para tráfico escolar.',
    cover: '/images/projects/colegio-chiloe/cover.jpg',
    images: [
      {
        src: '/images/projects/colegio-chiloe/01-ventanas-persianas-exteriores.png',
        caption: 'Ventanas y persianas exteriores',
      },
      {
        src: '/images/projects/colegio-chiloe/02-persianas-aluminio.png',
        caption: 'Persianas en aluminio',
      },
      {
        src: '/images/projects/colegio-chiloe/03-ventanales.png',
        caption: 'Ventanales modulares en fachada',
      },
      {
        src: '/images/projects/colegio-chiloe/04-disenos-duraderos.png',
        caption: 'Diseños duraderos de alto tráfico',
      },
      {
        src: '/images/projects/colegio-chiloe/05-ventanales-aulas.png',
        caption: 'Ventanales para aulas',
      },
      {
        src: '/images/projects/colegio-chiloe/06-ventaneria-interior-aulas.jpg',
        caption: 'Ventanería interior en aulas',
      },
      {
        src: '/images/projects/colegio-chiloe/07-iluminacion-natural-aulas.jpg',
        caption: 'Iluminación y ventilación natural en aulas',
      },
      {
        src: '/images/projects/colegio-chiloe/cover.jpg',
        caption: 'Vista general Colegio Chiloé Ciudad Verde',
      },
    ],
  },
  {
    id: 'compensar-cll26-suba',
    name: 'Compensar Cll 26 y Suba',
    location: 'Bogotá',
    category: 'Institucional y Salud',
    summary:
      'Ventanería exterior, fachadas, cubículos en vidrio templado, barandas en vidrio y aluminio, puertas batientes, correderas en acero y puertas tipo banco.',
    cover: '/images/projects/compensar-cll26-suba/cover.png',
    images: [
      {
        src: '/images/projects/compensar-cll26-suba/01-ventaneria-exteriores.jpg',
        caption: 'Ventanería de exteriores',
      },
      {
        src: '/images/projects/compensar-cll26-suba/02-fachadas.jpg',
        caption: 'Fachadas institucionales',
      },
      {
        src: '/images/projects/compensar-cll26-suba/03-ventanales.jpg',
        caption: 'Ventanales de gran formato',
      },
      {
        src: '/images/projects/compensar-cll26-suba/04-cubiculos-vidrio.jpg',
        caption: 'Cubículos en vidrio templado',
      },
      {
        src: '/images/projects/compensar-cll26-suba/05-barandas-vidrio-aluminio.jpg',
        caption: 'Barandas en vidrio y aluminio',
      },
      {
        src: '/images/projects/compensar-cll26-suba/06-puertas-corredizas.jpg',
        caption: 'Puertas corredizas',
      },
      {
        src: '/images/projects/compensar-cll26-suba/07-puertas-batientes.jpg',
        caption: 'Puertas batientes',
      },
      {
        src: '/images/projects/compensar-cll26-suba/08-corredera-acero.jpg',
        caption: 'Corredera en acero',
      },
      {
        src: '/images/projects/compensar-cll26-suba/09-puertas-tipo-banco.jpg',
        caption: 'Puertas tipo banco',
      },
      {
        src: '/images/projects/compensar-cll26-suba/cover.png',
        caption: 'Vista general Compensar Cll 26 y Suba',
      },
    ],
  },
  {
    id: 'cdi-icbf',
    name: 'Centro de Desarrollo Infantil ICBF',
    location: 'Bogotá',
    category: 'Educativo',
    summary:
      'Solución completa de ventanales multiformas, ventanas circulares, puertas corredizas, fachadas, divisiones interiores y divisiones de baño.',
    cover: '/images/projects/cdi-icbf/cover.png',
    images: [
      {
        src: '/images/projects/cdi-icbf/01-puertas-corredizas.jpg',
        caption: 'Puertas corredizas',
      },
      {
        src: '/images/projects/cdi-icbf/02-ventanales-multiformas.jpg',
        caption: 'Ventanales multiformas',
      },
      {
        src: '/images/projects/cdi-icbf/03-fachadas.jpg',
        caption: 'Fachadas en aluminio',
      },
      {
        src: '/images/projects/cdi-icbf/04-ventanas.jpg',
        caption: 'Ventanas arquitectónicas',
      },
      {
        src: '/images/projects/cdi-icbf/05-ventanas-circulares.jpg',
        caption: 'Ventanas circulares',
      },
      {
        src: '/images/projects/cdi-icbf/06-disenos-interiores.jpg',
        caption: 'Diseños en interiores',
      },
      {
        src: '/images/projects/cdi-icbf/07-divisiones-banos.jpg',
        caption: 'Divisiones de baños',
      },
      {
        src: '/images/projects/cdi-icbf/08-divisiones-interiores.jpg',
        caption: 'Divisiones interiores',
      },
      {
        src: '/images/projects/cdi-icbf/09-exteriores.jpg',
        caption: 'Carpintería de exteriores',
      },
      {
        src: '/images/projects/cdi-icbf/cover.png',
        caption: 'Vista general Centro de Desarrollo Infantil ICBF',
      },
    ],
  },
  {
    id: 'moraika',
    name: 'Moraika',
    location: 'Bogotá',
    category: 'Residencial y Corporativo',
    summary:
      'Barandas para escaleras en acero inoxidable, pasamanos en aluminio, divisiones interiores en vidrio, ventanales exteriores y puertas tipo banco.',
    cover: '/images/projects/moraika/cover.png',
    images: [
      {
        src: '/images/projects/moraika/01-puertas-tipo-banco.jpg',
        caption: 'Puertas tipo banco',
      },
      {
        src: '/images/projects/moraika/02-barandas-escaleras.jpg',
        caption: 'Barandas para escaleras',
      },
      {
        src: '/images/projects/moraika/03-pasamanos-aluminio.jpg',
        caption: 'Pasamanos en aluminio',
      },
      {
        src: '/images/projects/moraika/04-divisiones-interiores-vidrio.jpg',
        caption: 'Divisiones interiores en vidrio',
      },
      {
        src: '/images/projects/moraika/05-ventanales.jpg',
        caption: 'Ventanales arquitectónicos',
      },
      {
        src: '/images/projects/moraika/06-barandas-interiores-1.jpg',
        caption: 'Barandas para interiores',
      },
      {
        src: '/images/projects/moraika/07-barandas-interiores-2.jpg',
        caption: 'Detalle de barandas interiores',
      },
      {
        src: '/images/projects/moraika/08-barandas-escaleras-acero.jpg',
        caption: 'Barandas para escaleras en acero',
      },
      {
        src: '/images/projects/moraika/09-barandas-ventanales-exteriores.jpg',
        caption: 'Barandas y ventanales exteriores',
      },
      {
        src: '/images/projects/moraika/cover.png',
        caption: 'Vista general Moraika, Bogotá',
      },
    ],
  },
  {
    id: 'el-prado',
    name: 'El Prado',
    location: 'Bogotá',
    category: 'Institucional y Salud',
    summary:
      'Barandas reforzadas en acero, persianas arquitectónicas, puertas de emergencia con cierre antipánico, puertas corredizas y barandas en aluminio y vidrio.',
    cover: '/images/projects/el-prado/cover.png',
    images: [
      {
        src: '/images/projects/el-prado/01-barandas-acero.jpg',
        caption: 'Barandas en acero',
      },
      {
        src: '/images/projects/el-prado/02-persianas.jpg',
        caption: 'Persianas en aluminio',
      },
      {
        src: '/images/projects/el-prado/03-barandas-reforzadas.jpg',
        caption: 'Barandas reforzadas',
      },
      {
        src: '/images/projects/el-prado/04-puertas-cierre-antipanico.jpg',
        caption: 'Puertas con cierre antipánico',
      },
      {
        src: '/images/projects/el-prado/05-puertas-corredizas.jpg',
        caption: 'Puertas corredizas',
      },
      {
        src: '/images/projects/el-prado/06-barandas-aluminio-vidrio.jpg',
        caption: 'Barandas en aluminio y vidrio',
      },
      {
        src: '/images/projects/el-prado/cover.png',
        caption: 'Vista general El Prado, Bogotá',
      },
    ],
  },
  {
    id: 'pan-pa-ya',
    name: "Pan Pa' Ya!",
    location: 'Bogotá',
    category: 'Comercial',
    summary:
      'Divisiones y puertas tipo banco en vidrio decorado, cielos rasos lineales en aluminio, barandas y diseños arquitectónicos especiales.',
    cover: '/images/projects/pan-pa-ya/cover.png',
    images: [
      {
        src: '/images/projects/pan-pa-ya/01-divisiones-puertas-tipo-banco.jpg',
        caption: 'Divisiones y puertas tipo banco',
      },
      {
        src: '/images/projects/pan-pa-ya/02-cielos-rasos-aluminio.jpg',
        caption: 'Cielos rasos en aluminio',
      },
      {
        src: '/images/projects/pan-pa-ya/03-barandas.jpg',
        caption: 'Barandas comerciales',
      },
      {
        src: '/images/projects/pan-pa-ya/04-disenos-especiales-aluminio.jpg',
        caption: 'Diseños especiales en aluminio',
      },
      {
        src: '/images/projects/pan-pa-ya/cover.png',
        caption: "Vista general Pan Pa' Ya!, Bogotá",
      },
    ],
  },
  {
    id: 'biblioteca-ciudad-verde',
    name: 'Biblioteca Ciudad Verde',
    location: 'Bogotá',
    category: 'Educativo',
    summary:
      'Ventanas y persianas exteriores en aluminio y puertas batientes arquitectónicas para infraestructura cultural y comunitaria.',
    cover: '/images/projects/biblioteca-ciudad-verde/cover.png',
    images: [
      {
        src: '/images/projects/biblioteca-ciudad-verde/01-ventanas-persianas-exteriores.jpg',
        caption: 'Ventanas y persianas exteriores',
      },
      {
        src: '/images/projects/biblioteca-ciudad-verde/02-puertas-batientes-aluminio.jpg',
        caption: 'Puertas batientes en aluminio',
      },
      {
        src: '/images/projects/biblioteca-ciudad-verde/03-ventanas.jpg',
        caption: 'Ventanas arquitectónicas',
      },
      {
        src: '/images/projects/biblioteca-ciudad-verde/04-puertas-batientes.jpg',
        caption: 'Puertas batientes de acceso',
      },
      {
        src: '/images/projects/biblioteca-ciudad-verde/cover.png',
        caption: 'Vista general Biblioteca Ciudad Verde',
      },
    ],
  },
  {
    id: 'creta-santorini',
    name: 'Creta - Santorini',
    location: 'Girardot',
    category: 'Residencial y Corporativo',
    summary:
      'Ventanería residencial en aluminio, sistemas corredizos de suave deslizamiento y puertas de gran apertura para balcones.',
    cover: '/images/projects/creta-santorini/cover.png',
    images: [
      {
        src: '/images/projects/creta-santorini/01-ventanas-aluminio.jpg',
        caption: 'Ventanas en aluminio',
      },
      {
        src: '/images/projects/creta-santorini/02-sistemas-corredizos.jpg',
        caption: 'Sistemas corredizos',
      },
      {
        src: '/images/projects/creta-santorini/03-puertas-balcones.jpg',
        caption: 'Puertas para balcones',
      },
      {
        src: '/images/projects/creta-santorini/cover.png',
        caption: 'Vista general Creta - Santorini, Girardot',
      },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Institucional y Salud',
  'Comercial',
  'Educativo',
  'Residencial y Corporativo',
];
