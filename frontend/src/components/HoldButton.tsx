import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';

const HOLD_MS = 900;

interface HoldButtonProps {
  label: string;
  description: string;
  onConfirm: () => void;
}

/** Runs the action only after being held down for 900ms, by pointer or by Enter/Space. */
export default function HoldButton({ label, description, onConfirm }: HoldButtonProps) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<number>();

  const stop = () => {
    window.clearTimeout(timer.current);
    setHolding(false);
  };

  const start = () => {
    window.clearTimeout(timer.current);
    setHolding(true);
    timer.current = window.setTimeout(() => {
      setHolding(false);
      onConfirm();
    }, HOLD_MS);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const isActionKey = (e: KeyboardEvent) => e.key === 'Enter' || e.key === ' ';

  // Screen readers send a click without pointer or key events, so they confirm in a dialog
  const handleClick = (e: MouseEvent) => {
    if (e.detail === 0 && window.confirm(`${description}?`)) onConfirm();
  };

  return (
    <button
      type="button"
      aria-label={`${description}. Segure para confirmar`}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onBlur={stop}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (!isActionKey(e)) return;
        e.preventDefault();
        if (!e.repeat) start();
      }}
      onKeyUp={(e) => {
        if (!isActionKey(e)) return;
        e.preventDefault();
        stop();
      }}
      onClick={handleClick}
      className="relative min-h-[44px] flex-none touch-manipulation select-none overflow-hidden rounded-lg border border-expense px-3 text-sm font-semibold text-expense"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left bg-hold transition-transform ${
          holding ? 'scale-x-100 duration-[900ms] ease-linear' : 'scale-x-0 duration-200'
        }`}
      />
      <span className="relative">{label}</span>
    </button>
  );
}
