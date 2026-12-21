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
    <section id="painel" className="mx-auto max-w-[1216px] px-4 py-12 lg:px-8 lg:py-24">
      <div className="mb-8 max-w-2xl lg:mb-12">
        <h2 className="overflow-hidden pb-1 text-[28px] font-bold leading-tight text-title lg:text-4xl">
          <span data-reveal-title className="block">
            Seu mês inteiro em uma tela
          </span>
        </h2>
        <p data-reveal className="mt-4 leading-relaxed text-muted lg:text-[17px]">
          O painel soma o que entrou, o que saiu e mostra para onde o dinheiro foi. Você registra,
          ele organiza.
        </p>
      </div>

      <figure style={{ perspective: 1400 }}>
        <div
          data-demo
          aria-hidden="true"
          className="card grid origin-top gap-6 p-4 lg:grid-cols-3 lg:p-8"
        >
          {METRICS.map(({ label, value, color }) => (
            <div key={label} className="border-b border-line pb-4 lg:border-b-0 lg:pb-0">
              <p className="text-sm text-muted">{label}</p>
              <p
                data-count={value}
                className={`mt-1 font-mono text-2xl font-semibold lg:text-[32px] ${color}`}
              >
                {formatCurrency(value)}
              </p>
            </div>
          ))}

          <div className="lg:col-span-2 lg:border-t lg:border-line lg:pt-6">
            <p className="font-semibold text-title">Receitas e despesas</p>
            <svg viewBox="0 0 600 200" className="mt-4 w-full">
              <defs>
                <clipPath id="demo-chart-reveal">
                  <rect data-demo-chart width="600" height="200" />
                </clipPath>
              </defs>
              {[20, 70, 120, 170].map((y) => (
                <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="var(--border)" />
              ))}
              <g clipPath="url(#demo-chart-reveal)" fill="none" strokeWidth="4">
                <path
                  d="M0 82C60 82 60 44 120 44S180 82 240 82S300 52 360 52S420 82 480 82S540 34 600 34V190H0Z"
                  fill="var(--chart-4)"
                  opacity="0.3"
                />
                <path
                  d="M0 82C60 82 60 44 120 44S180 82 240 82S300 52 360 52S420 82 480 82S540 34 600 34"
                  stroke="var(--accent)"
                />
                <path
                  d="M0 118C60 118 60 126 120 126S180 116 240 116S300 134 360 134S420 128 480 128S540 142 600 142"
                  stroke="var(--expense)"
                  strokeDasharray="10 8"
                />
              </g>
            </svg>
          </div>

          <div className="border-t border-line pt-6">
            <p className="font-semibold text-title">Despesas por categoria</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {EXPENSES.map(({ category, amount }) => (
                <li key={category}>
                  <div className="flex justify-between gap-4">
                    <span>{category}</span>
                    <span className="font-mono font-semibold">{formatCurrency(amount)}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-segment">
                    <div
                      data-demo-bar
                      className="h-full origin-left rounded-full bg-accent"
                      style={{ width: `${(amount / EXPENSES[0].amount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p
            data-demo-insight
            className="rounded-lg bg-panel p-4 leading-relaxed text-paper lg:col-span-3"
          >
            Você guardou {formatPercent(SAVINGS_RATE)} do que recebeu neste mês. Habitação foi seu
            maior gasto.
          </p>
        </div>
        <figcaption className="mt-4 text-sm text-muted">
          Exemplo com dados fictícios: receitas de {formatCurrency(INCOME)}, despesas de{' '}
          {formatCurrency(EXPENSE)} e saldo de {formatCurrency(BALANCE)}.
        </figcaption>
      </figure>
    </section>
  );
}
