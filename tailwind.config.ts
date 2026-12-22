import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    borderRadius: { none: '0', sm: '2px', DEFAULT: '2px', md: '2px', lg: '2px', xl: '2px', full: '9999px' },
    extend: {
      fontFamily: {
        display: ['var(--font-sans)', 'Arial Narrow', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: '#ffffff',
        surface: '#f1f1ef',
        'surface-hover': '#e6e6e3',
        'border-subtle': 'rgba(17,17,16,0.14)',
        'border-strong': 'rgba(17,17,16,0.4)',
        'text-primary': '#111110',
        'text-secondary': '#33332f',
        'text-muted': '#62625c',
        // The red of his portrait. "poster" is for small accents, never a whole section, "accent" is dark enough for text on white.
        poster: '#f02a39',
        accent: '#d0162a',
        ink: '#111110',
        paper: '#ffffff',
      },
      maxWidth: { content: '1360px' },
    },
  },
  plugins: [],
};

export default config;
