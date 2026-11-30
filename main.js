/* Talentbridge — Sample 4 · brand-true, GSAP-driven, BlueYard centerpiece */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const gsap = window.gsap, ST = window.ScrollTrigger;
gsap.registerPlugin(ST);

/* ===================== DATA (talentbridge.co) ===================== */
const COMPANIES = [
  { id: 'biltflow', name: 'Biltflow', cat: 'Construction Intelligence', logo: 'assets/biltflow.svg', tint: 'var(--t-sand)',
    desc: 'The AI operating system for construction — BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow, from site discovery to project closeout.',
    site: 'https://biltflow.com/', page: 'https://www.talentbridge.co/portfolio/biltflow', meta: ['BiltFlow OS™', 'Agentic workflow', 'Site discovery → closeout'] },
  { id: 'replaice', name: 'Replaice Technologies', cat: 'Technology and Engineering', logo: 'assets/replaice.png', tint: 'var(--t-sky)',
    desc: 'Autonomous AI Agents for enterprise growth — agentic CRM/ERP/HRMS/DMS systems, enterprise RAG (eRAG), AI Agent Workspace, LLM gateway.',
    site: 'https://replaice.ai/', page: 'https://www.talentbridge.co/portfolio/replaice-technologies', meta: ['Agentic CRM/ERP/HRMS/DMS', 'eRAG', 'AI Agent Workspace', 'LLM gateway'] },
  { id: 'huntjobs', name: 'HuntJobs', cat: 'AI · Talent Marketplace', logo: 'assets/huntjobs.webp', tint: 'var(--t-lav)',
    desc: 'Your next opportunity, delivered in a heartbeat. An AI-powered jobs marketplace matching professionals with employers globally. Mobile apps available on the App Store and Google Play; used by candidates hired at major global companies.',
    site: 'https://huntjobs.ai/', page: 'https://www.talentbridge.co/portfolio/huntjobs', meta: ['App Store', 'Google Play'] },
  { id: 'skyforge', name: 'Skyforge', full: 'Skyforge Humanoids and Robotics', cat: 'Humanoids · Robotics', logo: null, wordmark: 'SKYFORGE', tint: 'var(--t-gold)',
    desc: 'Humanoids for industry. Skyforge builds humanoid robotics and operational intelligence for industrial environments, operating from Singapore, Bangalore and San Francisco — orchestrated and governed from Singapore.',
    site: null, page: 'https://www.talentbridge.co/portfolio/skyforge', meta: ['Singapore', 'Bangalore', 'San Francisco'] },
  { id: 'tribe', name: 'Tribe', cat: 'Property and Lifestyle Technology', logo: 'assets/tribe.svg', tint: 'var(--t-sage)',
    desc: 'The AI-powered operating and lifestyle platform for modern rental communities - connecting leasing, residents, property teams and neighbourhood services through one intelligent experience.',
    site: null, page: 'https://www.talentbridge.co/portfolio/tribe', meta: ['Rental communities', 'Leasing · residents · services'] }
];
const CITIES = [
  { name: 'Singapore', tag: 'Group HQ', tz: 'Asia/Singapore', ll: [1.35, 103.82] },
  { name: 'Sydney', tag: 'Australia', tz: 'Australia/Sydney', ll: [-33.87, 151.21] },
  { name: 'Bangalore', tag: 'India', tz: 'Asia/Kolkata', ll: [12.97, 77.59] },
  { name: 'San Francisco', tag: 'USA', tz: 'America/Los_Angeles', ll: [37.77, -122.42] },
  { name: 'London', tag: 'UK', tz: 'Europe/London', ll: [51.5, -0.12] }
];
const REGIONS = [
  { name: 'APAC', text: 'Group HQ in Singapore, scaling autonomous intelligence across South East Asia, India and Australia.', cities: [0, 1, 2], box: [60, 180, -50, 50] },
  { name: 'MENA', text: 'Enterprise AI deployments and strategic partnerships across the Gulf region.', cities: [], box: [25, 65, 10, 42] },
  { name: 'UK/Europe', text: 'Capital integration and enterprise operating infrastructure for European markets.', cities: [4], box: [-12, 40, 35, 72] },
  { name: 'North America', text: 'Deep-tech integration and scaling autonomous products across the Americas.', cities: [3], box: [-170, -50, 10, 75] }
];
const TICKER = [
  'Singapore’s Global Technology Holding Group', '120+ team worldwide · 39+ patents filed · 4 operating regions',
  'Biltflow — BiltFlow OS™ for construction', 'Replaice — enterprise RAG, AI Agent Workspace, LLM gateway',
  'HuntJobs — on the App Store and Google Play', 'Skyforge — humanoids for industry',
  'Tribe — operating platform for rental communities', 'Insight — Enterprise AI and Institutional Governance'
];

const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2200); };
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent?.appendChild(e); return e; };

