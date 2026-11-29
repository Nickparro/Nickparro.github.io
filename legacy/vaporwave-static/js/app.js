import { person, projects, experience, education, art, skills } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const featured = projects.filter((p) => p.tier === 'featured');
const archive = projects.filter((p) => p.tier === 'archive');
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

/* ───────── helpers ───────── */
function daysUntil(iso) {
  const t = new Date(iso + 'T00:00:00');
  const n = new Date();
  n.setHours(0, 0, 0, 0);
  return Math.round((t - n) / 86400000);
}
function statusOf(p) {
  if (p.release) return daysUntil(p.release) < 0 ? 'Out now on Steam' : p.status;
  return p.status || '';
}
function launchLine() {
  const p = bySlug['its-not-a-bomb'];
  const d = daysUntil(p.release);
  if (d > 1) return `It’s Not a Bomb! launches Dec 4, in ${d} days.`;
  if (d === 1) return 'It’s Not a Bomb! launches tomorrow.';
  if (d === 0) return 'It’s Not a Bomb! launches today.';
  return 'It’s Not a Bomb! is out now.';
}
const titleMode = (p) => (p.logo ? 'logo' : p.logoText || !p.key ? 'text' : 'baked');
const playIcon = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';

/* ───────── static links ───────── */
$('#cvTop').href = person.cv;
$('#cvHero').href = person.cv;
const mail = $('#mailLink');
mail.href = `mailto:${person.email}`;
mail.textContent = person.email;
$('#inabCountdown').textContent = launchLine();
$('#contactLinks').innerHTML =
  `<li><a class="btn btn--primary" href="${esc(person.cv)}" target="_blank" rel="noopener">Download CV</a></li>` +
  person.links.map((l) => `<li><a class="btn btn--ghost" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('');

/* ───────── nav ───────── */
const nav = $('#nav');
const toggle = $('#navToggle');
const navLinks = $('#navLinks');
const onScrollNav = () => nav.classList.toggle('is-solid', scrollY > 40);
addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navLinks.classList.toggle('is-open', open);
  document.body.classList.toggle('is-locked', open);
});
navLinks.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    navLinks.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  }
});
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const id = en.target.id === 'archive' ? 'games' : en.target.id;
        $$('.nav__links a').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
['games', 'archive', 'experience', 'art', 'about', 'contact'].forEach((id) => spy.observe($('#' + id)));

/* ───────── hero parallax ───────── */
(() => {
  const hero = $('.hero');
  let tx = 0, ty = 0, cx = 0, cy = 0, visible = true, raf = 0;
  const tick = () => {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    hero.style.setProperty('--mx', cx.toFixed(3));
    hero.style.setProperty('--my', cy.toFixed(3));
    hero.style.setProperty('--sy', Math.min(scrollY, innerHeight).toFixed(1));
    raf = visible ? requestAnimationFrame(tick) : 0;
  };
  if (reduced) return;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(hero);
  raf = requestAnimationFrame(tick);
})();

/* ───────── showcase (Epic-style stage) ───────── */
const stage = $('#stage');
const showcase = $('#games');
const stageBg = $('#stageBg');
const stageContent = $('#stageContent');
const shelf = $('#shelf');

stageBg.innerHTML = featured
  .map((p, i) => `<img src="${esc(p.key)}" alt="" data-slug="${p.slug}" decoding="async" ${i ? 'loading="lazy"' : ''}>`)
  .join('');

shelf.innerHTML = featured
  .map(
    (p, i) => `<li><button class="tile" type="button" data-slug="${p.slug}" aria-pressed="false" style="--accent:${p.accent}">
      <span class="tile__media"><span class="tile__img"><img src="${esc(p.key)}" alt="" loading="lazy" decoding="async"></span><span class="tile__num" aria-hidden="true">${i + 1}</span></span>
      <span class="tile__name">${esc(p.title)}</span>
      <span class="tile__meta">${esc(p.genre)}</span>
    </button></li>`
  )
  .join('');

function stageHTML(p) {
  const mode = titleMode(p);
  const head =
    mode === 'logo'
      ? `<img class="stage__logo" src="${esc(p.logo)}" alt="${esc(p.title)}"><h2 class="sr-only">${esc(p.title)}</h2>`
      : mode === 'text'
        ? `<h2 class="stage__title">${esc(p.logoText || p.title)}</h2>`
        : `<h2 class="sr-only">${esc(p.title)}</h2>`;
  const store = (p.links || [])[0];
  return `${head}
    <p class="stage__studio">${esc(p.studio)} · <b>${esc(p.genre)}</b></p>
    <div class="chips"><span class="chip chip--status">${esc(statusOf(p))}</span><span class="chip">${esc(p.platform)}</span><span class="chip">${esc(p.year)}</span></div>
    <p class="stage__tagline">${esc(p.tagline)}</p>
    <div class="stage__actions">
      <a class="btn btn--primary" href="#/games/${p.slug}">Explore project</a>
      ${store ? `<a class="btn btn--ghost" href="${esc(store.href)}" target="_blank" rel="noopener">${esc(store.label)}</a>` : ''}
    </div>`;
}

let currentSlug = null;
function selectProject(slug, animate = true) {
  if (slug === currentSlug) return;
  const p = bySlug[slug];
  currentSlug = slug;
  showcase.style.setProperty('--accent', p.accent);
  $$('img', stageBg).forEach((im) => im.classList.toggle('is-active', im.dataset.slug === slug));
  $$('.tile', shelf).forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.slug === slug)));
  stageContent.classList.remove('is-swapping');
  stageContent.innerHTML = stageHTML(p);
  if (animate && !reduced) {
    void stageContent.offsetWidth;
    stageContent.classList.add('is-swapping');
  }
}
shelf.addEventListener('click', (e) => {
  const t = e.target.closest('.tile');
  if (t) selectProject(t.dataset.slug);
});
shelf.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const tiles = $$('.tile', shelf);
  const i = tiles.indexOf(document.activeElement);
  if (i < 0) return;
  const n = tiles[(i + (e.key === 'ArrowRight' ? 1 : -1) + tiles.length) % tiles.length];
  n.focus();
  selectProject(n.dataset.slug);
  e.preventDefault();
});
selectProject(featured[0].slug, false);

/* ───────── archive ───────── */
$('#archiveGrid').innerHTML = archive
  .map((p, i) => {
    const img = p.key
      ? `<img src="${esc(p.key)}" alt="" loading="lazy" decoding="async">`
      : `<span class="card__ph" aria-hidden="true">${esc(p.title)}</span>`;
    return `<li class="reveal" style="--accent:${p.accent};transition-delay:${(i % 3) * 70}ms">
      <a class="card" href="#/games/${p.slug}">
        <span class="card__img">${img}</span>
        <span class="card__body"><span class="card__title">${esc(p.title)}</span>
        <span class="card__meta"><span>${esc(p.genre)}</span><span>${esc(p.year)}</span></span></span>
      </a></li>`;
  })
  .join('');

/* ───────── experience ───────── */
$('#timeline').innerHTML = experience
  .map(
    (j) => `<li class="job reveal">
      <p class="job__when">${esc(j.period)}</p>
      <div><h3 class="job__role">${esc(j.role)}</h3>
      <p class="job__org"><b>${esc(j.org)}</b> · ${esc(j.place)}</p>
      <ul class="job__points">${j.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </li>`
  )
  .join('');
$('#edu').innerHTML = education
  .map((e) => `<div class="edu__item reveal"><small>${esc(e.period)}</small><h3>${esc(e.title)}</h3><p>${esc(e.org)} · ${esc(e.note)}</p></div>`)
  .join('');

/* ───────── art + lightbox ───────── */
const lightbox = $('#lightbox');
const lightboxImg = $('#lightboxImg');
function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.showModal();
}
$('#lightboxClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });

$('#artGrid').innerHTML = art
  .map(
    (a, i) => `<li class="art__item reveal" style="transition-delay:${(i % 3) * 70}ms">
      <button class="art__btn" type="button" data-src="${esc(a.src)}" data-alt="${esc(a.title + ' · ' + a.project)}">
        <img src="${esc(a.src)}" alt="${esc(a.title)} for ${esc(a.project)}" width="${a.w}" height="${a.h}" loading="lazy" decoding="async">
        <span class="art__tag">${esc(a.project)} · ${esc(a.title)}</span>
      </button></li>`
  )
  .join('');
$('#artGrid').addEventListener('click', (e) => {
  const b = e.target.closest('.art__btn');
  if (b) openLightbox(b.dataset.src, b.dataset.alt);
});

/* ───────── skills ───────── */
$('#skills').innerHTML = skills
  .map((g) => `<div class="reveal"><h3>${esc(g.group)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`)
  .join('');

/* ───────── project detail overlay ───────── */
const proj = $('#proj');
const projScroll = $('#projScroll');
let lastFocus = null;
let openSlug = null;
const inertTargets = () => [$('#main'), $('#nav'), $('.footer'), $('.skip')];

function wheelHTML(s) {
  const N = 30, cx = 100, cy = 100, R = 94, r = 40, green = 7;
  const pt = (rad, a) => [cx + rad * Math.cos((a * Math.PI) / 180), cy + rad * Math.sin((a * Math.PI) / 180)];
  let paths = '';
  for (let i = 0; i < N; i++) {
    const a0 = -90 + (i * 360) / N, a1 = a0 + 360 / N;
    const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
    const fill = i === green ? '#1fb55f' : i % 2 ? '#14181a' : '#d6373b';
    paths += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}A${r} ${r} 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)}Z" fill="${fill}" stroke="#f9d62e" stroke-opacity=".8" stroke-width="1"/>`;
  }
  const row = (name, color, n, pay) => `<li><i style="background:${color}"></i>${name} · ${n} slots<b>${pay}</b></li>`;
  return `<div class="panel"><h3>${esc(s.title)}</h3><div class="wheel">
    <svg viewBox="0 0 200 200" role="img" aria-label="Roulette with 15 red, 14 black and 1 green slot"><circle cx="100" cy="100" r="99" fill="#0a1f16" stroke="#f9d62e" stroke-width="2"/>${paths}<circle cx="100" cy="100" r="${r}" fill="#0d281c" stroke="#f9d62e" stroke-width="2"/><circle cx="100" cy="100" r="12" fill="#f9d62e"/></svg>
    <ul>${row('Red', '#d6373b', s.slots.red, s.pays.red)}${row('Black', '#2a2f33', s.slots.black, s.pays.black)}${row('Green', '#1fb55f', s.slots.green, s.pays.green)}</ul>
    <div><small>Quota ladder</small><div class="quotas">${s.quotas.map((q) => `<span>${esc(q)}</span>`).join('')}<span>…</span></div></div>
  </div></div>`;
}
function systemsHTML(s) {
  if (!s) return '';
  if (s.type === 'chips') return `<div class="panel"><h3>${esc(s.title)}</h3><ul class="sys-chips">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`;
  if (s.type === 'ladder') {
    const max = Math.max(...s.items.map((i) => i[1]));
    return `<div class="panel"><h3>${esc(s.title)}</h3><div class="ladder">${s.items
      .map(([n, v], k) => `<div class="ladder__row"><span>${esc(n)}</span><span class="ladder__bar"><i style="--w:${Math.max(4, (v / max) * 100).toFixed(1)}%;--k:${k}"></i></span></div>`)
      .join('')}</div><small>Reach of each tool, from ${s.items[0][1]} to ${max} ${esc(s.unit)}</small></div>`;
  }
  if (s.type === 'wheel') return wheelHTML(s);
  return '';
}

function projectHTML(p, next) {
  const mode = titleMode(p);
  const head =
    mode === 'logo'
      ? `<img class="stage__logo" src="${esc(p.logo)}" alt=""><h1 class="sr-only" id="projTitle">${esc(p.title)}</h1>`
      : mode === 'text'
        ? `<h1 class="stage__title" id="projTitle">${esc(p.logoText || p.title)}</h1>`
        : `<h1 class="sr-only" id="projTitle">${esc(p.title)}</h1>`;
  const bg = p.key ? `<img src="${esc(p.key)}" alt="" decoding="async">` : '<div class="phero__ph"></div>';
  const links = (p.links || []).map((l, i) => `<a class="btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
  const soon = (p.links || []).length ? '' : '<span class="chip">Store page coming soon</span>';
  const facts = Object.entries(p.facts || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

  let media = '';
  if (p.video) {
    media = `<button class="video" type="button" data-yt="${esc(p.video)}" aria-label="Play trailer of ${esc(p.title)}">${p.key ? `<img src="${esc(p.key)}" alt="" loading="lazy">` : ''}<span class="video__play"><span>${playIcon}</span></span></button>`;
  } else if (p.tier === 'featured') {
    media = `<div class="video video--soon">${p.key ? `<img src="${esc(p.key)}" alt="" loading="lazy">` : ''}<span class="video__play"><span>Trailer coming soon</span></span></div>`;
  }
  if ((p.gallery || []).length) {
    media += `<div class="gallery">${p.gallery.map((g, i) => `<button type="button" data-src="${esc(g)}" data-alt="${esc(p.title)} screenshot ${i + 1}"><img src="${esc(g)}" alt="${esc(p.title)} screenshot ${i + 1}" loading="lazy" decoding="async"></button>`).join('')}</div>`;
  }

  return `<article style="--accent:${p.accent}">
    <header class="phero">
      <div class="phero__bg" aria-hidden="true">${bg}</div>
      <div class="wrap"><div class="phero__inner">
        ${head}
        <p class="stage__studio">${esc(p.studio)} · <b>${esc(p.genre)}</b></p>
        <div class="chips"><span class="chip chip--status">${esc(statusOf(p))}</span><span class="chip">${esc(p.platform)}</span><span class="chip">${esc(p.year)}</span>${soon}</div>
        <p class="stage__tagline">${esc(p.tagline)}</p>
        <div class="stage__actions">${links}</div>
      </div></div>
    </header>
    <div class="wrap pbody">
      <div class="pmain">
        <section class="pblock"><h2>About the game</h2><p>${esc(p.summary)}</p></section>
        <section class="pblock"><h2>What I built</h2><ul>${p.built.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></section>
        ${media ? `<section class="pblock"><h2>Media</h2>${media}</section>` : ''}
      </div>
      <aside class="aside" aria-label="Project details">
        <div class="panel"><h3>At a glance</h3><dl class="facts">${facts}</dl></div>
        ${systemsHTML(p.systems)}
      </aside>
    </div>
    <a class="pnext" href="#/games/${next.slug}"><div class="wrap"><small>Next project</small><strong>${esc(next.title)}</strong></div></a>
  </article>`;
}

function neighbors(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  return { prev: projects[(i - 1 + projects.length) % projects.length], next: projects[(i + 1) % projects.length] };
}

function openProject(slug) {
  const p = bySlug[slug];
  const { prev, next } = neighbors(slug);
  const wasOpen = !proj.hidden;
  if (!wasOpen) lastFocus = document.activeElement;
  projScroll.innerHTML = projectHTML(p, next);
  $('#projPrev').dataset.slug = prev.slug;
  $('#projNext').dataset.slug = next.slug;
  $('#projPrev').setAttribute('aria-label', `Previous project: ${prev.title}`);
  $('#projNext').setAttribute('aria-label', `Next project: ${next.title}`);
  projScroll.scrollTop = 0;
  document.title = `${p.title} · Nick Parro`;
  openSlug = slug;
  if (!wasOpen) {
    proj.hidden = false;
    proj.classList.remove('is-in');
    void proj.offsetWidth;
    if (!reduced) proj.classList.add('is-in');
    document.body.classList.add('is-locked');
    inertTargets().forEach((n) => n && (n.inert = true));
    proj.focus({ preventScroll: true });
  }
}
function closeProject() {
  if (proj.hidden) return;
  proj.hidden = true;
  document.body.classList.remove('is-locked');
  inertTargets().forEach((n) => n && (n.inert = false));
  document.title = 'Nick Parro · Game Developer';
  openSlug = null;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}
function route() {
  const m = location.hash.match(/^#\/games\/([\w-]+)/);
  if (m && bySlug[m[1]]) openProject(m[1]);
  else closeProject();
}
addEventListener('hashchange', route);
route();

$('#projClose').addEventListener('click', () => {
  history.replaceState(null, '', location.pathname + location.search + '#games');
  route();
  $('#games').scrollIntoView({ behavior: 'auto' });
});
['#projPrev', '#projNext'].forEach((sel) =>
  $(sel).addEventListener('click', (e) => { location.hash = `#/games/${e.currentTarget.dataset.slug}`; })
);
addEventListener('keydown', (e) => {
  if (proj.hidden || lightbox.open) return;
  if (e.key === 'Escape') $('#projClose').click();
  else if (e.key === 'ArrowRight' && !e.target.closest?.('input,textarea')) $('#projNext').click();
  else if (e.key === 'ArrowLeft' && !e.target.closest?.('input,textarea')) $('#projPrev').click();
});
projScroll.addEventListener('click', (e) => {
  const v = e.target.closest('.video[data-yt]');
  if (v) {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0`;
    f.title = 'Trailer';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    const box = document.createElement('div');
    box.className = 'video';
    box.appendChild(f);
    v.replaceWith(box);
    return;
  }
  const g = e.target.closest('.gallery button');
  if (g) openLightbox(g.dataset.src, g.dataset.alt);
});

/* ───────── scroll reveal ───────── */
$$('.section__head, .contact > .wrap > *').forEach((n) => n.classList.add('reveal'));
if (reduced || !('IntersectionObserver' in window)) {
  $$('.reveal').forEach((n) => n.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal').forEach((n) => io.observe(n));
}
