import { useId, useState, type FormEvent } from 'react';
import { useTransactionStore } from '../store/transactionStore';
import type { Transaction } from '../types';
import { categoryLabel, parseAmount, todayISO } from '../utils/format';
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

export default function TransactionForm() {
  const createTransaction = useTransactionStore((state) => state.createTransaction);
  const categoryId = useId();
  const [type, setType] = useState<Transaction['type']>('expense');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;

    const parsedAmount = parseAmount(amount);
    if (!description.trim()) return setError('Escreva uma descrição para a transação.');
    if (!category) return setError('Escolha uma categoria.');
    if (parsedAmount === null) return setError('Digite um valor maior que zero, como 49,90.');
    if (!date) return setError('Escolha uma data.');

    setError(null);
    setBusy(true);
    try {
      await createTransaction({
        type,
        description: description.trim(),
        category,
        amount: parsedAmount,
        date,
      });
      setDescription('');
      setCategory('');
      setAmount('');
      setDate(todayISO());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar transação');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <SegmentedControl
        label="Tipo"
        value={type}
        onChange={setType}
        options={[
          { value: 'expense', label: 'Despesa' },
          { value: 'income', label: 'Receita' },
        ]}
      />
      <TextField
        label="Descrição"
        placeholder="Ex.: Supermercado"
        maxLength={255}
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
        label="Valor (R$)"
        inputMode="decimal"
        placeholder="0,00"
        className="font-mono"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <TextField label="Data" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <div role="alert" className="text-sm text-expense">
        {error}
      </div>
      <ProgressButton busy={busy} label="Adicionar transação" busyLabel="Salvando…" />
    </form>
  );
}
