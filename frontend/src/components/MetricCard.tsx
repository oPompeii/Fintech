import type { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  children: ReactNode;
}

export default function MetricCard({ label, value, children }: MetricCardProps) {
  return (
    <div className="card min-w-0 p-4 sm:p-6">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 whitespace-nowrap font-mono text-base font-semibold sm:text-[22px]">
        {value}
      </p>
      <div className="mt-2 text-[13px] text-muted">{children}</div>
    </div>
  );
}
