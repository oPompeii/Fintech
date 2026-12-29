import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import CategoryDonut from '../components/CategoryDonut';
import FlowChart from '../components/FlowChart';
import MetricCard from '../components/MetricCard';
import SegmentedControl from '../components/SegmentedControl';
import TransactionRow from '../components/TransactionRow';
import { api } from '../services/api';
import { useTransactionStore } from '../store/transactionStore';
import type { DashboardSummary, TransactionByCategory } from '../types';
import { FLOW_RANGE, getFlow, getSavingsRate, type FlowPeriod } from '../utils/flow';
import { formatCurrency, formatMonthYear, formatPercent, todayISO } from '../utils/format';

const PERIOD_KEY = 'mf-chart-period';
const PERIODS: { value: FlowPeriod; label: string }[] = [
  { value: 'day', label: 'Diário' },
  { value: 'week', label: 'Semanal' },
  { value: 'month', label: 'Mensal' },
];

function getSavedPeriod(): FlowPeriod {
  try {
    const saved = localStorage.getItem(PERIOD_KEY);
    return PERIODS.find(({ value }) => value === saved)?.value ?? 'month';
  } catch {
    return 'month';
  }
}

export default function DashboardPage() {
  const { transactions, fetchTransactions } = useTransactionStore();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [categories, setCategories] = useState<TransactionByCategory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showBalance, setShowBalance] = useState(true);
  const [period, setPeriod] = useState(getSavedPeriod);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [summaryData, categoriesData] = await Promise.all([
          api.get<DashboardSummary>('/dashboard/summary'),
          api.get<TransactionByCategory[]>('/dashboard/categories'),
          fetchTransactions(),
        ]);
        setCategories(categoriesData);
        setSummary(summaryData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar dashboard');
      }
    };
    loadData();
  }, [fetchTransactions]);

  const today = todayISO();
  const flow = useMemo(() => getFlow(transactions, period, today), [transactions, period, today]);
  const savingsRate = getSavingsRate(transactions, today.slice(0, 7));
  const [year, month] = today.split('-').map(Number);

  const changePeriod = (value: FlowPeriod) => {
    setPeriod(value);
    try {
      localStorage.setItem(PERIOD_KEY, value);
    } catch {
      /* storage blocked: the choice lasts until the page closes */
    }
  };

  return (
    <AppLayout title="Dashboard">
      {error && (
        <p role="alert" className="card p-4 text-expense">
          {error}
        </p>
      )}

      {!summary && !error && (
        <div role="status" aria-label="Carregando dashboard" className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-32" />
            ))}
          </div>
          <div className="skeleton h-80" />
        </div>
      )}

      {summary && (
        <>
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-4">
            <MetricCard
              label="Saldo"
              value={showBalance ? formatCurrency(summary.balance) : 'R$ •••••'}
            >
              <span className="flex items-center justify-between gap-2">
                Saldo atual
                <button
                  type="button"
                  onClick={() => setShowBalance(!showBalance)}
                  aria-label={showBalance ? 'Ocultar saldo' : 'Mostrar saldo'}
                  className="-my-3 -mr-3 flex h-11 w-11 items-center justify-center rounded-lg text-accent"
                >
                  {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </span>
            </MetricCard>
            <MetricCard label="Receitas" value={formatCurrency(summary.totalIncome)}>
              <span className="text-income">Total recebido</span>
            </MetricCard>
            <MetricCard label="Despesas" value={formatCurrency(summary.totalExpense)}>
              <span className="text-expense">Total gasto</span>
            </MetricCard>
            <MetricCard label="Transações" value={summary.transactionCount.toLocaleString('pt-BR')}>
              No período
            </MetricCard>
          </div>

          {transactions.length === 0 ? (
            <div className="card flex flex-col items-center gap-4 p-12 text-center">
              <h2 className="text-lg font-bold text-title">Nenhuma transação ainda</h2>
              <p className="max-w-sm text-muted">
                Adicione suas receitas e despesas para visualizar seu fluxo financeiro.
              </p>
              <Link to="/transactions" className="btn-primary">
                Adicionar transação
              </Link>
            </div>
          ) : (
            <>
              <section className="card p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-title">Fluxo financeiro</h2>
                    <p className="text-[13px] text-muted">{FLOW_RANGE[period]}</p>
                  </div>
                  <div className="w-full sm:w-80">
                    <SegmentedControl
                      label="Período do gráfico"
                      value={period}
                      options={PERIODS}
                      onChange={changePeriod}
                    />
                  </div>
                </div>
                <p className="mb-4 mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  <span className="text-accent">Receitas (linha cheia)</span>
                  <span className="text-expense">Despesas (tracejada)</span>
                </p>
                <FlowChart data={flow} />
              </section>

              <div className="grid gap-6 xl:grid-cols-[5fr_3fr]">
                <section className="card min-w-0 p-4 sm:p-6">
                  <h2 className="mb-4 text-lg font-bold text-title">Despesas por categoria</h2>
                  <CategoryDonut categories={categories} />
                </section>
                <section className="rounded-xl bg-panel p-6 text-paper">
                  <h2 className="text-lg font-bold">Taxa de economia</h2>
                  <p className="text-[13px] text-paper/75">{formatMonthYear(year, month - 1)}</p>
                  <p className="mt-4 font-mono text-4xl font-semibold">
                    {savingsRate === null ? '—' : formatPercent(savingsRate)}
                  </p>
                  <div
                    aria-hidden="true"
                    className="my-4 h-2 overflow-hidden rounded-full bg-paper/20"
                  >
                    <div
                      className="h-full origin-left rounded-full bg-signal"
                      style={{ transform: `scaleX(${Math.max(0, savingsRate ?? 0) / 100})` }}
                    />
                  </div>
                  <p className="text-sm text-signal">
                    {savingsRate === null && 'Sem receitas neste mês'}
                    {savingsRate !== null && savingsRate < 0 && 'Você gastou mais do que recebeu'}
                    {savingsRate !== null && savingsRate >= 0 && '(Receitas − Despesas) ÷ Receitas'}
                  </p>
                </section>
              </div>

              <section className="card overflow-hidden">
                <div className="flex items-center justify-between border-b border-line px-4 py-2 sm:px-6">
                  <h2 className="text-lg font-bold text-title">Transações recentes</h2>
                  <Link
                    to="/transactions"
                    className="inline-flex min-h-[44px] items-center font-semibold text-accent"
                  >
                    Ver todas
                  </Link>
                </div>
                <ul>
                  {transactions.slice(0, 6).map((transaction) => (
                    <TransactionRow key={transaction.id} transaction={transaction} />
                  ))}
                </ul>
              </section>
            </>
          )}
        </>
      )}
    </AppLayout>
  );
}
