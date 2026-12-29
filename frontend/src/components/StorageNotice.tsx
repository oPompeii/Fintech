import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const STORAGE_KEY = 'mf-storage-notice';

function wasSeen(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'seen';
  } catch {
    return false;
  }
}

// These pages have a bottom bar on mobile, plus a sidebar and the mascot on desktop
const APP_PAGES = ['/dashboard', '/transactions', '/conta'];

/** Informative only: there is no optional cookie, so there is nothing to accept or refuse. */
export default function StorageNotice() {
  const [visible, setVisible] = useState(() => !wasSeen());
  const { pathname } = useLocation();

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'seen');
    } catch {
      /* storage blocked: the notice comes back on the next visit */
    }
  };

  const position = APP_PAGES.includes(pathname)
    ? 'bottom-[calc(80px+env(safe-area-inset-bottom))] sm:right-auto lg:bottom-4 lg:left-64'
    : 'bottom-4 sm:left-auto';

  return (
    <section
      aria-label="Aviso de cookies"
      className={`card fixed inset-x-4 z-40 flex items-center gap-4 p-4 shadow-lg sm:max-w-md print:hidden ${position}`}
    >
      <p className="text-sm leading-relaxed">
        Não usamos cookies. Guardamos no navegador só seu login, o tema e este aviso.{' '}
        <Link to="/privacidade" className="font-semibold text-accent underline underline-offset-4">
          Saiba mais
        </Link>
      </p>
      <button type="button" onClick={dismiss} className="btn-primary flex-none px-4">
        Entendi
      </button>
    </section>
  );
}
