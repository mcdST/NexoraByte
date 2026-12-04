import heroPanamaImg from '../assets/images/hero_panama_network_1796346492348.jpg';
import obarrioWifiImg from '../assets/images/project_obarrio_wifi_1796346489870.jpg';
import costaDelEsteDcImg from '../assets/images/project_costadeleste_dc_1796346491674.jpg';

export type ServiceId =
  | 'cableado-estructurado'
  | 'redes-wifi6'
  | 'ciberseguridad-cctv'
  | 'cuartos-tecnicos-ups'
  | 'certificacion-fluke'
  | 'mantenimiento-sla';

export type PortfolioFilter =
  | 'Todos'
  | 'Cableado'
  | 'Ciberseguridad'
  | 'Wi-Fi & Data Center';

export interface StandardSpec {
  code: string;
  organization: string;
  title: string;
  application: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  focus: string;
}

export interface ServiceItem {
  id: ServiceId;
  index: string;
  shortTitle: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  defaultModality: 'partida-a' | 'llave-en-mano';
}

export interface VlanRow {
  id: string;
  name: string;
  subnet: string;
  purpose: string;
  securityPolicy: string;
}

export interface ScheduleStage {
  stage: string;
  weeks: string;
  title: string;
  milestone: string;
  payment?: string;
}

export interface RiskSummaryGroup {
  category: string;
  count: number;
  examples: string;
  mitigation: string;
}

export interface SlaRow {
  severity: string;
  level: string;
  description: string;
  responseTime: string;
  resolutionTime: string;
  availability: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  location: string;
  year: string;
  category: Exclude<PortfolioFilter, 'Todos'>;
  tags: Exclude<PortfolioFilter, 'Todos'>[];
  relatedServiceId: ServiceId;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  metricContext: string;
  summary: string;
  scopeDetails: string[];
  equipment: string[];
  standardsApplied: string[];
  investmentRef: string;
  durationRef: string;
}

export const HERO_MEDIA = {
  image: heroPanamaImg,
  alt: 'Ingeniera de redes de NEXORA BYTE S.A. verificando certificación de cableado estructurado Cat 6A y fibra OM4 en torre corporativa de Ciudad de Panamá',
};

export const HERO_KPIS = [
  {
    value: '25 años',
    label: 'Garantía estructural certificada',
    detail: 'Cobertura integral en enlaces pasivos Cat 6A y fibra óptica OM4',
  },
  {
    value: '100%',
    label: 'Enlaces certificados Fluke',
    detail: 'Pruebas individuales de cobre y fibra con certificador Fluke DSX-8000',
  },
  {
    value: '99.9%',
    label: 'Disponibilidad garantizada',
    detail: 'Continuidad operativa respaldada por SLA crítico de respuesta ≤ 1 hora',
  },
  {
    value: '60 días',
    label: 'Ejecución llave en mano',
    detail: 'Despliegue corporativo por hitos auditables y planos As-Built',
  },
];

export const ABOUT_CONTENT = {
  mission:
    'Brindar soluciones tecnológicas, infraestructura de cableado estructurado y seguridad digital confiables y escalables para empresas en Panamá, protegiendo su información y optimizando su operación.',
  vision:
    'Consolidarnos como la empresa referente en Panamá en soluciones integrales de redes corporativas y ciberseguridad, destacando por cumplimiento normativo, innovación y atención personalizada.',
  pillars: [
    {
      title: 'Seguridad',
      detail: 'Segmentación lógica, firewalls UTM y aislamiento estricto de tráfico crítico.',
    },
    {
      title: 'Innovación',
      detail: 'Estándares 10 Gbps Cat 6A, fibra OM4 redundante y Wi-Fi 6 empresarial.',
    },
    {
      title: 'Cumplimiento Normativo',
      detail: 'Ejecución verificable bajo estándares ANSI/TIA, ISO/IEC y UL 1479.',
    },
    {
      title: 'Capacitación',
      detail: 'Transferencia de conocimiento y manuales operativos al personal interno de TI.',
    },
    {
      title: 'Soporte Continuo',
      detail: 'Mantenimiento preventivo programado y respuesta crítica 24/7 por SLA.',
    },
  ],
};

