import { useState, type FormEvent } from 'react';
import { useCardStore } from '../store/cardStore';
import TextField from './TextField';

const parseDay = (text: string): number | null => {
  const day = Number(text);
  return /^\d{1,2}$/.test(text.trim()) && day >= 1 && day <= 31 ? day : null;
};

interface CardFormProps {
  cancelLabel?: string;
  onCancel?: () => void;
  onSaved?: () => void;
}

/** Asks only for the two days printed on the bill. */
export default function CardForm({ cancelLabel, onCancel, onSaved }: CardFormProps) {
  const { card, saveCard } = useCardStore();
  const [closing, setClosing] = useState(card ? String(card.closingDay) : '');
  const [due, setDue] = useState(card ? String(card.dueDay) : '');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const closingDay = parseDay(closing);
    const dueDay = parseDay(due);
    if (!closingDay || !dueDay) return setError('Digite os dois dias, de 1 a 31.');
    if (closingDay === dueDay) {
      return setError('O fechamento e o vencimento precisam ser em dias diferentes.');
    }

    setError(null);
    setBusy(true);
    try {
      await saveCard({ closingDay, dueDay });
      onSaved?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível salvar os dias.');
      setBusy(false);
    }
  };

  const field = { inputMode: 'numeric', maxLength: 2, className: 'font-mono' } as const;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <TextField
          {...field}
          label="Fecha no dia"
          placeholder="3"
          value={closing}
          onChange={(e) => setClosing(e.target.value)}
        />
        <TextField
          {...field}
          label="Vence no dia"
          placeholder="10"
          value={due}
          onChange={(e) => setDue(e.target.value)}
        />
      </div>
      <p role="alert" className="text-sm text-expense empty:hidden">
        {error}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" aria-disabled={busy} className="btn-primary">
          {busy ? 'Salvando…' : 'Salvar dias'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="link-button">
            {cancelLabel}
          </button>
        )}
      </div>
    </form>
  );
}
