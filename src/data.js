// Portfolio content. Text fields use T(en, es). Entries marked TEMP are placeholders to confirm with Nicolas.
import { T } from './i18n.jsx';

export const asset = (p) => (p ? import.meta.env.BASE_URL + p : null);

export const person = {
  name: 'Nick Parro',
  fullName: 'Nicolas Parroquiano', // only explained in the first billboard slide
  email: 'nicoparroquiano@gmail.com', // from CV, confirm it is the public one
  cv: 'https://drive.google.com/file/d/1dWqdTj-YD5OdKEpp1B3kUksE2f69rcAF/view?usp=sharing',
  links: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/nicolasparroquiano/', hint: 'in/nicolasparroquiano' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Nickparro', hint: 'Nickparro' },
    { id: 'itch', label: 'itch.io', href: 'https://nicoparroquiano.itch.io/', hint: 'nicoparroquiano' },
  ],
};

// cat: goat | jam | other.  state: launch | live | dev (drives the ribbon).
export const projects = [
  {
    slug: 'its-not-a-bomb',
    cat: 'goat',
    state: 'launch',
    release: '2026-12-04',
    title: "It's Not a Bomb!",
    studio: 'Goat Studios',
    tagline: T('Throw the bomb. Blame the chicken. Last one standing wins.', 'Lanza la bomba. Échale la culpa a la gallina. Gana el último en pie.'),
    genre: T('Party battle royale', 'Battle royale de fiesta'),
    platform: 'PC · Steam',
    year: '2026',
    date: '2026-12',
    accent: '#FF5B4F',
    key: 'assets/img/projects/its-not-a-bomb/key.jpg',
    thumb: 'assets/img/projects/its-not-a-bomb/thumb.jpg', // Steam header capsule
    logo: null,
    baked: true,
    summary: T(
      'A fast, chaotic online party game where players throw explosives at each other until one is left standing. Capture the flag, demolition and team modes sit next to the classic battle royale, played across arenas that go from Bogotá and Buenos Aires to a pyramid and the Moon, all in a stylized toon look.',
      'Un party game online rápido y caótico donde los jugadores se lanzan explosivos hasta que queda uno en pie. Capturar la bandera, demolición y modos por equipos conviven con el battle royale clásico, en arenas que van de Bogotá y Buenos Aires a una pirámide y la Luna, todo con un look toon estilizado.'
    ),
    built: T(
      [
        'Designed and refined the core gameplay loop for a fast multiplayer experience.',
        'Built the game modes (capture the flag, demolition and team modes) with their scoring systems.',
        'Designed the UI/UX and HUD so players can read the match at a glance.',
        'Created character animations, VFX and combat feedback for local and online play.',
        'Shipped the Steam build: localization in 4 languages, full controller support and Steam lobbies.',
      ],
      [
        'Diseñé y refiné el loop central de juego para una experiencia multijugador veloz.',
        'Construí los modos de juego (capturar la bandera, demolición y modos por equipos) con sus sistemas de puntaje.',
        'Diseñé la UI/UX y el HUD para que el jugador lea la partida de un vistazo.',
        'Creé animaciones de personajes, VFX y feedback de combate para juego local y online.',
        'Publiqué el build de Steam: localización en 4 idiomas, soporte completo de control y lobbies de Steam.',
      ]
    ),
    facts: {
      Role: T('Game design · UI/UX & HUD · Gameplay & feedback · QA', 'Diseño de juego · UI/UX y HUD · Gameplay y feedback · QA'),
      Studio: 'Goat Studios',
      Engine: 'Unity · C#',
      Platform: T('Windows PC (Steam)', 'PC Windows (Steam)'),
      Players: T('Online multiplayer', 'Multijugador online'),
      Languages: 'EN · ES · PT-BR · ZH',
    },
    systems: {
      type: 'chips',
      title: T('Game modes', 'Modos de juego'),
      items: T(['Battle royale', 'Capture the flag', 'Demolition', 'Team modes'], ['Battle royale', 'Capturar la bandera', 'Demolición', 'Modos por equipos']),
    },
    links: [
      { label: 'Steam', href: 'https://store.steampowered.com/app/4806170/Its_Not_a_Bomb/', primary: true },
      { label: 'Press kit', href: 'https://goatstudios.dev/its-not-a-bomb-press-kit/' },
    ],
    video: 'sREnjNliTjQ',
    gallery: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `assets/img/projects/its-not-a-bomb/shot-${n}.jpg`),
    moments: {
      title: T('At SOFA 2026', 'En SOFA 2026'),
      text: T(
        "We took It's Not a Bomb! to SOFA 2026 with the Goat Studios booth, an arcade cabinet to try the game and a group photo at the Beta Test Fest.",
        "Llevamos It's Not a Bomb! a SOFA 2026 con el stand de Goat Studios, un arcade para probar el juego y una foto grupal en el Beta Test Fest."
      ),
      items: ['assets/img/events/sofa2026-stand.jpg', 'assets/img/events/sofa2026-beta.jpg', 'assets/img/about/equipo-goat.jpg'],
    },
  },
  {
    slug: 'the-dinner',
    cat: 'goat',
    state: 'live',
    title: 'The Dinner',
    studio: 'Goat Studios',
    tagline: T('Dinner is served. Nobody is leaving the table.', 'La cena está servida. Nadie se levanta de la mesa.'),
    genre: T('First-person psychological horror', 'Terror psicológico en primera persona'),
    platform: 'PC · Steam',
    year: '2025',
    date: '2025-11',
    accent: '#E0352B',
    key: 'assets/img/projects/the-dinner/key.jpg',
    thumb: 'assets/img/projects/the-dinner/thumb.jpg', // new capsule by Flavio Winston
    logo: null,
    baked: true,
    summary: T(
      'A short first-person psychological horror game about environmental storytelling, puzzles and dread. Released on Steam in November 2025, with post-launch content in the works.',
      'Un juego corto de terror psicológico en primera persona sobre narrativa ambiental, puzzles y angustia. Publicado en Steam en noviembre de 2025, con contenido posterior al lanzamiento en camino.'
    ),
    built: T(
      [
        'Programmed the interactions and puzzles, including Resident Evil-style knob-turning and pattern puzzles across scenes.',
        'Designed the environment, pacing and interaction placement through level design.',
        'Designed the HUD to balance clarity with the atmosphere.',
        'Built the save system and the cinematic sequences and 3D animation.',
        'Leading the team and building updatable content for after launch.',
      ],
      [
        'Programé las interacciones y puzzles, incluidos puzzles de perillas al estilo Resident Evil y de patrones en varias escenas.',
        'Diseñé el entorno, el ritmo y la ubicación de interacciones mediante level design.',
        'Diseñé el HUD para equilibrar claridad y atmósfera.',
        'Construí el sistema de guardado, las secuencias cinemáticas y la animación 3D.',
        'Lidero el equipo y construyo contenido actualizable para después del lanzamiento.',
      ]
    ),
    facts: {
      Role: T('Project lead · Gameplay & puzzle programming · Level & HUD design · QA', 'Líder de proyecto · Programación de gameplay y puzzles · Diseño de niveles y HUD · QA'),
      Studio: 'Goat Studios',
      Engine: 'Unity · C#',
      Platform: T('Windows PC (Steam)', 'PC Windows (Steam)'),
      Released: T('November 2025', 'Noviembre 2025'),
    },
    systems: {
      type: 'chips',
      title: T('What I built', 'Lo que construí'),
      items: T(['Puzzles', 'Save system', 'Cinematics', 'HUD', 'Level design'], ['Puzzles', 'Sistema de guardado', 'Cinemáticas', 'HUD', 'Diseño de niveles']),
    },
    links: [{ label: 'Steam', href: 'https://store.steampowered.com/app/3537410/The_Dinner/', primary: true }],
    video: '3zMnyrs0nrA',
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/img/projects/the-dinner/shot-${n}.jpg`),
    moments: [
      {
        title: T('Launch day', 'El lanzamiento'),
        text: T(
          'How we celebrated The Dinner’s launch on Steam in November 2025: a cake, a talk with the team and the official launch in Cali.',
          'Así celebramos el lanzamiento de The Dinner en Steam en noviembre de 2025: una torta, una charla con el equipo y el lanzamiento oficial en Cali.'
        ),
        items: [1, 2, 3].map((n) => `assets/img/projects/the-dinner/launch-${n}.jpg`),
      },
      {
        title: T('At SOFA 2025', 'En SOFA 2025'),
        text: T(
          'We took The Dinner to SOFA 2025 with our own booth wrapped in the game’s banners, playable stations and a crowd around it.',
          'Llevamos The Dinner a SOFA 2025 con un stand propio forrado con los banners del juego, puestos para jugar y mucho público alrededor.'
        ),
        items: [1, 2, 3].map((n) => `assets/img/events/sofa2025-stand-${n}.jpg`),
      },
    ],
  },
  {
    slug: 'money-laundering',
    cat: 'goat',
    state: 'dev',
    title: 'Money Laundering',
    studio: 'Goat Studios',
    tagline: T('Your washing machine is a roulette wheel. Meet the quota.', 'Tu lavadora es una ruleta. Cumple la cuota.'),
    genre: T('Roguelite roulette management', 'Gestión roguelite con ruleta'),
    platform: 'PC',
    year: '2026',
    soon: '2027',
    accent: '#F9D62E',
    thumb: 'assets/img/projects/money-laundering/thumb.jpg',
    key: 'assets/img/projects/money-laundering/thumb.jpg', // same image as the project selector
    logo: 'assets/img/projects/money-laundering/logo.png',
    summary: T(
      'One room, one washing machine that is also a casino roulette, a vending machine and a computer. Every three days your boss wants a bigger quota of dirty money cleaned. Bet red, black or green, keep a cut of what you wash and buy upgrades that bend the odds, one tile at a time.',
      'Un cuarto, una lavadora que además es una ruleta de casino, una máquina expendedora y un computador. Cada tres días tu jefe quiere una cuota mayor de dinero sucio lavado. Apuesta rojo, negro o verde, quédate con una comisión de lo que laves y compra mejoras que doblan las probabilidades, casilla por casilla.'
    ),
    built: T(
      [
        'Designed the full game loop: quotas every 3 days, daily cycles, bets, commission and a final quota 20.',
        'Designed 46 upgrades and the unlock-per-run progression that keeps every run different.',
        'Tuned the economy with a balance simulator so each quota affords 2–3 upgrades.',
        'Redesigned the in-game computer and HUD so the important numbers are the big ones.',
        'Built the service-based architecture and localization.',
      ],
      [
        'Diseñé el loop completo del juego: cuotas cada 3 días, ciclos diarios, apuestas, comisión y una cuota final 20.',
        'Diseñé 46 mejoras y la progresión de desbloqueos por partida que hace distinta cada run.',
        'Afiné la economía con un simulador de balance para que cada cuota alcance para 2–3 mejoras.',
        'Rediseñé el computador del juego y el HUD para que los números importantes sean los grandes.',
        'Construí la arquitectura basada en servicios y la localización.',
      ]
    ),
    facts: {
      Role: T('Game design · Gameplay programming · UI/UX', 'Diseño de juego · Programación de gameplay · UI/UX'), // TEMP
      Studio: 'Goat Studios',
      Engine: 'Unity 6 · URP · C#',
      Platform: 'PC',
      'Run length': T('~1 hour for a winning run', '~1 hora por partida ganadora'),
      Status: T('In development', 'En desarrollo'),
    },
    systems: {
      type: 'wheel',
      title: T('The roulette', 'La ruleta'),
      slots: { red: 15, black: 14, green: 1 },
      pays: { red: '×1', black: '×1.05', green: '×15' },
      quotas: ['$1K', '$2.5K', '$6K', '$14K', '$30K', '$65K', '$140K', '$300K'],
    },
    links: [],
    video: 'PaoI4ShyUZA',
    gallery: [],
  },
  {
    slug: 'a-last-haul',
    cat: 'goat',
    state: 'dev',
    title: 'A Last Haul',
    studio: 'Goat Studios',
    tagline: T('One more night on the road. Stay awake. Keep driving.', 'Una noche más en la carretera. No te duermas. Sigue manejando.'),
    genre: T('First-person night-driving horror', 'Terror de conducción nocturna en primera persona'),
    platform: 'PC',
    year: '2026',
    soon: '2027',
    accent: '#E3A857',
    key: 'assets/img/projects/a-last-haul/key.svg', // TEMP generated key art
    logo: null,
    logoText: 'A LAST HAUL',
    summary: T(
      'You drive a truck through the night with a radio, a phone and a cup of coffee for company, and something that does not want you to arrive. Keep to the speed limit, fight the sleep meter and survive each night, with a PS1-era look and a story told through radio transmissions and phone chats.',
      'Conduces un camión por la noche con una radio, un teléfono y una taza de café como compañía, y algo que no quiere que llegues. Respeta el límite de velocidad, pelea contra el medidor de sueño y sobrevive cada noche, con un look de la era PS1 y una historia contada por transmisiones de radio y chats del teléfono.'
    ),
    built: T(
      [
        'Driving model with a speed-limit system, roadside signs and a penalty for speeding.',
        'Cabin interaction: head look, steering rig, speedometer, radio with voiced transmissions and subtitles, coffee.',
        'A phone that carries the story between scenes through chats, news, notes and a gallery.',
        'Sleep meter and threat encounters (enemy director, chasers, screamers) scaled night by night.',
        'Night progression, save system and an automated test suite covering driving, enemies and phone delivery.',
      ],
      [
        'Modelo de conducción con sistema de límite de velocidad, señales en la vía y penalización por exceso.',
        'Interacción en la cabina: mirada libre, volante, velocímetro, radio con transmisiones con voz y subtítulos, café.',
        'Un teléfono que lleva la historia entre escenas con chats, noticias, notas y galería.',
        'Medidor de sueño y encuentros con amenazas (director de enemigos, perseguidores, screamers) que escalan noche a noche.',
        'Progresión por noches, sistema de guardado y una suite de pruebas automáticas que cubre conducción, enemigos y entrega de mensajes del teléfono.',
      ]
    ),
    facts: {
      Role: T('Game design · Gameplay & systems programming · Audio feedback', 'Diseño de juego · Programación de gameplay y sistemas · Feedback de audio'), // TEMP
      Studio: 'Goat Studios',
      Engine: 'Unity · C# · PrimeTween',
      Platform: 'PC',
      Look: T('PS1-style rendering', 'Render estilo PS1'),
      Status: T('In development', 'En desarrollo'),
    },
    systems: {
      type: 'chips',
      title: T('In the cab', 'En la cabina'),
      items: T(
        ['Driving', 'Radio', 'Phone', 'Sleep meter', 'Coffee', 'Night progression', 'Save / load'],
        ['Conducción', 'Radio', 'Teléfono', 'Medidor de sueño', 'Café', 'Progresión por noches', 'Guardado / carga']
      ),
    },
    links: [],
    video: null,
    gallery: [],
  },
  {
    // TEMP: only the name is known. Waiting for genre, tagline, art and role.
    slug: 'metal-bom',
    cat: 'goat',
    state: 'dev',
    pending: true,
    title: 'Metal Bom',
    studio: 'Goat Studios',
    tagline: T('More details coming soon.', 'Más detalles muy pronto.'),
    genre: T('New Goat Studios project', 'Nuevo proyecto de Goat Studios'),
    platform: '',
    year: '2026',
    soon: '2027',
    accent: '#C7CBD6',
    key: null,
    summary: T('The next game from Goat Studios. Details, art and trailer are on the way.', 'El próximo juego de Goat Studios. Detalles, arte y tráiler en camino.'),
    built: T([], []),
    facts: { Studio: 'Goat Studios', Status: T('In development', 'En desarrollo') },
    links: [],
    video: null,
    gallery: [],
  },
  {
    slug: 'hadalis',
    cat: 'goat',
    state: 'dev',
    title: 'Hadalis',
    studio: 'Goat Studios',
    tagline: T('Scrub the ocean floor. Bring friends.', 'Friega el fondo del océano. Trae amigos.'),
    genre: T('Online co-op incremental', 'Incremental cooperativo online'),
    platform: 'PC',
    year: '2026',
    soon: '2027',
    accent: '#2BD4D0',
    thumb: 'assets/img/projects/hadalis/thumb.jpg',
    key: 'assets/img/projects/hadalis/hero.jpg',
    logo: 'assets/img/projects/hadalis/logo.png',
    summary: T(
      'A crew of one to four divers cleans an enormous seabed. Start with a toothbrush, upgrade your tools, hire cleaning robots and swim further from base into dirtier, more valuable zones. The dirt grows back, the robots keep working while you are away, and the whole ocean can be reborn for permanent pearls.',
      'Un equipo de uno a cuatro buzos limpia un enorme lecho marino. Empieza con un cepillo de dientes, mejora tus herramientas, contrata robots de limpieza y nada más lejos de la base hacia zonas más sucias y más valiosas. La suciedad vuelve a crecer, los robots siguen trabajando mientras no estás y todo el océano puede renacer a cambio de perlas permanentes.'
    ),
    built: T(
      [
        'Online co-op built on Unity Netcode with join codes, a lobby and a shared team economy.',
        'A seed-based dirt field: stains are generated per chunk and only one bit per stain is synced.',
        'Progression design: 7 tools, 8 zones, a 22-skill tree in 5 branches and a prestige system.',
        'Server-validated cleaning with local prediction, autonomous robots and offline earnings.',
        'Procedural-audio juice, floating numbers, compass and zone buoys that guide the crew.',
      ],
      [
        'Cooperativo online sobre Unity Netcode con códigos para unirse, lobby y economía de equipo compartida.',
        'Un campo de suciedad basado en semillas: las manchas se generan por chunk y solo se sincroniza un bit por mancha.',
        'Diseño de progresión: 7 herramientas, 8 zonas, un árbol de 22 habilidades en 5 ramas y un sistema de prestigio.',
        'Limpieza validada por el servidor con predicción local, robots autónomos y ganancias offline.',
        'Juice de audio procedural, números flotantes, brújula y boyas de zona que guían al equipo.',
      ]
    ),
    facts: {
      Role: T('Game design · Multiplayer & systems programming', 'Diseño de juego · Programación multijugador y de sistemas'), // TEMP
      Studio: 'Goat Studios',
      Engine: 'Unity · Netcode for GameObjects',
      Platform: 'PC',
      Players: T('1–4 co-op', '1–4 cooperativo'),
      Status: T('In development', 'En desarrollo'),
    },
    systems: {
      type: 'ladder',
      title: T('Tool progression', 'Progresión de herramientas'),
      unit: T('cm of reach', 'cm de alcance'),
      items: [
        [T('Toothbrush', 'Cepillo de dientes'), 12],
        [T('Brush', 'Cepillo'), 20],
        [T('Broom', 'Escoba'), 35],
        [T('Rake', 'Rastrillo'), 60],
        [T('Marine vacuum', 'Aspiradora marina'), 100],
        [T('Pressure washer', 'Hidrolavadora'), 160],
        [T('Bubble cannon', 'Cañón de burbujas'), 260],
      ],
    },
    links: [],
    video: null,
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/img/projects/hadalis/shot-${n}.jpg`),
  },
  {
    slug: 'milos-motorbike-garage',
    cat: 'goat',
    title: "Milo's Motorbike Garage",
    studio: 'Goat Studios',
    tagline: T('A casual motorcycle repair game for phones.', 'Un juego casual de reparar motos para celular.'),
    genre: T('Casual mobile', 'Casual móvil'),
    platform: 'Android · iOS',
    year: '2023',
    soon: '2027',
    accent: '#FF8A3D',
    thumb: 'assets/img/projects/milos-motorbike-garage/thumb.jpg',
    thumbPlain: true, // artwork has no title: the card adds it
    key: null,
    summary: T(
      'Seven months from core loop to phone-specific features, taken to Google Play closed testing.',
      'Siete meses desde el loop central hasta funciones propias del celular, llevado a pruebas cerradas de Google Play.'
    ),
    built: T(
      ['Programmed the garage’s customer NPC automation and the scoring system.', 'Designed and implemented power-ups.', 'Added haptic vibration and shake-the-phone input for puzzles.'],
      ['Programé la automatización de los NPC clientes del taller y el sistema de puntaje.', 'Diseñé e implementé power-ups.', 'Agregué vibración háptica y entrada por sacudir el celular para los puzzles.']
    ),
    facts: {
      Role: T('Gameplay programming · Game design', 'Programación de gameplay · Diseño de juego'),
      Engine: 'Unity',
      Time: T('7 months', '7 meses'),
    },
    links: [],
    video: null,
    gallery: [],
  },


  // ───────── Game jams ─────────
  {
    slug: 'the-impostor',
    cat: 'jam',
    title: 'The Impostor',
    studio: 'Supercell Hackathon',
    tagline: T('An AI detective interrogates the table. Only one of you is lying.', 'Una IA detective interroga a la mesa. Solo uno de ustedes miente.'),
    genre: T('Social deduction with AI', 'Deducción social con IA'),
    platform: T('Mobile (iOS / Android)', 'Móvil (iOS / Android)'),
    year: '2025',
    date: '2025-05',
    accent: '#B49BFF',
    key: 'assets/img/projects/the-impostor/key.jpg',
    baked: true,
    summary: T(
      'An online mobile game where an AI acting as the investigator, Sherlock Bot, interrogates the players. Every player gets a role, a private context and the case to investigate, then defends themselves with arguments based on what the AI already knows about them while it studies contradictions and accusations. Powered by the ChatGPT API and made for the Supercell Hackathon.',
      'Un juego móvil online donde una IA que actúa como investigadora, Sherlock Bot, interroga a los jugadores. Cada jugador recibe un rol, un contexto individual y el hecho a investigar, y debe defenderse con argumentos basados en lo que la IA ya sabe de él, mientras ella estudia contradicciones y acusaciones. Funciona con la API de ChatGPT y se hizo para el Supercell Hackathon.'
    ),
    built: T(
      [
        'An AI investigator built on the ChatGPT API that asks questions, summarizes answers and decides who gets a strike.',
        'Rounds in four phases: context, questions, accusations and strikes, with a new mystery scenario every match.',
        'Roles and private contexts for each player; the impostor gets no context and has to bluff.',
        'Online rooms for four or more players on mobile: the impostor loses with two strikes, and wins if half the table is expelled.',
        'A 3D low-poly, first-person look designed for phones.',
      ],
      [
        'Una IA investigadora construida sobre la API de ChatGPT que pregunta, resume las respuestas y decide quién recibe un strike.',
        'Rondas en cuatro fases: contexto, preguntas, acusaciones y strikes, con un escenario de misterio distinto en cada partida.',
        'Roles y contextos privados para cada jugador; el impostor no recibe contexto y tiene que bluffear.',
        'Salas online para cuatro o más jugadores en móvil: el impostor pierde con dos strikes y gana si echan a la mitad de la mesa.',
        'Un look 3D low poly en primera persona pensado para celulares.',
      ]
    ),
    facts: {
      Role: T('Gameplay & AI integration', 'Gameplay e integración de IA'), // TEMP: confirm role
      Engine: 'Unity · C# · ChatGPT API',
      Platform: T('Mobile (iOS / Android)', 'Móvil (iOS / Android)'),
      Players: T('4+ online', '4+ online'),
      Time: T('Hackathon', 'Hackathon'),
    },
    systems: {
      type: 'chips',
      title: T('Round phases', 'Fases de la ronda'),
      items: T(['Context', 'Questions', 'Accusations', 'Strikes'], ['Contexto', 'Preguntas', 'Acusaciones', 'Strikes']),
    },
    links: [],
    video: '55rnwH-8nU0',
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/img/projects/the-impostor/trailer-${n}.jpg`),
  },
  {
    slug: 'that-cruise-trip',
    cat: 'jam',
    title: 'That Cruise Trip',
    studio: 'Goat Studios',
    tagline: T('A low-poly detective novel on a cruise ship.', 'Una novela detectivesca low-poly en un crucero.'),
    genre: T('Detective visual novel', 'Novela visual detectivesca'),
    platform: 'PC',
    year: '2024',
    date: '2024-06',
    accent: '#7B8CFF',
    key: 'bank/Projects/ThatCruiserTrip.jpg', baked: true,
    summary: T(
      'A low-poly detective story made in the seven-day Summer Game Jam by TheXPlace, with the theme "Travel".',
      'Una historia detectivesca low-poly hecha en la Summer Game Jam de siete días de TheXPlace, con el tema "Viaje".'
    ),
    built: T(
      ['Created the level and environment and shaped the main design idea.', 'Designed the UI/UX.', 'Implemented the cinematic events and character animations.'],
      ['Creé el nivel y el entorno y di forma a la idea principal de diseño.', 'Diseñé la UI/UX.', 'Implementé los eventos cinemáticos y las animaciones de personajes.']
    ),
    facts: { Role: T('Level design · UI/UX · Cinematics', 'Diseño de niveles · UI/UX · Cinemáticas'), Engine: 'Unity', Time: T('7-day jam', 'Jam de 7 días') },
    links: [{ label: 'itch.io', href: 'https://goat-studios-games.itch.io/that-cruise-trip', primary: true }],
    video: '3XL8JOJE0yA',
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/img/projects/that-cruise-trip/trailer-${n}.jpg`),
  },
  {
    slug: 'hazmat',
    cat: 'jam',
    title: 'Hazmat',
    studio: 'Generation Colombia',
    tagline: T('Online co-op survival horror and escape room, built in three weeks.', 'Survival horror cooperativo online y escape room, hecho en tres semanas.'),
    genre: T('Co-op survival horror', 'Survival horror cooperativo'),
    platform: 'PC',
    year: '2024',
    date: '2024-05',
    accent: '#C1121F',
    key: 'bank/Projects/Hazmat.jpg', baked: true,
    summary: T(
      'Final project of the Unity Developer Bootcamp: an online cooperative survival-horror and escape-room game built on Netcode in three weeks.',
      'Proyecto final del Bootcamp de Desarrollador Unity: un juego cooperativo online de survival horror y escape room hecho con Netcode en tres semanas.'
    ),
    built: T(
      ['Co-led the team with Scrum and Kanban.', 'Programmed the enemy stalking behavior and animation states over Netcode.', 'Built an object-counting puzzle box and the intro and death cinematics.'],
      ['Co-lideré el equipo con Scrum y Kanban.', 'Programé el comportamiento de acecho del enemigo y sus estados de animación sobre Netcode.', 'Construí una caja de puzzle de conteo de objetos y las cinemáticas de intro y muerte.']
    ),
    facts: { Role: T('Co-lead · Mechanics & puzzles · Level design · QA', 'Co-líder · Mecánicas y puzzles · Diseño de niveles · QA'), Engine: 'Unity · Netcode', Time: T('3 weeks', '3 semanas') },
    links: [{ label: 'itch.io', href: 'https://soybri.itch.io/hazmat', primary: true }],
    video: 'HCFALc1e8Hc',
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/img/projects/hazmat/trailer-${n}.jpg`),
  },
  {
    slug: 'back-on-road',
    cat: 'jam',
    title: 'Back On Road',
    studio: 'Generation Colombia',
    tagline: T('A narrative survival horror inspired by Fears to Fathom.', 'Un survival horror narrativo inspirado en Fears to Fathom.'),
    genre: T('Narrative horror', 'Terror narrativo'),
    platform: 'PC',
    year: '2024',
    date: '2024-03',
    accent: '#8A8F98',
    key: 'bank/Projects/BackOnRoad.png', baked: true,
    summary: T(
      'Made in the three-day Roads Game Jam by Generation Colombia and still in development by the four-person jam team.',
      'Hecho en la Roads Game Jam de tres días de Generation Colombia y aún en desarrollo por el equipo de cuatro personas de la jam.'
    ),
    built: T(
      ['Programmed the enemy stalking behavior and animation states.', 'Designed and implemented the UI/UX for menus and gameplay.', 'Built the intro and outro with Unity Timeline and managed the jam workflow with Trello.'],
      ['Programé el comportamiento de acecho del enemigo y sus estados de animación.', 'Diseñé e implementé la UI/UX de menús y gameplay.', 'Armé la intro y el outro con Unity Timeline y gestioné el flujo de la jam con Trello.']
    ),
    facts: { Role: T('Gameplay · UI/UX · Production', 'Gameplay · UI/UX · Producción'), Engine: 'Unity', Time: T('3-day jam', 'Jam de 3 días') },
    links: [{ label: 'itch.io', href: 'https://offsetdev.itch.io/back-on-road', primary: true }],
    video: 'Tn5MYZogIz8',
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/img/projects/back-on-road/trailer-${n}.jpg`),
  },



  // ───────── Other ─────────
  {
    slug: 'musical-infection',
    cat: 'other',
    title: 'Musical Infection',
    studio: 'Sekhmet Games',
    tagline: T('A 2D platformer shown at SOFA 2018.', 'Un plataformas 2D mostrado en SOFA 2018.'),
    genre: T('2D platformer', 'Plataformas 2D'),
    platform: 'PC',
    year: '2018',
    date: '2018-10', // demo release
    accent: '#35D6E8',
    key: 'bank/Projects/MusicalInfection.PNG', baked: true,
    summary: T(
      'The first 2D platformer shown at the Unity User Group stand at SOFA 2018, with more than 250 plays during the event. Built for my indie project Sekhmet Games.',
      'El primer plataformas 2D mostrado en el stand del Unity User Group en SOFA 2018, con más de 250 partidas jugadas durante el evento. Hecho para mi proyecto indie Sekhmet Games.'
    ),
    built: T(
      ['Led a three-person team through four months of development.', 'Built every gameplay mechanic: player controller, animations, enemy AI, damage and health.', 'Implemented the level design and UI/UX.'],
      ['Lideré un equipo de tres personas durante cuatro meses de desarrollo.', 'Construí todas las mecánicas: controlador del jugador, animaciones, IA enemiga, daño y vida.', 'Implementé el diseño de niveles y la UI/UX.']
    ),
    facts: { Role: T('Lead · Gameplay programming', 'Líder · Programación de gameplay'), Engine: 'Unity', Time: T('4 months', '4 meses') },
    links: [],
    video: 'Qms-H5neJco',
    gallery: [],
  },
];

