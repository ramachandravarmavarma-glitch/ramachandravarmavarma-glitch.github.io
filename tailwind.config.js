/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', '"DM Sans"', 'system-ui', 'sans-serif'],
        condensed: ['"Barlow Condensed"', '"Syne"', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-elevated': 'var(--bg-surface-elevated)',
        ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        muted: 'var(--text-secondary)',
        subtle: 'var(--text-muted)',
        line: 'var(--border-color)',
        // Semantic tokens mapped to the Carbon · Emerald · Amber identity
        accent: {
          blue: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
          cyan: 'rgb(var(--accent-teal-rgb) / <alpha-value>)',
          purple: 'rgb(var(--accent-secondary-rgb) / <alpha-value>)',
          emerald: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
          amber: 'rgb(var(--accent-secondary-rgb) / <alpha-value>)',
        },
      },
      boxShadow: {
        glow: '0 0 42px -12px rgba(16, 185, 129, 0.38)',
        'glow-purple': '0 0 44px -12px rgba(245, 158, 11, 0.35)',
        glass: '0 16px 46px -20px rgba(0, 0, 0, 0.65)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
