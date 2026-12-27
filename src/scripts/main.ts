import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { createDissolve } from './dissolve';
import { createDust, paintText, type Grain } from './dust';
import { createTrail } from './trail';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

let teardown: (() => void)[] = [];
let smoother: ScrollSmoother | undefined;

function on(t: EventTarget, type: string, fn: (e: any) => void, opts: AddEventListenerOptions = {}) {
  t.addEventListener(type, fn, opts);
  teardown.push(() => t.removeEventListener(type, fn, opts));
}

function init() {
  const root = document.documentElement;
  root.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.toggle('rm', calm);

  const ctx = gsap.context(() => {
    if (!calm) {
      smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1 });
    }
    header();
    menu(calm);
    voices(calm);
    services(calm);
    slider(calm);
    filters();
    youtube();
    lazyVideo(calm);

    const mm = gsap.matchMedia();
    // Created in page order, because the pinned section adds scroll length.
    hero(calm, mm);
    if (!calm) {
      writeOn($$('.statement [data-writeon]'));
      logoDust();
      darkReveal($('.proof'));
      servicesScroll();
      isotype(mm);
      darkReveal($('.faq'));
      writeOn($$('.cta [data-writeon]'));
      mm.add('(hover: hover) and (pointer: fine)', () => {
        const trails = $$('.cta').map((s) => createTrail(s));
        return () => trails.forEach((stop) => stop?.());
      });
      brandPage(mm);
      gsap.from('[data-rise]', { yPercent: 115, duration: 1.1, stagger: 0.09, ease: 'expo.out' });
      gsap.from('.about .trio > *', { y: 60, opacity: 0, duration: 1.1, stagger: 0.09, delay: 0.15, ease: 'expo.out' });
    }
  });
  on(document, 'click', (e) => {
    if ((e.target as Element).closest('[data-to-top]')) {
      if (smoother) smoother.scrollTo(0, true);
      else scrollTo(0, 0);
    }
  });
  $$('[data-jump]').forEach((a) => on(a, 'click', (e) => {
    const t = document.getElementById(a.getAttribute('href')!.slice(1));
    if (!smoother || !t) return;
    e.preventDefault();
    smoother.scrollTo(t, true, 'top top');
    t.tabIndex = -1;
    t.focus({ preventScroll: true });
  }));
  let alive = true;
  document.fonts.ready.then(() => alive && ScrollTrigger.refresh());
  teardown.push(() => { alive = false; ctx.revert(); smoother = undefined; });
}

/* The dark copy of the header is clipped to the dark area under it. */
function header() {
  const bar = $('[data-bar="dark"]')!;
  const zones = $$('[data-dark]');
  const H = bar.offsetHeight;
  let last = '';
  const tick = () => {
    let clip = 'inset(0 0 100% 0)';
    for (const z of zones) {
      const r = z.getBoundingClientRect();
      if (r.bottom > 0 && r.top < H && r.height > 1) {
        clip = `inset(${Math.max(0, r.top).toFixed(1)}px 0 ${Math.max(0, H - r.bottom).toFixed(1)}px 0)`;
        break;
      }
    }
    if (clip !== last) bar.style.clipPath = last = clip;
  };
  gsap.ticker.add(tick);
  teardown.push(() => gsap.ticker.remove(tick));
}

