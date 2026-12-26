/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-elevated': 'var(--bg-surface-elevated)',
        ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        muted: 'var(--text-secondary)',
        subtle: 'var(--text-muted)',
        line: 'var(--border-color)',
        accent: {
          blue: 'rgb(var(--accent-blue-rgb) / <alpha-value>)',
          cyan: 'rgb(var(--accent-cyan-rgb) / <alpha-value>)',
          purple: 'rgb(var(--accent-purple-rgb) / <alpha-value>)',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(56, 189, 248, 0.35)',
        'glow-purple': '0 0 48px -12px rgba(139, 92, 246, 0.35)',
        glass: '0 12px 40px -16px rgba(2, 6, 23, 0.55)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 7s ease-in-out infinite',
        gradient: 'gradientShift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
