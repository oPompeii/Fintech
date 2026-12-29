import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { formatCurrency } from '../utils/format';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Living photo: it settles slowly while the night lifts, then drifts behind the page */
function animateHero() {
  gsap
    .timeline()
    .from('[data-hero-photo]', { scale: 1.18, duration: 9, ease: 'expo.out' }, 0)
    .fromTo(
      '[data-hero-night]',
      { opacity: 1 },
      { opacity: 0, duration: 2.6, ease: 'power2.out' },
      0
    )
    .from(
      '[data-hero-item]',
      { y: 28, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out' },
      0.7
    );

  gsap.to('[data-hero-scroll]', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
  });
}

/** Titles rise line by line from behind a mask */
function animateTitles() {
  gsap.utils.toArray<HTMLElement>('[data-reveal-title]').forEach((title) => {
    SplitText.create(title, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'title-line',
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          yPercent: 125,
          duration: 1.3,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: title, start: 'top 85%' },
        }),
    });
  });
}

/** Photos open like a curtain once, and drift a little slower than the page */
function animatePhotos() {
  gsap.utils.toArray<HTMLElement>('[data-reveal-photo]').forEach((photo) => {
    gsap.from(photo, {
      clipPath: 'inset(100% 0% 0% 0%)',
      duration: 1.5,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: photo, start: 'top 80%' },
    });
  });
  gsap.utils.toArray<HTMLElement>('[data-photo-drift]').forEach((photo) => {
    gsap.fromTo(
      photo,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: photo.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}

/**
 * The one memorable moment: a small window opens into the whole photo and the
 * panel assembles over it. Everything reads the same scroll position, so
 * scrolling back undoes it.
 */
function animateDemo(pin: boolean) {
  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: pin
      ? { trigger: '#painel', start: 'top top', end: '+=260%', pin: true, scrub: 0.6 }
      : { trigger: '[data-demo]', start: 'top 85%', end: 'bottom 75%', scrub: 0.5 },
  });

  if (pin) {
    timeline
      .fromTo(
        '[data-scene-window]',
        { clipPath: 'inset(24% 33% 24% 33%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power2.inOut' },
        0
      )
      .from('[data-scene-photo]', { scale: 1.35, duration: 1.6, ease: 'power2.inOut' }, 0)
      .from('[data-scene-shade]', { opacity: 0.35, duration: 0.6 }, 1.5)
      .to('[data-scene-title]', { yPercent: -125, duration: 0.6, ease: 'power2.in' }, 1.5)
      .from(
        '[data-scene-panel]',
        { y: () => window.innerHeight, duration: 0.9, ease: 'power3.out' },
        2
      );
  }

  const start = pin ? 2.4 : 0;
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
    const counter = { value: 0 };
    const write = () => {
      element.textContent = formatCurrency(counter.value);
    };
    write();
    timeline.to(
      counter,
      { value: Number(element.dataset.count), duration: 1, onUpdate: write },
      start
    );
  });

  timeline
    .from('[data-demo-chart]', { scaleX: 0, duration: 1.2 }, start + 0.3)
    .from('[data-demo-bar]', { scaleX: 0, duration: 0.5, stagger: 0.1 }, start + 0.6)
    .from('[data-demo-insight]', { clipPath: 'inset(0 100% 0 0)', duration: 0.6 }, start + 1.3)
    .to({}, { duration: 0.6 });
}

function animateSteps() {
  gsap.from('[data-steps-line]', {
    scaleY: 0,
    ease: 'none',
    scrollTrigger: { trigger: '[data-steps]', start: 'top 70%', end: 'bottom 60%', scrub: 0.4 },
  });
}

/** Buttons marked with data-magnetic lean towards a nearby cursor */
function magneticButtons() {
  const reach = 90;
  const buttons = gsap.utils.toArray<HTMLElement>('[data-magnetic]').map((element) => ({
    element,
    x: gsap.quickTo(element, 'x', { duration: 0.4, ease: 'power3.out' }),
    y: gsap.quickTo(element, 'y', { duration: 0.4, ease: 'power3.out' }),
  }));
  const onMove = (e: PointerEvent) => {
    buttons.forEach(({ element, x, y }) => {
      const box = element.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const near = Math.abs(dx) < box.width / 2 + reach && Math.abs(dy) < box.height / 2 + reach;
      x(near ? dx * 0.2 : 0);
      y(near ? dy * 0.2 : 0);
    });
  };
  window.addEventListener('pointermove', onMove);
  return () => window.removeEventListener('pointermove', onMove);
}

function startSmoothScroll() {
  const lenis = new Lenis({ anchors: true });
  const raf = (time: number) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);

  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
  };
}

/** All home page motion. Nothing here runs with prefers-reduced-motion. */
export function useHomeMotion(scope: RefObject<HTMLElement>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      // The panel is only pinned on screens tall and wide enough to show all of it.
      // Same query as the `pin` screen in tailwind.config.js
      const canPin = '(min-width: 1024px) and (min-height: 580px)';

      media.add({ motion: '(prefers-reduced-motion: no-preference)', pin: canPin }, (context) => {
        const { motion, pin } = context.conditions as { motion: boolean; pin: boolean };
        if (!motion) return;
        animateHero();
        animateDemo(pin);
        animateTitles();
        animatePhotos();
        animateSteps();
        return startSmoothScroll();
      });

      media.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)',
        () => magneticButtons()
      );

      // Opening a question or swapping fonts changes the page height
      const page = scope.current;
      if (!page) return;
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(page);
      return () => observer.disconnect();
    },
    { scope }
  );
}