// Hidden for now (temporarily out of the portfolio). Move it back into `projects` to show it again.
export const archivedProjects = [
  {
    slug: 'uchuvas-tree',
    cat: 'jam',
    title: "Uchuva's Tree",
    studio: T('Environmental game jam', 'Game jam ambiental'),
    tagline: T('A boy, his father and the tree they both loved.', 'Un niño, su padre y el árbol que ambos amaban.'),
    genre: T('Educational narrative', 'Narrativa educativa'),
    platform: T('Browser (WebGL)', 'Navegador (WebGL)'),
    year: '2025',
    accent: '#F2A93B',
    key: null,
    summary: T(
      'A top-down pixel-art narrative game about the páramo, made in one week. A boy discovers his father’s mining company destroyed his uchuva tree and decides to plant its seeds to bring it back.',
      'Un juego narrativo top-down en pixel art sobre el páramo, hecho en una semana. Un niño descubre que la empresa minera de su padre destruyó su árbol de uchuva y decide sembrar sus semillas para recuperarlo.'
    ),
    built: T(
      ['Wrote the story around an emotional plot twist.', 'Designed simple mechanics (collecting uchuvas into a box) that carry the narrative.', 'Shipped it as a WebGL build that runs in the browser.'],
      ['Escribí la historia alrededor de un giro emocional.', 'Diseñé mecánicas simples (recoger uchuvas en una caja) que cargan la narrativa.', 'Lo publiqué como build WebGL que corre en el navegador.']
    ),
    facts: { Role: T('Narrative & game design', 'Narrativa y diseño de juego'), Engine: 'Unity · WebGL', Time: T('1 week', '1 semana') },
    links: [],
    video: null,
    gallery: [],
  },
];