function menu(calm: boolean) {
  const panel = $('#site-menu')!;
  const toggles = $$('[data-menu-toggle]');
  const page = $('#smooth-wrapper')!;
  let open = false;
  const small = () => innerWidth < 768;
  const set = (v: boolean) => {
    if (v === open) return;
    open = v;
    panel.inert = !v;
    page.inert = v;
    smoother?.paused(v);
    if (!smoother) document.body.style.overflow = v ? 'hidden' : '';
    toggles.forEach((t) => {
      t.setAttribute('aria-expanded', String(v));
      const label = $('.roll-in', t)!;
      label.textContent = label.dataset.label = v ? 'Close' : 'Menu';
    });
    const d = calm ? 0 : 0.9;
    const w = panel.offsetWidth;
    gsap.timeline({ defaults: { duration: d, ease: 'expo.inOut', overwrite: 'auto' } })
      .set([panel, '[data-scrim]'], { visibility: 'visible' })
      .to(panel, { xPercent: v ? -100 : 0, x: v ? '100%' : '100%' }, 0)
      .to('[data-actions]', { x: v && !small() ? -w : 0 }, 0)
      .to(page, { x: v && !small() ? -w * 0.32 : 0 }, 0)
      .to('[data-scrim]', { autoAlpha: v ? 1 : 0 }, 0)
      .fromTo('.menu-link', { yPercent: v ? 110 : 0 }, { yPercent: 0, duration: v ? d : 0, stagger: v ? 0.06 : 0, ease: 'expo.out' }, v ? d * 0.45 : 0)
      .set(panel, { visibility: v ? 'visible' : 'hidden' });
    if (!v) gsap.set(page, { clearProps: 'transform', delay: d + 0.05 });
    if (small()) root().classList.toggle('menu-open', v);
    if (v) setTimeout(() => $('.menu-link')?.focus({ preventScroll: true }), 50);
    else toggles[0].focus({ preventScroll: true });
  };
  gsap.set(panel, { x: '100%', xPercent: 0 });
  toggles.forEach((t) => on(t, 'click', () => set(!open)));
  on($('[data-scrim]')!, 'click', () => set(false));
  on(document, 'keydown', (e) => e.key === 'Escape' && set(false));
}
const root = () => document.documentElement;

function hero(calm: boolean, mm: gsap.MatchMedia) {
  const h = $('[data-hero]');
  if (!h) return;
  h.classList.add('ready');
  if (calm) return;
  const word = $<SVGSVGElement>('.hero-word', h)!;
  const vb = word.viewBox.baseVal;
  const reel = $('[data-reel]', h)!;
  const e = $<SVGPathElement>('.e', word)!;
  const m = $<SVGGElement>('.m', word)!;
  const letters = $$<SVGPathElement>('.l', word);

  // The reel starts as a thumbnail over the name and grows into the page.
  mm.add('(min-width: 768px)', () => {
    const start = () => {
      const s = (innerWidth * 0.22) / reel.offsetWidth;
      const top = h.offsetHeight - (innerWidth * vb.height) / vb.width - reel.offsetHeight * s - innerWidth * 0.02;
      return { s, x: innerWidth * 0.973 - reel.offsetWidth * s - reel.offsetLeft, y: top - reel.offsetTop };
    };
    gsap.fromTo(reel,
      { scale: () => start().s, x: () => start().x, y: () => start().y },
      { scale: 1, x: 0, y: 0, ease: 'none', immediateRender: true, scrollTrigger: { trigger: h, start: 'top top', end: () => '+=' + innerHeight * 0.95, scrub: true, invalidateOnRefresh: true } });
  });

  // Intro: the mark drops into the E, tips out, rolls the name open, and rolls home.
  const cx = +e.dataset.cx!;
  const home = +m.dataset.cx!;
  const mid = vb.width / 2;
  const up = word.getBoundingClientRect();
  const lift = -(up.top - innerHeight * 0.42 + up.height / 2);
  smoother?.paused(true);
  gsap.set(word, { scale: 0.5, y: lift, transformOrigin: '50% 50%' });
  gsap.set(letters, { opacity: 0, y: 60 });
  gsap.set(e, { x: mid - cx, rotation: -90, svgOrigin: `${cx} 50` });
  gsap.set(m, { x: mid - home, y: -230, opacity: 0, svgOrigin: `${home} 50` });
  gsap.set(reel.firstElementChild, { clipPath: 'inset(100% 0 0 0)' });
  const tl = gsap.timeline({ onComplete: () => { smoother?.paused(false); spin(m, h); } });
  tl.to(m, { opacity: 1, duration: 0.15 }, 0.15)
    .to(m, { y: -8, duration: 0.75, ease: 'bounce.out' }, 0.15)
    .to(m, { rotation: 200, duration: 0.75, ease: 'power2.out' }, 0.15)
    .to(e, { rotation: 0, duration: 0.6, ease: 'back.inOut(1.4)' }, 1)
    .to(m, { x: mid - home + 330, rotation: 560, duration: 0.65, ease: 'power2.out' }, 1.15)
    .to(m, { y: 22, duration: 0.5, ease: 'bounce.out' }, 1.2)
    .to(e, { x: 0, duration: 0.8, ease: 'expo.inOut' }, 1.65)
    .to(m, { x: -home - 40, rotation: -500, duration: 0.95, ease: 'power2.inOut' }, 1.7)
    .to(letters, { opacity: 1, duration: 0.2, stagger: { each: 0.055, from: 'end' } }, 1.95)
    .to(letters, { y: 0, duration: 0.6, ease: 'expo.out', stagger: { each: 0.055, from: 'end' } }, 1.95)
    .to(m, { x: 0, rotation: 0, duration: 0.95, ease: 'power3.inOut' }, 2.65)
    .to(m, { y: 0, duration: 0.3, ease: 'power2.out' }, 3.3)
    .to(word, { scale: 1, y: 0, duration: 1.1, ease: 'expo.inOut' }, 3.4)
    .from($$('h1 .line > *', h), { yPercent: 118, duration: 1, stagger: 0.09, ease: 'expo.out' }, 3.95)
    .from($('.hero-lede', h), { opacity: 0, y: 18, duration: 0.9, ease: 'expo.out' }, 4.15)
    .to(reel.firstElementChild, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'expo.inOut' }, 3.9);
  // Anyone who starts scrolling gets the intro at speed.
  const rush = () => tl.timeScale(4);
  ['wheel', 'touchstart', 'keydown'].forEach((t) => on(window, t, rush, { passive: true, once: true }));
}
function spin(m: Element, h: Element) {
  gsap.to(m, { rotation: 360, svgOrigin: `${(m as SVGGElement).dataset.cx} 50`, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: true } });
}

