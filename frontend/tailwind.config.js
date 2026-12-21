/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Theme tokens: values live in src/index.css and change with data-theme
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        line: 'var(--border)',
        field: 'var(--input-border)',
        ink: 'var(--text)',
        muted: 'var(--text-muted)',
        title: 'var(--title)',
        accent: 'var(--accent)',
        button: 'var(--button)',
        'button-text': 'var(--button-text)',
        income: 'var(--income)',
        expense: 'var(--expense)',
        segment: 'var(--segment-bg)',
        hold: 'var(--hold-fill)',
        progress: 'var(--progress-bar)',
        cta: 'var(--cta-band)',
        panel: 'var(--panel)',
        // Brand colors: identical in both themes
        night: '#000000',
        deep: '#0A0A0A',
        paper: '#F2F0EC',
        smoke: '#656260',
        gold: '#C9A15C',
      },
    },
  },
  plugins: [],
};