/* ===================== SMOOTH SCROLL ===================== */
let lenis = null;
if (!reduce && window.Lenis && fine) {
  lenis = new window.Lenis({ lerp: 0.09 });
  lenis.on('scroll', ST.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const scrollToEl = (el, off = 0) => lenis ? lenis.scrollTo(el, { offset: off, duration: 1.6 }) : (typeof el === 'number' ? scrollTo({ top: el, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' }));
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const t = document.querySelector(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); setMenu(false); scrollToEl(t);
});

/* ===================== HEADER / MENU / COUNTER / TICKER ===================== */
const chapters = $$('main section[data-chapter]');
$('#cTot').textContent = String(chapters.length).padStart(2, '0');
$('#menuList').innerHTML = chapters.map((s, i) => `<li><a href="#${s.id}"><span class="mono">${String(i + 1).padStart(2, '0')}</span>${s.dataset.chapter}<i>→</i></a></li>`).join('');
const menu = $('#menu'), menuBtn = $('#menuBtn');
function setMenu(open) {
  if (open === !menu.hidden) return;
  menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open);
  if (open) { gsap.fromTo(menu, { opacity: 0, y: -10, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .5, ease: 'expo.out', transformOrigin: 'top right' });
    gsap.fromTo('#menuList li', { opacity: 0, x: 20 }, { opacity: 1, x: 0, stagger: .04, duration: .6, ease: 'expo.out' }); $('#menuX').focus(); }
}
menuBtn.onclick = () => setMenu(menu.hidden);
$('#menuX').onclick = () => setMenu(false);
document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
let curCh = 0;
$('#cUp').onclick = () => scrollToEl(chapters[Math.max(0, curCh - 1)]);
$('#cDn').onclick = () => scrollToEl(chapters[Math.min(chapters.length - 1, curCh + 1)]);
$('#tickerRun').innerHTML = [...TICKER, ...TICKER].map(t => `<span>${t}</span>`).join('');
$('#tickerX').onclick = () => $('#ticker').classList.add('off');

let lastY = 0;
function onScrollUI() {
  const y = scrollY;
  $('#progress').style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  // header theme from what is underneath
  const under = document.elementsFromPoint(innerWidth / 2, 40).find(el => el.closest?.('[data-theme]') && !el.closest('.top'));
  const theme = under?.closest('[data-theme]')?.dataset.theme;
  document.body.classList.toggle('dark-top', theme === 'dark');
  document.body.classList.toggle('in-hero', y < innerHeight * 0.5);
  // hide on scroll down, show on up
  $('#top').classList.toggle('hide', y > lastY + 4 && y > 300 && menu.hidden);
  if (y < lastY - 4 || y < 300) $('#top').classList.remove('hide');
  lastY = y;
  // chapter
  let ci = 0; chapters.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * .5) ci = i; });
  if (ci !== curCh || !$('#cNum').dataset.ok) {
    curCh = ci; $('#cNum').dataset.ok = 1;
    gsap.fromTo('#cNum', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'expo.out' });
    $('#cNum').textContent = String(ci + 1).padStart(2, '0');
    $$('#menuList a').forEach((a, i) => a.classList.toggle('on', i === ci));
    $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + chapters[ci].id));
  }
}
addEventListener('scroll', onScrollUI, { passive: true });

/* ===================== CURSOR ===================== */
const cur = $('#cursor');
if (fine) {
  document.body.classList.add('has-cursor');
  const qx = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
  addEventListener('pointermove', e => {
    qx(e.clientX); qy(e.clientY);
    const t = e.target;
    cur.classList.toggle('drag', !!t.closest?.('.carousel'));
    cur.classList.toggle('big', !t.closest?.('.carousel') && !!t.closest?.('a, button, label, input, textarea, .agent'));
  });
}

/* ===================== LOADER + INTRO ===================== */
function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.hero-h .ln > span', { y: 0, yPercent: 0, duration: 1.6, stagger: .12 }, 0)
    .fromTo('.eyebrow i', { scaleX: 0 }, { scaleX: 1, duration: 1.2 }, .2)
    .fromTo(['.eyebrow', '.hero-row'], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, stagger: .15 }, .4)
    .fromTo('#heroStats', { yPercent: 100 }, { yPercent: 0, duration: 1.2 }, .5)
    .add(() => $$('#heroStats b').forEach(countUp), .7)
    .add(() => showFloaters(), .6);
}
function countUp(el) {
  const to = +el.dataset.count, suf = el.dataset.suf || '', o = { v: 0 };
  gsap.to(o, { v: to, duration: 2, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } });
}
function boot() {
  const lp = { v: 0 };
  const tl = gsap.timeline();
  tl.to('.draw-mark path', { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .2 }, 0)
    .to('.draw-mark .orbit', { strokeDashoffset: 0, duration: 1.8, ease: 'power3.inOut' }, .1)
    .to('.draw-mark .orbit-dot', { rotation: 360, duration: 1.8, ease: 'power3.inOut', svgOrigin: '226 297' }, .1)
    .to('.draw-mark path', { fill: '#000', duration: .5 }, 1.5)
    .from('.loader-word > *', { yPercent: 120, duration: .9, stagger: .1, ease: 'expo.out' }, 1.1)
    .to(lp, { v: 100, duration: 2.1, ease: 'power2.inOut', onUpdate: () => { $('#lpct').textContent = String(Math.round(lp.v)).padStart(3, '0'); } }, 0);
  const ready = Promise.all([
    document.fonts.ready,
    new Promise(r => { const v = $('#heroVideo'); if (v.readyState >= 3) r(); else { v.addEventListener('canplay', r, { once: true }); setTimeout(r, 3000); } })
  ]);
  Promise.all([ready, new Promise(r => tl.eventCallback('onComplete', r))]).then(() => {
    gsap.to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut', onComplete: () => $('#loader').remove() });
    gsap.to('.loader-mark, .loader-word', { y: -60, opacity: 0, duration: .7, ease: 'power3.in' });
    document.body.classList.remove('loading');
    lenis?.start();
    gsap.delayedCall(.45, intro);
    ST.refresh(); onScrollUI();
  });
}

/* ===================== HERO SCROLL (video → framed card) ===================== */
gsap.set('#loader', { clipPath: 'inset(0 0 0% 0)' });
gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .6 } })
  .to('#heroMedia', { clipPath: 'inset(14% 7% 22% 7%)', ease: 'none' }, 0)
  .to('#heroVideo', { scale: 1, ease: 'none' }, 0)
  .to('#heroCopy', { yPercent: -40, opacity: 0, ease: 'none', duration: .45 }, 0)
  .to('#heroStats', { yPercent: 100, opacity: 0, ease: 'none', duration: .3 }, 0)
  .fromTo('#heroAfter', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'none', duration: .4 }, .55);
const sgFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