function writeOn(els: HTMLElement[]) {
  els.forEach((el) => {
    const w = $$('.wo-w', el);
    const g = $$('.wo-g', el);
    const grains: Grain[] = g.map((x) => ({ el: x, alpha: 1, amount: 1, paint: paintText(x) }));
    const size = () => parseFloat(getComputedStyle(g[0]).fontSize);
    const dust = createDust(el, grains, { color: [185, 181, 173], spread: () => size() * 0.036, keep: 0.7 });
    if (dust) teardown.push(dust.destroy);
    document.fonts.ready.then(() => dust?.build());
    gsap.set(w, { opacity: 0 });
    // The dust under a word clears early, the solid word fades in over its whole step.
    gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 66%', end: 'bottom 55%', scrub: true },
      onUpdate: () => { grains.forEach((x, i) => (x.alpha = Number(gsap.getProperty(g[i], 'opacity')))); dust?.touch(); },
    })
      .to(w, { opacity: 1, duration: 1.5, stagger: 1, ease: 'none' }, 0)
      .to(g, { opacity: 0, duration: 0.45, stagger: 1, ease: 'none' }, 0);
  });
}

// Logos crumble into dust under the pointer and settle back when it leaves.
function logoDust() {
  const list = $('.clients ul');
  if (!list) return;
  const logos = $$('.client-logo', list);
  const grains: Grain[] = logos.map((el) => {
    const img = $<HTMLImageElement>('img', el);
    return { el, alpha: 0, amount: 0, paint: img ? (c, w, h) => { if (img.complete && img.naturalWidth) c.drawImage(img, 0, 0, w, h); } : paintText(el) };
  });
  const dust = createDust(list, grains, { color: [240, 236, 226], spread: () => 0.95, keep: 0.62 });
  if (!dust) return;
  teardown.push(dust.destroy);
  document.fonts.ready.then(dust.build);
  $$('img', list).forEach((img) => on(img, 'load', dust.build));
  $$('li', list).forEach((li, i) => {
    const x = grains[i];
    const draw = () => {
      x.alpha = x.amount > 0.002 ? 1 : 0;
      logos[i].style.opacity = x.alpha ? '0' : '';
      dust.touch();
    };
    const to = (amount: number) => gsap.to(x, { amount, duration: amount ? 0.6 : 0.7, ease: amount ? 'power2.out' : 'power2.inOut', overwrite: true, onUpdate: draw, onComplete: draw });
    on(li, 'pointerenter', (e) => { if ((e as PointerEvent).pointerType !== 'touch') to(1); });
    on(li, 'pointerleave', () => to(0));
  });
}