export const billboardSlugs = ['its-not-a-bomb', 'hadalis', 'money-laundering', 'a-last-haul', 'the-dinner'];

export const experience = [
  {
    id: 'goat',
    from: '2023-02',
    to: null,
    period: T('Feb 2023 — Present', 'Feb 2023 — Presente'),
    role: T('Indie Game Project Lead', 'Líder de proyectos de juegos indie'),
    org: 'Goat Studios',
    place: T('Remote', 'Remoto'),
    accent: '#FF8FC8',
    points: T(
      [
        "Lead five video game projects, including The Dinner (released on Steam in November 2025) and It’s Not a Bomb! (releasing December 4, 2026), combining project planning and delivery coordination with hands-on programming, design and QA contributions.",
        "Turned product requirements into prioritized tasks and deliverables across programming, design, UI/UX, animation and quality assurance, keeping progress visible with Scrum and Kanban.",
        "Aligned technical and non-technical stakeholders on project needs by adapting terminology and level of detail to each audience.",
        "Programmed interactions and puzzle logic for The Dinner, including Resident Evil-style knob-turning and pattern puzzles spread across different scenes, while leading the team that delivered a first-person psychological horror game in November 2025.",
        "Applied Claude and Claude Skills to support planning, documentation and development work across the studio’s projects.",
        "Building updatable content for The Dinner and It’s Not a Bomb! so new content can ship after launch.",
      ],
      [
        "Lidero cinco proyectos de videojuegos, entre ellos The Dinner (publicado en Steam en noviembre de 2025) e It’s Not a Bomb! (lanzamiento el 4 de diciembre de 2026), combinando la planeación y coordinación de entregas con aportes prácticos de programación, diseño y QA.",
        "Convertí requisitos de producto en tareas y entregables priorizados entre programación, diseño, UI/UX, animación y control de calidad, manteniendo el avance visible con Scrum y Kanban.",
        "Alineé a públicos técnicos y no técnicos sobre las necesidades del proyecto, adaptando la terminología y el nivel de detalle a cada audiencia.",
        "Programé las interacciones y la lógica de puzzles de The Dinner, incluidos puzzles de girar perillas al estilo Resident Evil y de patrones repartidos en distintas escenas, mientras lideraba al equipo que entregó un juego de terror psicológico en primera persona en noviembre de 2025.",
        "Apliqué Claude y Claude Skills para apoyar la planeación, la documentación y el desarrollo en los proyectos del estudio.",
        "Construyo contenido actualizable para The Dinner e It’s Not a Bomb! para poder publicar contenido nuevo después del lanzamiento.",
      ]
    ),
  },
  {
    id: 'colombia-games',
    from: '2024-05',
    to: '2025-08',
    period: T('May 2024 — Aug 2025', 'May 2024 — Ago 2025'),
    role: T('Unity Game Developer & Project Co-Lead', 'Desarrollador de juegos Unity y co-líder de proyecto'),
    org: 'Colombia Games',
    place: 'Bogotá',
    accent: '#7EE8E0',
    points: T(
      [
        "Integrated the OpenAI API into Unity to power AI-driven character conversations, connecting generated dialogue to player interactions, narrative decisions and dynamic in-game events.",
        "Co-led an online multiplayer Unity project with AI functionality delivered through a REST API, clarifying requirements, organizing tasks and coordinating deliverables with Scrum and Kanban.",
        "Developed REST APIs and microservices using C# and .NET Framework for the company’s projects.",
        "Structured two projects with layered architecture and the MVC, Repository and Singleton patterns, separating responsibilities for maintainable implementation.",
        "Wrote and executed unit tests with NUnit and xUnit to verify code behavior and detect errors.",
        "Automated processes with n8n and used Claude and Claude Skills to support project activities.",
        "Designed and implemented a configurable isometric grid-based building system supporting object placement, rotation, flipping, repositioning and resizing.",
        "Delivered the complete UI animation and screen-transition flow for Postly, a 2D hyper-casual casino-style mobile game on Android and iOS with its own scoring system, using Unity, DOTween, UI animation systems and 2D particle systems.",
        "Created interface wireframes in Figma and translated them into working Unity screens, connecting UI/UX design with in-engine implementation.",
        "Designed HUD elements and refined animation timing, transitions and visual feedback to improve interaction clarity, usability and overall product quality.",
        "Implemented updatable content in Postly and Qwestar, and distributed test builds through App Store (TestFlight) and Google Play closed testing.",
        "Communicated project needs and technical considerations to stakeholders with different backgrounds, adjusting language and detail to the audience.",
      ],
      [
        "Integré la API de OpenAI en Unity para dar vida a conversaciones de personajes con IA, conectando el diálogo generado con las interacciones del jugador, las decisiones narrativas y eventos dinámicos del juego.",
        "Co-lideré un proyecto multijugador online en Unity con funciones de IA sobre una REST API, aclarando requisitos, organizando tareas y coordinando entregables con Scrum y Kanban.",
        "Desarrollé REST APIs y microservicios con C# y .NET Framework para los proyectos de la compañía.",
        "Estructuré dos proyectos con arquitectura por capas y los patrones MVC, Repository y Singleton, separando responsabilidades para una implementación mantenible.",
        "Escribí y ejecuté pruebas unitarias con NUnit y xUnit para verificar el comportamiento del código y detectar errores.",
        "Automaticé procesos con n8n y usé Claude y Claude Skills para apoyar las actividades del proyecto.",
        "Diseñé e implementé un sistema de construcción en grilla isométrica configurable, con colocación, rotación, volteo, reubicación y cambio de tamaño de objetos.",
        "Entregué toda la animación de UI y el flujo de transiciones de pantalla de Postly, un juego móvil 2D hipercasual estilo casino en Android e iOS con su propio sistema de puntaje, usando Unity, DOTween, sistemas de animación de UI y partículas 2D.",
        "Creé wireframes de interfaz en Figma y los llevé a pantallas funcionales en Unity, conectando el diseño UI/UX con la implementación en el motor.",
        "Diseñé elementos de HUD y afiné tiempos de animación, transiciones y feedback visual para mejorar la claridad de la interacción, la usabilidad y la calidad del producto.",
        "Implementé contenido actualizable en Postly y Qwestar, y distribuí builds de prueba por App Store (TestFlight) y las pruebas cerradas de Google Play.",
        "Comuniqué las necesidades del proyecto y las consideraciones técnicas a interesados con distintos perfiles, ajustando el lenguaje y el detalle a la audiencia.",
      ]
    ),
  },
  {
    id: 'gtech',
    from: '2021-11',
    to: '2022-08',
    period: T('Nov 2021 — Aug 2022', 'Nov 2021 — Ago 2022'),
    role: T('Sales Representative & Computer Assembly Technician', 'Asesor de ventas y técnico de ensamble de computadores'),
    org: 'Gtech Systems',
    place: 'Bogotá',
    accent: '#FF7AA8',
    points: T(
      [
        "Converted technical consultations into multiple sales by identifying customer needs and recommending gaming PC configurations and components matched to each requirement.",
        "Earned recognition for service quality and recommendations by explaining specifications and performance considerations in accessible language, supporting informed purchase decisions.",
        "Assembled custom computers to customer-selected configurations, applying hardware component knowledge.",
      ],
      [
        "Convertí consultas técnicas en varias ventas identificando las necesidades de cada cliente y recomendando configuraciones y componentes de PC gamer acordes a cada requerimiento.",
        "Obtuve reconocimiento por la calidad del servicio y las recomendaciones, explicando especificaciones y rendimiento en lenguaje accesible para apoyar decisiones de compra informadas.",
        "Ensamblé computadores a medida según las configuraciones elegidas por el cliente, aplicando mi conocimiento de componentes de hardware.",
      ]
    ),
  },
  {
    id: 'davinci',
    from: '2022-04',
    to: '2022-07',
    period: T('Apr 2022 — Jul 2022', 'Abr 2022 — Jul 2022'),
    role: T('Software QA', 'QA de software'),
    org: 'Davinci Technologies LATAM',
    place: T('Healthcare project', 'Proyecto de salud'),
    accent: '#FFB98A',
    points: T(
      [
        "Executed functional test cases on user-data forms of a healthcare management system, verifying that form updates were stored correctly and reflected in the resulting user status.",
        "Validated data consistency by writing SQL JOIN queries across tables in PostgreSQL and SQL Server.",
        "Tested scenarios covering personal information, contributor status, health payment status, deceased status, marital status and head-of-household status, comparing actual results with expected behavior.",
      ],
      [
        "Ejecuté casos de prueba funcionales en los formularios de datos de usuario de un sistema de gestión de salud, verificando que las actualizaciones se guardaran bien y se reflejaran en el estado resultante del usuario.",
        "Validé la consistencia de los datos escribiendo consultas SQL JOIN entre tablas en PostgreSQL y SQL Server.",
        "Probé escenarios de información personal, estado de cotizante, estado de pago de salud, fallecimiento, estado civil y cabeza de hogar, comparando los resultados reales con el comportamiento esperado.",
      ]
    ),
  },
  {
    id: 'pollito',
    from: '2022-03',
    to: '2022-04',
    period: T('Mar 2022 — Apr 2022', 'Mar 2022 — Abr 2022'),
    role: T('Freelance Game QA Tester', 'QA tester de juegos freelance'),
    org: 'Pollito & Xiang Xiang',
    place: 'Bogotá',
    accent: '#B49BFF',
    points: T(
      [
        "Identified gameplay defects, unexpected behavior, usability issues and multiplayer inconsistencies through structured functional and exploratory testing of the single-player and multiplayer modes of a game demo.",
        "Produced actionable defect reports with reproduction conditions, observed behavior, expected results and gameplay context, helping the development team debug and resolve issues.",
        "Validated core mechanics, player interactions and level behavior with a focus on functionality and user experience.",
      ],
      [
        "Identifiqué defectos de gameplay, comportamientos inesperados, problemas de usabilidad e inconsistencias multijugador con pruebas funcionales y exploratorias de los modos un jugador y multijugador de una demo.",
        "Elaboré reportes de errores accionables con condiciones de reproducción, comportamiento observado, resultado esperado y contexto de juego, ayudando al equipo a depurar y resolver los problemas.",
        "Validé las mecánicas centrales, las interacciones del jugador y el comportamiento de los niveles, con foco en la funcionalidad y la experiencia de usuario.",
      ]
    ),
  },
];

