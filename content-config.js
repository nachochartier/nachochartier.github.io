// ============================================================
// CONTENT CONFIGURATION — Edit texts here
// ============================================================

const CONFIG = {

  // ── GENERAL ──
  docTitle: "Engineering Leadership Framework",
  docSubtitle: "Marco operativo para escalar delivery, formalizar interfaces, y distribuir decision-making en una consultora Databricks de 135 personas",

  

  // ── UI ──
  lang: "es",
  footerText: "Engineering Leadership Framework — Documento de trabajo",
  nav: [
    { id: "ctx", label: "Contexto" },
    { id: "str", label: "Estructura" },
    { id: "roles", label: "Roles CTO / VP" },
    { id: "em", label: "Rol del EM" },
    { id: "iface", label: "Interfaces" },
    { id: "tasks", label: "Tareas × Equipo" },
    { id: "dec", label: "Decisiones" },
    { id: "staff", label: "Staffing" },
    { id: "mig", label: "Migración" },
    { id: "met", label: "Métricas" },
  ],
  
// ── SECTION 1: CONTEXT ──
  context: {
    tag: "01 — Contexto actual",
    title: "Estado actual de la organización",
    titleHtml: "Current <em>delivery</em> structure",
    lead: "La firma opera con ~135 personas distribuidas en 5 países bajo un modelo híbrido. El equipo de delivery se divide en dos grandes grupos con estructuras diferentes, y las interfaces con equipos de soporte son mayoritariamente informales.",
    painMeta: { title: "Qué necesita mejorar" },
    whatWorksMeta: { title: "Lo que ya funciona" },
stats: [
      { value: "59", label: "Delivery Core", color: "blue" },
      { value: "55", label: "Staff Aug (Engagement Manager)", color: "green" },
      { value: "5", label: "Países (UY, AR, MX, US, NP)", color: "amber" },
      { value: "~25", label: "Proyectos simultáneos est.", color: "purple" },
    ],
    teamBreakdown: {
      title: "Composición actual",
      teams: [
        { name: "Delivery Core", count: "59", detail: "4 managers directos al CTO, 5 indirectos. 11 SAs/PSAs como líderes técnicos en proyectos", color: "blue" },
        { name: "Delivery (EM existente)", count: "55", detail: "Bajo un EM con organización interna propia", color: "green" },
        { name: "Sales", count: "5", detail: "Incluye CRO", color: "red" },
        { name: "Recruiting", count: "4", detail: "Pipeline de hiring", color: "purple" },
        { name: "Marketing", count: "2", detail: "Content y brand", color: "cyan" },
        { name: "Partnerships", count: "2", detail: "VP of Partnerships + 1", color: "amber" },
        { name: "Operations", count: "3", detail: "Head of Ops, Ops Manager, People Ops", color: "gray" },
        { name: "Country Managers", count: "2", detail: "Gestión local", color: "gray" },
      ]
    },
    painPoints: [
      { icon: "!", type: "red", text: "<strong>Interfaces informales entre delivery y equipos de soporte.</strong> La coordinación con Sales, Recruiting, Marketing, Partnerships y Ops depende de conversaciones ad-hoc en Slack, no de procesos estructurados con ownership claro." },
      { icon: "!", type: "red", text: "<strong>Hiring final call concentrado en el CTO.</strong> Toda decisión de contratación pasa por una sola persona, lo cual genera delays y limita la velocidad de crecimiento." },
      { icon: "!", type: "red", text: "<strong>Proceso de management precisa lineamientos.</strong> Existe un proceso pero necesita definición clara de qué se espera de cada manager en terms de 1:1s, feedback, career conversations, y accountability." },
      { icon: "!", type: "amber", text: "<strong>Onboarding necesita acelerarse.</strong> El ramp-up de nuevos consultores debe ser más rápido y estructurado, incluyendo la asignación de manager desde el día 1." },
      { icon: "!", type: "amber", text: "<strong>Career framework recién definido.</strong> Existe un framework con OKRs que necesita escalar, formalizarse, y volverse parte del día a día operativo." },
      { icon: "!", type: "amber", text: "<strong>Asignación de managers a new hires es ad-hoc.</strong> No hay un proceso claro para determinar qué manager recibe a cada nuevo consultor." },
    ],
    whatWorks: [
      "Career framework con OKRs ya definido — base sólida para escalar",
      "11 SAs/PSAs como líderes técnicos en proyectos",
      "Lightweight Management structure"
    ]
  },

  // ── SECTION 2: STRUCTURE ──
  structure: {
    tag: "02 — Estructura propuesta",
    title: "Organización de Engineering Leadership",
    titleHtml: "Organización de <em>Engineering Leadership</em>",
    lead: "Una estructura en tres capas: CTO (estrategia), VP of Engineering (operación), y un Leadership Council que incluye EMs senior y el manager de US para contraste de perspectivas. Sin líderes regionales. Practice Leads como coordinadores de conocimiento, no como managers.",
    

    org: {
      cto: "CTO — Estrategia, definición, partnerships",
      vp: "VP of Engineering — Operación, people, procesos, interfaces",
      lc: "Leadership Council — VP + Manager US + EMs senior · Contraste de perspectivas",
    },
    teamCards: [
      {
        title: "Equipo Core",
        subtitle: "59 personas · 9 managers (4 directos + 5 indirectos) · 11 SAs/PSAs",
        body: "Se mantiene la estructura. El VP formaliza lineamientos, cadencias y estándares para que todos operen con los mismos criterios.",
        color: "blue",
        border: "blue-d",
      },
      {
        title: "Equipo EM existente",
        subtitle: "55 personas · EM con organización interna",
        body: "Continúa su estructura. El EM reporta al VP, participa en el Leadership Council, se alinea al framework común.",
        color: "green",
        border: "green-d",
      },
    ],
    practicesMeta: {
      title: "7 Prácticas (transversales)",
      label: "Coordinadores de conocimiento — no managers",
    },
    spanRules: {
      title: "Reglas de span of control",
      items: [
        { icon: "≤7", text: "Manager de ICs: máximo 7 reportes directos" },
        { icon: "≤5", text: "Manager de managers: máximo 5 reportes directos" },
        { icon: "D1", text: "Cada consultor tiene manager asignado desde día 1" },
        { icon: "≠🌎", text: "Asignación EM↔consultor por seniority y potencial, no por geografía" },
      ]
    },
    calloutOneVP: {
      color: "blue",
      title: "¿Cuanto crecer el leadership",
      bodyHtml: "Hoy, con 114 personas en delivery, la organización necesita un único VP of Engineering para garantizar claridad de ownership, coherencia en decisiones y estándares unificados. El VP coordina managers — no gestiona 114 personas directamente — y consolida una única forma de operar. Un segundo VP tendría sentido cuando delivery supere ~180–200 personas o existan líneas de servicio claramente diferenciadas con autonomía real. En esta etapa, más de un VP podría generar ambigüedad en decisiones, divergencia de criterios y fragmentación cultural."
    },

practices: [
      "Data Engineering & Analytics",
      "Platform & Data/DevOps",
      "ML & Data Science",
      "Data Governance",
      "Application Development",
      "Project Management",
      "UX/UI",
    ],
    managerRules: [
      "Un manager de ICs no debe tener más de 6 reportes directos",
      "Un manager de managers no debe tener más de 5 reportes directos",
      "Cada consultor tiene un manager asignado desde el día 1 de onboarding",
      "Los SAs/PSAs que también son managers mantienen un span reducido (3-4 ICs) dado su rol dual",
      "La asignación EM↔consultor es por afinidad y seniority, no por geografía",
    ],
    coreTeamNote: "El equipo Core (59 personas) con 9 managers (4 directos + 5 indirectos) mantiene su estructura. El VP formaliza lineamientos, cadencias, y estándares para que todos los managers operen con los mismos criterios — sin reemplazar a los managers existentes.",
    existingEMNote: "El equipo de 55 personas bajo el EM existente continúa con su organización interna. El EM reporta al VP y participa en el Leadership Council.",
    whyOneVP: "A 114 personas en delivery, un solo VP con un Leadership Council de 3-4 personas cubre la operación. La estructura actual ya tiene managers intermedios en ambos equipos — el VP no gestiona 114 personas directamente sino que coordina a los managers. Dos VPs generaría ambigüedad de ownership y fragmentaría la cultura. Cuando delivery supere ~180 personas o se diversifiquen las líneas de servicio (ej: Managed Services vs. Projects), será el momento de evaluar un segundo VP.",
  },

  
  // ── SECTION 3: ROLES (PAGE COPY) ──
  rolesPage: {
    tag: "03 — Roles y responsabilidades",
    title: "Qué hace cada rol",
    titleHtml: "Qué hace <em>cada rol</em>",
    lead: "CTO retiene definición y co-diseña sistemas. VP construye y opera. Leadership Council aporta contraste.",
    timeBars: {
      vpLabel: "Semana típica del VP",
      ctoLabel: "Semana típica del CTO (estado objetivo)",
      segments: [
        { key: "ops", label: "Gestión & operación", percent: 50 },
        { key: "tech", label: "Técnico (reviews, deep dives)", percent: 25 },
        { key: "ext", label: "Externo (clientes, conferencias)", percent: 15 },
        { key: "self", label: "Desarrollo propio", percent: 10 },
      ],
      segmentsCTO: [
        { key: "ops", label: "Coordinación con VP / LC", percent: 15 },
        { key: "tech", label: "Arquitectura & innovación", percent: 25 },
        { key: "ext", label: "Externo (partners, clientes, eventos)", percent: 50 },
        { key: "self", label: "Estrategia & visión", percent: 10 },
      ]
    }
  },

  // ── SECTION 3: ROLES ──
  roles: {
    tag: "03 — Roles y responsabilidades",
    title: "Qué hace cada rol",
    lead: "Definición clara de ownership por rol. El CTO retiene la definición y participa en el diseño de sistemas junto al VP. El VP construye y opera los sistemas. El Leadership Council aporta contraste de perspectivas.",
    cto: {
      tag: "CTO",
      subtitle: "Estrategia, definición, partnerships, clientes estratégicos",
      groups: [
        {
          title: "Estrategia tecnológica",
          tasks: [
            "Visión tecnológica y roadmap de servicios a 12-18 meses",
            "Evaluación y decisión sobre nuevas líneas de servicio",
            "Technology Radar: qué adoptar, evaluar, o discontinuar",
            "Dirección de IP: accelerators, frameworks propios, assets",
            "Definición de arquitecturas de referencia cross-practice",
          ]
        },
        {
          title: "Partnerships & Ecosistema",
          tasks: [
            "Relación ejecutiva con Databricks (executive sponsor, tier strategy)",
            "Negociación de nuevos partnerships estratégicos (AWS, Azure, GCP)",
            "QBRs ejecutivas con partner teams",
            "Representación en partner advisory boards",
          ]
        },
        {
          title: "Clientes & Revenue",
          tasks: [
            "Pre-venta técnica en deals estratégicos (>$300K)",
            "Relaciones CTO-a-CTO con clientes clave",
            "Escalaciones ejecutivas de clientes estratégicos",
            "Solution shaping para offerings nuevas o no estándar",
          ]
        },
        {
          title: "Thought Leadership",
          tasks: [
            "Keynotes en Databricks Summit, Data+AI, conferencias principales",
            "Publicaciones de visión: blog posts estratégicos, whitepapers",
            "Representación pública como voz técnica de la firma",
            "Podcasts, panels, entrevistas de industria",
          ]
        },
        {
          title: "Governance",
          tasks: [
            "1:1 semanal con VP of Engineering",
            "Participación en L10 leadership meeting",
            "Final call en contratación de líderes senior (Directors, VPs)",
            "Definición de la hiring bar técnica (con VP)",
            "Co-diseño de interfaces y sistemas operativos con el VP",
          ]
        },
      ]
    },
    vp: {
      tag: "VP of Engineering",
      subtitle: "Operación de delivery, people, procesos, interfaces, clientes actuales",
      groups: [
        {
          title: "People & Management System",
          tasks: [
            "Escalar y formalizar el career framework existente con OKRs",
            "Definir lineamientos del proceso de management (1:1s, feedback, reviews)",
            "Calibration trimestral de performance con EMs",
            "Coaching y desarrollo de managers (Core + EM existente)",
            "Diseñar proceso de asignación de managers a new hires",
            "Acelerar y estructurar el onboarding técnico",
          ]
        },
        {
          title: "Staffing & Delivery",
          tasks: [
            "Diseño del proceso de staffing: si hay interno se asigna, si no se abre posición",
            "Capacity planning y bench strategy",
            "Resolución de conflictos de staffing entre proyectos",
            "Definir estándares de delivery (kickoff → closeout)",
            "Escalaciones de clientes actuales y project health",
            "Architecture reviews en proyectos complejos (2-3/mes)",
          ]
        },
        {
          title: "Interfaces cross-funcionales",
          tasks: [
            "Diseñar y operar rituales con Sales, Recruiting, Partnerships, Ops, Marketing",
            "Pipeline Review semanal con Sales (feasibility, estimaciones)",
            "Staffing Standup con Recruiting (perfiles, prioridades)",
            "Partner Sync con Partnerships (certificaciones, enablement)",
            "Revenue Review con Ops (utilización, forecast)",
          ]
        },
        {
          title: "Hiring (en conjunto con CTO)",
          tasks: [
            "Workforce planning: cuántos, cuándo, qué perfiles",
            "Diseño del proceso de entrevistas con Recruiting",
            "Coordinar con Practice Leads como hiring managers por dominio",
            "Participar en decisión final de hires senior (con CTO)",
            "Entrevistas técnicas para roles de liderazgo",
          ]
        },
        {
          title: "Actividad técnica & externa",
          tasks: [
            "On-site kickoff workshops con clientes (1-2/mes)",
            "Technical health checks en proyectos grandes",
            "Charlas técnicas de práctica en conferencias (2-4/año)",
            "Deep dives técnicos con Practice Leads (mensual)",
            "Mantenimiento de proyecto técnico interno (accelerator, reference arch)",
          ]
        },
      ]
    },
    shared: {
      tag: "Compartido CTO + VP",
      subtitle: "Decisiones que requieren ambas perspectivas — estratégica y operativa",
      groups: [
        {
          title: "Estrategia de talento",
          tasks: [
            "Definir el perfil técnico ideal de la firma",
            "Decisión de hires de liderazgo (EMs, PLs senior)",
            "Estrategia de retención de top performers",
            "Filosofía de compensación técnica",
            "Definición de la hiring bar (CTO define, VP implementa)",
          ]
        },
        {
          title: "Deals & Clientes estratégicos",
          tasks: [
            "Go/no-go en deals de alto riesgo o volumen (>$300K)",
            "Staffing de deals estratégicos (CTO solución, VP equipo)",
            "Rescate de proyectos en crisis (CTO cara al cliente, VP reestructura delivery)",
            "Pricing strategy de nuevos servicios",
          ]
        },
        {
          title: "Conocimiento & Metodología",
          tasks: [
            "Evolución de la metodología de delivery",
            "Certificación strategy con Databricks (qué specializations perseguir)",
            "Dirección del programa de accelerators",
            "Evaluación de readiness para nuevas tecnologías",
          ]
        },
        {
          title: "Diseño del sistema operativo",
          tasks: [
            "Co-diseño de interfaces entre delivery y equipos de soporte",
            "Definición de rituales y cadencias cross-funcionales",
            "Engineering culture: valores técnicos y estándares de calidad",
            "Decisión de cuándo escalar estructura (segundo VP, nuevas prácticas)",
            "All-hands técnicos trimestrales (CTO visión, VP operación)",
          ]
        },
      ]
    },
    leadershipCouncil: {
      tag: "Leadership Council",
      subtitle: "Capa de contraste — VP + Manager US + EMs senior. Aporta diversidad de perspectivas en decisiones clave.",
      groups: [
        {
          title: "Función",
          tasks: [
            "Participar en decisiones de staffing complejas o cross-equipo",
            "Input en calibration de performance (visión desde US + Core + EM team)",
            "Contraste de opiniones para el CTO y VP en decisiones organizacionales",
            "Co-diseño de mejoras al proceso de management",
            "Feedback loop sobre salud de los equipos desde múltiples perspectivas",
            "Evaluación conjunta de candidatos senior",
          ]
        },
        {
          title: "Cadencia",
          tasks: [
            "Reunión semanal del Leadership Council (60 min)",
            "Participación en quarterly planning",
            "Input a calibration sessions trimestrales",
          ]
        },
      ]
    },
  },

  // ── SECTION 4: EM DETAIL ──
  emDetail: {
    tag: "04 — Rol del Engineering Manager",
    title: "Detalle del rol de EM",
    titleHtml: "Detalle del rol de <em>EM</em>",
    lead: "Los Engineering Managers son la columna vertebral del people management. Cada EM tiene autoridad completa sobre el desarrollo de sus reportes dentro del framework establecido.",
    responsibilities: [
      {
        title: "People Management (semanal)",
        tasks: [
          "1:1s quincenales con cada reporte directo (máx 6 ICs o 5 managers)",
          "Feedback continuo — no esperar al ciclo de performance",
          "Tracking de OKRs individuales dentro del career framework",
          "Identificar señales tempranas de desmotivación o burnout",
          "Proponer planes de desarrollo individualizados",
        ]
      },
      {
        title: "Career Development",
        tasks: [
          "Guiar a cada IC en su career path dentro del framework (SA → Sr SA → PSA)",
          "Preparar y presentar propuestas de promoción al VP",
          "Coordinar rotación de proyectos para desarrollo de skills",
          "Identificar candidatos para roles de Practice Lead o leadership",
          "Asegurar que cada persona tenga clarity sobre su próximo paso",
        ]
      },
      {
        title: "Staffing & Asignación",
        tasks: [
          "Proponer candidatos de su equipo para nuevos proyectos",
          "Comunicar availability y skills de cada persona al staffing process",
          "Balancear las necesidades del proyecto con el desarrollo del consultor",
          "Gestionar transiciones cuando un consultor cambia de proyecto",
          "Asegurar que nuevos hires tengan assignment dentro de los primeros 15 días",
        ]
      },
      {
        title: "Performance & Accountability",
        tasks: [
          "Conducir performance reviews usando el career framework + OKRs",
          "Recopilar feedback de Tech Leads y clientes de cada proyecto",
          "Participar en calibration sessions trimestrales con el VP",
          "Ejecutar PIPs cuando sea necesario (con soporte de VP y HR)",
          "Documentar decisiones de performance en el sistema",
        ]
      },
      {
        title: "Onboarding (para new hires asignados)",
        tasks: [
          "Primer 1:1 en el día 1 del nuevo hire",
          "Asignar buddy técnico dentro del equipo",
          "Validar progreso del onboarding en semanas 1, 2, 4, y 8",
          "Asegurar asignación a proyecto (o plan de bench productivo) en ≤15 días",
          "Feedback formal al cierre del periodo de prueba",
        ]
      },
      {
        title: "Hiring (como participante)",
        tasks: [
          "Conducir entrevistas técnicas para candidatos mid-level",
          "Dar input sobre perfiles necesarios en staffing standup",
          "Participar en diseño de evaluaciones técnicas con Practice Leads",
          "Decisión de oferta para hires mid-level (con PL como hiring manager de dominio)",
        ]
      },
    ],
    saOverlap: "Los SAs/PSAs que también ejercen como managers operan con un span reducido (3-4 ICs) para balancear su rol dual. Su tiempo se distribuye entre: liderazgo técnico en proyectos (~60%), people management (~30%), y pre-venta/architecture reviews (~10%). El VP monitorea que esta carga sea sostenible.",
    careerLadder: [
      { level: "SA", title: "Solutions Architect", focus: "Ejecución técnica en proyectos, ownership de workstreams" },
      { level: "Sr SA", title: "Senior Solutions Architect", focus: "Liderazgo técnico de proyecto, mentoring, solution design" },
      { level: "PSA", title: "Principal Solutions Architect", focus: "Liderazgo técnico cross-proyecto, architecture reviews, pre-venta" },
    ]
  },

  // ── SECTION 5: INTERFACES ──
  interfaces: {
    tag: "05 — Interfaces cross-funcionales",
    title: "Cómo delivery se conecta con cada equipo",
    titleHtml: "Cómo delivery se conecta <em>con cada equipo</em>",
    lead: "Cada interfaz tiene un ritual estructurado y ownership claro. El CTO participa en el diseño del sistema y en interfaces estratégicas. El VP opera el sistema día a día.",
    items: [
      {
        name: "Delivery ↔ Sales",
        color: "red",
        ritual: "Pipeline Review · Semanal 45min",
        vpSide: {
          title: "VP / Delivery",
          tasks: [
            "Feasibility: ¿podemos entregar esto?",
            "Estimación de equipo y timeline",
            "Asignación de SAs para pre-venta técnica",
            "Priorización cuando hay conflicto de capacity",
            "Input técnico para el SOW",
          ]
        },
        otherSide: {
          title: "Sales / CRO",
          tasks: [
            "Qué deals priorizar en el pipeline",
            "Pricing final y términos comerciales",
            "Relación comercial con el cliente",
            "Go/no-go del deal (con input del VP)",
          ]
        },
        ctoRole: "CTO participa en deals estratégicos (>$300K) para solution shaping y relación CTO-a-CTO.",
      },
      {
        name: "Delivery ↔ Recruiting",
        color: "purple",
        ritual: "Staffing Standup · 2x/semana 30min",
        vpSide: {
          title: "VP + EMs + Practice Leads",
          tasks: [
            "Perfiles técnicos necesarios y timing",
            "Hiring bar y diseño de entrevistas técnicas",
            "Prioridad: asignación interna vs. abrir posición",
            "Practice Lead como hiring manager de dominio",
            "Workforce planning ligado al pipeline de Sales",
            "Proceso de asignación de manager al new hire",
          ]
        },
        otherSide: {
          title: "Recruiting (4 personas)",
          tasks: [
            "Sourcing, screening, y pipeline de candidatos",
            "Employer brand y canales de atracción",
            "SLAs del proceso (time-to-fill, funnel metrics)",
            "Coordinación de entrevistas y logística",
            "Comunicación con candidatos",
          ]
        },
        ctoRole: "CTO define la hiring bar junto al VP. Participa en final call de hires senior. A futuro: delegar final call de mid-level a VP + EM.",
      },
      {
        name: "Delivery ↔ Partnerships",
        color: "amber",
        ritual: "Partner Sync · Mensual 60min",
        vpSide: {
          title: "VP + Practice Leads",
          tasks: [
            "Estrategia de certificaciones (quién, cuáles, cuándo)",
            "Participación en betas y programas técnicos de Databricks",
            "Input técnico para co-sell y joint solutions",
            "Feedback de producto a Databricks desde delivery",
            "Enablement interno sobre nuevos features",
          ]
        },
        otherSide: {
          title: "VP of Partnerships + equipo",
          tasks: [
            "Relación institucional con Databricks (tier, QBRs)",
            "Co-marketing y eventos conjuntos",
            "Lead referral management",
            "Métricas de partnership y joint business plan",
          ]
        },
        ctoRole: "CTO mantiene la relación ejecutiva con Databricks (executive sponsor) y participa en QBRs estratégicas.",
      },
      {
        name: "Delivery ↔ Operations",
        color: "gray",
        ritual: "Revenue Review · Mensual 60min",
        vpSide: {
          title: "VP of Engineering",
          tasks: [
            "Bench strategy (qué hacen los no asignados)",
            "Target de utilización por seniority",
            "Headcount plan y timing de contrataciones",
            "Trade-offs entre margen y crecimiento",
          ]
        },
        otherSide: {
          title: "Head of Ops + equipo (3 personas)",
          tasks: [
            "Revenue forecast y financial reporting",
            "Facturación, contratos, POs",
            "Budget allocation y cash flow",
            "Herramientas y procesos administrativos",
            "People Ops: administración de compensación y beneficios",
          ]
        },
        ctoRole: "CTO participa en revenue review cuando involucra decisiones de inversión o nuevas líneas de servicio.",
      },
      {
        name: "Delivery ↔ Marketing",
        color: "cyan",
        ritual: "Content Sync · Quincenal 45min",
        vpSide: {
          title: "VP + Practice Leads",
          tasks: [
            "Temas técnicos prioritarios para thought leadership",
            "Asignación de autores/speakers de delivery",
            "Revisión técnica de contenido antes de publicación",
            "Qué proyectos destacar como case studies",
          ]
        },
        otherSide: {
          title: "Marketing (2 personas)",
          tasks: [
            "Calendario editorial y canales de distribución",
            "Diseño, branding, y producción de contenido",
            "Eventos, webinars, presencia en conferencias",
            "Métricas de engagement y lead gen",
          ]
        },
        ctoRole: "CTO es la voz principal de thought leadership externo. VP coordina que practitioners produzcan contenido técnico.",
      },
    ]
  },

  
  // ── SECTION 6: TASKS (PAGE COPY) ──
  tasksPage: {
    tag: "06 — Tareas por equipo",
    title: "Responsabilidades concretas por equipo",
    titleHtml: "Responsabilidades concretas <em>por equipo</em>",
    lead: "Cada tarea tiene un DRI. Sales, Recruiting, Marketing, Partnerships y Ops se muestran solo por interfaces con delivery.",
    engineeringManagers: {
      title: "Engineering Managers",
      subtitle: "9 Core + 1 EM existente",
    },
    practiceLeads: {
      title: "Practice Leads",
      subtitle: "7 prácticas · transversales",
      groups: [
        {
          title: "Conocimiento & Estándares",
          tasks: [
            "Definir y mantener estándares técnicos del dominio",
            "Code review guidelines y templates de proyecto",
            "Enablement: workshops, training, knowledge sharing",
            "Evaluar nuevas herramientas y frameworks del dominio",
          ]
        },
        {
          title: "Hiring (como hiring manager de dominio)",
          tasks: [
            "Definir perfil técnico para posiciones abiertas",
            "Validar expertise de dominio en candidatos",
            "Diseño de evaluaciones técnicas especializadas",
          ]
        },
        {
          title: "Delivery support",
          tasks: [
            "Validar fit técnico para asignaciones complejas",
            "Architecture reviews dentro de su práctica",
            "Feedback de producto a partners desde delivery",
            "Originar contenido técnico para Marketing",
          ]
        }
      ]
    },
    otherTeams: {
      title: "Sales · Recruiting · Ops · Marketing · Partnerships",
      subtitle: "Solo interfaces",
      groups: [
        { title: "Sales (5, incl. CRO)", owner: "sales", tasks: [
          "Pipeline, prospección, pricing, cierre",
          "Traer deals al Pipeline Review con contexto",
          "Relación comercial, SOW sección comercial",
        ]},
        { title: "Recruiting (4)", owner: "rec", tasks: [
          "Sourcing, screening, pipeline, comunicación",
          "Employer brand y canales",
          "SLAs (time-to-fill, funnel)",
          "Candidatos al Staffing Standup",
        ]},
        { title: "Operations (3)", owner: "ops", tasks: [
          "Revenue forecast, facturación, contratos",
          "Budget, cash flow, herramientas",
          "People Ops: comp, beneficios, compliance",
        ]},
        { title: "Marketing (2)", owner: "mkt", tasks: [
          "Content, brand, demand gen",
          "Eventos, case studies con delivery",
        ]},
        { title: "Partnerships (2)", owner: "part", tasks: [
          "Relación Databricks (tier, QBRs op)",
          "Co-marketing, lead referral, JBP",
        ]},
      ]
    }
  },

  // ── SECTION 6: DECISIONS ──
  decisions: {
    tag: "06 — Mapa de decisiones",
    title: "Quién decide qué",
    titleHtml: "Quién decide qué — <em>estado objetivo</em>",
    lead: "Cada decisión se toma en el nivel más bajo donde exista suficiente contexto. La tabla muestra el estado objetivo — la migración hacia este modelo es gradual.",
    table: {
      headers: [
        { key: "decision", label: "Decisión", minWidth: "200px" },
        { key: "decide", label: "Decide", minWidth: "140px" },
        { key: "consult", label: "Consulta", minWidth: "130px" },
        { key: "inform", label: "Se entera", minWidth: "110px" },
      ],
      categories: [
        { cat: "People & Career", color: "green", rows: [
          ["1:1s, feedback, coaching", "<span class=\"badge b-em\">EM</span>", "—", "VP (si issues)"],
          ["Performance review", "<span class=\"badge b-em\">EM</span>", "Tech Lead, PL", "<span class=\"badge b-vp\">VP</span> calibration"],
          ["Promoción", "<span class=\"badge b-em\">EM</span> propone → <span class=\"badge b-vp\">VP</span> aprueba", "PL", "CTO, Ops"],
          ["PIP / desvinculación", "<span class=\"badge b-vp\">VP</span>", "EM, HR, Legal", "CTO (si senior)"],
        ]},
        { cat: "Staffing & Delivery", color: "blue", rows: [
          ["Asignación interna a proyecto", "<span class=\"badge b-em\">EM</span> + staffing meeting", "Tech Lead, PL", "<span class=\"badge b-vp\">VP</span>"],
          ["Conflicto de staffing", "<span class=\"badge b-vp\">VP</span> + <span class=\"badge b-lc\">LC</span>", "EMs, Sales", "Ops"],
          ["Bench time", "<span class=\"badge b-em\">EM</span> + <span class=\"badge b-pl\">PL</span>", "VP (si >2 sem)", "Ops"],
          ["Approach de delivery", "Tech Lead", "<span class=\"badge b-pl\">PL</span>", "<span class=\"badge b-em\">EM</span>"],
          ["Escalación de cliente", "<span class=\"badge b-vp\">VP</span>", "EM, Sales", "<span class=\"badge b-cto\">CTO</span>"],
          ["Escalación ejecutiva estratégica", "<span class=\"badge b-cto\">CTO</span> + <span class=\"badge b-vp\">VP</span>", "Sales", "Leadership"],
        ]},
        { cat: "Hiring", color: "amber", rows: [
          ["Hiring bar técnica", "<span class=\"badge b-cto\">CTO</span> + <span class=\"badge b-vp\">VP</span>", "PLs, EMs", "Recruiting"],
          ["Oferta mid-level", "<span class=\"badge b-vp\">VP</span> + <span class=\"badge b-em\">EM</span>", "PL", "CTO (shadow)"],
          ["Oferta senior/staff+", "<span class=\"badge b-cto\">CTO</span> + <span class=\"badge b-vp\">VP</span>", "PL, EM, Recruiting", "Ops"],
          ["Asignación de manager a new hire", "<span class=\"badge b-vp\">VP</span>", "EMs", "Ops / HR"],
        ]},
        { cat: "Business & Strategy", color: "purple", rows: [
          ["Pricing de servicios", "CRO + <span class=\"badge b-cto\">CTO</span>", "<span class=\"badge b-vp\">VP</span>", "Ops"],
          ["Go/no-go deal >$300K", "<span class=\"badge b-cto\">CTO</span> + CRO", "<span class=\"badge b-vp\">VP</span>", "EMs"],
          ["Visión tecnológica", "<span class=\"badge b-cto\">CTO</span>", "VP, PLs", "Todos"],
          ["Nuevo partnership", "<span class=\"badge b-cto\">CTO</span>", "VP, Part", "Sales, Mkt"],
          ["Nueva línea de servicio", "<span class=\"badge b-cto\">CTO</span> + CEO", "VP, PLs, Sales", "Todos"],
          ["Diseño de sistemas operativos", "<span class=\"badge b-cto\">CTO</span> + <span class=\"badge b-vp\">VP</span>", "LC, Head of Ops", "Todos"],
        ]},
      ]
    },
    summaryStats: [
      { value: "7", label: "Decisiones → EMs/TLs", color: "green" },
      { value: "7", label: "Decisiones → VP", color: "blue" },
      { value: "4", label: "Decisiones → PLs", color: "amber" },
      { value: "6", label: "Decisiones → CTO", color: "purple" },
    ],
    callout: {
      color: "blue",
      title: "Nota sobre hiring",
      bodyHtml: "El final call de hires mid-level se migra gradualmente de CTO → VP + EM. El CTO retiene final call en hires senior/staff+. El Practice Lead actúa como hiring manager de dominio definiendo el perfil técnico. <span class=\"hl\">La migración es progresiva: primero el CTO valida las decisiones del VP+EM, luego delega completamente.</span>"
    }
  },

  // ── SECTION 7: STAFFING ──
  staffing: {
    tag: "07 — Proceso de Staffing",
    title: "Staffing & asignación de recursos",
    titleHtml: "Staffing & <em>asignación de recursos</em>",
    lead: "El principio es: si tenemos el perfil internamente, se asigna. Si no, se abre una posición. El Practice Lead actúa como hiring manager de dominio para nuevas posiciones.",
    process: [
      { step: "1", title: "Demanda", description: "Sales o delivery identifica necesidad de staffing para un proyecto nuevo o existente." },
      { step: "2", title: "Match interno", description: "VP + EMs revisan disponibilidad interna en el staffing meeting. Si hay match de skills y timing, se asigna." },
      { step: "3", title: "Apertura de posición", description: "Si no hay match interno, se abre posición. El Practice Lead del dominio actúa como hiring manager, definiendo el perfil técnico específico." },
      { step: "4", title: "Recruiting pipeline", description: "Recruiting sourcea y screenea. EMs conducen entrevistas técnicas. PL valida expertise de dominio." },
      { step: "5", title: "Decisión", description: "Mid-level: VP + EM deciden. Senior/Staff+: CTO + VP deciden. Se asigna manager al nuevo hire antes del día 1." },
      { step: "6", title: "Onboarding", description: "Manager asignado ejecuta onboarding. Buddy técnico designado. Target: assignment a proyecto en ≤15 días." },
    ],
    callout: {
      color: "green",
      title: "Principio clave",
      bodyHtml: "No existe un 'hiring manager' tradicional por posición. Se contratan perfiles que pueden ir a más de un proyecto. El <span class=\\\"hl\\\">Practice Lead tiene injerencia como hiring manager de dominio</span>: define el perfil técnico, valida expertise, y da input en la decisión. El EM gestiona la persona una vez contratada."
    }
  },

  // ── SECTION 8: MIGRATION ──
  migration: {
    tag: "08 — Plan de migración gradual",
    title: "Implementación progresiva",
    titleHtml: "Implementación <em>progresiva</em>",
    lead: "La migración a este framework es gradual, no disruptiva. Cada fase tiene entregables concretos y métricas de validación antes de avanzar a la siguiente.",
    phases: [
      {
        label: "Semanas 1-4",
        title: "Fundaciones",
        color: "green",
        items: [
          "Formalizar el rol de VP of Engineering y el Leadership Council",
          "Establecer 1:1 semanal CTO↔VP y reunión semanal del Leadership Council",
          "Documentar estado actual: utilización, bench, attrition, hiring velocity",
          "Lanzar Pipeline Review semanal con Sales",
          "Lanzar Staffing Standup 2x/semana con Recruiting",
          "Definir lineamientos del proceso de management para todos los managers existentes",
          "Diseñar proceso de asignación de manager a new hires",
        ]
      },
      {
        label: "Semanas 5-8",
        title: "Estructura de people",
        color: "blue",
        items: [
          "Formalizar lineamientos de management (1:1s, feedback, reviews) para los 9 managers del Core team",
          "Alinear al EM existente (55 personas) al framework común",
          "Diseñar y publicar proceso de onboarding acelerado",
          "Implementar proceso formal de staffing con reglas de priorización",
          "Lanzar Partner Sync mensual con Partnerships",
          "Lanzar Content Sync quincenal con Marketing",
          "Escalar career framework existente: formalizar niveles SA → Sr SA → PSA",
        ]
      },
      {
        label: "Semanas 9-12",
        title: "Sistematización",
        color: "amber",
        items: [
          "Formalizar Practice Leads como coordinadores de las 7 prácticas",
          "Implementar hiring pipeline estructurado con PLs como hiring managers de dominio",
          "Primer calibration session con todos los managers",
          "Primer architecture review formal",
          "Documentar SLAs entre equipos en Notion",
          "Revenue Review mensual con Ops operativo",
          "Migrar gradualmente final call de hiring mid-level: CTO → VP + EM",
        ]
      },
      {
        label: "Día 90 → 6 meses",
        title: "Maduración",
        color: "purple",
        items: [
          "Presentar resultados de los primeros 90 días con métricas",
          "Quarterly planning con todo el leadership",
          "Career framework escalado a toda la organización con OKRs activos",
          "Segundo ciclo de calibration",
          "Evaluar y ajustar SLAs y rituales basado en feedback",
          "CTO operando al <15% en tareas operativas",
          "Proponer plan para los siguientes 6 meses",
        ]
      },
    ]
  },

  // ── SECTION 9: METRICS ──
  metrics: {
    tag: "09 — Métricas de éxito",
    title: "Cómo medimos el impacto",
    titleHtml: "Cómo medimos <em>el impacto</em>",
    lead: "Métricas concretas para validar que el framework está funcionando. Se revisan mensualmente en el Revenue Review y trimestralmente en el quarterly planning.",
    categories: [
      {
        title: "Delivery",
        color: "green",
        items: [
          { metric: "Utilización", target: "78-82% (mid), 65-75% (junior), 40-60% (PSA/leads)" },
          { metric: "Bench time promedio", target: "≤15 días" },
          { metric: "Client NPS", target: ">50" },
          { metric: "On-time delivery", target: ">85%" },
          { metric: "Staffing time-to-assign", target: "≤5 días (interno), ≤45 días (nuevo hire)" },
        ]
      },
      {
        title: "People",
        color: "blue",
        items: [
          { metric: "Attrition voluntaria", target: "<15% anual" },
          { metric: "Consultores con 1:1s regulares", target: "100%" },
          { metric: "Onboarding: tiempo a primer proyecto", target: "≤15 días" },
          { metric: "eNPS engineering", target: ">40" },
          { metric: "Manager asignado antes de día 1", target: "100%" },
        ]
      },
      {
        title: "Hiring",
        color: "purple",
        items: [
          { metric: "Time-to-fill", target: "<45 días" },
          { metric: "Offer acceptance rate", target: ">80%" },
          { metric: "Calidad de hire (perf review a 6 meses)", target: ">3.5/5" },
          { metric: "Final call turnaround", target: "≤48 horas" },
        ]
      },
      {
        title: "Organizacional",
        color: "amber",
        items: [
          { metric: "Career framework adoptado", target: "100% de delivery" },
          { metric: "Rituales cross-funcionales operando", target: "5/5" },
          { metric: "Tiempo del CTO en operación", target: "<15%" },
          { metric: "Decisiones operativas del CTO/mes", target: "<5" },
        ]
      },
    ]
  },
};