function darkReveal(sec: HTMLElement | null) {
  if (!sec) return;
  const bg = $('.dbg', sec);
  gsap.set(bg, { scaleX: 0.8, scaleY: 0.004 });
  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%', once: true } })
    .to(bg, { scaleX: 1, duration: 0.55, ease: 'expo.inOut' })
    .to(bg, { scaleY: 1, duration: 1, ease: 'expo.inOut' }, 0.4)
    .from($$('[data-up]', sec), { yPercent: 115, duration: 0.9, stagger: 0.1, ease: 'expo.out' }, 0.95)
    .from($$('[data-fade]', sec), { opacity: 0, y: 26, duration: 0.8, stagger: 0.05, ease: 'expo.out', clearProps: 'transform,opacity' }, 1);
}

function voices(calm: boolean) {
  const v = $('[data-voices]');
  if (!v) return;
  const figs = $$('figure', v);
  const bar = $('[data-progress]', v)!;
  let i = 0;
  let t: gsap.core.Tween | undefined;
  const go = (n: number) => {
    i = (n + figs.length) % figs.length;
    figs.forEach((f, k) => { f.classList.toggle('on', k === i); f.inert = k !== i; });
    $('[data-count]', v)!.textContent = `${String(i + 1).padStart(2, '0')}/${String(figs.length).padStart(2, '0')}`;
    t?.kill();
    if (calm) gsap.set(bar, { scaleX: (i + 1) / figs.length });
    else t = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 9, ease: 'none', onComplete: () => go(i + 1) });
  };
  on($('[data-prev]', v)!, 'click', () => go(i - 1));
  on($('[data-next]', v)!, 'click', () => go(i + 1));
  on(v, 'pointerenter', () => t?.pause());
  on(v, 'pointerleave', () => t?.resume());
  on(v, 'focusin', () => t?.pause());
  on(v, 'focusout', () => t?.resume());
  go(0);
  if (!calm) ScrollTrigger.create({ trigger: v, onToggle: (s) => (s.isActive ? t?.resume() : t?.pause()) });
}