/* ===================== GENERIC REVEALS ===================== */
ST.batch('.up', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, stagger: .1, ease: 'expo.out' }) });
$$('.h2').forEach(h => {
  h.innerHTML = h.innerHTML.split(/(<span class="soft">|<\/span>)/).map(part => part.startsWith('<') ? part : part.split(/(\s+)/).map(w => w.trim() ? `<span class="hw" style="display:inline-block;overflow:hidden;vertical-align:top"><span style="display:inline-block">${w}</span></span>` : w).join('')).join('');
  gsap.from($$('.hw > span', h), { yPercent: 105, duration: 1.2, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
});

/* ===================== HOUSE: word sweep ===================== */
{ const el = $('#sweep'); el.innerHTML = el.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const ws = $$('.w', el);
  ST.create({ trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: s => { const n = Math.round(s.progress * ws.length); ws.forEach((w, i) => w.style.color = i < n ? '#000' : ''); } }); }

/* ===================== THE HEART: orbital system ===================== */
const AGENTS = [
  { label: 'Biltflow', id: 'biltflow', ring: 0, ph: 0.2, sp: 0.16 },
  { label: 'Replaice', id: 'replaice', ring: 1, ph: 2.1, sp: 0.12 },
  { label: 'HuntJobs', id: 'huntjobs', ring: 2, ph: 4.0, sp: 0.1 },
  { label: 'Skyforge', id: 'skyforge', ring: 1, ph: 5.2, sp: 0.12 },
  { label: 'Group HQ', id: 'hq', ring: 0, ph: 3.4, sp: 0.16 }
];
const RINGS = [{ rx: 160, ry: 70, rot: -20 }, { rx: 230, ry: 110, rot: 25 }, { rx: 270, ry: 160, rot: -60 }];
const orb = $('#orbits');
const ringEls = RINGS.map(r => sv('ellipse', { cx: 0, cy: 0, rx: r.rx, ry: r.ry, transform: `rotate(${r.rot})`, class: 'ring' }, orb));
sv('circle', { r: 92, fill: 'none', stroke: 'rgba(255,255,255,.12)' }, orb);
const beams = AGENTS.map(() => sv('line', { class: 'beam', x1: 0, y1: 0, x2: 0, y2: 0 }, orb));
const coreUse = sv('use', { href: '#hgMark', x: -60, y: -56, width: 120, height: 113, fill: 'url(#hgGradW)' }, orb);
const glints = RINGS.map(() => sv('circle', { r: 3, class: 'glint' }, orb));
const agentEls = AGENTS.map(a => {
  const g = sv('g', { class: 'agent', tabindex: 0, role: 'button', 'aria-label': a.label }, orb);
  const w = a.label.length * 8.2 + 26;
  sv('rect', { x: -w / 2, y: -14, width: w, height: 28 }, g);
  const t = sv('text', { x: 0, y: 4, 'text-anchor': 'middle' }, g); t.textContent = a.label;
  g.addEventListener('pointerenter', () => { ringEls[a.ring].classList.add('hot'); const c = COMPANIES.find(c => c.id === a.id); $('#orbitTip').textContent = c ? `${a.label} — ${c.cat}` : 'Group HQ — Singapore'; });
  g.addEventListener('pointerleave', () => { ringEls[a.ring].classList.remove('hot'); $('#orbitTip').textContent = 'Hover an agent'; });
  const act = () => { const i = COMPANIES.findIndex(c => c.id === a.id); if (i >= 0) openDetail(i, g.getBoundingClientRect()); else scrollToEl($('#regions')); };
  g.addEventListener('click', act); g.addEventListener('keydown', e => { if (e.key === 'Enter') act(); });
  return g;
});
const ellPt = (r, t) => { const x = r.rx * Math.cos(t), y = r.ry * Math.sin(t), a = r.rot * Math.PI / 180; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
let orbitT = 0, heartVisible = false;
ST.create({ trigger: '.heart', start: 'top bottom', end: 'bottom top', onToggle: s => heartVisible = s.isActive });
gsap.ticker.add((t, dt) => {
  if (!heartVisible) return;
  orbitT += (reduce ? 0 : dt / 1000);
  AGENTS.forEach((a, i) => { const [x, y] = ellPt(RINGS[a.ring], a.ph + orbitT * a.sp * 2); agentEls[i].setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); beams[i].setAttribute('x2', x.toFixed(1)); beams[i].setAttribute('y2', y.toFixed(1)); });
  RINGS.forEach((r, i) => { const [x, y] = ellPt(r, -orbitT * (0.7 + i * 0.25)); glints[i].setAttribute('cx', x); glints[i].setAttribute('cy', y); });
  coreUse.setAttribute('transform', `scale(${1 + Math.sin(orbitT * 2) * 0.02})`);
});
gsap.from(ringEls, { attr: { rx: 0, ry: 0 }, duration: 2, stagger: .2, ease: 'expo.out', scrollTrigger: { trigger: '.heart', start: 'top 70%', once: true } });
let tasks = 140283, msgs = 892105;
setInterval(() => {
  if (document.hidden) return;
  tasks += 1 + (Math.random() * 3 | 0); msgs += 3 + (Math.random() * 11 | 0);
  $('#tasks').textContent = tasks.toLocaleString('en-US'); $('#msgs').textContent = msgs.toLocaleString('en-US');
  const g = agentEls[Math.random() * 5 | 0]; g.classList.add('ping'); setTimeout(() => g.classList.remove('ping'), 350);
  $('#sgt').textContent = sgFmt.format(new Date());
}, 1000);

/* ===================== PORTFOLIO: infinite drag carousel ===================== */
const track = $('#track'), carousel = $('#carousel');
const logoHTML = c => c.logo ? `<img src="${c.logo}" alt="${c.name} logo" draggable="false">` : `<span class="wm">${c.wordmark}</span>`;
const SETS = 3, cards = [];
for (let s = 0; s < SETS; s++) COMPANIES.forEach((c, i) => {
  const el = document.createElement('article');
  el.className = 'card'; el.style.background = c.tint; el.dataset.i = i;
  el.innerHTML = `<div class="c-top"><span class="mono">${c.cat}</span><span class="c-n">0${i + 1}</span></div>
    <div class="c-logo">${logoHTML(c)}</div>
    <div><h3>${c.name}</h3><p>${c.desc}</p><div class="c-more"><span class="mono">Open case</span><i>↗</i></div></div>`;
  track.appendChild(el); cards.push(el);
});
let cardW = 400, gap = 28, step = cardW + gap, offset = 0, vel = 0, dragging = false, startX = 0, lastX = 0, moved = 0, autoV = -0.35, tween = null;
function measure() { cardW = cards[0].offsetWidth; gap = innerWidth < 900 ? 18 : 28; step = cardW + gap; }
function layoutCards() {
  const total = step * cards.length, mid = innerWidth / 2;
  cards.forEach((el, k) => {
    let x = ((k * step + offset) % total + total) % total - step * 2;
    const d = (x + cardW / 2 - mid) / innerWidth;
    const arc = innerWidth < 760 ? 40 : 260, y = d * d * arc, r = d * (innerWidth < 760 ? 3 : 9) + clamp(vel * 0.25, -8, 8);
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg)`;
    el.style.zIndex = String(100 - Math.round(Math.abs(d) * 50));
  });
}
measure(); addEventListener('resize', () => { measure(); layoutCards(); });
gsap.ticker.add(() => {
  if (!dragging && !tween) { offset += vel; vel *= 0.94; if (Math.abs(vel) < 0.05 && !reduce) offset += autoV; }
  layoutCards();
});
carousel.addEventListener('pointerdown', e => { dragging = true; startX = lastX = e.clientX; moved = 0; vel = 0; tween?.kill(); tween = null; carousel.setPointerCapture(e.pointerId); });
carousel.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; offset += dx; vel = dx; moved += Math.abs(dx); });
const endDrag = e => {
  if (!dragging) return; dragging = false;
  if (moved < 6) { const el = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList?.contains('card')); if (el) openDetail(+el.dataset.i, el.getBoundingClientRect(), el); }
};
carousel.addEventListener('pointerup', endDrag); carousel.addEventListener('pointercancel', () => dragging = false);
const nudge = dir => { tween?.kill(); const o = { v: offset }; tween = gsap.to(o, { v: offset + dir * step, duration: .9, ease: 'expo.out', onUpdate: () => offset = o.v, onComplete: () => tween = null }); };
$('#pfPrev').onclick = () => nudge(1); $('#pfNext').onclick = () => nudge(-1);
carousel.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') nudge(1); if (e.key === 'ArrowRight') nudge(-1); if (e.key === 'Enter') { const c = cards.reduce((b, el) => { const r = el.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - innerWidth / 2); return d < b.d ? { el, d } : b; }, { d: 1e9 }).el; openDetail(+c.dataset.i, c.getBoundingClientRect(), c); } });
carousel.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); offset -= e.deltaX; vel = -e.deltaX * 0.2; } }, { passive: false });

/* ===================== DETAIL (FLIP expand from card) ===================== */
const detail = $('#detail'), dBg = $('#detailBg'), dIn = $('#detailIn');
let dIdx = 0, srcRect = null, lastFocus = null;
function fillDetail() {
  const c = COMPANIES[dIdx];
  $('#dCat').textContent = c.cat; $('#dName').textContent = c.full || c.name; $('#dDesc').textContent = c.desc;
  $('#dLogo').innerHTML = logoHTML(c);
  $('#dMeta').innerHTML = c.meta.map(m => `<li>${m}</li>`).join('') + '<li>Governed from Singapore</li>';
  $('#dLinks').innerHTML = (c.site ? `<a class="solid" href="${c.site}" target="_blank" rel="noopener">Visit website ↗</a>` : '') + `<a href="${c.page}" target="_blank" rel="noopener">Portfolio page ↗</a>`;
  $('#dIdx').textContent = `0${dIdx + 1} / 0${COMPANIES.length}`;
  dBg.style.background = c.tint;
}
function openDetail(i, rect) {
  dIdx = i; fillDetail(); srcRect = rect; lastFocus = document.activeElement;
  detail.classList.add('open'); detail.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked'); lenis?.stop();
  gsap.set(dBg, { x: rect.left, y: rect.top, width: rect.width, height: rect.height });
  gsap.timeline()
    .to(dBg, { x: 0, y: 0, width: innerWidth, height: innerHeight, duration: .9, ease: 'expo.inOut' })
    .fromTo(dIn, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .8, ease: 'expo.out' }, .55)
    .from('#dName', { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out' }, .6)
    .add(() => $('#detailX').focus());
}
function closeDetail() {
  const r = srcRect || { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  gsap.timeline({ onComplete: () => { detail.classList.remove('open'); detail.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); lenis?.start(); lastFocus?.focus?.(); } })
    .to(dIn, { opacity: 0, y: 20, duration: .35, ease: 'power2.in' })
    .to(dBg, { x: r.left, y: r.top, width: r.width, height: r.height, duration: .8, ease: 'expo.inOut' }, .2)
    .to(dBg, { opacity: 0, duration: .25 }, .85)
    .set(dBg, { opacity: 1 });
}
$('#detailX').onclick = closeDetail;
$('#dPrev').onclick = () => { dIdx = (dIdx + 4) % 5; gsap.fromTo(dIn, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: .6, ease: 'expo.out' }); fillDetail(); };
$('#dNext').onclick = () => { dIdx = (dIdx + 1) % 5; gsap.fromTo(dIn, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .6, ease: 'expo.out' }); fillDetail(); };
addEventListener('keydown', e => {
  if (!detail.classList.contains('open')) { if (e.key === 'Escape') setMenu(false); return; }
  if (e.key === 'Escape') closeDetail(); if (e.key === 'ArrowRight') $('#dNext').click(); if (e.key === 'ArrowLeft') $('#dPrev').click();
});

/* ===================== PRACTICE: self-drawing line art ===================== */
const art = $('#prArt');
const arts = [0, 1, 2, 3].map(() => sv('g', { class: 'art' }, art));
let ix = 0;
const A = (g, tag, attrs, cls) => { const e = sv(tag, { ...attrs, pathLength: 1 }, g); if (cls) e.setAttribute('class', cls); e.style.setProperty('--i', ix++); return e; };
// 1 Investment — compounding capital
{ const g = arts[0]; ix = 0;
  A(g, 'line', { x1: 60, y1: 430, x2: 450, y2: 430 }); A(g, 'line', { x1: 60, y1: 430, x2: 60, y2: 60 });
  const pts = [];
  for (let i = 0; i < 9; i++) { const h = 22 * Math.pow(1.36, i), x = 84 + i * 40; A(g, 'rect', { x, y: 430 - h, width: 24, height: h }); pts.push([x + 12, 430 - h - 18]); }
  A(g, 'polyline', { points: pts.map(p => p.join(',')).join(' ') }, 'b');
  pts.forEach((p, k) => { if (k % 2 === 0) A(g, 'circle', { cx: p[0], cy: p[1], r: 5 }, 'b'); });
  sv('circle', { cx: pts[8][0], cy: pts[8][1], r: 9, class: 'f' }, g);
  for (let i = 1; i <= 4; i++) A(g, 'line', { x1: 54, y1: 430 - i * 80, x2: 66, y2: 430 - i * 80 }); }
// 2 Venture Building — companies formed from a core
{ const g = arts[1]; ix = 0;
  A(g, 'circle', { cx: 250, cy: 250, r: 205 }); A(g, 'circle', { cx: 250, cy: 250, r: 62 }, 'b');
  const sats = [[250, 80, 28], [400, 165, 22], [395, 345, 30], [250, 420, 20], [105, 345, 26], [100, 160, 22]];
  sats.forEach(([x, y, r], k) => { A(g, 'line', { x1: 250, y1: 250, x2: x, y2: y }, k % 2 ? '' : 'b'); A(g, 'circle', { cx: x, cy: y, r }); });
  A(g, 'polyline', { points: [...sats, sats[0]].map(s => `${s[0]},${s[1]}`).join(' ') });
  sv('circle', { cx: 250, cy: 250, r: 14, class: 'f' }, g); }
// 3 Technology & Engineering — patented IP chip
{ const g = arts[2]; ix = 0;
  A(g, 'rect', { x: 140, y: 140, width: 220, height: 220 }); A(g, 'rect', { x: 200, y: 200, width: 100, height: 100 }, 'b');
  for (let k = 0; k < 8; k++) { const o = 158 + k * 26;
    A(g, 'line', { x1: o, y1: 140, x2: o, y2: 96 }); A(g, 'line', { x1: o, y1: 360, x2: o, y2: 404 });
    A(g, 'line', { x1: 140, y1: o, x2: 96, y2: o }); A(g, 'line', { x1: 360, y1: o, x2: 404, y2: o }); }
  [[220, 200, 220, 170, 184, 170, 184, 140], [280, 300, 280, 330, 318, 330, 318, 360], [300, 230, 330, 230, 330, 184, 360, 184], [200, 270, 170, 270, 170, 314, 140, 314]].forEach(p => A(g, 'polyline', { points: `${p[0]},${p[1]} ${p[2]},${p[3]} ${p[4]},${p[5]} ${p[6]},${p[7]}` }, 'b'));
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) sv('rect', { x: 218 + a * 24, y: 218 + b * 24, width: 14, height: 14, class: 'f' }, g); }
// 4 Construction Intelligence — isometric build + crane
{ const g = arts[3]; ix = 0;
  const iso = (x, y, z) => [250 + (x - y) * 0.866 * 26, 380 + (x + y) * 0.5 * 26 - z * 26];
  const P = (pts, cls) => A(g, 'polyline', { points: pts.map(p => iso(...p).map(n => n.toFixed(1)).join(',')).join(' ') }, cls);
  P([[-5, -1, 0], [6, -1, 0]]); P([[-1, -5, 0], [-1, 6, 0]]);
  for (let f = 0; f <= 7; f++) P([[0, 0, f], [4, 0, f], [4, 4, f], [0, 4, f], [0, 0, f]], f === 7 ? 'b' : '');
  [[0, 0], [4, 0], [4, 4], [0, 4]].forEach(([x, y]) => P([[x, y, 0], [x, y, 7]]));
  for (let f = 0; f < 7; f++) P([[4, 1.3, f + .3], [4, 2.7, f + .3]]);
  P([[-2.5, 2, 0], [-2.5, 2, 11.5]], 'b'); P([[-4.5, 2, 11.5], [4.5, 2, 11.5]], 'b'); P([[-2.5, 2, 12.6], [3.5, 2, 11.5]]); P([[2.4, 2, 11.5], [2.4, 2, 8.4]]);
  const end = iso(2.4, 2, 8.2); sv('rect', { x: end[0] - 7, y: end[1], width: 14, height: 10, class: 'f' }, g); }
const prTexts = $$('#prTexts article'), prDots = $$('#prDots button');
let prI = -1;
function setPractice(i) {
  if (i === prI) return; prI = i;
  prTexts.forEach((a, k) => a.classList.toggle('on', k === i));
  prDots.forEach((d, k) => d.classList.toggle('on', k <= i));
  arts.forEach((g, k) => g.classList.toggle('on', k === i));
  $('#prNum').style.transform = `translateY(-${i}em)`;
}
setPractice(0);
const prMQ = matchMedia('(min-width: 901px)');
ST.create({ trigger: '.practice', start: 'top top', end: 'bottom bottom', onUpdate: s => { if (prMQ.matches) setPractice(Math.min(3, Math.floor(s.progress * 4 * 0.999))); }, onEnter: () => arts[prI]?.classList.add('on') });
prDots.forEach((d, i) => d.onclick = () => {
  if (!prMQ.matches) { setPractice(i); return; }
  const s = $('.practice'), top = s.offsetTop + (s.offsetHeight - innerHeight) * ((i + .5) / 4);
  scrollToEl(top);
});
// mobile: auto-advance while visible
let prAuto; ST.create({ trigger: '.practice', start: 'top 70%', end: 'bottom 30%', onToggle: s => { clearInterval(prAuto); if (s.isActive && !prMQ.matches) prAuto = setInterval(() => setPractice((prI + 1) % 4), 4500); } });

/* ===================== OPS: inverted spotlight + accordion + values ===================== */
{ const sec = $('#ops'), blob = $('#blob');
  gsap.set(blob, { scale: 0 });
  const bx = gsap.quickTo(blob, 'x', { duration: .5, ease: 'power3' }), by = gsap.quickTo(blob, 'y', { duration: .5, ease: 'power3' });
  let shown = false;
  if (fine) {
    sec.addEventListener('pointermove', e => { const r = sec.getBoundingClientRect(); bx(e.clientX - r.left); by(e.clientY - r.top); if (!shown) { shown = true; gsap.to(blob, { scale: 1, duration: .6, ease: 'expo.out' }); } });
    sec.addEventListener('pointerleave', () => { shown = false; gsap.to(blob, { scale: 0, duration: .5, ease: 'expo.out' }); });
  } }
$$('#plist li').forEach((li, i) => { if (i === 0) li.classList.add('open'); li.querySelector('button').addEventListener('click', () => $$('#plist li').forEach(x => x.classList.toggle('open', x === li && !li.classList.contains('open')))); });
{ const run = $('#valuesRun'); let x = 0, v = 0, ly = scrollY;
  gsap.ticker.add((t, dt) => { const dy = scrollY - ly; ly = scrollY; v += (dy - v) * 0.1; x -= (reduce ? 0 : (0.6 + Math.abs(v) * 0.25)) * (dt / 16) * (v < -1 ? -1 : 1); const w = run.scrollWidth / 2; if (x < -w) x += w; if (x > 0) x -= w; run.style.transform = `translate3d(${x}px,0,0) skewX(${clamp(-v * .4, -12, 12)}deg)`; }); }

/* ===================== REGIONS: dot map ===================== */
const map = $('#map'), proj = (lat, lon) => [(lon + 180) / 360 * 1000, (85 - lat) / 143 * 420];
const dotsG = sv('g', {}, map), arcsG = sv('g', {}, map), pinsG = sv('g', {}, map);
let dotEls = [];
async function buildMap() {
  try {
    const [{ feature }, topo] = await Promise.all([import('https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm'), fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json').then(r => r.json())]);
    const land = feature(topo, topo.objects.land);
    const W = 720, H = 360, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d'); ctx.fillStyle = '#000';
    land.features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).forEach(poly => { ctx.beginPath(); poly.forEach(ring => { let px = null; ring.forEach(([lo, la], k) => { const x = (lo + 180) / 360 * W, y = (90 - la) / 180 * H; if (!k || Math.abs(x - px) > W / 2) ctx.moveTo(x, y); else ctx.lineTo(x, y); px = x; }); ctx.closePath(); }); ctx.fill('evenodd'); });
    const img = ctx.getImageData(0, 0, W, H).data, frag = document.createDocumentFragment(), step = innerWidth < 700 ? 3.4 : 2.4;
    for (let lat = 82; lat > -56; lat -= step) for (let lon = -178; lon < 180; lon += step) {
      const px = ((lon + 180) / 360 * W) | 0, py = ((90 - lat) / 180 * H) | 0;
      if (img[(py * W + px) * 4 + 3] > 100) { const [x, y] = proj(lat, lon); const c = sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: step * .62, class: 'd' }); c.dataset.lat = lat; c.dataset.lon = lon; frag.appendChild(c); }
    }
    dotsG.appendChild(frag); dotEls = $$('.d', dotsG);
  } catch (e) { console.warn('map data unavailable', e); }
  setRegion(curRegion);
}
const sg = proj(...CITIES[0].ll);
const arcEls = CITIES.map((c, i) => { if (!i) return null; const [x, y] = proj(...c.ll); const mx = (sg[0] + x) / 2, my = Math.min(sg[1], y) - Math.abs(x - sg[0]) * 0.28 - 30; return sv('path', { d: `M${sg[0]},${sg[1]} Q${mx},${my} ${x},${y}`, class: 'arc', pathLength: 1 }, arcsG); });
const pinEls = CITIES.map((c, i) => {
  const [x, y] = proj(...c.ll); const g = sv('g', { class: 'pin' + (i ? '' : ' hq'), transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, pinsG);
  sv('circle', { r: 10, class: 'halo' }, g); sv('circle', { r: i ? 5 : 7, class: 'core' }, g);
  const t = sv('text', { x: 12, y: -10 }, g); t.textContent = c.name; return g;
});
$('#clocks').innerHTML = CITIES.map((c, i) => `<li><button data-c="${i}"><span class="cn">${c.name}</span><span class="tg">${c.tag}</span><span class="tm">--:--:--</span></button></li>`).join('');
const fmts = CITIES.map(c => new Intl.DateTimeFormat('en-GB', { timeZone: c.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
const tickClocks = () => { const n = new Date(); $$('#clocks .tm').forEach((t, i) => t.textContent = fmts[i].format(n)); $('#sgt').textContent = sgFmt.format(n); };
tickClocks(); setInterval(tickClocks, 1000);
let curRegion = 0;
function setRegion(i) {
  curRegion = i; const R = REGIONS[i], [lo1, lo2, la1, la2] = R.box;
  $$('#rtabs button').forEach(b => b.classList.toggle('on', +b.dataset.r === i));
  $('#mapReg').textContent = R.name; $('#mapText').textContent = R.text;
  gsap.fromTo('#mapCard', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, ease: 'expo.out' });
  dotEls.forEach(d => { const la = +d.dataset.lat, lo = +d.dataset.lon; const hit = lo >= lo1 && lo <= lo2 && la >= la1 && la <= la2; d.style.transitionDelay = hit ? `${Math.abs(lo - (lo1 + lo2) / 2) * 6}ms` : '0ms'; d.classList.toggle('lit', hit); });
  pinEls.forEach((p, k) => p.classList.toggle('dim', k !== 0 && !R.cities.includes(k)));
  arcEls.forEach((a, k) => a && a.classList.toggle('on', R.cities.includes(k)));
  $$('#clocks button').forEach(b => b.classList.toggle('on', R.cities.includes(+b.dataset.c)));
}
$$('#rtabs button').forEach(b => b.onclick = () => setRegion(+b.dataset.r));
$$('#clocks button').forEach(b => b.onclick = () => {
  const k = +b.dataset.c, c = CITIES[k];
  $$('#clocks button').forEach(x => x.classList.toggle('on', x === b));
  pinEls.forEach((p, j) => p.classList.toggle('dim', j !== k && j !== 0));
  arcEls.forEach((a, j) => a && a.classList.toggle('on', j === k));
  $('#mapReg').textContent = c.name; $('#mapText').textContent = k === 0 ? 'Group HQ — Level 8, 2 Venture Drive, Singapore 608526. Every deployment is orchestrator-led and governed from here.' : `${c.name}, ${c.tag} — connected to and governed from Singapore HQ.`;
  gsap.fromTo('#mapCard', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, ease: 'expo.out' });
});
ST.create({ trigger: '.map-box', start: 'top 80%', once: true, onEnter: buildMap });

/* ===================== GOVERNANCE scan ===================== */
$$('#grid8 li').forEach((li, i) => li.style.setProperty('--i', i));
ST.create({ trigger: '#grid8', start: 'top 75%', once: true, onEnter: () => $('#grid8').classList.add('scan') });
gsap.from('#grid8 li', { opacity: 0, y: 30, stagger: .06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#grid8', start: 'top 85%', once: true } });

/* ===================== PROXIMITY WEIGHT TYPE ===================== */
function proxify(el, min = 300, max = 800, radius = 260) {
  const label = el.textContent;
  el.innerHTML = label.split(' ').map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join('<span class="sp"> </span>');
  const chs = $$('.ch', el); let raf = 0, px = -9999, py = -9999;
  const upd = () => { raf = 0; chs.forEach(c => { const r = c.getBoundingClientRect(); const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py); c.style.setProperty('--w', Math.round(min + (max - min) * clamp(1 - d / radius, 0, 1) ** 1.6)); }); };
  addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(upd); });
  // without a mouse, a slow wave passes through the letters
  if (!fine && !reduce) { let t = 0; setInterval(() => { t += .08; chs.forEach((c, i) => c.style.setProperty('--w', Math.round(min + (max - min) * (0.5 + 0.5 * Math.sin(t - i * .35)) ** 3))); }, 60); }
}
proxify($('#prox')); proxify($('#proxFoot'), 200, 900, 320);
gsap.from('#prox .ch', { yPercent: 100, opacity: 0, stagger: .015, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#prox', start: 'top 85%', once: true } });

/* ===================== FORMS ===================== */
$('#form').addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData(e.target);
  const sub = `${f.get('topic')} — ${f.get('company') || f.get('name')}`;
  const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nCompany: ${f.get('company') || '-'}\nEnquiry: ${f.get('topic')}\n\n${f.get('message')}`;
  location.href = `mailto:hello@talentbridge.co?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  $('#note').textContent = 'Your email app should now be open with the enquiry ready to send.';
});
$('#news').addEventListener('submit', e => { e.preventDefault(); location.href = `mailto:hello@talentbridge.co?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent('Please subscribe: ' + $('#nEmail').value)}`; toast('Opening your email app…'); });

/* ===================== BLUEYARD CENTERPIECE: brand orb ===================== */
const NOISE = `vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
/* per-chapter placement — the orb travels with the reader like BlueYard's */
const ORB = {
  hero:       { x: 0, y: 0.12, s: 1.15, a: 1, dark: true, noise: 1 },
  house:      { x: 0.56, y: 0, s: 0.72, a: 1, dark: false, noise: 1.5 },
  heart:      { x: 0.5, y: 0.02, s: 0.5, a: 0.9, dark: true, noise: 0.6 },
  portfolio:  { x: 0.7, y: 0.6, s: 0.3, a: 0, dark: false, noise: 1 },
  practice:   { x: 0.7, y: 0.6, s: 0.3, a: 0, dark: false, noise: 1 },
  ops:        { x: 0.78, y: 0.35, s: 0.38, a: 0.95, dark: false, noise: 2 },
  regions:    { x: 0.7, y: 0.6, s: 0.3, a: 0, dark: false, noise: 1 },
  governance: { x: 0.72, y: 0.3, s: 0.4, a: 0.9, dark: false, noise: 0.8 },
  contact:    { x: 0.5, y: 0.25, s: 0.75, a: 1, dark: true, noise: 1.3 }
};
let orbState = ORB.hero, burst = 0;
const orbMouse = new THREE.Vector2();
function initOrb() {
  const R = new THREE.WebGLRenderer({ canvas: $('#orb'), antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 100); cam.position.z = 11;
  const g = new THREE.Group(); scene.add(g);
  const mob = innerWidth < 760, CORE = mob ? 8000 : 16000, SHELL = mob ? 900 : 2200, N = CORE + SHELL;
  const pos = new Float32Array(N * 3), rnd = new Float32Array(N), shell = new Float32Array(N), ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    let v;
    if (i < CORE) { const y = 1 - 2 * (i + .5) / CORE, r = Math.sqrt(1 - y * y), t = ga * i, d = 1 - Math.pow(Math.random(), 3) * .25; v = [Math.cos(t) * r * d, y * d, Math.sin(t) * r * d]; }
    else { const u = new THREE.Vector3().randomDirection(); v = [u.x, u.y, u.z]; shell[i] = 1; }
    pos.set(v, i * 3); rnd[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1)); geo.setAttribute('aShell', new THREE.BufferAttribute(shell, 1));
  const cA = new THREE.Color('#ffffff'), cB = new THREE.Color('#5B9BFF');
  const pm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uT: { value: 0 }, uN: { value: 1 }, uSpread: { value: 1 }, uPx: { value: R.getPixelRatio() }, uA: { value: cA }, uB: { value: cB }, uAlpha: { value: 1 }, uBurst: { value: 0 } },
    vertexShader: `uniform float uT,uN,uSpread,uPx,uBurst; attribute float aRand; attribute float aShell; varying float vN; varying float vR; varying float vF; varying float vBk; varying float vS; ${NOISE}
      void main(){ vec3 dir=normalize(position); float dp=length(position);
        float n=snoise(dir*1.5+vec3(0.,uT*.12,uT*.05)); float n2=snoise(dir*4.2-uT*.22);
        float r=dp+n*uN*.12+n2*.02*uN+uBurst*aRand*.9;
        float life=fract(aRand*13.37+uT*(.025+aRand*.03)); r+=aShell*(.06+life*.85*uSpread);
        vec4 mv=modelViewMatrix*vec4(dir*r*2.,1.); gl_Position=projectionMatrix*mv;
        gl_PointSize=2.3*uPx*mix(.55+aRand*.9,.7+aRand*1.4,aShell)*(10./-mv.z);
        vN=n*.5+.5+n2*.18; vR=aRand; vec3 nm=normalize(normalMatrix*dir); vF=1.-abs(nm.z); vBk=step(nm.z,0.); vS=mix(1.,(1.-life)*.9,aShell); }`,
    fragmentShader: `uniform vec3 uA,uB; uniform float uAlpha; varying float vN; varying float vR; varying float vF; varying float vBk; varying float vS;
      void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; float a=smoothstep(.5,.05,d);
        vec3 c=mix(uA,uB,smoothstep(.3,.85,vN)); c=mix(c,uB,step(.93,vR));
        gl_FragColor=vec4(c,a*uAlpha*vS*(.5+vF*.5)*mix(1.,.3,vBk)); }` });
  g.add(new THREE.Points(geo, pm));
  const inner = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uC: { value: cB }, uAlpha: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 uC; uniform float uAlpha; varying vec3 vN; varying vec3 vV; void main(){ float f=pow(1.-max(dot(vN,vV),0.),2.4); gl_FragColor=vec4(uC,(.03+f*.36)*uAlpha); }' });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1.95, 64, 64), inner));
  // logo orbits (from the HG mark) + travelling dot
  const ringMat = new THREE.LineBasicMaterial({ color: 0x5B9BFF, transparent: true, opacity: .8 });
  const rings = [[2.7, 2.7, 0.35, 0], [3.1, 1.2, 1.2, .5], [2.9, 1.1, -0.9, -.4]].map(([a, b, rx, rz]) => {
    const pts = new THREE.EllipseCurve(0, 0, a, b).getPoints(160).map(p => new THREE.Vector3(p.x, 0, p.y));
    const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat); l.rotation.set(rx, 0, rz); l.userData = { a, b }; g.add(l); return l;
  });
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, '#fff'); gr.addColorStop(.3, '#9CC7FF'); gr.addColorStop(1, 'rgba(91,155,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const dots = rings.map(r => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, transparent: true, depthWrite: false })); s.scale.setScalar(.45); r.add(s); return s; });
  const resize = () => { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => orbMouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));
  const cur = { x: 0, y: .12, s: 1.15, a: 0, n: 1 }; let rot = 0;
  gsap.ticker.add((time, dtMs) => {
    const dt = Math.min(.05, dtMs / 1000), k = 1 - Math.pow(.002, dt), st = orbState, mobile = innerWidth < 760;
    const halfH = Math.tan(THREE.MathUtils.degToRad(17.5)) * cam.position.z, halfW = halfH * cam.aspect;
    cur.x += ((mobile ? 0 : st.x) * halfW - cur.x) * k; cur.y += (st.y * halfH - cur.y) * k;
    cur.s += (st.s * (mobile ? .62 : 1) - cur.s) * k; cur.a += (st.a * (mobile && st !== ORB.hero ? .4 : 1) - cur.a) * k; cur.n += (st.noise - cur.n) * k;
    cA.lerp(new THREE.Color(st.dark ? '#ffffff' : '#131417'), k);
    burst *= Math.pow(.05, dt);
    g.position.set(cur.x, cur.y, 0); g.scale.setScalar(cur.s * (1 + Math.sin(time * .8) * .012 + burst * .05));
    rot += dt * (reduce ? 0 : .1);
    g.rotation.y += (rot + orbMouse.x * .3 - g.rotation.y) * .05; g.rotation.x += (orbMouse.y * -.2 + .1 - g.rotation.x) * .05;
    pm.uniforms.uT.value = reduce ? 0 : time; pm.uniforms.uN.value = cur.n + burst; pm.uniforms.uSpread.value = 1 + burst; pm.uniforms.uBurst.value = burst;
    pm.uniforms.uAlpha.value = cur.a; inner.uniforms.uAlpha.value = cur.a; ringMat.opacity = cur.a * .7;
    rings.forEach((r, i) => { const t = time * (.5 + i * .18) + i * 2; dots[i].position.set(Math.cos(t) * r.userData.a, 0, Math.sin(t) * r.userData.b); dots[i].material.opacity = cur.a; });
    $('#orb').style.visibility = cur.a < .01 ? 'hidden' : 'visible';
    if (cur.a >= .01) R.render(scene, cam);
  });
}
try { initOrb(); } catch (e) { console.warn('WebGL unavailable', e); }
// chapter → orb placement
const ORB_SECTIONS = $$('main > section');
ORB_SECTIONS.forEach(s => ST.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: st => { if (st.isActive && ORB[s.id]) orbState = ORB[s.id]; } }));
ST.create({ trigger: '.foot', start: 'top 60%', onEnter: () => orbState = ORB.contact });
$('#hero').addEventListener('click', e => { if (!e.target.closest('a, button, .fcard')) burst = 1; });
// hero mark fades with the hero scroll
gsap.to('#heroMark', { opacity: 0, scale: .6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '25% top', scrub: true } });

