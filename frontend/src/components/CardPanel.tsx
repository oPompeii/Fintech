import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useCardStore } from '../store/cardStore';
import type { Card } from '../types';
import { formatLongDay } from '../utils/format';
import CardForm from './CardForm';
import HoldButton from './HoldButton';

gsap.registerPlugin(useGSAP);

const inDays = (days: number) => (days === 0 ? 'hoje' : days === 1 ? 'amanhã' : `em ${days} dias`);

/** The app does not know if the bill was paid, so it only speaks about dates. */
function CardDates({ card, animate }: { card: Card; animate: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const dueSoon = card.daysToDue <= 3;
  const [day, ...month] = formatLongDay(dueSoon ? card.nextDueDate : card.bestPurchaseDate).split(
    ' '
  );

  // The day lands after the balloon opens: squashed, then stretched into place
  useGSAP(
    () => {
      if (!animate) return;
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ delay: 0.12 })
          .from('[data-day]', {
            scaleX: 1.3,
            scaleY: 0.35,
            transformOrigin: '0% 100%',
            duration: 0.7,
            ease: 'back.out(2.4)',
          })
          .from('[data-line]', { y: 12, duration: 0.45, stagger: 0.06, ease: 'power3.out' }, 0.1);
      });
    },
    { scope: ref, dependencies: [animate, day], revertOnUpdate: true }
  );

  const bestText = `Comprando nesse dia, você paga em ${formatLongDay(card.bestPurchaseDueDate)}.`;

  return (
    <div ref={ref} className="flex flex-col gap-4 text-sm leading-relaxed">
      <div>
        <p className={`font-semibold ${dueSoon ? 'text-expense' : 'text-muted'}`}>
          {dueSoon ? `Sua fatura vence ${inDays(card.daysToDue)}` : 'Melhor dia de compra'}
        </p>
        <p className="mt-2 flex items-baseline gap-3 text-title">
          <span data-day className="inline-block font-display text-[104px] leading-[0.85]">
            {day}
          </span>
          <span>{month.join(' ')}</span>
        </p>
      </div>
      {dueSoon ? (
        <p data-line>
          Próximo melhor dia de compra: {formatLongDay(card.bestPurchaseDate)},{' '}
          {inDays(card.daysToBestPurchase)}. {bestText}
        </p>
      ) : (
        <>
          <p data-line>
            {card.daysToBestPurchase === 0 ? 'É hoje' : `É ${inDays(card.daysToBestPurchase)}`}.{' '}
            {bestText}
          </p>
          <p data-line>
            Próximo vencimento: {formatLongDay(card.nextDueDate)}, {inDays(card.daysToDue)}.
          </p>
        </>
      )}
      {card.closesToday && (
        <p data-line className="font-semibold">
          Sua fatura fecha hoje. Uma compra feita hoje pode entrar nesta fatura ou na próxima.
        </p>
      )}
      <p data-line className="text-[13px] text-muted">
        Calculado com os dias que você informou, sem conexão com o banco. Confira na sua fatura.
      </p>
    </div>
  );
}

interface CardPanelProps {
  /** Plays the entrance when it becomes true */
  animate?: boolean;
  /** Shows "Agora não" while there is no card */
  onSkip?: () => void;
}

export default function CardPanel({ animate = false, onSkip }: CardPanelProps) {
  const { card, status, deleteCard } = useCardStore();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (status === 'failed') {
    return (
      <p role="status" className="text-sm leading-relaxed text-muted">
        Não consegui buscar os dias do seu cartão agora. Tente de novo mais tarde.
      </p>
    );
  }
  if (status !== 'ready') {
    return <div role="status" aria-label="Carregando cartão" className="skeleton h-40" />;
  }

  if (!card) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed">
          Informe os dois dias que aparecem na sua fatura e eu mostro o melhor dia para comprar no
          cartão.
        </p>
        <CardForm cancelLabel="Agora não" onCancel={onSkip} />
      </div>
    );
  }

  if (editing) {
    const close = () => setEditing(false);
    return <CardForm cancelLabel="Cancelar" onCancel={close} onSaved={close} />;
  }

  const handleDelete = async () => {
    setError(null);
    try {
      await deleteCard();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível apagar os dias.');
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <CardDates card={card} animate={animate} />
      <p role="alert" className="text-sm text-expense empty:hidden">
        {error}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => setEditing(true)} className="link-button">
          Editar dias
        </button>
        <HoldButton
          label="Segure para apagar"
          description="Apagar os dias do cartão"
          onConfirm={handleDelete}
        />
      </div>
    </div>
  );
}