export const education = [
  { id: 'poli', period: '2021 — 2026', title: T('Software Engineering', 'Ingeniería de Software'), org: 'Politécnico Grancolombiano', note: T('Graduated April 2026', 'Graduado en abril de 2026'), accent: '#FF8FC8' },
  { id: 'gen', period: '2024', title: T('Unity Game Development Bootcamp', 'Bootcamp de Desarrollo de Juegos en Unity'), org: 'Generation Colombia', note: T('Feb – May 2024', 'Feb – May 2024'), accent: '#7EE8E0' },
  { id: 'naska', period: '2018', title: T('Unity Certified Developer Training', 'Formación Unity Certified Developer'), org: 'Naska Digital & MinTIC', note: T('May – Aug 2018', 'May – Ago 2018'), accent: '#FFB98A' },
];

// Original paintings by Nick. Titles of the two Dinner pieces come from the file names: confirm.
export const art = [
  {
    src: 'assets/img/art/dinner-oil-1.jpg', sm: 'assets/img/art/dinner-oil-1-sm.jpg',
    title: 'Big Jabok', project: 'The Dinner', medium: T('Oil', 'Óleo'), date: T('Aug 2025', 'Ago 2025'), w: 1238, h: 1800,
  },
  {
    src: 'assets/img/art/dinner-oil-2.jpg', sm: 'assets/img/art/dinner-oil-2-sm.jpg',
    title: T('The Dinner characters', 'Personajes de The Dinner'), project: 'The Dinner', medium: T('Oil', 'Óleo'), date: T('Aug 2025', 'Ago 2025'), w: 1238, h: 1800,
  },
  {
    src: 'assets/img/art/inab-acrylic.jpg', sm: 'assets/img/art/inab-acrylic-sm.jpg',
    title: "It's Not a Bomb!", project: "It's Not a Bomb!", medium: T('Acrylic', 'Acrílico'), date: T('Sep 2026', 'Sep 2026'), w: 1381, h: 1800,
  },
];

