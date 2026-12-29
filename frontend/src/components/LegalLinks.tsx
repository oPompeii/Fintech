import { Link } from 'react-router-dom';

const LINKS = [
  { to: '/privacidade', label: 'Política de Privacidade' },
  { to: '/termos', label: 'Termos de Uso' },
];

export default function LegalLinks({ className = '' }: { className?: string }) {
  return (
    <nav aria-label="Documentos legais" className={`flex flex-wrap gap-x-6 text-sm ${className}`}>
      {LINKS.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          className="inline-flex min-h-[44px] items-center underline underline-offset-4"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
