import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { formatCurrency } from '../utils/format';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MAX_PARALLAX = 12;

function animateHero() {
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('[data-hero-photo]', { opacity: 0, duration: 1.2 })
    .from('[data-hero-title]', { yPercent: 110, duration: 0.9 }, '-=0.6')
    .from('[data-hero-item]', { y: 24, opacity: 0, duration: 0.6, stagger: 0.12 }, '-=0.4');

  // The photo moves slower than the page while the hero leaves the screen
  gsap.to('[data-hero-scroll]', {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
  });
}

function animateReveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal-title]').forEach((title) => {
    // The parent clips the title, so it is also the element that marks the position
    gsap.from(title, {
      yPercent: 110,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: title.parentElement, start: 'top 85%' },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 90%' },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
    gsap
      .timeline({ scrollTrigger: { trigger: row, start: 'top 88%' } })
      .from(row.querySelector('[data-row-line]'), {
        scaleX: 0,
        duration: 0.9,
        ease: 'power3.inOut',
      })
      .from(row.querySelector('[data-row-content]'), { y: 20, opacity: 0, duration: 0.6 }, 0.25);
  });
}

function animateDemo() {
  // The panel starts tilted back and settles as it enters the screen
  gsap.from('[data-demo]', {
    rotationX: 18,
    scale: 0.94,
    ease: 'none',
    scrollTrigger: { trigger: '[data-demo]', start: 'top bottom', end: 'top 45%', scrub: 0.6 },
  });

  const timeline = gsap.timeline({ scrollTrigger: { trigger: '[data-demo]', start: 'top 70%' } });

  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
    const counter = { value: 0 };
    timeline.to(
      counter,
      {
        value: Number(element.dataset.count),
        duration: 1.6,
        ease: 'power2.out',
        onUpdate: () => {
          element.textContent = formatCurrency(counter.value);
        },
      },
      0
    );
  });

  timeline
    .from('[data-demo-chart]', { scaleX: 0, duration: 1.8, ease: 'power2.inOut' }, 0.2)
    .from('[data-demo-bar]', { scaleX: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 0.4)
    .from('[data-demo-insight]', { y: 24, opacity: 0, duration: 0.6 }, 1.6);
}

function animateSteps() {
  gsap.from('[data-steps-line]', {
    scaleY: 0,
    ease: 'none',
    scrollTrigger: { trigger: '[data-steps]', start: 'top 70%', end: 'bottom 60%', scrub: 0.4 },
  });

  gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
    gsap
      .timeline({ scrollTrigger: { trigger: step, start: 'top 72%' } })
      .from(step.querySelector('[data-step-number]'), {
        scale: 0,
        duration: 0.5,
        ease: 'back.out(2)',
      })
      .from(step.querySelector('[data-step-content]'), { x: 32, opacity: 0, duration: 0.6 }, 0.1);
  });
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

function followMouse() {
  const moveX = gsap.quickTo('[data-hero-parallax]', 'x', { duration: 0.8 });
  const moveY = gsap.quickTo('[data-hero-parallax]', 'y', { duration: 0.8 });
  const onMove = (e: PointerEvent) => {
    moveX((e.clientX / window.innerWidth - 0.5) * 2 * MAX_PARALLAX);
    moveY((e.clientY / window.innerHeight - 0.5) * 2 * MAX_PARALLAX);
  };
  window.addEventListener('pointermove', onMove);
  return () => window.removeEventListener('pointermove', onMove);
}

/** All home page motion. Nothing here runs with prefers-reduced-motion. */
export function useHomeMotion(scope: RefObject<HTMLElement>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        animateHero();
        animateReveals();
        animateDemo();
        animateSteps();
        return startSmoothScroll();
      });

      media.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)',
        followMouse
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
