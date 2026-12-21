import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import CategoryDonut from '../components/CategoryDonut';
import MetricCard from '../components/MetricCard';
import TransactionRow from '../components/TransactionRow';
import { useTransactionStore } from '../store/transactionStore';
import { formatCurrency, formatMonthYear, formatPercent } from '../utils/format';

function pctChange(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return ((current - previous) / Math.abs(previous)) * 100;
}

export default function ReportsPage() {
  const { transactions, fetchTransactions, isLoading, error } = useTransactionStore();

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth()); // 0-indexed

  useEffect(() => {
    // The store keeps the error message, shown below
    fetchTransactions().catch(() => undefined);
  }, [fetchTransactions]);

  const goToPrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const monthLabel = formatMonthYear(year, month);
  const previousMonthName = new Date(year, month - 1).toLocaleDateString('pt-BR', {
    month: 'long',
  });

  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();

  const filterByMonth = useCallback(
    (y: number, m: number) =>
      transactions.filter((t) => {
        const d = new Date(t.date);
        return d.getUTCFullYear() === y && d.getUTCMonth() === m;
      }),
    [transactions]
  );

  const monthTransactions = useMemo(
    () =>
      filterByMonth(year, month).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [filterByMonth, year, month]
  );

  const prevMonthTransactions = useMemo(() => {
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    return filterByMonth(prevYear, prevMonth);
  }, [filterByMonth, year, month]);

  const summary = useMemo(() => {
    const totalIncome = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      count: monthTransactions.length,
    };
  }, [monthTransactions]);

  const prevSummary = useMemo(() => {
    const totalIncome = prevMonthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = prevMonthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { totalIncome, totalExpense, balance: totalIncome - totalExpense };
  }, [prevMonthTransactions]);

  const categories = useMemo(() => {
    const expenses = monthTransactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((sum, t) => sum + t.amount, 0);
    const byCategory: Record<string, number> = {};
    expenses.forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount;
    });
    return Object.entries(byCategory)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [monthTransactions]);

  const incomeChange = pctChange(summary.totalIncome, prevSummary.totalIncome);
  const expenseChange = pctChange(summary.totalExpense, prevSummary.totalExpense);
  const balanceChange = pctChange(summary.balance, prevSummary.balance);

  const renderChange = (change: number | null, invert = false) => {
    if (change === null) return `Sem dados em ${previousMonthName}`;
    const positive = invert ? change <= 0 : change >= 0;
    return (
      <span className={positive ? 'text-income' : 'text-expense'}>
        {formatPercent(Math.abs(change))} {change >= 0 ? 'acima de' : 'abaixo de'}{' '}
        {previousMonthName}
      </span>
    );
  };

  const arrowClass =
    'flex h-11 w-11 items-center justify-center rounded-lg text-accent disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <AppLayout title="Relatório mensal">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="card flex items-center gap-2 p-1">
          <button
            type="button"
            onClick={goToPrevMonth}
            className={`${arrowClass} print:hidden`}
            aria-label="Mês anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <h2 aria-live="polite" className="w-44 text-center font-semibold">
            {monthLabel}
          </h2>
          <button
            type="button"
            onClick={goToNextMonth}
            disabled={isCurrentMonth}
            className={`${arrowClass} print:hidden`}
            aria-label="Próximo mês"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        <button type="button" onClick={() => window.print()} className="btn-primary print:hidden">
          Exportar relatório
        </button>
      </div>

      {error && (
        <p role="alert" className="card p-4 text-expense">
          {error}
        </p>
      )}

      {isLoading && transactions.length === 0 ? (
        <div role="status" aria-label="Carregando relatório" className="skeleton h-96" />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-4">
            <MetricCard label="Saldo" value={formatCurrency(summary.balance)}>
              {renderChange(balanceChange)}
            </MetricCard>
            <MetricCard label="Receitas" value={formatCurrency(summary.totalIncome)}>
              {renderChange(incomeChange)}
            </MetricCard>
            <MetricCard label="Despesas" value={formatCurrency(summary.totalExpense)}>
              {renderChange(expenseChange, true)}
            </MetricCard>
            <MetricCard label="Transações" value={String(summary.count)}>
              No mês
            </MetricCard>
          </div>

          <section className="card p-4 sm:p-6">
            <h2 className="mb-4 text-lg font-bold text-title">Despesas por categoria</h2>
            <CategoryDonut categories={categories} />
          </section>

          <section className="card overflow-hidden">
            <h2 className="border-b border-line px-4 py-4 text-lg font-bold text-title sm:px-6">
              Transações do mês
            </h2>
            {monthTransactions.length > 0 ? (
              <ul>
                {monthTransactions.map((transaction) => (
                  <TransactionRow key={transaction.id} transaction={transaction} />
                ))}
              </ul>
            ) : (
              <p className="p-12 text-center text-muted">Nenhuma transação neste mês.</p>
            )}
          </section>
        </>
      )}
    </AppLayout>
  );
}
