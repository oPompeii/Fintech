import { useState, type ReactNode } from 'react';
import { Search } from 'lucide-react';
import Photo, { PHOTOS } from './Photo';

const BARS = [
  { label: 'Habitação', width: '100%' },
  { label: 'Alimentação', width: '42%' },
  { label: 'Transporte', width: '16%' },
  { label: 'Utilidades', width: '10%' },
];

const FEATURES: { title: string; visual: ReactNode }[] = [
  {
    title: 'Ver para onde o dinheiro vai',
    visual: (
      <ul className="flex flex-col gap-4 text-sm">
        {BARS.map(({ label, width }) => (
          <li key={label}>
            {label}
            <span className="mt-1.5 block h-1.5 bg-paper/15">
              <span className="feature-bar block h-full origin-left bg-paper" style={{ width }} />
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: 'Saber quanto sobrou',
    visual: (
      <>
        <p className="font-display text-[clamp(72px,8vw,120px)] leading-none">57,3%</p>
        <p className="mt-3 text-sm text-paper/75">Taxa de economia do mês de exemplo</p>
      </>
    ),
  },
  {
    title: 'Achar qualquer lançamento',
    visual: (
      <>
        <p className="flex items-center gap-3 border-b border-paper/40 pb-3 text-xl">
          <Search size={20} aria-hidden="true" />
          mercado
        </p>
        <p className="mt-4 flex justify-between gap-4">
          <span>Supermercado</span>
          <span className="font-mono">R$ 612,00</span>
        </p>
      </>
    ),
  },
  {
    title: 'Receber sugestões da IA',
    visual: (
      <>
        <p className="font-display text-[28px] leading-snug lg:text-[34px]">
          Habitação foi seu maior gasto neste mês.
        </p>
        <p className="mt-4 text-sm text-paper/75">Exemplo ilustrativo. A IA pode errar.</p>
      </>
    ),
  },
];

/** Pointing at a name shows that feature over the photo */
export default function Features() {
  const [active, setActive] = useState(0);

  return (
    <section id="recursos" data-theme="light" className="bg-bg text-ink">
      <div className="mx-auto grid max-w-[1376px] items-center gap-10 px-4 py-20 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20 lg:px-12 lg:py-32">
        <div className="order-last lg:order-none">
          <h2 className="text-lg text-muted">O que dá para fazer</h2>
          <ul className="mt-6 lg:mt-10">
            {FEATURES.map(({ title }, index) => (
              <li key={title} className="border-t border-line last:border-b">
                <button
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(index)}
                  className={`w-full py-5 text-left font-display text-[30px] leading-[1.1] transition-[color,transform] duration-500 ease-out lg:py-7 lg:text-[clamp(36px,3.6vw,54px)] ${
                    active === index ? 'text-title lg:translate-x-4' : 'text-smoke'
                  }`}
                >
                  {title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal-photo
          className="relative flex h-[440px] items-end overflow-hidden bg-night text-paper lg:h-[min(76vh,640px)]"
        >
          <div data-photo-drift className="absolute inset-x-0 -inset-y-[10%]">
            <Photo
              id={PHOTOS.terrace}
              sizes="(min-width: 1024px) 960px, 660px"
              className="object-[48%_50%]"
            />
          </div>
          <div
            key={active}
            className="feature-visual relative m-4 w-full bg-night/90 p-6 lg:m-6 lg:p-8"
          >
            {FEATURES[active].visual}
          </div>
        </div>
      </div>
    </section>
  );
}
