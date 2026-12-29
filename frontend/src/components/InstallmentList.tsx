import type { Installment } from '../types';
import { formatCurrency, formatDay } from '../utils/format';
import HoldButton from './HoldButton';

interface InstallmentListProps {
  installments: Installment[];
  onDelete: (id: number) => void;
}

export default function InstallmentList({ installments, onDelete }: InstallmentListProps) {
  return (
    <ul className="card overflow-hidden">
      {installments.map(({ id, description, count, remainingAmount, next }) => (
        <li
          key={id}
          className="flex items-center gap-4 border-t border-line px-4 py-3 first:border-t-0 sm:px-6"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{description}</p>
            <p className="text-[13px] text-muted">
              {next
                ? `Parcela ${next.number} de ${count}, ${formatCurrency(next.amount)}, vence em ${formatDay(next.dueDate)}`
                : `As ${count} parcelas já venceram`}
            </p>
            {next && (
              <p className="text-[13px] text-muted">A vencer: {formatCurrency(remainingAmount)}</p>
            )}
          </div>
          <HoldButton
            label="Excluir"
            description={`Excluir ${description} e todas as parcelas`}
            onConfirm={() => onDelete(id)}
          />
        </li>
      ))}
    </ul>
  );
}
