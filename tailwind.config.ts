import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    borderRadius: {
      none: '0',
      sm: '2px',
      DEFAULT: '2px',
      md: '2px',
      lg: '2px',
      xl: '2px',
      full: '9999px',
    },
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: '#f6f6f3',
        surface: '#ffffff',
        'surface-hover': '#ecebe6',
        'border-subtle': 'rgba(17,17,16,0.14)',
        'border-strong': 'rgba(17,17,16,0.4)',
        'text-primary': '#111110',
        'text-secondary': '#33332f',
        'text-muted': '#696962',
        accent: '#cf1c2a',
        'accent-dim': 'rgba(207,28,42,0.07)',
        ink: '#111110',
        paper: '#f6f6f3',
      },
      maxWidth: {
        content: '1320px',
      },
    },
  },
  plugins: [],
};

export default config;
