// Delexo data: projects, stack, socials and inline brand glyphs.
const projects = [
  {
    name: "OrbINT",
    href: "https://orbint.net",
    repo: "https://github.com/Delexoo/OrbINT",
    youtube: "https://youtu.be/jx5DXBuRuKQ",
    host: "orbint.net",
    image: "assets/orbint-poster.webp?v=3",
    imageAnim: "assets/orbint.webp?v=5",
    icon: "assets/apps/orbint.webp?v=1",
    tint: "#e5eef2",
    wash: "#d5e4ec",
    tag: "Work in progress!",
    en: {
      sub: "Open-source intelligence",
      note: "Local case files for reconnaissance.",
      desc: "OrbINT is an open-source intelligence (OSINT) investigation workspace built for reconnaissance, research, and casework. It brings an entire investigation into a single, unified workspace. Create detailed Identities, connect and analyze findings through the central OrbINT graph, meticulously track events with Timelines, organize evidence on the Whiteboard, visualize activity and locations with Maps, and keep secure notes in Notepad. Harvester helps extract and strip identifiers and metadata from files and text. Case File packages your findings into a structured PDF for documentation and handoff. Your workspace is local-first and privacy-focused, with optional Live Sharing and configurable access controls (ACL).",
      facts: ["OSINT intelligence", "Casework", "City Cameras"],
    },
    es: {
      sub: "Inteligencia de fuentes abiertas",
      note: "Expedientes locales de reconocimiento.",
      desc: "OrbINT es un espacio de trabajo de inteligencia de fuentes abiertas (OSINT) para reconocimiento, investigación y casos. Reúne toda la investigación en un solo lugar: crea Identidades detalladas, conecta y analiza hallazgos en el grafo central de OrbINT, sigue eventos con Timelines, organiza evidencia en el Whiteboard, visualiza actividad y ubicaciones con Maps y guarda notas seguras en Notepad. Harvester extrae identificadores y metadatos de archivos y texto. Case File empaqueta tus hallazgos en un PDF estructurado para documentar y entregar. El espacio es local-first y centrado en la privacidad, con Live Sharing opcional y controles de acceso (ACL) configurables.",
      facts: ["Inteligencia OSINT", "Casos", "Cámaras de ciudad"],
    },
    history: [
      {
        image: "assets/history/fut-downloads.webp?v=1",
        host: "util framework",
        date: "Early archive",
        en: {
          title: "UTIL Framework",
          note: "Early dark UTIL shell with category sidebar — groundwork before the first OrbINT workspace UI.",
        },
        es: {
          title: "UTIL Framework",
          note: "Cáscara UTIL oscura temprana con barra de categorías — base antes de la primera UI de workspace de OrbINT.",
        },
      },
      {
        image: "assets/history/orb-old.webp?v=2",
        host: "orbint.net",
        date: "2025",
        en: {
          title: "First workspace shell",
          note: "Early OrbINT.old Dossier: subject casebook on the left, orbit fields on the grid, and the first workspace chrome.",
        },
        es: {
          title: "Primera cáscara del workspace",
          note: "Dossier temprano de OrbINT.old: expediente del sujeto a la izquierda, campos en la órbita y el primer chrome del workspace.",
        },
      },
      {
        image: "assets/history/orb-now.webp?v=1",
        host: "orbint.net",
        date: "2026",
        en: {
          title: "Current investigation UI",
          note: "The rebuilt OrbINT surface with denser case tooling, maps, timelines, and a tighter OSINT workflow.",
        },
        es: {
          title: "UI actual de investigación",
          note: "La superficie reconstruida de OrbINT con más herramientas de caso, mapas, timelines y un flujo OSINT más cerrado.",
        },
      },
    ],
  },
  {
    name: "freeuniversitytools",
    href: "https://freeuniversitytools.com/",
    repo: "https://github.com/Delexoo/freeuniversitytools",
    host: "freeuniversitytools.com",
    image: "assets/freeuniversitytools.webp?v=4",
    icon: "assets/apps/freeuniversitytools.webp?v=1",
    tint: "#eef4f1",
    wash: "#c9ddd3",
    tag: "Visit now!",
    en: {
      sub: "18K+ student tools",
      note: "Explore free tools on a live graph.",
      desc: "A living map of free and free-tier tools for students: AI, study apps, books, courses, converters, design, GitHub repos, and more. Search the graph, filter by AI, repos, or websites, then open any node or jump into the full directory. No account required, and the catalog keeps growing.",
      facts: ["18,573 tools", "Interactive graph", "Open source"],
    },
    es: {
      sub: "+18K herramientas",
      note: "Explora herramientas gratis en un grafo vivo.",
      desc: "Un mapa vivo de herramientas gratis y de plan gratuito para estudiantes: IA, estudio, libros, cursos, conversores, diseño, repos de GitHub y más. Busca en el grafo, filtra por IA, repos o sitios web, abre cualquier nodo o entra al directorio completo. Sin cuenta, y el catálogo sigue creciendo.",
      facts: ["18.573 herramientas", "Grafo interactivo", "Código abierto"],
    },
    history: [
      {
        image: "assets/history/fut-quote.webp?v=1",
        host: "quoteai.org",
        date: "Sep 2025",
        en: {
          title: "QuoteAI first homepage",
          note: "The QuoteAI era that later became freeuniversitytools — grid hero, search, and curated student tools.",
        },
        es: {
          title: "Primera home de QuoteAI",
          note: "La era QuoteAI que luego se convirtió en freeuniversitytools: hero con grilla, búsqueda y herramientas curadas.",
        },
      },
      {
        image: "assets/history/fut-quote3.webp?v=1",
        host: "quoteai.org",
        date: "Sep 2025",
        en: {
          title: "Quote glass redesign",
          note: "Quote3 pushed a glassier landing pass before quoteai.org was retired.",
        },
        es: {
          title: "Rediseño glass de Quote",
          note: "Quote3 empujó un landing más glass antes de retirar quoteai.org.",
        },
      },
      {
        image: "assets/history/fut-quoteai-org.webp?v=1",
        host: "quoteai.org",
        date: "Oct 2025",
        en: {
          title: "Last quoteai.org",
          note: "Final saved quoteai.org homepage from the QuoteAI-Website archive before the rename.",
        },
        es: {
          title: "Último quoteai.org",
          note: "Última home guardada de quoteai.org del archivo QuoteAI-Website antes del cambio de nombre.",
        },
      },
      {
        image: "assets/history/fut-001.webp?v=1",
        host: "freeuniversitytools.com",
        date: "Mar 2026",
        en: {
          title: "First freeuniversitytools",
          note: "The first committed freeuniversitytools directory after leaving the QuoteAI name behind.",
        },
        es: {
          title: "Primer freeuniversitytools",
          note: "El primer directorio committed de freeuniversitytools tras dejar atrás el nombre QuoteAI.",
        },
      },
      {
        image: "assets/history/fut-018.webp?v=1",
        host: "freeuniversitytools.com",
        date: "Jul 2026",
        en: {
          title: "Homepage redesign",
          note: "Sections, advanced student search, and a clearer mobile pass mid-catalog growth.",
        },
        es: {
          title: "Rediseño de la home",
          note: "Secciones, búsqueda avanzada para estudiantes y un pase móvil más claro a mitad del crecimiento del catálogo.",
        },
      },
      {
        image: "assets/history/fut-024.webp?v=1",
        host: "freeuniversitytools.com",
        date: "Sep 2026",
        en: {
          title: "Search-first home",
          note: "Catalog-forward rebuild with FMHY growth, PWA install, and search as the main entry.",
        },
        es: {
          title: "Home centrada en búsqueda",
          note: "Reconstrucción orientada al catálogo con crecimiento FMHY, PWA e instalación, y la búsqueda como entrada principal.",
        },
      },
      {
        image: "assets/history/fut-027.webp?v=1",
        host: "freeuniversitytools.com",
        date: "Nov 2026",
        en: {
          title: "Living tools graph",
          note: "Soft Obsidian-style category graph — the current map students browse today.",
        },
        es: {
          title: "Grafo vivo de herramientas",
          note: "Grafo suave estilo Obsidian por categorías — el mapa que los estudiantes exploran hoy.",
        },
      },
    ],
  },
  {
    name: "MusicWidget",
    href: "https://delexoo.github.io/MusicWidget/",
    repo: "https://github.com/Delexoo/MusicWidget",
    host: "delexoo.github.io/MusicWidget",
    image: "assets/musicwidget.webp?v=3",
    icon: "assets/apps/musicwidget.webp?v=2",
    tint: "#f2f2f0",
    wash: "#d5e2c4",
    tag: "Try now!",
    en: {
      sub: "Desktop music player",
      note: "A floating player for Windows.",
      desc: "A 4 MB floating player for Windows 10 and 11 that stays on top of other windows so your music is always one click away. Playlists are plain folders on disk, tracks can be pulled in from the web, and a hotkey tucks the widget into the tray, no account, no ads, open source.",
      facts: ["Windows · 4 MB", "Folder playlists", "No account"],
    },
    es: {
      sub: "Reproductor de escritorio",
      note: "Un reproductor flotante para Windows.",
      desc: "Un reproductor flotante de 4 MB para Windows 10 y 11 que se queda encima de las demás ventanas para tener la música a un clic. Las listas son carpetas normales en el disco, puedes traer pistas desde la web y un atajo lo esconde en la bandeja: sin cuenta, sin anuncios y de código abierto.",
      facts: ["Windows · 4 MB", "Listas", "Sin cuenta"],
    },
    history: [
      {
        image: "assets/history/music-app.webp?v=1",
        host: "MusicWidget.exe",
        date: "Desktop",
        en: {
          title: "Floating Windows player",
          note: "The always-on-top desktop widget — folder playlists, tray hide, and a tiny footprint on Windows 10/11.",
        },
        es: {
          title: "Reproductor flotante de Windows",
          note: "El widget de escritorio always-on-top: listas por carpetas, ocultar en bandeja y huella mínima en Windows 10/11.",
        },
      },
      {
        image: "assets/history/music-site.webp?v=1",
        host: "delexoo.github.io/MusicWidget",
        date: "Site",
        en: {
          title: "Product landing",
          note: "The public MusicWidget website with downloads, help pages, and the product story around the widget.",
        },
        es: {
          title: "Landing del producto",
          note: "El sitio público de MusicWidget con descargas, ayuda y la historia del producto alrededor del widget.",
        },
      },
      {
        image: "assets/history/music-now.webp?v=1",
        host: "delexoo.github.io/MusicWidget",
        date: "Now",
        en: {
          title: "Current presentation",
          note: "How MusicWidget is framed on the portfolio today — same floating-player idea, tighter packaging.",
        },
        es: {
          title: "Presentación actual",
          note: "Cómo se presenta MusicWidget en el portfolio hoy: la misma idea de reproductor flotante, empaquetado más cerrado.",
        },
      },
    ],
  },
  {
    name: "Moonrise",
    href: "https://trymoonrise.com/",
    host: "trymoonrise.com",
    image: "assets/moonrise.webp",
    icon: "assets/apps/moonrise.webp?v=1",
    tint: "#f6deb6",
    wash: "#f0c48a",
    tag: "Work in progress!",
    en: {
      sub: "Private website agency",
      note: "A private website agency.",
      desc: "Moonrise is a private website agency: it finds nearby businesses that still have no site, generates a working one in a single click, and lets you sell it. The owner pays through the built-in checkout, the watermark comes off, and the creator keeps 90%. Sites are assembled from its own UI library and deploy to Vercel, with a custom domain when the client is ready for one.",
      facts: ["Private agency", "One-click sites", "90% creator cut"],
    },
    es: {
      sub: "Agencia web privada",
      note: "Una agencia privada de sitios web.",
      desc: "Moonrise es una agencia privada de sitios web: encuentra negocios cercanos que aún no tienen sitio, genera uno funcional con un clic y te deja venderlo. El dueño paga con el checkout integrado, la marca de agua desaparece y el creador se queda con el 90%. Los sitios se arman con su propia librería de UI y se publican en Vercel, con dominio propio cuando el cliente lo necesita.",
      facts: ["Agencia privada", "Sitio en un clic", "90% al creador"],
    },
    history: [
      {
        image: "assets/history/moon-template.webp?v=1",
        host: "moonrise-template",
        date: "Template",
        en: {
          title: "Site template kit",
          note: "moonrise-template — the early generated-site shell and UI kit Moonrise ships from.",
        },
        es: {
          title: "Kit de plantilla de sitio",
          note: "moonrise-template: la cáscara temprana de sitios generados y el kit de UI del que parte Moonrise.",
        },
      },
      {
        image: "assets/history/moon-ship.webp?v=1",
        host: "trymoonrise.com",
        date: "Ship build",
        en: {
          title: "Moonrise-ship",
          note: "A packaged agency build with lead tooling, watermark flow, and the first sellable site loop.",
        },
        es: {
          title: "Moonrise-ship",
          note: "Un build empaquetado de agencia con lead tooling, flujo de marca de agua y el primer loop vendible de sitios.",
        },
      },
      {
        image: "assets/history/moon-now.webp?v=1",
        host: "trymoonrise.com",
        date: "Now",
        en: {
          title: "Current Moonrise",
          note: "The live private-agency surface: find nearby businesses, generate, checkout, and keep the creator cut.",
        },
        es: {
          title: "Moonrise actual",
          note: "La superficie viva de agencia privada: encontrar negocios cercanos, generar, checkout y conservar el corte del creador.",
        },
      },
    ],
  },
  {
    name: "Capes++",
    href: "https://shop.beacons.ai/delexo/3f484dc8-435a-4a40-9be2-57b53c493c30",
    host: "shop.beacons.ai",
    image: "assets/capes.webp",
    icon: "assets/apps/capes.webp?v=3",
    tint: "#efe8f4",
    wash: "#d9cce6",
    tag: "Try now!",
    en: {
      sub: "Minecraft cape customizer",
      note: "Swap free capes for your own style.",
      desc: "A simple Windows tool for Java Edition that replaces free Minecraft capes (Migrator, Vanilla, MCC, Cherry Blossom, and more) with any design you pick. Includes 75+ capes, PNG assets, full Python source, and support for uploading your own files. Works on 1.8.9 with OptiFine capes disabled.",
      facts: ["Java Edition", "75+ capes", "Full source"],
    },
    es: {
      sub: "Personaliza capas de Minecraft",
      note: "Cambia capas gratis por tu propio estilo.",
      desc: "Una herramienta simple para Windows en Java Edition que reemplaza capas gratis de Minecraft (Migrator, Vanilla, MCC, Cherry Blossom y más) por el diseño que elijas. Incluye más de 75 capas, archivos PNG, el código fuente en Python y soporte para subir tus propios archivos. Funciona en 1.8.9 con las capas de OptiFine desactivadas.",
      facts: ["Java Edition", "+75 capas", "Código fuente"],
    },

    history: [
      {
        image: "assets/history/capes-now.webp?v=1",
        host: "shop.beacons.ai",
        date: "v1.x",
        en: {
          title: "Windows cape utility",
          note: "Capes++ started as a focused 1.8.9 Java Edition tool for swapping free official capes — Migrator, Vanilla, MCC, Cherry Blossom, and custom PNGs. Older UI shells were scarce in the vault; this is the product face that shipped.",
        },
        es: {
          title: "Utilidad de capas para Windows",
          note: "Capes++ nació como una herramienta enfocada en Java Edition 1.8.9 para cambiar capas oficiales gratis — Migrator, Vanilla, MCC, Cherry Blossom y PNGs propios. Casi no quedaron shells de UI en el vault; esta es la cara del producto que se publicó.",
        },
      },
      {
        image: "assets/history/capes-now.webp?v=1",
        host: "shop.beacons.ai",
        date: "v1.7.1",
        en: {
          title: "Stable shop release",
          note: "Later builds fixed links and packaging while keeping the same cape-swap workflow, 75+ included designs, and full Python source.",
        },
        es: {
          title: "Release estable en la tienda",
          note: "Builds posteriores arreglaron enlaces y empaquetado, manteniendo el mismo flujo de cambio de capas, +75 diseños y el código Python completo.",
        },
      },
    ],
  },
  {
    name: "Vibe Code Checklist",
    href: "https://delexoo.github.io/vibe-code-checklist/",
    repo: "https://github.com/Delexoo/vibe-code-checklist",
    host: "delexoo.github.io/vibe-code-checklist",
    image: "assets/vibecodechecklist.webp?v=2",
    icon: "assets/apps/vibecodechecklist.webp?v=1",
    tint: "#f2f2f0",
    wash: "#dcdcd6",
    tag: "Try now!",
    en: {
      sub: "Ship-readiness audit",
      note: "Catch demo polish before you launch.",
      desc: "A checklist for vibe-coded web apps that look finished but may still miss 404s, page titles, privacy copy, loading states, or a design that does not scream generated. Tick items by hand in the browser, or paste one prompt into the agent that has your project open and get a self-contained HTML scorecard with what is done, missing, or not applicable.",
      facts: ["Manual or agent", "HTML scorecard", "Open source"],
    },
    es: {
      sub: "Auditoría antes de publicar",
      note: "Detecta el pulido falso antes de lanzar.",
      desc: "Una lista para apps web hechas con IA que parecen listas pero aún pueden carecer de 404, títulos, textos de privacidad, estados de carga o un diseño que no grite “generado”. Marca ítems a mano en el navegador o pega un solo prompt en el agente que tenga tu proyecto abierto y obtén un informe HTML con lo hecho, lo que falta y lo que no aplica.",
      facts: ["Manual o agente", "Informe HTML", "Código abierto"],
    },
    history: [
      {
        image: "assets/history/vibe-before.webp?v=1",
        host: "before-after/before",
        date: "Before",
        en: {
          title: "First checklist shell",
          note: "Archived before-after/before build — denser early layout before the ship-readiness audit was simplified.",
        },
        es: {
          title: "Primera cáscara del checklist",
          note: "Build archivado before-after/before: layout temprano más denso antes de simplificar la auditoría previa al lanzamiento.",
        },
      },
      {
        image: "assets/history/vibe-now.webp?v=1",
        host: "delexoo.github.io/vibe-code-checklist",
        date: "Now",
        en: {
          title: "Ship-readiness home",
          note: "Current Vibe Code Checklist: paste the agent prompt or check by hand, then get a self-contained HTML scorecard.",
        },
        es: {
          title: "Home de listo-para-publicar",
          note: "Vibe Code Checklist actual: pega el prompt del agente o revisa a mano y obtén un informe HTML autocontenido.",
        },
      },
    ],
  },
];

