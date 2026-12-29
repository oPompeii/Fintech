import type { ReactNode } from 'react';
import type { Transaction } from '../types';
import { categoryLabel, formatDay, formatSignedCurrency } from '../utils/format';

interface TransactionRowProps {
  transaction: Transaction;
  action?: ReactNode;
}

export default function TransactionRow({ transaction, action }: TransactionRowProps) {
  return (
    <li className="flex items-center gap-3 border-t border-line px-4 py-3 first:border-t-0 sm:gap-4 sm:px-6">
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{transaction.description}</p>
        <p className="flex flex-wrap gap-x-4 text-[13px] text-muted">
          <span>{categoryLabel(transaction.category)}</span>
          <span className="whitespace-nowrap">{formatDay(transaction.date)}</span>
        </p>
      </div>
      <p
        className={`whitespace-nowrap font-mono text-sm font-semibold ${
          transaction.type === 'expense' ? 'text-expense' : 'text-income'
        }`}
      >
        {formatSignedCurrency(transaction)}
      </p>
      {action}
    </li>
  );
}
