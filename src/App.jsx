import { useCallback, useEffect, useState } from 'react';
import { useLang } from './i18n.jsx';
import { art, bySlug, education, events, experience, projects } from './data.js';
import { reducedMotion } from './hooks.js';
import Header from './components/Header.jsx';
import Ambient from './components/Ambient.jsx';
import Hero from './components/Hero.jsx';
import Row from './components/Row.jsx';
import Showcase, { listFor } from './components/Showcase.jsx';
import { ArtCard, EducationCard, ExperienceCard } from './components/Cards.jsx';
import { PreviewProvider } from './components/Preview.jsx';
import ExperienceModal from './components/ExperienceModal.jsx';
import Lightbox from './components/Lightbox.jsx';
import Search from './components/Search.jsx';
import { About, CategoryHead, Contact, CvSection, Events, Footer } from './components/Sections.jsx';

const ROUTE = /^#\/(?:proyecto|games)\/([\w-]+)/;
const slugFromHash = () => {
  const m = location.hash.match(ROUTE);
  return m && bySlug[m[1]] ? m[1] : null;
};
const toShowcase = () => document.getElementById('proyectos')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });

export default function App() {
  const { tr, ui } = useLang();
  const [sel, setSel] = useState(() => slugFromHash() || projects[0].slug);
  const [filter, setFilter] = useState('all');
  const [exp, setExp] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [searching, setSearching] = useState(false);

  /* selecting a project only swaps the viewer; the URL keeps a shareable link */
  const select = useCallback((s) => {
    setSel(s);
    history.replaceState(null, '', `#/proyecto/${s}`);
  }, []);

  const onFilter = useCallback((f) => {
    setFilter(f);
    const list = listFor(f);
    setSel((cur) => {
      if (list.some((p) => p.slug === cur)) return cur;
      history.replaceState(null, '', `#/proyecto/${list[0].slug}`);
      return list[0].slug;
    });
  }, []);

  /* links from search / events: show it in the viewer */
  const openProject = useCallback((s) => {
    setFilter((f) => (f === 'all' || bySlug[s].cat === f ? f : 'all'));
    select(s);
    requestAnimationFrame(toShowcase);
  }, [select]);

  /* shared links and back/forward */
  useEffect(() => {
    if (slugFromHash()) setTimeout(toShowcase, 350);
    const sync = () => {
      const s = slugFromHash();
      if (!s) return;
      setFilter((f) => (f === 'all' || bySlug[s].cat === f ? f : 'all'));
      setSel(s);
      toShowcase();
    };
    addEventListener('hashchange', sync);
    return () => removeEventListener('hashchange', sync);
  }, []);

  const openArt = (list, i) =>
    setLightbox({ start: i, items: list.map((a) => ({ src: a.src, alt: `${tr(a.title)} · ${a.project}`, caption: `${tr(a.title)} · ${a.project} · ${tr(a.medium)}, ${tr(a.date)}` })) });

  const overlayOpen = !!exp || !!lightbox || searching;

  return (
    <PreviewProvider onOpen={openProject}>
      <Ambient />
      <a className="skip" href="#proyectos">Skip</a>
      <Header onSearch={() => setSearching(true)} />
      <main id="main">
        <Hero paused={overlayOpen} />

        <div className="rows">
          <Showcase slug={sel} filter={filter} onSelect={select} onFilter={onFilter} onOpen={openProject} onLightbox={(items, i) => setLightbox({ items, start: i })} />

          <CategoryHead id="arte" title={tr(ui.sections.art)} />
          <Row title={tr(ui.sections.paintings)} className="row--art">
            {art.map((a, i) => <ArtCard key={a.src} a={a} onOpen={() => openArt(art, i)} />)}
          </Row>

          <CategoryHead id="experiencia" title={tr(ui.sections.experience)} />
          <Row title={tr(ui.sections.watching)}>
            {experience.map((j) => <ExperienceCard key={j.id} j={j} onOpen={() => setExp(j)} />)}
          </Row>
          <Row title={tr(ui.sections.education)}>
            {education.map((e) => <EducationCard key={e.id} e={e} />)}
          </Row>

          <CategoryHead id="eventos" title={tr(ui.sections.events)} />
          <Events events={events} onOpenProject={openProject} onPhotos={(items, i) => setLightbox({ items, start: i })} />

          <CategoryHead id="acerca" title={tr(ui.sections.about)} />
          <About />

          <CategoryHead id="contacto" title={tr(ui.sections.contact)} />
          <Contact />

          <CategoryHead id="cv" title={tr(ui.sections.cv)} />
          <CvSection />
        </div>
      </main>
      <Footer />

      {exp && <ExperienceModal j={exp} onClose={() => setExp(null)} />}
      {searching && <Search onClose={() => setSearching(false)} onOpen={openProject} />}
      {lightbox && <Lightbox items={lightbox.items} start={lightbox.start} onClose={() => setLightbox(null)} />}
    </PreviewProvider>
  );
}
