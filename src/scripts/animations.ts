import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
declare global { interface Window { __introFailsafe?: number } }

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Navigation: scrolled state and mobile menu (works with reduced motion too) */
const header = document.getElementById('header');
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 16);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const btn = document.getElementById('menu-btn');
const setMenu = (open: boolean) => {
  header?.classList.toggle('open', open);
  btn?.setAttribute('aria-expanded', String(open));
};
btn?.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && header?.classList.contains('open')) { setMenu(false); btn?.focus(); } });
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
matchMedia('(min-width: 900px)').addEventListener('change', () => setMenu(false));

function heroIn() {
  if (reduced) return;
  gsap.from('[data-hero]', { y: 36, autoAlpha: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'all' });
  if (document.querySelector('.hero-mark')) {
    gsap.from('.hero-mark .m-part', { autoAlpha: 0, y: 30, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
  }
}

/* Intro: about 2 seconds, skippable by click or key press */
function playIntro() {
  const intro = document.getElementById('intro');
  if (!intro || !root.classList.contains('intro')) return heroIn();
  clearTimeout(window.__introFailsafe);
  try { sessionStorage.setItem('tdd-intro', '1'); } catch { /* storage blocked */ }

  const parts = intro.querySelectorAll('.m-part');
  gsap.set(parts, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 });

  const done = () => {
    removeEventListener('keydown', skip);
    root.classList.remove('intro');
    gsap.set(intro, { clearProps: 'all' });
  };
  const tl = gsap.timeline({ onComplete: done });
  tl.to('#intro .m-trident', { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' })
    .to('#intro .m-bar, #intro .m-curve', { strokeDashoffset: 0, duration: 0.7, stagger: 0.1, ease: 'power2.inOut' }, 0.45)
    .to(parts, { fillOpacity: 1, duration: 0.45, stagger: 0.06 }, 1.1)
    .fromTo('.intro-mark', { filter: 'drop-shadow(0 0 0px rgba(230,60,80,0))' }, { filter: 'drop-shadow(0 0 18px rgba(230,60,80,.55))', duration: 0.6 }, 1.1)
    .fromTo('.intro-name', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 1.35)
    .fromTo('.intro-tag', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.6)
    .to(intro, { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut' }, 2.3)
    .add(heroIn, 2.4);

  tl.timeScale(1.4);

  function skip() { tl.kill(); done(); heroIn(); }
  addEventListener('keydown', skip, { once: true });
  intro.addEventListener('click', skip, { once: true });
}

/* Scroll reveals */
function reveals() {
  if (reduced) return;
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.45, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 96%', once: true } });
  });
  gsap.set('[data-card]', { autoAlpha: 0, y: 36 });
  ScrollTrigger.batch('[data-card]', {
    start: 'top 98%', once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out', overwrite: true }),
  });
  gsap.utils.toArray<HTMLElement>('[data-image]').forEach((el) => {
    gsap.from(el, { clipPath: 'inset(0 100% 0 0)', duration: 0.6, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });
}

playIntro();
reveals();