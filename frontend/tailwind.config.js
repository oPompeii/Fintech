/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        // Room for the pinned panel scene, and motion allowed. Same query in useHomeMotion.ts
        pin: {
          raw: '(min-width: 1024px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)',
        },
      },
      fontFamily: {
        display: ['Marcellus', 'Georgia', 'serif'],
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
        night: 'rgb(var(--night) / <alpha-value>)',
        deep: 'rgb(var(--deep) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        smoke: 'rgb(var(--smoke) / <alpha-value>)',
        'on-signal': 'var(--on-signal)',
        signal: 'rgb(var(--signal) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};
