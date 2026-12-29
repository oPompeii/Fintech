import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Home,
  LayoutDashboard,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useCardStore } from '../store/cardStore';
import { useInsightsStore } from '../store/insightsStore';
import { useThemeStore } from '../store/themeStore';
import Advisor from './Advisor';
import Brand from './Brand';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: ArrowLeftRight, label: 'Transações' },
  { to: '/', icon: Home, label: 'Home' },
];

const SIDE_BUTTON =
  'flex h-11 items-center gap-3 rounded-lg px-3 text-muted transition-colors hover:bg-surface hover:text-title';

interface AppLayoutProps {
  title: string;
  children: ReactNode;
}

export default function AppLayout({ title, children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const aiConsent = !!user?.aiConsent;
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeStore();
  const fetchInsights = useInsightsStore((state) => state.fetchInsights);
  const fetchCard = useCardStore((state) => state.fetchCard);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetchCard();
  }, [fetchCard]);

  useEffect(() => {
    // The AI only runs with the user's permission
    if (aiConsent) fetchInsights();
  }, [aiConsent, fetchInsights]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar: same background as the page, separated by a single line */}
      <aside className="sticky top-0 hidden h-screen w-60 flex-none flex-col gap-8 overflow-y-auto border-r border-line bg-bg p-4 text-title lg:flex print:!hidden">
        <div className="px-3">
          <Brand to="/dashboard" />
        </div>
        <nav aria-label="Principal" className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group flex h-11 items-center gap-3 rounded-lg px-3 text-[15px] transition-colors ${
                  isActive
                    ? 'bg-segment font-semibold text-title [&>svg]:text-accent'
                    : 'text-muted hover:bg-surface hover:text-title'
                }`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 border-t border-line pt-4 text-[15px]">
          <NavLink
            to="/conta"
            className={({ isActive }) =>
              `${SIDE_BUTTON} ${isActive ? 'bg-segment font-semibold text-title' : ''}`
            }
          >
            <ShieldCheck size={18} aria-hidden="true" />
            Conta e privacidade
          </NavLink>
          <button type="button" onClick={toggleTheme} className={SIDE_BUTTON}>
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
            {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
          </button>
          <button type="button" onClick={handleLogout} className={SIDE_BUTTON}>
            <LogOut size={18} aria-hidden="true" />
            Sair
          </button>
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
                  <Link
                    to="/conta"
                    onClick={() => setMenuOpen(false)}
                    className="link-button flex items-center"
                  >
                    Conta e privacidade
                  </Link>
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

        <main className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 pb-48 pt-6 lg:p-8 lg:pb-32 print:p-0">
          <div className="flex items-center justify-between gap-4">
            <h1 className="font-display text-3xl text-title lg:text-[40px]">{title}</h1>
            <span className="hidden truncate text-muted lg:block">{user?.email}</span>
          </div>
          {children}
        </main>
      </div>

      <Advisor />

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
