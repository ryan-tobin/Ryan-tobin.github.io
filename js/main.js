import { projects, papers, experience, toolkit } from './data.js';
import { Specimen } from './specimen.js';
import { CELL_ANCHORS, helixPoint } from './shapes.js';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const pad = (n) => String(n).padStart(2, '0');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => window.innerWidth < 860;

const pointer = { x: -9999, y: -9999 };
window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
}, { passive: true });

/* =========================================================
   STAGES — what the specimen looks like in each section
   morph: 0 cell · 1 helix · 2 network · 3 signature
   ========================================================= */

const DESKTOP_STAGES = {
  hero:       { morph: 0, x: 2.1, y: 0,    scale: 0.95, opacity: 1,   spin: 0.12, focus: 0 },
  work:       { morph: 1, x: 3.0, y: 0,    scale: 0.9,  opacity: 1,   spin: 0.22, focus: 1 },
  about:      { morph: 2, x: 2.6, y: 0,    scale: 0.9,  opacity: 1,   spin: 0.08, focus: 0 },
  research:   { morph: 2, x: 0,   y: 0,    scale: 1.7,  opacity: 0.2, spin: 0.05, focus: 0 },
  experience: { morph: 2, x: 0,   y: 0,    scale: 1.7,  opacity: 0.2, spin: 0.05, focus: 0 },
  contact:    { morph: 3, x: 0,   y: 1.35, scale: 0.85, opacity: 1,   spin: 0,    focus: 0 },
};

const MOBILE_STAGES = {
  hero:       { morph: 0, x: 0, y: 1.7, scale: 0.5,  opacity: 0.9,  spin: 0.12, focus: 0 },
  work:       { morph: 1, x: 0, y: 0,   scale: 0.8,  opacity: 0.25, spin: 0.22, focus: 1 },
  about:      { morph: 2, x: 0, y: 0,   scale: 0.8,  opacity: 0.25, spin: 0.08, focus: 0 },
  research:   { morph: 2, x: 0, y: 0,   scale: 0.9,  opacity: 0.15, spin: 0.05, focus: 0 },
  experience: { morph: 2, x: 0, y: 0,   scale: 0.9,  opacity: 0.15, spin: 0.05, focus: 0 },
  contact:    { morph: 3, x: 0, y: 1.6, scale: 0.42, opacity: 1,    spin: 0,    focus: 0 },
};

/* =========================================================
   RENDER CONTENT
   ========================================================= */

