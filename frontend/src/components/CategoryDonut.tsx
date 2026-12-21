import { Cell, Pie, PieChart } from 'recharts';
import type { TransactionByCategory } from '../types';
import { categoryLabel, formatCurrency, formatPercent } from '../utils/format';

const COLORS = [1, 2, 3, 4, 5, 6].map((n) => `var(--chart-${n})`);

/** Sorts by amount and folds the smallest categories so every slice has its own color. */
function toSlices(categories: TransactionByCategory[]) {
  const sorted = [...categories].sort((a, b) => b.amount - a.amount);
  if (sorted.length <= COLORS.length) return sorted;

  const kept = sorted.slice(0, COLORS.length - 1);
  const rest = sorted.slice(COLORS.length - 1);
  return [
    ...kept,
    {
      category: `Demais (${rest.length})`,
      amount: rest.reduce((sum, c) => sum + c.amount, 0),
      percentage: rest.reduce((sum, c) => sum + c.percentage, 0),
    },
  ];
}

export default function CategoryDonut({ categories }: { categories: TransactionByCategory[] }) {
  if (categories.length === 0) {
    return <p className="py-12 text-center text-muted">Nenhuma despesa para mostrar.</p>;
  }

  const slices = toSlices(categories);

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      {/* The list beside the chart carries the same data for screen readers */}
      <div aria-hidden="true">
        <PieChart width={180} height={180} accessibilityLayer={false}>
          <Pie
            data={slices}
            dataKey="amount"
            nameKey="category"
            innerRadius={58}
            outerRadius={88}
            startAngle={90}
            endAngle={-270}
            stroke="var(--surface)"
            strokeWidth={3}
            isAnimationActive={false}
          >
            {slices.map((slice, index) => (
              <Cell key={slice.category} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </div>
      <ul className="flex min-w-0 flex-1 basis-60 flex-col gap-3 text-sm">
        {slices.map((slice, index) => (
          <li key={slice.category} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-3 w-3 flex-none rounded-[3px] border border-field"
              style={{ backgroundColor: COLORS[index] }}
            />
            <span className="min-w-0 flex-1 truncate">{categoryLabel(slice.category)}</span>
            <span className="whitespace-nowrap font-mono font-semibold">
              {formatCurrency(slice.amount)}
            </span>
            <span className="w-10 text-right text-muted">{formatPercent(slice.percentage, 0)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