export const STANDARDS: StandardSpec[] = [
  {
    code: 'ANSI/TIA-568',
    organization: 'Telecommunications Industry Association',
    title: 'Cableado de Telecomunicaciones en Edificios Comerciales',
    application:
      'Regula el desempeño de enlaces horizontales Cat 6A (10 Gbps / 500 MHz), distancias máximas de canal de 90 m + 10 m de parcheo y topología en estrella.',
  },
  {
    code: 'ANSI/TIA-569',
    organization: 'Telecommunications Industry Association',
    title: 'Canalizaciones y Espacios para Telecomunicaciones',
    application:
      'Establece radios de curvatura, porcentaje de ocupación en bandejas portacables, ducterías metálicas y separación frente a líneas eléctricas.',
  },
  {
    code: 'ANSI/TIA-606',
    organization: 'Telecommunications Industry Association',
    title: 'Estándar de Administración e Identificación',
    application:
      'Define el rotulado termoplástico indeleble para racks, paneles de parcheo, puertos, cables y cuartos MDF/IDF, sincronizado con planos As-Built.',
  },
  {
    code: 'ANSI/TIA-607',
    organization: 'Telecommunications Industry Association',
    title: 'Puesta a Tierra y Unión Equipotencial de Telecomunicaciones',
    application:
      'Asegura barras TMGB/TGB y enlaces de puesta a tierra con resistencia verificada menor a 5 Ohmios mediante telurómetro para proteger equipos activos.',
  },
  {
    code: 'ANSI/TIA-942',
    organization: 'Telecommunications Industry Association',
    title: 'Infraestructura de Centros de Datos y Cuartos Técnicos',
    application:
      'Orienta la adecuación física de cuartos MDF/IDF, control térmico, redundancia de energía UPS, seguridad física y sellado cortafuego UL 1479.',
  },
  {
    code: 'ISO/IEC 11801',
    organization: 'International Organization for Standardization',
    title: 'Cableado Genérico para Instalaciones de Clientes',
    application:
      'Garantiza interoperabilidad internacional en clases de canal EA (Cat 6A) y enlaces ópticos multimodo OM4 para redes de alto rendimiento.',
  },
  {
    code: 'ISO/IEC 27001',
    organization: 'International Organization for Standardization',
    title: 'Sistema de Gestión de Seguridad de la Información',
    application:
      'Guía nuestras políticas de segmentación en VLANs, control de acceso administrativo, cifrado VPN y endurecimiento perimetral con firewalls UTM.',
  },
  {
    code: 'ISO 31000',
    organization: 'International Organization for Standardization',
    title: 'Gestión del Riesgo Operativo y Tecnológico',
    application:
      'Sustenta nuestra matriz de 15 riesgos técnicos, stock de contingencia en sitio y protocolos de mantenimiento preventivo y respuesta a incidentes.',
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Héctor Aguilar',
    initials: 'HA',
    role: 'Director General',
    focus: 'Dirección estratégica, ingeniería de proyectos llave en mano y relaciones corporativas.',
  },
  {
    name: 'Ayleen González',
    initials: 'AG',
    role: 'Administración y Finanzas',
    focus: 'Control presupuestario, adquisiciones locales en Panamá y gestión contractual por hitos.',
  },
  {
    name: 'Jaiden Cárdenas',
    initials: 'JC',
    role: 'Especialista en Ciberseguridad',
    focus: 'Arquitectura perimetral FortiGate UTM, segmentación VLAN, VPN IPsec/SSL y ISO 27001.',
  },
  {
    name: 'Mariam Cárdenas',
    initials: 'MC',
    role: 'Especialista de Soporte Técnico y Capacitación',
    focus: 'Continuidad operativa, atención de incidentes bajo SLA y entrenamiento a equipos de TI.',
  },
  {
    name: 'Alexandra Martínez',
    initials: 'AM',
    role: 'Analista de Tecnología e Innovación',
    focus: 'Evaluación de equipamiento Wi-Fi 6, certificación Fluke Networks y estandarización As-Built.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'cableado-estructurado',
    index: '01',
    shortTitle: 'Cableado Estructurado Cat 6A y Fibra OM4',
    title: 'Cableado Estructurado Certificado (Cat 6A y Fibra OM4)',
    category: 'Infraestructura Pasiva',
    summary:
      'Tendido horizontal Cat 6A a 10 Gbps (500 MHz) y backbone vertical redundante en fibra multimodo OM4, ejecutado bajo normas internacionales con garantía estructural de 25 años.',
    deliverables: [
      'Tendido horizontal Cat 6A 10 Gbps y backbone vertical en fibra OM4 redundante',
      'Canalizaciones, bandejas y soportes certificados ANSI/TIA-569',
      'Etiquetado termoplástico normado ANSI/TIA-606 y garantía de 25 años',
    ],
    defaultModality: 'partida-a',
  },
  {
    id: 'redes-wifi6',
    index: '02',
    shortTitle: 'Redes Corporativas y Wi-Fi 6',
    title: 'Redes Corporativas y Wi-Fi 6 Empresarial',
    category: 'Conectividad Activa',
    summary:
      'Arquitectura jerárquica Core y Acceso diseñada para alta concurrencia, voz IP sin latencia y cobertura inalámbrica empresarial en interiores y exteriores.',
    deliverables: [
      'Conmutación administrable L2/L3 PoE+ y diseño jerárquico Core/Acceso',
      'Segmentación lógica en VLANs con políticas de prioridad QoS y telefonía VoIP',
      'Despliegue Wi-Fi 6 de alta densidad en interiores y exteriores IP67',
    ],
    defaultModality: 'llave-en-mano',
  },
  {
    id: 'ciberseguridad-cctv',
    index: '03',
    shortTitle: 'Ciberseguridad Perimetral y CCTV PoE',
    title: 'Ciberseguridad Perimetral y CCTV PoE',
    category: 'Seguridad Digital y Física',
    summary:
      'Protección multicapa del perímetro corporativo e infraestructura de videovigilancia IP aislada lógicamente para garantizar integridad de datos y monitoreo continuo.',
    deliverables: [
      'Firewalls UTM (Fortinet FortiGate) con inspección profunda IPS/DPI',
      'Túneles seguros VPN IPsec/SSL para teletrabajo y sucursales',
      'Aislamiento de VLAN CCTV PoE y grabación NVR de alta retención 24/7',
    ],
    defaultModality: 'llave-en-mano',
  },
  {
    id: 'cuartos-tecnicos-ups',
    index: '04',
    shortTitle: 'Cuartos Técnicos MDF/IDF y UPS',
    title: 'Cuartos Técnicos (MDF/IDF) y Respaldo Eléctrico (UPS)',
    category: 'Data Center y Energía',
    summary:
      'Adecuación integral de salas de telecomunicaciones con protección física, puesta a tierra certificada y autonomía eléctrica para evitar caídas ante fluctuaciones.',
    deliverables: [
      'Adecuación ANSI/TIA-942 con gabinetes 42U (MDF) y 12U (IDF)',
      'Sellado cortafuego UL 1479 y puesta a tierra ANSI/TIA-607 (< 5 Ohmios)',
      'Sistemas de respaldo UPS Online e Interactivos con tomas reguladas',
    ],
    defaultModality: 'llave-en-mano',
  },
  {
    id: 'certificacion-fluke',
    index: '05',
    shortTitle: 'Certificación Fluke y Planos As-Built',
    title: 'Certificación Fluke Networks y Planos As-Built',
    category: 'Auditoría y Calidad',
    summary:
      'Verificación exhaustiva de cada enlace instalado mediante instrumentos calibrados y entrega documental completa para auditorías técnicas y mantenimiento futuro.',
    deliverables: [
      'Certificación al 100% de enlaces de cobre y fibra con Fluke DSX-8000',
      'Mediciones certificadas de puesta a tierra con telurómetro digital',
      'Entrega de memoria técnica y planos digitales y físicos As-Built',
    ],
    defaultModality: 'partida-a',
  },
  {
    id: 'mantenimiento-sla',
    index: '06',
    shortTitle: 'Mantenimiento Preventivo y SLAs',
    title: 'Mantenimiento Preventivo, Correctivo y SLAs',
    category: 'Soporte y Continuidad',
    summary:
      'Acompañamiento post-instalación bajo gestión de riesgos ISO 31000 con planes programados, repuestos críticos y respuesta inmediata ante incidentes.',
    deliverables: [
      'Planes preventivos mensuales, trimestrales, semestrales y anuales',
      'Stock de contingencia en sitio y atención crítica Severidad 1 en ≤ 1 hora',
      'Capacitación práctica y transferencia documental al personal interno de TI',
    ],
    defaultModality: 'llave-en-mano',
  },
];