export const events = [
  {
    id: 'sofa-2026',
    year: '2026',
    name: 'SOFA 2026',
    project: 'its-not-a-bomb',
    title: T("It's Not a Bomb! on the show floor", "It's Not a Bomb! en la feria"),
    text: T(
      "We took It's Not a Bomb! to SOFA with the Goat Studios booth, an arcade cabinet to try the game, and a group photo at the Beta Test Fest.",
      "Llevamos It's Not a Bomb! a SOFA con el stand de Goat Studios, un arcade para probar el juego y una foto grupal en el Beta Test Fest."
    ),
    media: [
      { type: 'video', src: 'assets/video/sofa-2026.mp4', poster: 'assets/video/sofa-2026-poster.jpg', w: 720, h: 1280 },
      { type: 'photo', src: 'assets/img/events/sofa2026-stand.jpg', alt: T('Goat Studios booth at SOFA 2026', 'Stand de Goat Studios en SOFA 2026'), w: 1050, h: 1400 },
      { type: 'photo', src: 'assets/img/events/sofa2026-beta.jpg', alt: T('Beta Test Fest group photo', 'Foto grupal del Beta Test Fest'), w: 1280, h: 960 },
    ],
  },
  {
    id: 'sofa-2025',
    year: '2025',
    name: 'SOFA 2025',
    project: 'the-dinner',
    title: T('The Dinner has its own booth', 'The Dinner con stand propio'),
    text: T(
      'The Dinner showed up at SOFA with a booth wrapped in the game’s banners, playable stations and a crowd around it.',
      'The Dinner llegó a SOFA con un stand forrado con los banners del juego, puestos para jugar y mucho público alrededor.'
    ),
    media: [
      { type: 'photo', src: 'assets/img/events/sofa2025-stand-1.jpg', alt: T('The Dinner booth at SOFA 2025', 'Stand de The Dinner en SOFA 2025'), w: 1600, h: 1200 },
      { type: 'photo', src: 'assets/img/events/sofa2025-stand-2.jpg', alt: T('The Dinner team at the booth', 'El equipo de The Dinner en el stand'), w: 1050, h: 1400 },
      { type: 'photo', src: 'assets/img/events/sofa2025-stand-3.jpg', alt: T('Visitors at The Dinner booth', 'Visitantes en el stand de The Dinner'), w: 1050, h: 1400 },
    ],
  },
  {
    id: 'sofa-2018',
    year: '2018',
    name: 'SOFA 2018',
    project: 'musical-infection',
    title: T('Musical Infection at the Unity stand', 'Musical Infection en el stand de Unity'),
    text: T(
      'The first 2D platformer shown at the Unity User Group stand in Pavilion 4, with more than 250 plays during the event.',
      'El primer plataformas 2D mostrado en el stand del Unity User Group en el Pabellón 4, con más de 250 partidas jugadas durante el evento.'
    ),
    media: [
      { type: 'video', src: 'assets/video/sofa-2018.mp4', poster: 'assets/video/sofa-2018-poster.jpg', w: 640, h: 360 },
      { type: 'photo', src: 'assets/img/events/sofa2018-stand.jpg', alt: T('Musical Infection at the stand', 'Musical Infection en el stand'), w: 1741, h: 973 },
      { type: 'photo', src: 'assets/img/events/sofa2018-play.jpg', alt: T('Playing Musical Infection', 'Jugando Musical Infection'), w: 1745, h: 963 },
      { type: 'photo', src: 'assets/img/events/sofa2018-banner.jpg', alt: T('Expo Unity User Group 2018', 'Expo Unity User Group 2018'), w: 1740, h: 968 },
    ],
  },
];

