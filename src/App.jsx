import { useCallback, useEffect, useState } from 'react';
import { useLang } from './i18n.jsx';
import { art, bySlug, education, events, experience, projects } from './data.js';
import Header from './components/Header.jsx';
import Billboard from './components/Billboard.jsx';
import Row from './components/Row.jsx';
import { ArtCard, EducationCard, ExperienceCard, ProjectCard } from './components/Cards.jsx';
import { PreviewProvider } from './components/Preview.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import ExperienceModal from './components/ExperienceModal.jsx';
import Lightbox from './components/Lightbox.jsx';
import Search from './components/Search.jsx';
import { About, CategoryHead, Contact, CvSection, Events, Footer } from './components/Sections.jsx';

const ROUTE = /^#\/(?:proyecto|games)\/([\w-]+)/;
const slugFromHash = () => {
  const m = location.hash.match(ROUTE);
  return m && bySlug[m[1]] ? m[1] : null;
};

export default function App() {
  const { tr, ui } = useLang();
  const [slug, setSlug] = useState(slugFromHash);
  const [exp, setExp] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [searching, setSearching] = useState(false);

  /* hash routing for projects (shareable links) */
  useEffect(() => {
    const sync = () => setSlug(slugFromHash());
    addEventListener('popstate', sync);
    addEventListener('hashchange', sync);
    return () => {
      removeEventListener('popstate', sync);
      removeEventListener('hashchange', sync);
    };
  }, []);

  const openProject = useCallback((s) => {
    const url = `#/proyecto/${s}`;
    if (slugFromHash()) history.replaceState({ np: 1 }, '', url);
    else history.pushState({ np: 1 }, '', url);
    setSlug(s);
  }, []);
  const closeProject = useCallback(() => {
    if (history.state?.np) history.back();
    else {
      history.replaceState(null, '', location.pathname + location.search);
      setSlug(null);
    }
  }, []);

  const goat = projects.filter((p) => p.cat === 'goat');
  const jams = projects.filter((p) => p.cat === 'jam');
  const other = projects.filter((p) => p.cat === 'other');
  const openArt = (list, i) =>
    setLightbox({ start: i, items: list.map((a) => ({ src: a.src, alt: `${tr(a.title)} · ${a.project}`, caption: `${tr(a.title)} · ${a.project} · ${tr(a.medium)}, ${tr(a.date)}` })) });

  const overlayOpen = !!slug || !!exp || !!lightbox || searching;

  return (
    <PreviewProvider onOpen={openProject}>
      <a className="skip" href="#proyectos">Skip</a>
      <Header onSearch={() => setSearching(true)} />
      <main id="main">
        <Billboard onOpen={openProject} paused={overlayOpen} />

        <div className="rows">
          <CategoryHead id="proyectos" title={tr(ui.sections.projects)} />
          <Row title={tr(ui.sections.goat)}>
            {goat.map((p) => <ProjectCard key={p.slug} p={p} onOpen={openProject} />)}
          </Row>
          <Row title={tr(ui.sections.jams)}>
            {jams.map((p) => <ProjectCard key={p.slug} p={p} onOpen={openProject} />)}
          </Row>
          <Row title={tr(ui.sections.other)}>
            {other.map((p) => <ProjectCard key={p.slug} p={p} onOpen={openProject} />)}
          </Row>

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

      {slug && <ProjectModal slug={slug} onClose={closeProject} onNavigate={openProject} onLightbox={(items, i) => setLightbox({ items, start: i })} />}
      {exp && <ExperienceModal j={exp} onClose={() => setExp(null)} />}
      {searching && <Search onClose={() => setSearching(false)} onOpen={openProject} />}
      {lightbox && <Lightbox items={lightbox.items} start={lightbox.start} onClose={() => setLightbox(null)} />}
    </PreviewProvider>
  );
}