export const BRISAS_CASE_STUDY = {
  title: 'Edificio de Oficinas Brisas del Golf — Red Corporativa y Cableado Estructurado Integral',
  client: 'GRUPO NOVA',
  location: 'Brisas del Golf, Ciudad de Panamá',
  summaryStats: [
    { label: 'Niveles y espacios', value: '10 niveles', sub: '40 oficinas, Lobby, Sala de Conferencias y Roof-Top' },
    { label: 'Enlaces Cat 6A', value: '490 puntos', sub: '350 datos · 80 voz IP · 60 PoE CCTV/acceso' },
    { label: 'Capacidad de usuarios', value: '314–417', sub: 'Usuarios concurrentes (204 estaciones fijas)' },
    { label: 'Respaldo eléctrico', value: '46 tomas UPS', sub: 'Energía regulada + 21 cuartos MDF/IDF' },
  ],
  linkBreakdown: [
    { label: 'Datos Corporativos (Cat 6A)', count: 350, percent: 71.4, color: '#1B365D' },
    { label: 'Telefonía Voz IP (Cat 6A)', count: 80, percent: 16.3, color: '#0E7490' },
    { label: 'PoE CCTV y Control de Acceso', count: 60, percent: 12.3, color: '#06B6D4' },
  ],
  vlans: [
    {
      id: 'VLAN 10',
      name: 'Datos_Oficinas',
      subnet: '10.10.10.0/23',
      purpose: 'Estaciones corporativas de las 40 oficinas y servidores internos',
      securityPolicy: 'ACL hacia Core + inspección UTM FortiGate',
    },
    {
      id: 'VLAN 20',
      name: 'Voz_IP',
      subnet: '10.10.20.0/24',
      purpose: '80 terminales de telefonía VoIP corporativa',
      securityPolicy: 'Prioridad QoS DSCP EF (baja latencia garantizada)',
    },
    {
      id: 'VLAN 30',
      name: 'CCTV_Seguridad',
      subnet: '10.10.30.0/24',
      purpose: 'Cámaras PoE, NVR Uniview 64ch y control de acceso',
      securityPolicy: 'Aislamiento estricto L3 sin acceso a red de invitados',
    },
    {
      id: 'VLAN 40',
      name: 'Wireless_Guest',
      subnet: '10.10.40.0/24',
      purpose: 'Visitantes en Lobby, Sala de Conferencias y Roof-Top',
      securityPolicy: 'Portal cautivo + solo salida a Internet (aislamiento LAN)',
    },
    {
      id: 'VLAN 99',
      name: 'Administración',
      subnet: '10.10.99.0/24',
      purpose: 'Gestión SSH/HTTPS de switches, APs, UPS y firewall',
      securityPolicy: 'Acceso restringido a consola de TI mediante MFA/VPN',
    },
  ] as VlanRow[],
  equipment: [
    { role: 'Seguridad Perimetral', spec: 'Firewall Fortinet FortiGate 60F (UTM / IPS / VPN)' },
    { role: 'Núcleo de Red (MDF)', spec: 'Switch Core L3 10G + Rack 42U certificado' },
    { role: 'Acceso por Pisos (20 IDFs)', spec: '20 Switches Huawei S220-24P4X PoE+ en gabinetes 12U' },
    { role: 'Backbone Vertical', spec: '1,200 m de fibra óptica multimodo OM4 redundante' },
    { role: 'Cómputo y Videovigilancia', spec: 'Servidor HPE ProLiant DL360 Gen10 Plus + NVR Uniview 64ch (32 TB WD Purple)' },
    { role: 'Cobertura Wi-Fi 6', spec: 'Puntos de acceso HPE Aruba Instant On AP25 (interior) y Ubiquiti U6 Mesh Pro (Roof-Top IP67)' },
    { role: 'Respaldo Eléctrico', spec: 'UPS Online Forza 6000VA en MDF + 20 UPS Tripp Lite 1500VA en IDFs' },
  ],
  schedule: [
    { stage: 'Etapa 1', weeks: 'Semana 1', title: 'Replanteo técnico e ingeniería de detalle', milestone: 'Aprobación de planos constructivos', payment: '40% Anticipo' },
    { stage: 'Etapa 2', weeks: 'Semanas 2–3', title: 'Canalizaciones ANSI/TIA-569 y adecuación de 21 cuartos', milestone: 'Bandejas, ductos, racks 42U/12U y tierra TIA-607' },
    { stage: 'Etapa 3', weeks: 'Semanas 4–5', title: 'Tendido de 490 enlaces Cat 6A y 1,200 m fibra OM4', milestone: 'Terminación de paneles y etiquetado TIA-606', payment: '40% Avance de Obra' },
    { stage: 'Etapa 4', weeks: 'Semanas 6–7', title: 'Instalación de equipos activos, CCTV, Wi-Fi 6 y UPS', milestone: 'Montaje FortiGate, Core, 20 switches y servidor' },
    { stage: 'Etapa 5', weeks: 'Semana 8', title: 'Configuración de 5 VLANs, QoS y certificación Fluke DSX-8000', milestone: '100% de reportes aprobados y sellado UL 1479' },
    { stage: 'Etapa 6', weeks: 'Semana 9 (Día 60)', title: 'Entrega llave en mano, planos As-Built y capacitación TI', milestone: 'Acta de aceptación y garantía de 25 años', payment: '20% Cierre Certificado' },
  ] as ScheduleStage[],
  budget: {
    totalTurnkey: 132090.27,
    partidaA: 91571.48,
    partidaB: 40518.79,
    suppliers: 'Presupuesto auditado en plaza panameña (Pana Compu, Novey y Cochez) con ITBMS 7% incluido.',
  },
  riskGroups: [
    {
      category: 'Infraestructura Física y Obra Civil (5 riesgos)',
      count: 5,
      examples: 'Interferencias electromagnéticas, saturación de ductos, humedad o penetraciones cortafuego.',
      mitigation: 'Separación física TIA-569, sellado UL 1479 y replanteo previo por piso.',
    },
    {
      category: 'Continuidad Eléctrica y Disponibilidad (5 riesgos)',
      count: 5,
      examples: 'Fluctuaciones de voltaje en red pública, fallas de switch de piso o pérdida de enlace vertical.',
      mitigation: 'Doble enlace OM4, UPS Forza 6000VA / Tripp Lite 1500VA y stock de contingencia en sitio.',
    },
    {
      category: 'Ciberseguridad y Operación Lógica (5 riesgos)',
      count: 5,
      examples: 'Accesos no autorizados desde red de invitados, saturación de VoIP o compromisos en red CCTV.',
      mitigation: 'Aislamiento estricto en 5 VLANs, políticas IPS/DPI FortiGate y control ISO/IEC 27001.',
    },
  ] as RiskSummaryGroup[],
};

