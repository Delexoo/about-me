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
        date: "2024",
        en: {
          title: "UTIL Framework",
          note: "OrbINT started as UTIL Framework: a dark, category-first shell with a stacked sidebar of OSINT, conversion, AI, downloaders, and security tools. It was a directory more than an investigation desk - pick a bucket, scan the list, keep moving. That layout proved the catalog idea before identities, cases, and a live workspace existed. The visual language (near-black canvas, tight labels, utility over chrome) is what later OrbINT still borrows from.",
          facts: ["Tool directory", "OSINT catalog", "Dark UI"],
        },
        es: {
          title: "UTIL Framework",
          note: "OrbINT nació como UTIL Framework: una cáscara oscura por categorías, con barra lateral de OSINT, conversión, IA, descargas y seguridad. Era más un directorio que un escritorio de investigación: eliges un cubo, recorres la lista y sigues. Ese layout demostró la idea del catálogo antes de que existieran identidades, casos y un workspace vivo. El lenguaje visual (lienzo casi negro, etiquetas cerradas, utilidad sobre chrome) es lo que OrbINT todavía hereda.",
          facts: ["Directorio", "Catálogo OSINT", "UI oscura"],
        },
      },
      {
        image: "assets/history/orb-old.webp?v=5",
        host: "orbint.net",
        date: "2025",
        en: {
          title: "First workspace shell",
          note: "The first OrbINT workspace put a Dossier beside the orbit: a subject casebook on the left (name, case number, phone, life, online, device) and a field graph on a dark grid. Tabs across the top - OrbINT, Dossier, Maps, Timeline, Whiteboard, Notepad, Harvester, Case File - turned a tool list into rooms you could work in. Profiles stayed on-device. This shell is where reconnaissance stopped being a directory and started being a case.",
          facts: ["Dossier", "Field graph", "Local-first"],
        },
        es: {
          title: "Primera cáscara del workspace",
          note: "El primer workspace de OrbINT puso un Dossier junto a la órbita: expediente del sujeto a la izquierda (nombre, caso, teléfono, vida, online, dispositivo) y un grafo de campos sobre una grilla oscura. Las pestañas de arriba - OrbINT, Dossier, Maps, Timeline, Whiteboard, Notepad, Harvester, Case File - convirtieron una lista de herramientas en salas de trabajo. Los perfiles se quedaban en el dispositivo. Aquí el reconocimiento dejó de ser un directorio y pasó a ser un caso.",
          facts: ["Dossier", "Grafo de campos", "Local-first"],
        },
      },
      {
        image: "assets/history/orb-now.webp?v=1",
        host: "orbint.net",
        date: "2026",
        en: {
          title: "Current investigation UI",
          note: "The current OrbINT UI is the rebuilt investigation surface: a denser identity graph, city cameras and maps, event timelines, whiteboard evidence, notepad, and Harvester in one local-first desk. Case File still packages the work for handoff. Live Sharing and access controls sit on top of the same privacy stance - nothing has to leave the browser unless you send it. This is the product face orbint.net ships today, tighter and more operational than the first shell.",
          facts: ["Identity graph", "City cameras", "Live Sharing"],
        },
        es: {
          title: "UI actual de investigación",
          note: "La UI actual de OrbINT es la superficie reconstruida: grafo de identidad más denso, cámaras y mapas, timelines, whiteboard, notepad y Harvester en un mismo escritorio local-first. Case File sigue empaquetando el trabajo para entregarlo. Live Sharing y controles de acceso se apoyan en la misma postura de privacidad: nada sale del navegador si tú no lo envías. Esta es la cara que orbint.net publica hoy, más cerrada y operativa que la primera cáscara.",
          facts: ["Grafo de identidad", "Cámaras", "Live Sharing"],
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
    icon: "assets/apps/freeuniversitytools.webp?v=2",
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
        date: "2025",
        en: {
          title: "QuoteAI first homepage",
          note: "Before the rename, this was QuoteAI: a student-tool homepage with a grid hero, search, and a curated set of free and free-tier apps. The pitch was simple - find something useful for class without paying. That first quoteai.org pass is the seed of freeuniversitytools: same audience, smaller catalog, and a marketing site more than a living directory. Everything after this era is a growth of that homepage.",
          facts: ["quoteai.org", "Student tools", "Curated set"],
        },
        es: {
          title: "Primera home de QuoteAI",
          note: "Antes del cambio de nombre esto era QuoteAI: una home de herramientas para estudiantes con hero en grilla, búsqueda y un set curado de apps gratis o de plan gratuito. La promesa era simple: encontrar algo útil para clase sin pagar. Ese primer pase de quoteai.org es la semilla de freeuniversitytools: misma audiencia, catálogo más chico, y más sitio de marketing que directorio vivo. Todo lo que sigue crece a partir de esa home.",
          facts: ["quoteai.org", "Herramientas", "Set curado"],
        },
      },
      {
        image: "assets/history/fut-quote3.webp?v=1",
        host: "quoteai.org",
        date: "2025",
        en: {
          title: "Quote glass redesign",
          note: "Quote3 was the glass redesign: frosted panels, a lighter landing, and a cleaner search pass while the product was still quoteai.org. It did not change what the site was - student tools - but it pushed the visual language toward the later freeuniversitytools look. This era is the last big brand experiment before the QuoteAI name started to get in the way.",
          facts: ["Glass UI", "quoteai.org", "Search"],
        },
        es: {
          title: "Rediseño glass de Quote",
          note: "Quote3 fue el rediseño glass: paneles esmerilados, un landing más claro y una búsqueda más limpia mientras el producto seguía siendo quoteai.org. No cambió qué era el sitio - herramientas para estudiantes - pero acercó el lenguaje visual a lo que luego sería freeuniversitytools. Esta era es el último gran experimento de marca antes de que el nombre QuoteAI empezara a estorbar.",
          facts: ["UI glass", "quoteai.org", "Búsqueda"],
        },
      },
      {
        image: "assets/history/fut-quoteai-org.webp?v=1",
        host: "quoteai.org",
        date: "2025",
        en: {
          title: "Last quoteai.org",
          note: "The last quoteai.org homepage in the archive, right before the rename. Search and the catalog were already the center of the page; the QuoteAI story was wrapping up. This snapshot is the handoff: same student-tools mission, new name about to land. After this, the domain and the brand become freeuniversitytools.",
          facts: ["Catalog home", "Before rename", "quoteai.org"],
        },
        es: {
          title: "Último quoteai.org",
          note: "La última home de quoteai.org en el archivo, justo antes del cambio de nombre. La búsqueda y el catálogo ya eran el centro; la historia de QuoteAI se estaba cerrando. Esta captura es el relevo: misma misión de herramientas para estudiantes, nombre nuevo a punto de aterrizar. Después, el dominio y la marca pasan a ser freeuniversitytools.",
          facts: ["Home catálogo", "Antes del nombre", "quoteai.org"],
        },
      },
      {
        image: "assets/history/fut-001.webp?v=1",
        host: "freeuniversitytools.com",
        date: "2026",
        en: {
          title: "First freeuniversitytools",
          note: "The first committed freeuniversitytools directory after dropping QuoteAI. The site became an honest catalog: categories, links, and a name that said what it was. No more quote-generator framing - just free and free-tier tools for students, growing in public. This is the moment the product and the URL finally matched.",
          facts: ["Directory", "New name", "Categories"],
        },
        es: {
          title: "Primer freeuniversitytools",
          note: "El primer directorio committed de freeuniversitytools tras dejar QuoteAI. El sitio pasó a ser un catálogo honesto: categorías, enlaces y un nombre que decía lo que era. Se acabó el marco de generador de citas: solo herramientas gratis o de plan gratuito para estudiantes, creciendo en público. Aquí el producto y la URL por fin coincidieron.",
          facts: ["Directorio", "Nombre nuevo", "Categorías"],
        },
      },
      {
        image: "assets/history/fut-018.webp?v=1",
        host: "freeuniversitytools.com",
        date: "2026",
        en: {
          title: "Homepage redesign",
          note: "Mid-growth, the homepage was rebuilt into sections with stronger student search and a clearer phone layout. The catalog was already large enough that dumping everything in one scroll no longer worked. This pass is about finding a tool fast - filters, structure, and a home that could still make sense as thousands of entries landed.",
          facts: ["Sections", "Student search", "Phone layout"],
        },
        es: {
          title: "Rediseño de la home",
          note: "A mitad del crecimiento, la home se reconstruyó en secciones, con búsqueda más fuerte para estudiantes y un layout móvil más claro. El catálogo ya era demasiado grande para un solo scroll. Este pase trata de encontrar una herramienta rápido: filtros, estructura y una home que siguiera teniendo sentido con miles de entradas.",
          facts: ["Secciones", "Búsqueda", "Layout móvil"],
        },
      },
      {
        image: "assets/history/fut-024.webp?v=1",
        host: "freeuniversitytools.com",
        date: "2026",
        en: {
          title: "Search-first home",
          note: "Search became the front door. The catalog-forward rebuild leaned on FMHY-scale growth, a PWA install path, and a home that assumed you already knew you wanted a tool. Less hero, more find-it. This is the version where freeuniversitytools starts to feel like infrastructure for students, not a landing page with a list attached.",
          facts: ["Search first", "PWA", "FMHY-scale"],
        },
        es: {
          title: "Home centrada en búsqueda",
          note: "La búsqueda pasó a ser la puerta. La reconstrucción orientada al catálogo se apoyó en el crecimiento estilo FMHY, una PWA para instalar y una home que asume que ya quieres una herramienta. Menos hero, más encontrarlo. Es la versión en la que freeuniversitytools empieza a sentirse como infraestructura para estudiantes, no un landing con una lista pegada.",
          facts: ["Búsqueda", "PWA", "Escala FMHY"],
        },
      },
      {
        image: "assets/history/fut-027.webp?v=1",
        host: "freeuniversitytools.com",
        date: "2026",
        en: {
          title: "Living tools graph",
          note: "The living tools graph is what students open today: a soft Obsidian-style map of categories you can pan, filter, and click into. Eighteen thousand-plus tools sit behind that picture - AI, study, books, repos, sites - without an account. The directory is still there; the graph is how you wander it. This is the current freeuniversitytools face.",
          facts: ["Live graph", "18K+ tools", "No account"],
        },
        es: {
          title: "Grafo vivo de herramientas",
          note: "El grafo vivo es lo que los estudiantes abren hoy: un mapa suave estilo Obsidian de categorías para panear, filtrar y entrar. Más de dieciocho mil herramientas detrás de esa imagen - IA, estudio, libros, repos, sitios - sin cuenta. El directorio sigue ahí; el grafo es cómo se recorre. Esta es la cara actual de freeuniversitytools.",
          facts: ["Grafo vivo", "+18K tools", "Sin cuenta"],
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
        date: "2024",
        en: {
          title: "Floating Windows player",
          note: "MusicWidget began as a floating Windows player: always on top, about 4 MB, playlists as ordinary folders on disk. A hotkey tucks it into the tray. Tracks can come from the web; there is no account and no ads. The point was music within reach while you work - a small open-source widget for Windows 10 and 11, not a streaming service.",
          facts: ["Windows · 4 MB", "Always on top", "Folder playlists"],
        },
        es: {
          title: "Reproductor flotante de Windows",
          note: "MusicWidget nació como reproductor flotante para Windows: always on top, unos 4 MB, listas como carpetas normales en el disco. Un atajo lo guarda en la bandeja. Las pistas pueden venir de la web; no hay cuenta ni anuncios. La idea era tener la música a mano mientras trabajas: un widget open source chico para Windows 10 y 11, no un servicio de streaming.",
          facts: ["Windows · 4 MB", "Always on top", "Listas carpeta"],
        },
      },
      {
        image: "assets/history/music-site.webp?v=1",
        host: "delexoo.github.io/MusicWidget",
        date: "2025",
        en: {
          title: "Product landing",
          note: "The public site wrapped the widget: downloads, help, and a short product story so someone who was not already in the repo could install it. GitHub Pages carried the landing. The app stayed the same small desktop player; this era is how it was explained and handed out - packaging and docs around a tool that still lived on disk.",
          facts: ["GitHub Pages", "Downloads", "Docs"],
        },
        es: {
          title: "Landing del producto",
          note: "El sitio público envolvió el widget: descargas, ayuda e historia corta del producto para quien no estaba ya en el repo. GitHub Pages sostenía el landing. La app seguía siendo el mismo reproductor de escritorio; esta era es cómo se explicaba y se entregaba - empaque y docs alrededor de una herramienta que seguía viviendo en el disco.",
          facts: ["GitHub Pages", "Descargas", "Docs"],
        },
      },
      {
        image: "assets/history/music-now.webp?v=1",
        host: "delexoo.github.io/MusicWidget",
        date: "2026",
        en: {
          title: "Current presentation",
          note: "How MusicWidget is framed now: same always-on-top player, tighter packaging, still no account. The portfolio card and the landing tell the same story - folder playlists, tray hide, tiny footprint. The idea did not get bigger; the presentation got cleaner so the widget reads as a finished product, not a side script.",
          facts: ["Same player", "Cleaner packaging", "No account"],
        },
        es: {
          title: "Presentación actual",
          note: "Cómo se presenta MusicWidget ahora: el mismo reproductor always-on-top, empaque más cerrado, todavía sin cuenta. La carta del portfolio y el landing cuentan lo mismo - listas por carpetas, bandeja, huella mínima. La idea no creció; la presentación se limpió para que el widget se lea como producto terminado, no como un script de lado.",
          facts: ["Mismo player", "Empaque limpio", "Sin cuenta"],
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
      desc: "Moonrise is a private website agency: it finds nearby businesses that still have no site, generates a working one in a single click, and lets you sell it. The owner pays through the built-in checkout, the watermark comes off, and the creator keeps 100% of the website price. Sites are assembled from its own UI library and deploy to Vercel, with a custom domain when the client is ready for one.",
      facts: ["Private agency", "One-click sites", "100% website payout"],
    },
    es: {
      sub: "Agencia web privada",
      note: "Una agencia privada de sitios web.",
      desc: "Moonrise es una agencia privada de sitios web: encuentra negocios cercanos que aún no tienen sitio, genera uno funcional con un clic y te deja venderlo. El dueño paga con el checkout integrado, la marca de agua desaparece y el creador se queda con el 100% del precio del sitio. Los sitios se arman con su propia librería de UI y se publican en Vercel, con dominio propio cuando el cliente lo necesita.",
      facts: ["Agencia privada", "Sitio en un clic", "100% del sitio"],
    },
    history: [
      {
        image: "assets/history/moon-studio.webp?v=1",
        host: "trymoonrise.com",
        date: "2025",
        en: {
          title: "Moonrise Studio landing",
          note: "An earlier Moonrise Studio landing from the archive: blue wash, tile gallery, Start earning plus Locate My Order. Same headline, different product page. This is the studio marketing site, not a generated client storefront.",
          facts: ["Studio landing", "Tile gallery", "Locate order"],
        },
        es: {
          title: "Landing de Moonrise Studio",
          note: "Un landing anterior de Moonrise Studio en el archivo: wash azul, galería de tiles, Start earning y Locate My Order. El mismo titular, otra página de producto. Es el sitio de marketing del studio, no un storefront generado para un cliente.",
          facts: ["Landing Studio", "Galería tiles", "Locate order"],
        },
      },
      {
        image: "assets/history/moon-now.webp?v=2",
        host: "trymoonrise.com",
        date: "2026",
        en: {
          title: "Current Moonrise",
          note: "Current Moonrise is the live private-agency surface: find nearby businesses still without a site, generate one, send them through built-in checkout, lift the watermark, keep 100% of the website price. Sites assemble from the UI library and deploy to Vercel, with a custom domain when the client is ready. This is the loop the product is built around now.",
          facts: ["Private agency", "One-click sites", "100% website payout"],
        },
        es: {
          title: "Moonrise actual",
          note: "Moonrise actual es la superficie viva de agencia privada: encontrar negocios cercanos sin sitio, generar uno, pasarlos por el checkout, quitar la marca de agua y quedarte el 100% del precio del sitio. Los sitios se arman con la librería de UI y salen a Vercel, con dominio propio cuando el cliente lo pide. Este es el loop alrededor del que está armado el producto ahora.",
          facts: ["Agencia privada", "Sitio en un clic", "100% del sitio"],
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
        date: "2025",
        en: {
          title: "Windows cape utility",
          note: "Capes++ started as a focused Windows tool for Java Edition 1.8.9: swap free official capes - Migrator, Vanilla, MCC, Cherry Blossom, and more - for any PNG you pick. It ships 75+ designs, the assets, and the Python source, with OptiFine capes turned off. Older UI shells barely survived in the vault; this is the product face that actually shipped, not a concept mock.",
          facts: ["Java Edition", "75+ capes", "Windows"],
        },
        es: {
          title: "Utilidad de capas para Windows",
          note: "Capes++ nació como herramienta para Windows en Java Edition 1.8.9: cambiar capas oficiales gratis - Migrator, Vanilla, MCC, Cherry Blossom y más - por el PNG que elijas. Trae +75 diseños, los assets y el código Python, con las capas de OptiFine apagadas. Casi no quedaron shells de UI en el vault; esta es la cara del producto que se publicó, no un mock.",
          facts: ["Java Edition", "+75 capas", "Windows"],
        },
      },
      {
        image: "assets/history/capes-now.webp?v=1",
        host: "shop.beacons.ai",
        date: "2026",
        en: {
          title: "Stable shop release",
          note: "Later shop builds cleaned links and packaging without changing the job: still a cape swapper, still 75+ included designs, still full Python source you can read and extend. v1.7.1 is the stable Beacons release of that same utility - fewer broken edges, same workflow. If you used the first public build, this is the one you would point someone to now.",
          facts: ["Beacons shop", "v1.7.1", "Full source"],
        },
        es: {
          title: "Release estable en la tienda",
          note: "Los builds de la tienda limpiaron enlaces y empaque sin cambiar el trabajo: sigue siendo un cambiador de capas, +75 diseños, código Python completo para leer y extender. v1.7.1 es el release estable en Beacons de esa misma utilidad - menos filos rotos, mismo flujo. Si usaste el primer build público, a este es al que mandarías a alguien ahora.",
          facts: ["Tienda Beacons", "v1.7.1", "Código fuente"],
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
        date: "2025",
        en: {
          title: "First checklist shell",
          note: "The first Vibe Code Checklist shell was denser: a before-after layout that tried to show everything at once. It already asked whether a vibe-coded app was actually ready - 404s, titles, privacy copy, loading states, design that did not scream generated - but the page itself was heavy. This archive is the audit before it learned to get out of the way.",
          facts: ["Before-after", "Dense shell", "Launch audit"],
        },
        es: {
          title: "Primera cáscara del checklist",
          note: "La primera cáscara de Vibe Code Checklist era más densa: un layout before-after que intentaba mostrar todo a la vez. Ya preguntaba si una app hecha con IA estaba lista - 404, títulos, privacidad, estados de carga, un diseño que no gritara “generado” - pero la página misma pesaba. Este archivo es la auditoría antes de aprender a no estorbar.",
          facts: ["Before-after", "Cáscara densa", "Auditoría"],
        },
      },
      {
        image: "assets/history/vibe-now.webp?v=1",
        host: "delexoo.github.io/vibe-code-checklist",
        date: "2026",
        en: {
          title: "Ship-readiness home",
          note: "The current checklist is the ship-readiness home: tick items in the browser, or paste one prompt into the agent that has your project open and get a self-contained HTML scorecard - done, missing, or not applicable. It is built for vibe-coded apps that look finished and still skip the boring launch work. This is the simple pass you use before you ship.",
          facts: ["HTML scorecard", "Manual or agent", "Open source"],
        },
        es: {
          title: "Home de listo-para-publicar",
          note: "El checklist actual es la home de listo-para-publicar: marca ítems en el navegador, o pega un prompt en el agente que tenga tu proyecto abierto y obtén un informe HTML - hecho, falta, o no aplica. Está hecho para apps vibe-coded que parecen listas y aún se saltan el trabajo aburrido de lanzar. Este es el pase simple que usas antes de publicar.",
          facts: ["Informe HTML", "Manual o agente", "Código abierto"],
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

