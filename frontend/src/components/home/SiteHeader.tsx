import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import Brand from '../Brand';
import ThemeToggle from '../ThemeToggle';

interface SiteHeaderProps {
  links: { href: string; label: string }[];
}

export default function SiteHeader({ links }: SiteHeaderProps) {
  const { theme, toggleTheme } = useThemeStore();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [solid, setSolid] = useState(false);
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // The section crossing the upper part of the screen is the current one
  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 24);
      const line = window.innerHeight * 0.4;
      const current = links.filter(({ href }) => {
        const section = document.querySelector(href);
        return section && section.getBoundingClientRect().top <= line;
      });
      setActive(current[current.length - 1]?.href ?? '');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [links]);

  useEffect(() => {
    const link = navRef.current?.querySelector<HTMLElement>(`a[href="${active}"]`);
    setBar(link ? { left: link.offsetLeft, width: link.offsetWidth } : { left: 0, width: 0 });
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 text-paper border-b transition-colors duration-300 ${solid || open ? 'border-paper/10 bg-night' : 'border-transparent'}`}
    >
      <div className="relative mx-auto flex w-full max-w-[1376px] items-center justify-between gap-2 px-4 py-3 lg:px-12">
        {/* Always over a dark background, so the logo keeps its light colours */}
        <div data-theme="dark">
          <Brand />
        </div>
        <nav
          ref={navRef}
          aria-label="Principal"
          className="relative hidden items-center rounded-full p-1 text-sm lg:flex"
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? 'location' : undefined}
              className={`relative z-10 flex min-h-[36px] items-center rounded-full px-4 transition-colors ${
                active === href ? 'font-semibold text-deep' : 'hover:bg-paper/10'
              }`}
            >
              {label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="absolute inset-y-1 rounded-full bg-paper transition-all duration-300"
            style={bar}
          />
        </nav>
        <div className="flex items-center gap-2 lg:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
            className="hidden h-11 w-11 items-center justify-center rounded-full hover:bg-paper/10 lg:flex"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/login"
            className="btn min-h-[44px] flex-none border border-paper/50 px-4 text-[15px] hover:bg-paper hover:text-deep lg:px-6"
          >
            Entrar
          </Link>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
            className="min-h-[44px] rounded-lg border border-current px-3 text-[13px] font-semibold lg:hidden"
          >
            {open ? 'Fechar' : 'Menu'}
          </button>
        </div>

        {/* Grows out of the button that opens it */}
        <div
          id="menu-mobile"
          className={`absolute right-4 top-full w-64 origin-top-right rounded-xl border border-paper/20 bg-night p-4 transition-all duration-300 ease-out lg:hidden ${
            open ? 'visible scale-100 opacity-100' : 'invisible scale-0 opacity-0'
          }`}
        >
          <nav aria-label="Menu" className="flex flex-col">
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center text-lg font-semibold"
              >
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle className="mt-3 w-full" />
        </div>
      </div>
    </header>
  );
}