let pick: (n: number) => void = () => {};
function services(calm: boolean) {
  const s = $('[data-services]');
  if (!s) return;
  const btns = $$('li button', s);
  const media = $$('.sm', s);
  const box = $('.services-media', s)!;
  const size = () => box.style.setProperty('--mh', media[0].offsetHeight + 'px');
  size();
  on(window, 'resize', size);
  const dust = calm ? null : createDissolve(box, media);
  if (dust) teardown.push(dust.destroy);
  let cur = 0;
  pick = (n) => {
    if (n === cur) return;
    dust?.swap(cur, n);
    cur = n;
    btns.forEach((b, k) => { b.classList.toggle('on', k === n); b.setAttribute('aria-pressed', String(k === n)); });
    media.forEach((m, k) => { m.classList.toggle('on', k === n); });
  };
  btns.forEach((b, k) => ['pointerenter', 'focus', 'click'].forEach((t) => on(b, t, () => pick(k))));
}
// With a mouse the picture follows the pointer. Touch screens have none, so there it follows the scroll.
function servicesScroll() {
  const g = $('.services-grid');
  if (!g || matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const n = $$('li', g).length;
  ScrollTrigger.create({ trigger: g, start: 'top 45%', end: 'bottom 45%', onUpdate: (s) => { pick(Math.min(n - 1, Math.floor(s.progress * n))); } });
}

function slider(calm: boolean) {
  const s = $('[data-slider]');
  if (!s) return;
  const track = $('[data-track]', s)!;
  const slides = $$('.slide', s);
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const index = () => Math.round(track.scrollLeft / step());
  const to = (n: number, d = 0.8) => {
    const k = gsap.utils.clamp(0, slides.length - 1, n);
    track.classList.add('dragging');
    gsap.to(track, { scrollLeft: k * step(), duration: calm ? 0 : d, ease: 'expo.out', overwrite: true, onComplete: () => track.classList.remove('dragging') });
  };
  on($('[data-prev]', s)!, 'click', () => to((index() - 1 + slides.length) % slides.length));
  on($('[data-next]', s)!, 'click', () => to((index() + 1) % slides.length));
  on(track, 'keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); to(index() + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  const io = new IntersectionObserver((es) => es.forEach((x) => x.target.classList.toggle('on', x.isIntersecting)), { threshold: 0.45 });
  slides.forEach((x) => io.observe(x));
  teardown.push(() => io.disconnect());

  // Mouse drag. Touch already scrolls the track natively.
  let down = false, x0 = 0, l0 = 0, i0 = 0, vx = 0, lx = 0, moved = false;
  on(track, 'pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return;
    down = true; moved = false; vx = 0; x0 = lx = e.clientX; l0 = track.scrollLeft; i0 = index();
    gsap.killTweensOf(track);
  });
  on(window, 'pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 4) { moved = true; track.classList.add('dragging'); }
    if (moved) track.scrollLeft = l0 - dx;
    vx = vx * 0.6 + (e.clientX - lx) * 0.4; lx = e.clientX;
  });
  const end = () => {
    if (!down) return;
    down = false;
    if (!moved) return;
    const dx = lx - x0;
    const dir = Math.abs(dx) > step() * 0.12 || Math.abs(vx) > 6 ? -Math.sign(dx) : 0;
    to(i0 + dir);
  };
  on(window, 'pointerup', end);
  on(window, 'pointercancel', end);
  on(track, 'click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, { capture: true });
  on(track, 'dragstart', (e) => e.preventDefault());

  const dot = $('[data-drag]', s)!;
  if (calm || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  gsap.set(dot, { scale: 0 });
  const qx = gsap.quickTo(dot, 'x', { duration: 0.5, ease: 'power3' });
  const qy = gsap.quickTo(dot, 'y', { duration: 0.5, ease: 'power3' });
  const show = (v: boolean) => gsap.to(dot, { scale: v ? 1 : 0, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
  let vis = false;
  on(track, 'pointermove', (e) => {
    const r = s.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const want = !(e.target as Element).closest('a,button');
    if (want !== vis) { vis = want; if (want) { qx(x, x); qy(y, y); } show(want); }
    qx(x); qy(y);
  });
  on(track, 'pointerleave', () => { vis = false; show(false); });
}

/* The mark is an empty shape pressed into the page from the start. It inks in, rolls
   to its place, and then the portrait and card open on their own clock. */
function isotype(mm: gsap.MatchMedia) {
  const s = $('[data-isotype]');
  if (!s) return;
  const mark = $('.trio-mark', s)!;
  const parts = [$('.trio-photo', s)!, $('.trio-card', s)!];
  const trio = mark.parentElement!;
  // The pointer is the lamp: the shadow falls in from the side it is on, a little behind it.
  mm.add('(hover: hover) and (pointer: fine)', () => {
    const shade = $('.shade', s)!;
    const at = { x: 2.2, y: 2.6 };
    const draw = () => shade.setAttribute('transform', `translate(${at.x.toFixed(2)} ${at.y.toFixed(2)})`);
    const move = (e: PointerEvent) => {
      if (!near) return;
      gsap.to(at, { x: (0.5 - e.clientX / innerWidth) * 7.2, y: (0.5 - e.clientY / innerHeight) * 7.2, duration: 1.1, ease: 'power3.out', overwrite: true, onUpdate: draw });
    };
    let near = false;
    const io = new IntersectionObserver(([x]) => { near = x.isIntersecting; });
    io.observe(mark);
    addEventListener('pointermove', move, { passive: true });
    return () => { io.disconnect(); removeEventListener('pointermove', move); gsap.killTweensOf(at); };
  });
  mm.add({ wide: '(min-width: 768px)', narrow: '(max-width: 767px)' }, (c) => {
    const wide = c.conditions!.wide;
    const scale = wide ? 0.72 : 1.13;
    const x = () => innerWidth / 2 - (mark.offsetLeft + mark.offsetWidth / 2);
    const y = () => (wide ? 0 : trio.offsetHeight / 2 - (mark.offsetTop - trio.offsetTop + mark.offsetHeight / 2));
    gsap.set($('.deboss', s), { opacity: 1 });
    gsap.set(parts, { clipPath: 'inset(100% 0% 0% 0%)' });
    const open = gsap.timeline({ paused: true })
      .to(parts, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0)
      .from($('.trio-photo img', s), { scale: 1.12, duration: 1.2, ease: 'expo.out' }, 0);
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: s, start: 'top top', end: wide ? '+=177%' : '+=140%', pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (st) => { st.progress > 0.72 ? open.play() : open.reverse(); },
      },
    })
      .fromTo($('.solid', s), { opacity: 0 }, { opacity: 1, duration: 0.31 }, 0.02)
      .fromTo($('.deboss', s), { opacity: 1 }, { opacity: 0, duration: 0.005 }, 0.34)
      .fromTo(mark, { x, y, scale, rotation: 0 }, { x: 0, y: 0, scale: 1, rotation: -360, duration: 0.31, ease: 'power2.inOut', immediateRender: true }, 0.37)
      .to({}, { duration: 0.32 }, 0.68);
  });
}

/* Brand page: images wipe open, and the text stays put while they pass. */
function brandPage(mm: gsap.MatchMedia) {
  $$('.brand-grid, .shots').forEach((g) => {
    const figs = $$('[data-wipe]', g);
    gsap.set(figs, { clipPath: 'inset(100% 0% 0% 0%)' });
    ScrollTrigger.batch(figs, { start: 'top 88%', once: true, onEnter: (f) => gsap.to(f, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, stagger: 0.08, ease: 'expo.out' }) });
  });
  mm.add('(min-width: 768px)', () => {
    $$('.brand').forEach((b) => {
      const text = $('.brand-text', b)!;
      const grid = $('.brand-grid', b)!;
      ScrollTrigger.create({ trigger: grid, start: 'top 110px', end: () => `+=${Math.max(1, grid.offsetHeight - text.offsetHeight)}`, pin: text, pinSpacing: false, invalidateOnRefresh: true });
    });
  });
}

