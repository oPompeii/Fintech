import { useThemeStore } from '../store/themeStore';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`min-h-[44px] flex-none rounded-lg border border-current px-3 text-[13px] font-semibold ${className}`}
    >
      {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
    </button>
  );
}
