import { useEffect, useRef, useState } from 'react';
import AppLayout from '../components/AppLayout';
import HoldButton from '../components/HoldButton';
import InstallmentList from '../components/InstallmentList';
import SegmentedControl from '../components/SegmentedControl';
import TransactionForm from '../components/TransactionForm';
import TransactionRow from '../components/TransactionRow';
import { useCardStore } from '../store/cardStore';
import { useTransactionStore } from '../store/transactionStore';
import type { Transaction } from '../types';

type Filter = 'all' | Transaction['type'];

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'expense', label: 'Despesas' },
  { value: 'income', label: 'Receitas' },
];

export default function TransactionsPage() {
  const {
    transactions,
    installments,
    fetchTransactions,
    fetchInstallments,
    deleteTransaction,
    deleteInstallment,
    setError,
    isLoading,
    error,
  } = useTransactionStore();
  const card = useCardStore((state) => state.card);
  const listTitleRef = useRef<HTMLHeadingElement>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    // The store keeps the error message, shown below
    fetchTransactions().catch(() => undefined);
  }, [fetchTransactions]);

  useEffect(() => {
    // Runs again when the card days change, because the due dates follow them
    fetchInstallments().catch(() => setError('Não foi possível buscar as compras parceladas.'));
  }, [fetchInstallments, setError, card]);

  const handleDelete = async (id: number) => {
    try {
      await deleteTransaction(id);
      // The focused button is gone, so focus moves to a stable place
      listTitleRef.current?.focus();
    } catch {
      // The store keeps the error message, shown below
    }
  };

  const handleDeleteInstallment = async (id: number) => {
    try {
      await deleteInstallment(id);
      listTitleRef.current?.focus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível excluir a compra.');
    }
  };

  const term = search.trim().toLowerCase();
  const visible = transactions.filter(
    (t) => (filter === 'all' || t.type === filter) && t.description.toLowerCase().includes(term)
  );
  const isFirstLoad = isLoading && transactions.length === 0;

  return (
    <AppLayout title="Transações">
      <div className="grid items-start gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
        <section>
          <button
            type="button"
            aria-expanded={formOpen}
            aria-controls="transaction-form"
            onClick={() => setFormOpen(!formOpen)}
            className="btn-primary w-full lg:hidden"
          >
            {formOpen ? 'Fechar formulário' : 'Nova transação'}
          </button>
          <div
            id="transaction-form"
            className={`card mt-4 p-4 sm:p-6 lg:mt-0 lg:block ${formOpen ? '' : 'hidden'}`}
          >
            <h2 className="mb-4 text-lg font-bold text-title">Nova transação</h2>
            <TransactionForm />
          </div>
        </section>

        <section className="flex min-w-0 flex-col gap-4">
          {installments.length > 0 && (
            <div className="mb-2 flex flex-col gap-4">
              <h2 className="text-lg font-bold text-title">Compras parceladas</h2>
              <InstallmentList installments={installments} onDelete={handleDeleteInstallment} />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 ref={listTitleRef} tabIndex={-1} className="text-lg font-bold text-title">
                Suas transações
              </h2>
              <p aria-live="polite" className="text-[13px] text-muted">
                {visible.length} {visible.length === 1 ? 'transação' : 'transações'}
              </p>
            </div>
            <div className="w-full sm:w-80">
              <SegmentedControl
                label="Filtrar por tipo"
                value={filter}
                options={FILTERS}
                onChange={setFilter}
              />
            </div>
          </div>

          <input
            type="search"
            aria-label="Buscar por descrição"
            placeholder="Buscar por descrição"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />

          {error && (
            <p role="alert" className="card p-4 text-expense">
              {error}
            </p>
          )}

          {isFirstLoad ? (
            <div role="status" aria-label="Carregando transações" className="skeleton h-80" />
          ) : visible.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="font-semibold">Nenhuma transação encontrada</p>
              <p className="mt-1 text-sm text-muted">
                {transactions.length === 0
                  ? 'Adicione sua primeira receita ou despesa.'
                  : 'Tente outra busca ou outro filtro.'}
              </p>
            </div>
          ) : (
            <>
              <ul className="card overflow-hidden">
                {visible.map((transaction) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    action={
                      // An installment is deleted with its purchase, in the list above
                      transaction.installmentId === null && (
                        <HoldButton
                          label="Excluir"
                          description={`Excluir ${transaction.description}`}
                          onConfirm={() => handleDelete(transaction.id)}
                        />
                      )
                    }
                  />
                ))}
              </ul>
              <p className="text-[13px] text-muted">
                Para excluir, mantenha o botão pressionado até ele preencher.
              </p>
            </>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