function filters() {
  const w = $('[data-work]');
  if (!w) return;
  const cards = $$('.card', w);
  const btns = $$('[data-filter]', w);
  btns.forEach((b) => on(b, 'click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.filter!;
    const seen = cards.filter((c) => (c.hidden = !!f && !c.dataset.tags!.split('|').includes(f), !c.hidden));
    $('.cards', w)!.classList.toggle('solo', seen.length === 1);
    $('[data-status]', w)!.textContent = `${seen.length} ${seen.length === 1 ? 'project' : 'projects'} shown`;
    if (!root().classList.contains('rm')) gsap.fromTo(seen, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'expo.out', overwrite: true });
    ScrollTrigger.refresh();
  }));
  if (!root().classList.contains('rm')) {
    gsap.from(cards, { opacity: 0, y: 50, duration: 1, stagger: 0.07, ease: 'expo.out' });
    ScrollTrigger.create({ trigger: w, start: 'top top', end: () => `bottom ${innerHeight * 0.55}px`, pin: innerWidth > 767 ? $('[data-filters]', w) : false, pinSpacing: false });
  }
}

/* YouTube films: the player replaces the picture on click. The preview can't hold a frame, so there the link opens YouTube. */
function youtube() {
  if (import.meta.env.PUBLIC_PREVIEW) return;
  $$('[data-yt]').forEach((a) => on(a, 'click', (e) => {
    if ((e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey) return;
    e.preventDefault();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`;
    f.title = a.getAttribute('aria-label')!.replace('Play the film: ', '');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    a.replaceWith(f);
    f.focus();
  }));
}

/* Videos load and play only while they are on screen. */
function lazyVideo(calm: boolean) {
  const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
    const v = target as HTMLVideoElement;
    if (isIntersecting) {
      if (v.dataset.src && !v.src) v.src = v.dataset.src;
      if (!calm) v.play().catch(() => {});
    } else v.pause();
  }), { rootMargin: '10%' });
  $$('video:not([controls])').forEach((v) => { if (calm) (v as HTMLVideoElement).autoplay = false; io.observe(v); });
  // Films are started by the visitor, and stop when they scroll out of view.
  const film = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) (e.target as HTMLVideoElement).pause(); }));
  $$('video[controls]').forEach((v) => film.observe(v));
  teardown.push(() => { io.disconnect(); film.disconnect(); });
}

/* Boot, with or without Astro's client router. */
let live = false;
const boot = () => { if (!live) { live = true; init(); } };
document.addEventListener('astro:before-swap', () => { teardown.reverse().forEach((f) => f()); teardown = []; live = false; });
document.addEventListener('astro:after-swap', () => root().classList.add('js'));
document.addEventListener('astro:page-load', boot);
if (!document.querySelector('meta[name="astro-view-transitions-enabled"]')) boot();
