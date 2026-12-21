import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Brand({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold leading-tight sm:gap-3 sm:text-lg">
      <Logo size={32} />
      Mini Fintech
    </Link>
  );
}
