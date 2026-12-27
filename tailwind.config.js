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
        // Semantic tokens mapped to Noir Velvet · Signal Crimson · Solar Coral
        accent: {
          blue: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
          cyan: 'rgb(var(--accent-silver-rgb) / <alpha-value>)',
          purple: 'rgb(var(--accent-secondary-rgb) / <alpha-value>)',
          emerald: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
          amber: 'rgb(var(--accent-secondary-rgb) / <alpha-value>)',
          crimson: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
          coral: 'rgb(var(--accent-secondary-rgb) / <alpha-value>)',
        },
      },
      boxShadow: {
        glow: '0 0 44px -10px rgba(244, 63, 94, 0.45)',
        'glow-purple': '0 0 46px -10px rgba(249, 115, 22, 0.4)',
        glass: '0 18px 48px -20px rgba(0, 0, 0, 0.72)',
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