function renderProjects() {
  $('[data-projects]').innerHTML = projects.map((p, i) => `
    <li class="project" data-reveal data-index="${i}" style="--d:${i * 0.05}s">
      <button class="project__row" type="button" aria-expanded="false" aria-controls="project-${i}">
        <span class="project__num mono">${pad(i + 1)}</span>
        <span class="project__name">${p.name}</span>
        <span class="project__kind mono">${p.kind}</span>
        <span class="project__icon" aria-hidden="true">+</span>
      </button>
      <div class="project__body" id="project-${i}" inert>
        <div class="project__inner">
          <div class="project__content">
            <p class="project__summary">${p.summary}</p>
            <dl class="project__facts">
              <div><dt class="mono">Problem</dt><dd>${p.problem}</dd></div>
              <div><dt class="mono">Build</dt><dd>${p.build}</dd></div>
              <div><dt class="mono">Outcome</dt><dd>${p.outcome}</dd></div>
            </dl>
            <ul class="tags">${p.stack.map((t) => `<li>${t}</li>`).join('')}</ul>
            ${p.links.length ? `<div class="project__links">
              ${p.links.map((l) => `<a class="link" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}
            </div>` : ''}
          </div>
        </div>
      </div>
    </li>`).join('');
}

function renderPapers() {
  $('[data-papers]').innerHTML = papers.map((p) => `
    <article class="paper" data-reveal>
      <div class="paper__badge mono">${p.firstAuthor ? 'First<br>Author' : 'Co-<br>Author'}</div>
      <div>
        <p class="paper__journal mono">${p.journal} · ${p.year}${p.preprint ? ' <span class="paper__tag">[Preprint]</span>' : ''}</p>
        <h3 class="paper__title">${p.title}</h3>
        <p class="paper__authors">${p.authors}</p>
      </div>
      <div class="paper__actions">
        <a class="btn" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${p.preprint ? 'Read preprint' : 'Read paper'} ↗</a>
        ${p.repo ? `<a class="btn" href="${p.repo}" target="_blank" rel="noopener">Repo ↗</a>` : ''}
      </div>
    </article>`).join('');
}

function renderExperience() {
  $('[data-experience]').innerHTML = experience.map((j) => `
    <li class="job" data-reveal>
      <span class="job__when mono">${j.when}</span>
      <h3 class="job__role">${j.role}<span class="job__org mono">${j.org}</span></h3>
      <p class="job__desc">${j.desc}</p>
    </li>`).join('');
}

function renderToolkit() {
  $('[data-toolkit]').innerHTML = Object.entries(toolkit).map(([group, items], i) => `
    <div class="toolkit__group" data-reveal style="--d:${i * 0.08}s">
      <h3 class="mono">${group}</h3>
      <ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>
    </div>`).join('');
}

/* =========================================================
   PROJECTS — accordion + which base pair is lit
   ========================================================= */

// Project i lives at this point along the helix (first project at the top)
const projectT = (i) => 0.9 - (0.8 * i) / Math.max(1, projects.length - 1);
let activeProject = -1;
let specimen = null;

function setActiveProject(i) {
  if (i === activeProject) return;
  activeProject = i;
  $$('.project').forEach((el, j) => el.classList.toggle('is-active', j === i));
  if (specimen) specimen.focusTarget = projectT(i);
  $('.callout__name').textContent = projects[i].name;
  $('.callout__kind').textContent = `Base pair ${pad(i + 1)}`;
}

function initProjects() {
  $$('.project').forEach((item, i) => {
    const button = $('.project__row', item);
    const body = $('.project__body', item);

    button.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
      body.inert = !open;
    });
    button.addEventListener('pointerenter', () => setActiveProject(i));
    button.addEventListener('focus', () => setActiveProject(i));
  });

  // While scrolling, light whichever project is in the middle of the screen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveProject(Number(entry.target.dataset.index));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  $$('.project').forEach((el) => observer.observe(el));

  setActiveProject(0);
}

/* =========================================================
   SCROLL -> SPECIMEN STAGE
   Each section's stage is fully reached when its top hits
   the "probe" line, blending in over the screen before it.
   ========================================================= */

const sections = $$('[data-stage]');

function lerpStage(a, b, t) {
  const out = {};
  for (const key in a) out[key] = a[key] + (b[key] - a[key]) * t;
  return out;
}

function currentStage() {
  const stages = isMobile() ? MOBILE_STAGES : DESKTOP_STAGES;
  const probe = window.innerHeight * 0.4;
  const span = window.innerHeight * 0.6;

  let state = stages[sections[0].dataset.stage];
  for (let i = 1; i < sections.length; i++) {
    const top = sections[i].getBoundingClientRect().top; // distance from viewport top
    const t = clamp((probe + span - top) / span);
    if (t <= 0) break;
    const eased = t * t * (3 - 2 * t);
    state = lerpStage(state, stages[sections[i].dataset.stage], eased);
  }
  return state;
}

/* =========================================================
   CALLOUTS — textbook leader lines pinned to the 3D form
   ========================================================= */

const SVG_NS = 'http://www.w3.org/2000/svg';
const callouts = $$('.callout').map((el) => {
  const g = document.createElementNS(SVG_NS, 'g');
  const line = document.createElementNS(SVG_NS, 'line');
  const dot = document.createElementNS(SVG_NS, 'circle');
  dot.setAttribute('r', '3.5');
  g.append(line, dot);
  $('.callouts').append(g);
  if (el.dataset.anchor === 'focus') g.classList.add('is-focus');
  return { el, g, line, dot, anchor: el.dataset.anchor, dx: Number(el.dataset.dx), dy: Number(el.dataset.dy) };
});
const screenPos = { x: 0, y: 0 };
const axisPos = { x: 0, y: 0 };

function updateCallouts() {
  const s = specimen.state;
  const heroWeight = clamp(1 - s.morph * 5) * clamp(s.opacity);
  const workWeight = s.focus * clamp(1 - Math.abs(s.morph - 1) * 5);

  for (const c of callouts) {
    const isFocus = c.anchor === 'focus';
    const weight = isFocus ? workWeight : heroWeight;
    c.el.style.opacity = weight;
    c.g.style.opacity = weight;
    if (weight < 0.01) continue;

    const local = isFocus ? helixPoint(specimen.focusT, 0) : CELL_ANCHORS[c.anchor];
    const { x, y } = specimen.project(local, screenPos);

    // The helix label hangs off the helix's centre line, which doesn't
    // move as it spins, so the label stays put while the line tracks
    let lx = x + c.dx;
    let ly = y + c.dy;
    if (isFocus) {
      const axis = specimen.project([0, local[1], 0], axisPos);
      lx = axis.x + c.dx;
      ly = axis.y + c.dy;
    }
    const w = c.el.offsetWidth;
    const h = c.el.offsetHeight;
    const left = c.dx >= 0 ? lx + 8 : lx - w - 8;
    c.el.style.transform = `translate3d(${left}px, ${ly - h / 2}px, 0)`;

    c.line.setAttribute('x1', x);
    c.line.setAttribute('y1', y);
    c.line.setAttribute('x2', lx);
    c.line.setAttribute('y2', ly);
    c.dot.setAttribute('cx', x);
    c.dot.setAttribute('cy', y);
  }
}

/* =========================================================
   NAV, CLOCK, REVEAL, EMAIL
   ========================================================= */

function initNav() {
  const nav = $('.nav');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > lastY && y > 400);
    lastY = y;
  }, { passive: true });

  const links = $$('.nav__links a');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((section) => observer.observe(section));
}

function initClock() {
  const el = $('.clock');
  const fmt = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York' });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 10_000);
}

function initReveal() {
  document.documentElement.classList.add('reveal-on');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach((el) => observer.observe(el));
}

function initEmail() {
  const button = $('.email');
  const hint = $('.email__hint', button);
  const email = button.dataset.email;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      hint.textContent = 'Copied — talk soon';
      setTimeout(() => { hint.textContent = 'Click to copy'; }, 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

/* =========================================================
   LOADER
   ========================================================= */

function runLoader(ready) {
  const count = $('.loader__count');
  let shown = 0;
  let done = false;
  ready.then(() => { done = true; });

  return new Promise((resolve) => {
    (function tick() {
      const ceiling = done ? 100 : 90;
      shown += (ceiling - shown) * (done ? 0.2 : 0.04);
      count.textContent = String(Math.round(shown)).padStart(3, '0');
      if (done && shown > 99.5) {
        count.textContent = '100';
        resolve();
        return;
      }
      requestAnimationFrame(tick);
    })();
  });
}

/* =========================================================
   BOOT
   ========================================================= */

async function boot() {
  renderProjects();
  renderPapers();
  renderExperience();
  renderToolkit();

  initNav();
  initClock();
  initReveal();
  initEmail();
  $('.year').textContent = new Date().getFullYear();

  let ready = document.fonts.ready;
  try {
    specimen = new Specimen($('.specimen'), { count: isMobile() ? 14000 : 34000 });
    if (reduceMotion) {
      specimen.timeScale = 0;
      specimen.ease = 60; // jump straight to each stage
    }
    ready = Promise.all([document.fonts.ready, specimen.init('images/signature.png')]);
  } catch (err) {
    console.warn('WebGL unavailable, showing the page without the specimen.', err);
    document.documentElement.classList.add('no-webgl');
    specimen = null;
  }

  initProjects();

  await runLoader(ready);
  document.body.classList.add('is-loaded');

  if (!specimen) return;

  window.addEventListener('resize', () => specimen.resize());

  let last = performance.now();
  (function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    specimen.setTarget(currentStage());
    specimen.update(dt, pointer);
    if (!isMobile()) updateCallouts();
    requestAnimationFrame(loop);
  })(last);
}

boot();