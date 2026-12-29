import Photo, { PHOTOS } from './Photo';
import { formatCurrency, formatPercent } from '../../utils/format';

// Fictional month, shown only as an example. The totals below add up.
const INCOME = 6100;
const EXPENSES = [
  { category: 'Habitação', amount: 1450 },
  { category: 'Alimentação', amount: 612 },
  { category: 'Transporte', amount: 230 },
  { category: 'Utilidades', amount: 149 },
  { category: 'Lazer', amount: 86 },
  { category: 'Saúde', amount: 75 },
];
const EXPENSE = EXPENSES.reduce((sum, { amount }) => sum + amount, 0);
const BALANCE = INCOME - EXPENSE;
const SAVINGS_RATE = (BALANCE / INCOME) * 100;

const METRICS = [
  { label: 'Saldo', value: BALANCE, color: '' },
  { label: 'Receitas', value: INCOME, color: 'text-income' },
  { label: 'Despesas', value: EXPENSE, color: 'text-expense' },
];

export default function ProductDemo() {
  return (
    <section
      id="painel"
      data-theme="dark"
      className="relative overflow-hidden bg-night text-paper pin:h-screen"
    >
      {/* The photo opens from a small window to the whole screen, then the panel arrives over it */}
      <div data-scene-window className="relative h-[62svh] pin:absolute pin:inset-0 pin:h-auto">
        <div data-scene-photo className="h-full">
          <Photo id={PHOTOS.pool} className="object-[60%_60%]" />
        </div>
        <div
          data-scene-shade
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night to-night/20 pin:bg-none pin:bg-night/70"
        />
      </div>

      <h2 className="relative -mt-[1.2em] overflow-hidden px-4 pb-[0.2em] text-center font-display text-[clamp(44px,7.6vw,128px)] leading-[1.06] tracking-[-0.02em] pin:absolute pin:inset-x-0 pin:top-1/2 pin:mt-0 pin:-translate-y-1/2">
        <span data-scene-title className="mx-auto block max-w-[8.5em]">
          Seu mês inteiro em uma tela
        </span>
      </h2>

      <figure
        data-scene-panel
        className="relative mx-auto max-w-[1120px] px-4 pb-16 pt-8 lg:px-8 pin:absolute pin:inset-x-0 pin:top-[calc(50%+34px)] pin:-translate-y-1/2 pin:py-0"
      >
        <div
          data-demo
          aria-hidden="true"
          className="grid gap-6 bg-night/95 p-5 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-4 lg:p-7"
        >
          {METRICS.map(({ label, value, color }) => (
            <div key={label} className="border-b border-line pb-4 lg:border-b-0 lg:pb-0">
              <p className="text-sm text-muted">{label}</p>
              <p
                data-count={value}
                className={`mt-1 font-display text-[34px] leading-tight tabular-nums lg:text-[clamp(32px,3vw,44px)] ${color}`}
              >
                {formatCurrency(value)}
              </p>
            </div>
          ))}

          <div className="lg:col-span-2 lg:border-t lg:border-line lg:pt-3">
            <p className="font-semibold text-title">Receitas e despesas</p>
            <svg
              viewBox="0 0 600 200"
              preserveAspectRatio="none"
              className="mt-2 h-[clamp(130px,29vh,250px)] w-full"
            >
              <defs>
                <clipPath id="demo-chart-reveal">
                  <rect data-demo-chart width="600" height="200" />
                </clipPath>
              </defs>
              {[20, 70, 120, 170].map((y) => (
                <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="var(--border)" />
              ))}
              <g clipPath="url(#demo-chart-reveal)" fill="none" strokeWidth="3">
                <path
                  d="M0 82C60 82 60 44 120 44S180 82 240 82S300 52 360 52S420 82 480 82S540 34 600 34V190H0Z"
                  fill="var(--chart-4)"
                  opacity="0.3"
                />
                <path
                  d="M0 82C60 82 60 44 120 44S180 82 240 82S300 52 360 52S420 82 480 82S540 34 600 34"
                  stroke="var(--text)"
                />
                <path
                  d="M0 118C60 118 60 126 120 126S180 116 240 116S300 134 360 134S420 128 480 128S540 142 600 142"
                  stroke="var(--expense)"
                  strokeDasharray="10 8"
                />
              </g>
            </svg>
          </div>

          <div className="border-t border-line pt-3">
            <p className="font-semibold text-title">Despesas por categoria</p>
            <ul className="mt-2 flex flex-col gap-1.5 text-[13px]">
              {EXPENSES.map(({ category, amount }) => (
                <li key={category}>
                  <div className="flex justify-between gap-4">
                    <span>{category}</span>
                    <span className="font-mono font-semibold">{formatCurrency(amount)}</span>
                  </div>
                  <div className="mt-1 h-[3px] overflow-hidden bg-paper/15">
                    <div
                      data-demo-bar
                      className="h-full origin-left bg-paper"
                      style={{ width: `${(amount / EXPENSES[0].amount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p
            data-demo-insight
            className="border-t border-line pt-3 text-sm leading-relaxed lg:col-span-3"
          >
            Você guardou {formatPercent(SAVINGS_RATE)} do que recebeu neste mês. Habitação foi seu
            maior gasto.
          </p>
        </div>
        <figcaption className="mt-2 text-xs text-paper/80">
          Exemplo com dados fictícios: receitas de {formatCurrency(INCOME)}, despesas de{' '}
          {formatCurrency(EXPENSE)} e saldo de {formatCurrency(BALANCE)}.
        </figcaption>
      </figure>
    </section>
  );
}
