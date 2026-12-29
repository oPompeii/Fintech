import { useId, useState, type FormEvent } from 'react';
import { useCardStore } from '../store/cardStore';
import { useTransactionStore } from '../store/transactionStore';
import type { Transaction } from '../types';
import { categoryLabel, formatCurrency, parseAmount, todayISO } from '../utils/format';
import CardForm from './CardForm';
import ProgressButton from './ProgressButton';
import SegmentedControl from './SegmentedControl';
import TextField from './TextField';

const CATEGORIES = [
  'Salario',
  'Alimentação',
  'Transporte',
  'Habitação',
  'Utilidades',
  'Lazer',
  'Saúde',
  'Educação',
  'Shopping',
  'Outro',
];

/** Same limits as the API */
function parseCount(text: string): number | null {
  const count = Number(text);
  return Number.isInteger(count) && count >= 2 && count <= 48 ? count : null;
}

export default function TransactionForm() {
  const { createTransaction, createInstallment } = useTransactionStore();
  const { card, status: cardStatus } = useCardStore();
  const categoryId = useId();
  const [type, setType] = useState<Transaction['type']>('expense');
  const [payment, setPayment] = useState<'single' | 'installments'>('single');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [count, setCount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const inInstallments = type === 'expense' && payment === 'installments';
  const parsedAmount = parseAmount(amount);
  const parsedCount = parseCount(count);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;

    if (!description.trim()) return setError('Escreva uma descrição para a transação.');
    if (!category) return setError('Escolha uma categoria.');
    if (parsedAmount === null) return setError('Digite um valor maior que zero, como 49,90.');
    if (inInstallments && !parsedCount) return setError('Digite de 2 a 48 parcelas.');
    if (!date) return setError('Escolha uma data.');

    setError(null);
    setBusy(true);
    const shared = { description: description.trim(), category };
    try {
      if (inInstallments && parsedCount) {
        await createInstallment({
          ...shared,
          totalAmount: parsedAmount,
          count: parsedCount,
          purchaseDate: date,
        });
      } else {
        await createTransaction({ ...shared, type, amount: parsedAmount, date });
      }
      setDescription('');
      setCategory('');
      setAmount('');
      setCount('');
      setDate(todayISO());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar transação');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <SegmentedControl
        label="Tipo"
        value={type}
        onChange={setType}
        options={[
          { value: 'expense', label: 'Despesa' },
          { value: 'income', label: 'Receita' },
        ]}
      />
      {type === 'expense' && (
        <SegmentedControl
          label="Pagamento"
          value={payment}
          onChange={setPayment}
          options={[
            { value: 'single', label: 'À vista' },
            { value: 'installments', label: 'Parcelada' },
          ]}
        />
      )}

      {inInstallments && !card && cardStatus === 'ready' ? (
        <>
          <p className="text-sm leading-relaxed">
            Para saber quando cada parcela vence, informe antes os dois dias que aparecem na sua
            fatura.
          </p>
          <CardForm />
        </>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <TextField
            label="Descrição"
            placeholder={inInstallments ? 'Ex.: Geladeira' : 'Ex.: Supermercado'}
            maxLength={inInstallments ? 200 : 255}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex flex-col gap-2">
            <label htmlFor={categoryId} className="label">
              Categoria
            </label>
            <select
              id={categoryId}
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Selecione uma categoria</option>
              {CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {categoryLabel(option)}
                </option>
              ))}
            </select>
          </div>
          <TextField
            label={inInstallments ? 'Valor total (R$)' : 'Valor (R$)'}
            inputMode="decimal"
            placeholder="0,00"
            className="font-mono"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {inInstallments && (
            <TextField
              label="Número de parcelas"
              inputMode="numeric"
              maxLength={2}
              placeholder="10"
              className="font-mono"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          )}
          <TextField
            label={inInstallments ? 'Data da compra' : 'Data'}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          {inInstallments && (
            <p className="text-[13px] leading-relaxed text-muted">
              {parsedAmount && parsedCount
                ? `Cerca de ${formatCurrency(parsedAmount / parsedCount)} por parcela. `
                : ''}
              Cada parcela entra nas despesas no dia em que a fatura vence.
            </p>
          )}
          <div role="alert" className="text-sm text-expense">
            {error}
          </div>
          <ProgressButton
            busy={busy}
            label={inInstallments ? 'Adicionar compra' : 'Adicionar transação'}
            busyLabel="Salvando…"
          />
        </form>
      )}
    </div>
  );
}