/* floating folder cards around the orb (BlueYard track-record style) */
const FLOAT_POS = [[12, 22, -5], [78, 18, 4], [8, 58, 3], [84, 54, -4], [70, 76, 2]];
COMPANIES.forEach((c, i) => {
  const el = document.createElement('a');
  el.className = 'fcard'; el.style.background = c.tint; el.dataset.tab = c.cat; el.href = '#portfolio';
  el.style.left = FLOAT_POS[i][0] + '%'; el.style.top = FLOAT_POS[i][1] + '%';
  el.innerHTML = `<div class="fl">${c.logo ? `<img src="${c.logo}" alt="">` : `<span class="wm">${c.wordmark}</span>`}</div><div class="fn"><span>${c.name}</span><i>↗</i></div>`;
  el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openDetail(i, el.getBoundingClientRect()); });
  $('#floaters').appendChild(el);
  gsap.set(el, { rotation: FLOAT_POS[i][2], opacity: 0, y: 60 });
  el._float = gsap.to(el, { y: '-=14', duration: 2.6 + i * .3, yoyo: true, repeat: -1, ease: 'sine.inOut', paused: true });
});
const floaters = $$('.fcard');
function showFloaters() { gsap.to(floaters, { opacity: 1, y: 0, duration: 1.4, stagger: .12, ease: 'expo.out', onComplete() { floaters.forEach(f => f._float.play()); } }); }
gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '40% top', scrub: true } })
  .to(floaters, { yPercent: (i) => [-260, -320, -180, -240, -200][i], xPercent: (i) => [-60, 60, -80, 80, 40][i], ease: 'none' }, 0)
  .to('#floaters', { opacity: 0, ease: 'none' }, 0);
addEventListener('pointermove', e => { const mx = e.clientX / innerWidth - .5, my = e.clientY / innerHeight - .5; floaters.forEach((f, i) => gsap.to(f, { x: mx * (20 + i * 8), duration: 1.2, ease: 'power3.out', overwrite: 'auto' })); });

/* ===================== GO ===================== */
boot();
