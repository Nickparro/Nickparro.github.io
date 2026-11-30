import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Bilingual helper: T('english', 'español') -> { en, es }
export const T = (en, es) => ({ en, es });

const readLang = () => {
  try {
    const saved = localStorage.getItem('np-lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {}
  return (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
};

const UI = {
  nav: {
    projects: T('Projects', 'Proyectos'),
    art: T('Art', 'Arte'),
    experience: T('Experience', 'Experiencia'),
    events: T('Events', 'Eventos'),
    about: T('About', 'Acerca de'),
    contact: T('Contact', 'Contacto'),
    cv: T('Download CV', 'Descargar CV'),
    cvShort: T('CV', 'CV'),
  },
  search: {
    open: T('Search', 'Buscar'),
    placeholder: T('Titles, genres, technologies', 'Títulos, géneros, tecnologías'),
    try: T('Try', 'Prueba'),
    none: T('No results for', 'Sin resultados para'),
    close: T('Close search', 'Cerrar búsqueda'),
  },
  bb: {
    self: T('Game Developer · Software Engineer', 'Game Developer · Ingeniero de Software'),
    realName: T(
      'My real name is <b>Nicolas Parroquiano</b>, but everyone calls me <b>Nick Parro</b>.',
      'Mi nombre real es <b>Nicolas Parroquiano</b>, pero todos me dicen <b>Nick Parro</b>.'
    ),
    pitch: T(
      'I’m a game designer and developer. I turn <b>passion</b> and <b>creativity</b> into sustainable products.',
      'Soy diseñador y desarrollador de videojuegos. Convierto la <b>pasión</b> y la <b>creatividad</b> en productos sostenibles.'
    ),
    lead: T('Co-founder of Goat Studios', 'Cofundador de Goat Studios'),
    trailer: T('Watch trailer', 'Ver tráiler'),
    learn: T('Learn more', 'Saber más'),
    cvBtn: T('CV', 'CV'),
    more: T('See project', 'Ver proyecto'),
    slide: T('Go to slide', 'Ir a la diapositiva'),
  },
  sections: {
    projects: T('Projects', 'Proyectos'),
    goat: T('Goat Studios', 'Goat Studios'),
    jams: T('Game Jams', 'Game Jams'),
    other: T('Other projects', 'Otros proyectos'),
    all: T('All', 'Todos'),
    similar: T('More projects', 'Más proyectos'),
    filter: T('Filter projects by category', 'Filtrar proyectos por categoría'),
    pick: T('Select a project', 'Selecciona un proyecto'),
    art: T('Art', 'Arte'),
    posters: T('Posters & key art', 'Pósters y key art'),
    sketches: T('Sketches', 'Bocetos'),
    experience: T('Experience', 'Experiencia'),
    watching: T('My career', 'Mi trayectoria'),
    education: T('Education', 'Formación'),
    events: T('Events', 'Eventos'),
    paintings: T('Original posters', 'Pósters originales'),
    about: T('About', 'Acerca de'),
    contact: T('Contact', 'Contacto'),
    cv: T('Download CV', 'Descarga de CV'),
  },
  card: {
    open: T('Open', 'Abrir'),
    info: T('Project details', 'Detalles del proyecto'),
    steam: T('Steam', 'Steam'),
    months: T('months', 'meses'),
    now: T('Present', 'Presente'),
  },
  status: {
    launch: T('Launch', 'Lanzamiento'),
    inDays: T('in', 'en'),
    days: T('days', 'días'),
    tomorrow: T('tomorrow', 'mañana'),
    today: T('today', 'hoy'),
    live: T('On Steam', 'En Steam'),
    dev: T('In development', 'En desarrollo'),
    jam: T('Game jam', 'Game jam'),
    other: T('Archive', 'Archivo'),
  },
  modal: {
    close: T('Close', 'Cerrar'),
    about: T('About the game', 'Acerca del juego'),
    built: T('What I built', 'Lo que construí'),
    media: T('Trailer & media', 'Tráiler y media'),
    glance: T('At a glance', 'De un vistazo'),
    similar: T('More projects', 'Más proyectos'),
    shots: T('Screenshots', 'Capturas'),
    did: T('What I did', 'Lo que hice'),
    moments: T('Moments', 'Momentos'),
    pressKit: T('Press kit', 'Press kit'),
    soon: T('Trailer coming soon', 'Tráiler próximamente'),
    storeSoon: T('Store page coming soon', 'Página de tienda próximamente'),
    prev: T('Previous', 'Anterior'),
    next: T('Next', 'Siguiente'),
    play: T('Play trailer of', 'Reproducir tráiler de'),
    screenshot: T('screenshot', 'captura'),
  },
  facts: {
    Role: T('Role', 'Rol'),
    Studio: T('Studio', 'Estudio'),
    Engine: T('Engine', 'Motor'),
    Platform: T('Platform', 'Plataforma'),
    Players: T('Players', 'Jugadores'),
    Languages: T('Languages', 'Idiomas'),
    Look: T('Look', 'Estilo'),
    Status: T('Status', 'Estado'),
    Released: T('Released', 'Lanzamiento'),
    Time: T('Time', 'Duración'),
    'Run length': T('Run length', 'Duración de partida'),
  },
  wheel: {
    red: T('Red', 'Rojo'),
    black: T('Black', 'Negro'),
    green: T('Green', 'Verde'),
    slots: T('slots', 'casillas'),
    quota: T('Quota ladder', 'Escalera de cuotas'),
    reach: T('Reach of each tool, from', 'Alcance de cada herramienta, de'),
    to: T('to', 'a'),
  },
  about: {
    title: T("I ended up in a game dev course by mistake. I never wanted out.", "Entré por error a un curso de videojuegos. Nunca quise salir."),
    p1: T(
      "I grew up around film, thanks to my older brother. That is where I learned what “professional” means: telling stories with light, script and emotion.",
      "Crecí rodeado de cine gracias a mi hermano mayor. Ahí aprendí qué significa hacer algo profesional: contar historias con luz, guion y emoción."
    ),
    p2: T(
      "In 2018 I signed up for 2D animation and landed, by mistake, in a MinTIC game development course. Love at first sight: building worlds and letting people play inside them. At 13 I had my first Unity certificate and a game at SOFA.",
      "En 2018 me inscribí en animación 2D y terminé, por error, en un curso de videojuegos del MinTIC. Amor a primera vista: crear mundos y dejar que otros jueguen dentro de ellos. A los 13 ya tenía mi primer certificado de Unity y un juego en SOFA."
    ),
    p3: T(
      "Today I’m 22, a software engineer, and I still paint in oil. Unity, backend, even a game built on the ChatGPT API: I keep one goal, joining craft and storytelling to turn this passion into a sustainable business.",
      "Hoy tengo 22 años, soy ingeniero de software y sigo pintando al óleo. Unity, backend, incluso un juego con la API de ChatGPT: mantengo un solo objetivo, unir técnica y narrativa para convertir esta pasión en un negocio sostenible."
    ),
    genres: T('Specialties', 'Especialidades'),
    genresV: T('Unity · C# · Multiplayer · Gameplay · UI/UX', 'Unity · C# · Multijugador · Gameplay · UI/UX'),
    is: T('Strengths', 'Fortalezas'),
    isV: T('Team lead · Clear communicator · Ships games · Cares about game feel', 'Líder de equipo · Comunica con claridad · Publica juegos · Cuida el game feel'),
    langs: T('Languages', 'Idiomas'),
    langsV: T('Spanish · English', 'Español · Inglés'),
    where: T('Based in', 'Base'),
    storyTitle: T('How Goat Studios started', 'Cómo empezó Goat Studios'),
    story: T(
      "It started in 2024 at the Unity bootcamp at Generation Colombia. A game jam with a random team became Back On Road, and the chemistry was instant. We kept going through our final project, Hazmat, and Goat Studios was born. Today we ship on Steam: The Dinner (Nov 2025), It’s Not a Bomb! (Dec 4, 2026) and more titles in 2027. Two of our games have been at SOFA, and this team keeps me more disciplined than anything else.",
      "Empezó en 2024, en el bootcamp de Unity de Generation Colombia. Una game jam con un equipo al azar se convirtió en Back On Road, y la química fue inmediata. Seguimos juntos hasta Hazmat, nuestro proyecto final, y ahí nació Goat Studios. Hoy publicamos en Steam: The Dinner (nov 2025), It’s Not a Bomb! (4 dic 2026) y más títulos en 2027. Dos de nuestros juegos ya estuvieron en SOFA, y este equipo es lo que más me mantiene disciplinado."
    ),
    steps: [
      { y: '2018', t: T('First Unity course and SOFA', 'Primer curso de Unity y SOFA') },
      { y: '2024', t: T('Generation bootcamp, Goat Studios is born', 'Bootcamp de Generation, nace Goat Studios') },
      { y: '2025', t: T('The Dinner on Steam', 'The Dinner en Steam') },
      { y: '2026', t: T('It’s Not a Bomb!', 'It’s Not a Bomb!') },
    ],
    team: T('The Goat Studios team', 'El equipo de Goat Studios'),
    projectsLed: T('Projects led', 'Proyectos liderados'),
    onSteam: T('On Steam', 'En Steam'),
    sofa: T('SOFA shows', 'Ferias SOFA'),
    skills: T('Skills', 'Habilidades'),
  },
  contact: {
    title: T('Let’s make something people want to play.', 'Hagamos algo que la gente quiera jugar.'),
    mail: T('Email', 'Correo'),
    mailSub: T('The fastest way', 'La forma más rápida'),
    cvTitle: T('My CV, in PDF', 'Mi CV, en PDF'),
    cvText: T(
      'Experience, projects, education and contact in one page. Updated for 2026.',
      'Experiencia, proyectos, formación y contacto en un solo documento. Actualizado para 2026.'
    ),
    cvBtn: T('Download CV', 'Descargar CV'),
  },
  art: { open: T('Open image', 'Abrir imagen'), close: T('Close image', 'Cerrar imagen') },
  events: {
    see: T('See the project', 'Ver el proyecto'),
    play: T('Play video', 'Reproducir video'),
  },
  footer: {
    back: T('Back to top', 'Volver arriba'),
    q: T('Questions? Write to me.', '¿Preguntas? Escríbeme.'),
  },
};

const Ctx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readLang);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = useCallback((l) => {
    setLangState(l);
    try {
      localStorage.setItem('np-lang', l);
    } catch {}
  }, []);
  const value = useMemo(() => {
    const tr = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v ? v[lang] : v);
    return { lang, setLang, tr, ui: UI };
  }, [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