const stack = [
  ["C", "assets/icons/c.svg"],
  ["C#", "assets/icons/csharp.svg"],
  ["Python", "assets/icons/python.svg"],
  ["JavaScript", "assets/icons/javascript.svg"],
  ["TypeScript", "assets/icons/typescript.svg"],
  ["React", "assets/icons/react.svg"],
  ["Vercel", "assets/icons/vercel.svg"],
  ["GitHub", "assets/icons/github.svg"],
  ["VS Code", "assets/icons/visualstudiocode.svg"],
  ["Cursor", "assets/icons/cursor.svg"],
  ["OpenRouter", "assets/icons/openrouter.svg"],
  ["Anthropic", "assets/icons/anthropic.svg"],
  ["ChatGPT", "assets/icons/openai.svg"],
  ["DeepSeek", "assets/icons/deepseek.svg"],
  ["Qwen", "assets/icons/qwen.svg"],
  ["Kali", "assets/icons/kalilinux.svg"],
  ["OSINT", "assets/icons/osint.svg"],
  ["Oracle VM", "assets/icons/oracle.svg"],
  ["Wireshark", "assets/icons/wireshark.svg"],
  ["Nmap", "assets/icons/nmap.svg"],
  ["AI Engineering", "assets/icons/ai.svg"],
  ["Prompt Engineering", "assets/icons/prompt.svg"],
  ["Digital Forensics", "assets/icons/forensics.svg"],
];