export const skills = [
  { group: T('Game development', 'Desarrollo de juegos'), items: ['Unity', 'C#', T('Gameplay programming', 'Programación de gameplay'), T('Netcode multiplayer', 'Multijugador con Netcode'), T('Save systems', 'Sistemas de guardado'), T('Timeline & cinematics', 'Timeline y cinemáticas'), T('Level design', 'Diseño de niveles')] },
  { group: 'UI / UX', items: ['Figma', T('HUD design', 'Diseño de HUD'), 'DOTween', T('UI animation', 'Animación de UI'), T('Screen flows', 'Flujos de pantallas'), 'Wireframing'] },
  { group: T('Backend & AI', 'Backend e IA'), items: ['.NET Framework', 'REST APIs', 'Microservices', 'OpenAI API', 'Claude', 'n8n', 'PostgreSQL', 'SQL Server'] },
  { group: T('Quality & delivery', 'Calidad y entrega'), items: [T('Functional testing', 'Pruebas funcionales'), 'NUnit · xUnit', 'Scrum', 'Kanban', 'Git · GitHub', 'TestFlight · Play Console'] },
];

// ───────── helpers ─────────
export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export function daysUntil(iso) {
  const t = new Date(iso + 'T00:00:00');
  const n = new Date();
  n.setHours(0, 0, 0, 0);
  return Math.round((t - n) / 86400000);
}

export function monthsBetween(from, to) {
  const [fy, fm] = from.split('-').map(Number);
  const end = to ? to.split('-').map(Number) : [new Date().getFullYear(), new Date().getMonth() + 1];
  return Math.max(1, (end[0] - fy) * 12 + (end[1] - fm));
}

const MONTHS = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'] };
// "Dec 2026" / "Dic 2026" when the month is known, otherwise just the year.
export function stampOf(p, lang) {
  if (p.soon) return `${lang === 'es' ? 'PRONTO' : 'SOON'} ${p.soon}`;
  if (p.release) {
    const [ry, rm, rd] = p.release.split('-').map(Number);
    return lang === 'es' ? `${rd} ${MONTHS.es[rm - 1]} ${ry}` : `${MONTHS.en[rm - 1]} ${rd}, ${ry}`;
  }
  if (!p.date) return p.year;
  const [y, m] = p.date.split('-');
  return `${MONTHS[lang][Number(m) - 1]} ${y}`;
}
