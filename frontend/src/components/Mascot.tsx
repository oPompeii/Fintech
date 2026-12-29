import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export type MascotState = 'idle' | 'thinking' | 'happy';

interface MascotProps {
  /** idle: breathes, blinks and looks around. thinking: turns the page. happy: has an answer. */
  state?: MascotState;
  size?: number;
  className?: string;
}

const BODY =
  'M30 96a62 62 0 0 1 62-62h64a14 14 0 0 1 14 14v64a62 62 0 0 1-62 62H44a14 14 0 0 1-14-14z';
const EYE = 'M0 11a11 11 0 0 1 11-11h8a3 3 0 0 1 3 3v24a11 11 0 0 1-11 11H3a3 3 0 0 1-3-3z';

/** The brand mark come to life: one page is the body, the other follows behind it */
export default function Mascot({ state = 'idle', size = 72, className = '' }: MascotProps) {
  const ref = useRef<SVGSVGElement>(null);

  // Breathing, blinking, following the cursor and hopping: always on
  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      // Callbacks run later, outside the scope of useGSAP, so they need their own selector
      const part = gsap.utils.selector(svg);
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-m=body], [data-m=back]', { svgOrigin: '100 174' });
        gsap.set('[data-m=eye]', { transformOrigin: '50% 50%' });
        gsap.set('[data-m=shadow]', { transformOrigin: '50% 50%' });

        gsap.from('[data-m=all]', { y: 120, duration: 0.9, ease: 'back.out(1.5)' });
        const breath = { duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 };
        gsap.to('[data-m=breath]', {
          svgOrigin: '100 174',
          scaleY: 1.035,
          scaleX: 0.985,
          ...breath,
        });
        gsap.to('[data-m=back-breath]', { x: 3, ...breath, delay: 0.25 });

        let blinkCall: gsap.core.Tween;
        const blink = () => {
          gsap.to(part('[data-m=eye]'), { scaleY: 0.08, duration: 0.07, yoyo: true, repeat: 1 });
          blinkCall = gsap.delayedCall(gsap.utils.random(1.8, 4.5), blink);
        };
        blinkCall = gsap.delayedCall(1.6, blink);

        const lookX = gsap.quickTo('[data-m=look]', 'x', { duration: 0.45, ease: 'power3.out' });
        const lookY = gsap.quickTo('[data-m=look]', 'y', { duration: 0.45, ease: 'power3.out' });
        const onMove = (e: PointerEvent) => {
          const box = svg.getBoundingClientRect();
          const dx = e.clientX - (box.left + box.width / 2);
          const dy = e.clientY - (box.top + box.height / 2);
          const reach = Math.max(Math.hypot(dx, dy), 160);
          lookX((dx / reach) * 14);
          lookY((dy / reach) * 12);
        };

        // Anticipation, stretch in the air, squash on landing. The back page arrives late.
        let hop: gsap.core.Timeline | null = null;
        const onEnter = () => {
          if (hop?.isActive()) return;
          hop = gsap
            .timeline()
            .to(part('[data-m=body]'), {
              scaleY: 0.84,
              scaleX: 1.1,
              duration: 0.14,
              ease: 'power2.out',
            })
            .to(part('[data-m=jump]'), { y: -30, duration: 0.26, ease: 'power2.out' })
            .to(part('[data-m=body]'), { scaleY: 1.1, scaleX: 0.93, duration: 0.2 }, '<')
            .to(part('[data-m=back]'), { rotation: 9, duration: 0.26, ease: 'power2.out' }, '<0.05')
            .to(part('[data-m=shadow]'), { scale: 0.65, opacity: 0.12, duration: 0.26 }, '<')
            .to(part('[data-m=jump]'), { y: 0, duration: 0.22, ease: 'power2.in' })
            .to(part('[data-m=shadow]'), { scale: 1, opacity: 0.25, duration: 0.22 }, '<')
            .to(part('[data-m=body]'), { scaleY: 0.88, scaleX: 1.08, duration: 0.08 })
            .to(part('[data-m=body]'), {
              scaleY: 1,
              scaleX: 1,
              duration: 0.7,
              ease: 'elastic.out(1, 0.45)',
            })
            .to(
              part('[data-m=back]'),
              { rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' },
              '<-0.04'
            );
        };

        const target = svg.closest('button') ?? svg;
        window.addEventListener('pointermove', onMove);
        target.addEventListener('pointerenter', onEnter);
        return () => {
          blinkCall.kill();
          window.removeEventListener('pointermove', onMove);
          target.removeEventListener('pointerenter', onEnter);
        };
      });
    },
    { scope: ref }
  );

  // The mood changes with the state
  useGSAP(
    () => {
      const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const happy = state === 'happy';
      gsap.set('[data-m=eyes]', { autoAlpha: happy ? 0 : 1 });
      gsap.set('[data-m=smile]', { autoAlpha: happy ? 1 : 0 });
      if (still) return;

      if (state === 'thinking') {
        gsap.to('[data-m=mood]', { x: 6, y: -9, duration: 0.4, ease: 'power3.out' });
        gsap.to('[data-m=mood]', {
          x: -8,
          duration: 0.7,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.4,
        });
        gsap.fromTo(
          '[data-m=turn]',
          { svgOrigin: '170 104', scaleX: 1 },
          {
            scaleX: -0.55,
            duration: 0.55,
            ease: 'power2.inOut',
            yoyo: true,
            repeat: -1,
            repeatDelay: 0.1,
          }
        );
      }
      if (happy) {
        gsap
          .timeline()
          .fromTo('[data-m=nod]', { y: 0 }, { y: 9, duration: 0.13, ease: 'power2.out' })
          .to('[data-m=nod]', { y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
      }
    },
    { scope: ref, dependencies: [state], revertOnUpdate: true }
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 220 200"
      height={size}
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <ellipse data-m="shadow" cx="106" cy="189" rx="62" ry="6" fill="#000" opacity="0.25" />
      <g data-m="all">
        <g data-m="jump">
          <g data-m="nod">
            <g data-m="back">
              <g data-m="back-breath">
                <g data-m="turn">
                  <path d={BODY} transform="translate(27 0)" fill="var(--logo-2)" />
                </g>
              </g>
            </g>
            <g data-m="body">
              <g data-m="breath">
                {/* The outline keeps the same thin gap that separates the pages in the logo */}
                <path
                  d={BODY}
                  fill="var(--logo-1)"
                  stroke="var(--mascot-gap, var(--bg))"
                  strokeWidth="9"
                  paintOrder="stroke"
                />
                <g data-m="look">
                  <g data-m="mood">
                    <g data-m="eyes" fill="var(--logo-eye)">
                      <g transform="translate(72 84)">
                        <path data-m="eye" d={EYE} />
                      </g>
                      <g transform="translate(106 84)">
                        <path data-m="eye" d={EYE} />
                      </g>
                    </g>
                    <g
                      data-m="smile"
                      fill="none"
                      stroke="var(--logo-eye)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      style={{ visibility: 'hidden' }}
                    >
                      <path d="M70 108q12-18 24 0" />
                      <path d="M106 108q12-18 24 0" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
