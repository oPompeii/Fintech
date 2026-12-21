import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MonthlyFlow } from '../utils/monthlyFlow';
import { formatCurrency } from '../utils/format';

function formatAxis(value: number): string {
  if (value >= 1_000_000) return `R$ ${(value / 1_000_000).toLocaleString('pt-BR')} mi`;
  if (value >= 1_000) return `R$ ${(value / 1_000).toLocaleString('pt-BR')} mil`;
  return `R$ ${value.toLocaleString('pt-BR')}`;
}

const TICK = { fill: 'var(--text-muted)', fontSize: 12 };

export default function FlowChart({ data }: { data: MonthlyFlow[] }) {
  return (
    <>
      <div aria-hidden="true" className="h-60 w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
          initialDimension={{ width: 320, height: 240 }}
        >
          <ComposedChart
            data={data}
            margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
            accessibilityLayer={false}
          >
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={TICK} dy={8} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={TICK}
              tickFormatter={formatAxis}
              width={72}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text)',
              }}
              formatter={(value, name) => [formatCurrency(Number(value)), String(name)]}
            />
            <Area
              type="monotone"
              dataKey="income"
              name="Receitas"
              stroke="var(--accent)"
              strokeWidth={3}
              fill="var(--chart-4)"
              fillOpacity={0.3}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="expense"
              name="Despesas"
              stroke="var(--expense)"
              strokeWidth={3}
              strokeDasharray="8 6"
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <ul className="sr-only">
        {data.map(({ month, income, expense }) => (
          <li key={month}>
            {month}: receitas {formatCurrency(income)}, despesas {formatCurrency(expense)}
          </li>
        ))}
      </ul>
    </>
  );
}
