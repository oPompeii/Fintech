import { create } from 'zustand';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'mf-theme';

interface ThemeStore {
  theme: Theme;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>((set, get) => ({
  // index.html already applied the saved theme before React mounted
  theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',

  toggleTheme: () => {
    const theme: Theme = get().theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage blocked: the choice lasts until the page reloads
    }
    set({ theme });
  },
}));

// Reports are always printed in the light theme, whatever is on screen
window.addEventListener('beforeprint', () => {
  document.documentElement.dataset.theme = 'light';
});
window.addEventListener('afterprint', () => {
  document.documentElement.dataset.theme = useThemeStore.getState().theme;
});
