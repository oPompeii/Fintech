import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Home, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useInsightsStore } from '../store/insightsStore';
import { stripEmoji } from '../utils/format';
import Brand from './Brand';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: ArrowLeftRight, label: 'Transações' },
  { to: '/', icon: Home, label: 'Home' },
];

interface AppLayoutProps {
  title: string;
  children: ReactNode;
}

export default function AppLayout({ title, children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { insights, fetchInsights } = useInsightsStore();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 flex-none flex-col gap-8 overflow-y-auto bg-panel px-4 py-6 text-paper lg:flex print:!hidden">
        <div className="px-4">
          <Brand to="/dashboard" />
        </div>
        <nav aria-label="Principal" className="flex flex-col gap-2">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex h-12 items-center rounded-lg px-4 font-semibold ${
                  isActive ? 'bg-gold text-deep' : 'text-paper hover:bg-paper/10'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          {insights.slice(0, 2).map((insight) => (
            <p
              key={insight.message}
              className="rounded-lg border border-smoke p-4 text-sm leading-normal"
            >
              {stripEmoji(insight.message)}
            </p>
          ))}
          <div className="flex items-center justify-between gap-3 pl-4">
            <span className="truncate">{user?.email.split('@')[0]}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[44px] rounded-lg px-4 font-semibold hover:bg-paper/10"
            >
              Sair
            </button>
          </div>
          <ThemeToggle />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Mobile header */}
        <header className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 text-accent lg:hidden print:!hidden">
          <Brand to="/dashboard" />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div
              className="relative"
              onKeyDown={(e) => e.key === 'Escape' && setMenuOpen(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenuOpen(false)}
            >
              <button
                type="button"
                aria-label="Conta"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
                className="h-11 w-11 rounded-full bg-button font-bold text-button-text"
              >
                {user?.email[0].toUpperCase()}
              </button>
              {menuOpen && (
                <div className="card absolute right-0 top-14 z-30 w-60 p-4 shadow-lg">
                  <p className="truncate text-sm text-muted">{user?.email}</p>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="link-button w-full text-left"
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 pb-28 pt-6 lg:p-8 print:p-0">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-title lg:text-[28px]">{title}</h1>
            <span className="hidden truncate text-muted lg:block">{user?.email}</span>
          </div>
          {children}
        </main>
      </div>

      {/* Mobile bottom bar */}
      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden print:!hidden"
      >
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-h-[64px] flex-col items-center justify-center gap-1 border-t-[3px] text-[13px] font-semibold ${
                isActive ? 'border-accent text-accent' : 'border-transparent text-muted'
              }`
            }
          >
            <Icon size={20} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