export const SLA_TABLE: SlaRow[] = [
  {
    severity: 'Severidad 1',
    level: 'Crítica',
    description: 'Caída total de red Core, firewall perimetral o servidor principal con afectación masiva.',
    responseTime: '≤ 1 hora',
    resolutionTime: '≤ 4 horas',
    availability: '24/7 los 365 días',
  },
  {
    severity: 'Severidad 2',
    level: 'Alta',
    description: 'Falla de un IDF de piso, degradación severa de VoIP o caída de grabación NVR CCTV.',
    responseTime: '≤ 2 horas',
    resolutionTime: '≤ 8 horas',
    availability: 'Horario extendido / guardia',
  },
  {
    severity: 'Severidad 3',
    level: 'Media',
    description: 'Intermitencia en un punto de acceso Wi-Fi, puertos individuales o ajustes de políticas.',
    responseTime: '≤ 4 horas',
    resolutionTime: '≤ 24 horas',
    availability: 'Lunes a Viernes',
  },
  {
    severity: 'Severidad 4',
    level: 'Baja',
    description: 'Consultas técnicas, reetiquetado, cambios programados de VLAN o reportes preventivos.',
    responseTime: '≤ 24 horas',
    resolutionTime: '≤ 48 horas',
    availability: 'Lunes a Viernes',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'brisas-del-golf-nova',
    title: 'Edificio de Oficinas Brisas del Golf — Red Corporativa Integral',
    client: 'GRUPO NOVA',
    location: 'Brisas del Golf, Ciudad de Panamá',
    year: '2026',
    category: 'Cableado',
    tags: ['Cableado', 'Ciberseguridad', 'Wi-Fi & Data Center'],
    relatedServiceId: 'cableado-estructurado',
    image: heroPanamaImg,
    imageAlt: 'Infraestructura de cableado estructurado Cat 6A y fibra OM4 en el edificio corporativo de Grupo Nova en Brisas del Golf',
    headlineMetric: '490 enlaces Cat 6A certificados',
    metricContext: '10 niveles · 21 cuartos MDF/IDF · 60 días llave en mano',
    summary:
      'Diseño e implementación llave en mano de red corporativa, 490 puntos Cat 6A, 1,200 m de fibra OM4, 5 VLANs seguras y respaldo UPS para 40 oficinas.',
    scopeDetails: [
      '490 enlaces horizontales Cat 6A certificados al 100% con Fluke DSX-8000',
      '21 cuartos técnicos (1 MDF 42U + 20 IDFs 12U) con puesta a tierra < 5 Ohmios',
      'Segmentación en 5 VLANs (Datos, VoIP, CCTV aislada, Guest y Administración)',
      'Garantía estructural de 25 años y entrega completa de planos As-Built',
    ],
    equipment: [
      'Fortinet FortiGate 60F',
      'Switch Core L3 10G',
      '20 Huawei S220-24P4X PoE+',
      'HPE ProLiant DL360 Gen10 Plus',
      'NVR Uniview 64ch (32 TB)',
      'HPE AP25 y Ubiquiti U6 Mesh Pro',
      'UPS Forza 6000VA + 20 Tripp Lite 1500VA',
    ],
    standardsApplied: ['ANSI/TIA-568', 'ANSI/TIA-569', 'ANSI/TIA-606', 'ANSI/TIA-607', 'ANSI/TIA-942', 'ISO/IEC 27001'],
    investmentRef: '$132,090.27 USD (ITBMS 7% incluido)',
    durationRef: '60 días calendario (9 semanas)',
  },
  {
    id: 'firma-consultora-obarrio',
    title: 'Modernización de Red Segura y Wi-Fi 6 para Firma Consultora',
    client: 'Vanguardia Legal & Fiscal Panamá',
    location: 'Obarrio, Ciudad de Panamá',
    year: '2026',
    category: 'Ciberseguridad',
    tags: ['Ciberseguridad', 'Wi-Fi & Data Center'],
    relatedServiceId: 'ciberseguridad-cctv',
    image: obarrioWifiImg,
    imageAlt: 'Sala de juntas moderna en Obarrio con cobertura Wi-Fi 6 empresarial y telefonía VoIP instalada por Nexora Byte',
    headlineMetric: '0 brechas perimetrales · 99.95% uptime',
    metricContext: '85 puestos · Rediseño UTM FortiGate + Wi-Fi 6 en 18 días',
    summary:
      'Aseguramiento perimetral bajo ISO/IEC 27001, túneles VPN SSL con MFA para consultores remotos y cobertura Wi-Fi 6 de alta densidad en dos pisos ejecutivos.',
    scopeDetails: [
      'Despliegue de firewall perimetral UTM con inspección IPS/DPI y filtrado de contenido',
      'Segmentación de red corporativa, telefonía IP de salas y red aislada de clientes visitantes',
      '85 nuevos puntos Cat 6A certificados con recertificación de rack principal',
      'Capacitación de ciberseguridad operativa y manual de respuesta a incidentes',
    ],
    equipment: [
      'Fortinet FortiGate 60F HA',
      '3 Switches administrables L2+ PoE+',
      '8 Access Points Wi-Fi 6 empresariales',
      'UPS Online 3000VA doble conversión',
    ],
    standardsApplied: ['ISO/IEC 27001', 'ANSI/TIA-568', 'ANSI/TIA-606', 'ISO 31000'],
    investmentRef: '$24,850.00 USD (ITBMS 7% incluido)',
    durationRef: '18 días hábiles',
  },
  {
    id: 'centro-logistico-costa-del-este',
    title: 'Cuarto de Servidores TIA-942 y Puesta a Tierra TIA-607',
    client: 'Pacífico Cargo & Distribución S.A.',
    location: 'Costa del Este, Ciudad de Panamá',
    year: '2025',
    category: 'Wi-Fi & Data Center',
    tags: ['Wi-Fi & Data Center', 'Cableado'],
    relatedServiceId: 'cuartos-tecnicos-ups',
    image: costaDelEsteDcImg,
    imageAlt: 'Cuarto de servidores certificado TIA-942 con gabinetes 42U, fibra OM4 y respaldo UPS en Costa del Este',
    headlineMetric: '< 2.4 Ohmios en puesta a tierra',
    metricContext: 'Adecuación MDF 42U · Fibra OM4 a 3 bodegas · 140 enlaces PoE',
    summary:
      'Construcción y adecuación de cuarto técnico principal MDF bajo ANSI/TIA-942, barra de tierra certificada con telurómetro y enlace en fibra óptica hacia bodegas logísticas.',
    scopeDetails: [
      'Adecuación de piso técnico, sellado cortafuego UL 1479 y dos gabinetes 42U ordenados',
      'Sistema de puesta a tierra ANSI/TIA-607 verificado en 2.4 Ohmios (< 5 Ohmios exigidos)',
      'Backbone de fibra óptica multimodo OM4 hacia 3 IDFs industriales y 140 enlaces Cat 6A',
      'Autonomía eléctrica con UPS Online redundante y monitoreo SNMP 24/7',
    ],
    equipment: [
      '2 Gabinetes 42U cerrados con gestión térmica',
      'Fibra óptica OM4 armada para entorno logístico',
      'Switches industriales PoE+ para CCTV perimetral',
      'UPS Online 6000VA + tablero de tomas reguladas',
    ],
    standardsApplied: ['ANSI/TIA-942', 'ANSI/TIA-607', 'ANSI/TIA-569', 'ISO/IEC 11801'],
    investmentRef: '$46,920.00 USD (ITBMS 7% incluido)',
    durationRef: '35 días calendario',
  },
];

export const PANAMA_CONTACT = {
  company: 'NEXORA BYTE S.A.',
  tagline: 'Conectamos tecnología, protegemos posibilidades.',
  address: 'Ciudad de Panamá, República de Panamá',
  coverage: 'Cobertura: Brisas del Golf, Costa del Este, Obarrio, San Francisco y Panamá Oeste',
  email: 'contacto@nexorabyte.pa',
  salesPhone: '+507 300-4820',
  salesPhoneHref: 'tel:+5073004820',
  slaPhone: '+507 6400-8899',
  slaPhoneHref: 'tel:+50764008899',
  hours: 'Lunes a Viernes 8:00 a.m. – 5:30 p.m.',
  slaHours: 'Soporte Severidad 1: 24/7 los 365 días',
};