const stripeHref = "https://buy.stripe.com/9B63cu3RE2ouaKgcHLcjS00";

const profileRepo = {
  url: "https://github.com/Delexoo/about-me",
  commitsApi: "https://api.github.com/repos/Delexoo/about-me/commits?per_page=1",
};

const profileLocationsApi = {
  url: "https://mvvvfsqcwrjnurqbrxii.supabase.co",
  key: "sb_publishable_JeZ7c6GRqD4JGBvYYGXPpw_IuwBriB_",
};

const socials = [
  { href: "mailto:teambrilliantt@hotmail.com", en: "Email", es: "Correo", src: "assets/socials/gmail.svg" },
  { href: "tel:+14013000957", en: "Phone", es: "Teléfono", src: "assets/socials/iphone.jpg" },
  { href: "https://github.com/Delexoo", en: "GitHub", es: "GitHub", src: "assets/socials/github.webp" },
  { href: "https://t.me/delexxo", en: "Telegram", es: "Telegram", src: "assets/socials/telegram.svg" },
  { href: "https://open.spotify.com/user/31bkbmqthacfrfchjncyj2kpvase", en: "Spotify", es: "Spotify", src: "assets/socials/spotify.webp" },
  { href: "https://namemc.com/Delexo", en: "NameMC", es: "NameMC", src: "assets/socials/namemc.webp?v=3" },
  { href: "https://gdbrowser.com/u/vans", en: "GDBrowser", es: "GDBrowser", src: "assets/socials/gdbrowser.webp?v=4" },
  { share: true, en: "Share", es: "Compartir", icon: "share" },
  { href: "delexo.vcf", download: "delexo.vcf", en: "Save contact", es: "Guardar contacto", icon: "contact" },
];

const githubMark = '<svg class="github-mark" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
const youtubeMark = '<svg class="youtube-mark" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z"/></svg>';

const glyphs = {
  person: '<circle cx="12" cy="8" r="3.1"/><path d="M5.7 19.1c1.25-2.75 3.35-4.15 6.3-4.15s5.05 1.4 6.3 4.15"/>',
  contact: '<circle cx="9.5" cy="8" r="3.1"/><path d="M3.5 19.1c1.15-2.65 3.1-4.05 6-4.05s4.85 1.4 6 4.05"/><path d="M18 8v6M15 11h6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  support: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  share: '<path d="M12 3.5v11.5"/><path d="M7.5 8 12 3.5 16.5 8"/><path d="M5.5 12.5V18a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-5.5"/>',
  back: '<path d="M15 6.5 8.5 12 15 17.5"/><path d="M9 12h9"/>',
  external: '<path d="M14 6h4.2V10.2"/><path d="M18 6.2 10.2 14"/><path d="M16 13.4V18a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 18V9.5A1.5 1.5 0 0 1 6.5 8H11"/>',
};

