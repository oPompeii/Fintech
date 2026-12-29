import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { BALLOON_KEY } from '../store/authStore';
import { useCardStore } from '../store/cardStore';
import { useInsightsStore } from '../store/insightsStore';
import { stripEmoji } from '../utils/format';
import CardPanel from './CardPanel';
import Mascot, { type MascotState } from './Mascot';

/** The mascot in the corner. Its balloon has the card dates, which use no AI, and the AI recommendations. */
export default function Advisor() {
  const { user } = useAuth();
  const { insights, loading, failed } = useInsightsStore();
  const { card, status: cardStatus, datesHidden, toggleDates } = useCardStore();
  const showDates = !card || !datesHidden;
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Opens by itself once per session, without taking the focus
  useEffect(() => {
    if (cardStatus !== 'ready' || sessionStorage.getItem(BALLOON_KEY)) return;
    sessionStorage.setItem(BALLOON_KEY, 'seen');
    setOpen(true);
  }, [cardStatus]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  let state: MascotState = 'idle';
  if (loading) state = 'thinking';
  else if (open && (card || insights.length > 0)) state = 'happy';

  let status = 'Ainda não tenho recomendações para você.';
  if (loading) status = 'Analisando seus totais…';
  else if (failed) status = 'Não consegui buscar as recomendações agora. Tente de novo mais tarde.';

  return (
    <div className="fixed bottom-24 right-4 z-30 lg:bottom-6 lg:right-6 print:hidden">
      {/* Grows out of the mascot that opens it */}
      <section
        id="recomendacoes"
        aria-label="Cartão e recomendações"
        className={`card absolute bottom-full right-0 mb-3 max-h-[60vh] lg:max-h-[calc(100vh-9rem)] w-[min(20rem,calc(100vw-2rem))] origin-bottom-right overflow-y-auto p-4 shadow-lg transition-all duration-300 ease-out ${
          open ? 'visible scale-100 opacity-100' : 'invisible scale-0 opacity-0'
        }`}
      >
        <h2 className="sr-only">Cartão</h2>
        {card && (
          // One button in both states, so the keyboard focus stays on it
          <button
            type="button"
            aria-expanded={showDates}
            aria-label={showDates ? 'Fechar datas do cartão' : undefined}
            onClick={toggleDates}
            className={
              showDates
                ? 'absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-lg text-accent'
                : 'link-button'
            }
          >
            {showDates ? <X size={20} aria-hidden="true" /> : 'Ver datas do cartão'}
          </button>
        )}
        {showDates && <CardPanel animate={open} onSkip={close} />}
        <h2 className="mb-3 mt-4 border-t border-line pt-4 text-lg font-bold text-title">
          Recomendações
        </h2>
        {insights.length > 0 ? (
          <ul className="flex flex-col gap-3 text-sm leading-relaxed">
            {insights.map((insight) => (
              <li key={insight.message} className="border-t border-line pt-3">
                {stripEmoji(insight.message)}
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="text-sm leading-relaxed text-muted">
            {user?.aiConsent ? (
              status
            ) : (
              <>
                A IA está desligada.{' '}
                <Link
                  to="/conta"
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  Veja como funciona
                </Link>{' '}
                e ligue se quiser receber recomendações.
              </>
            )}
          </p>
        )}
        <p className="mt-4 text-[13px] text-muted">
          Geradas por IA. Podem errar e não são recomendação de investimento.
        </p>
      </section>

      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? 'Fechar cartão e recomendações' : 'Ver cartão e recomendações'}
        aria-expanded={open}
        aria-controls="recomendacoes"
        onClick={() => setOpen(!open)}
        className="flex h-20 w-20 items-center justify-center rounded-full"
      >
        <Mascot state={state} size={72} />
      </button>
    </div>
  );
}
