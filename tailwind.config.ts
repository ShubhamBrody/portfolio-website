import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Deep slate backgrounds (token name kept for compatibility)
        void: {
          DEFAULT: '#0a0c10',
          50: '#0e1117',
          100: '#12151c',
          200: '#171b23',
          300: '#1e232c',
        },
        surface: {
          DEFAULT: '#11141a',
          light: '#171b22',
          lighter: '#1e232c',
        },
        line: '#262c36',
        ink: {
          DEFAULT: '#e8ebef',
          muted: '#9aa4b2',
          faint: '#5b6675',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          light: 'rgb(var(--accent-light) / <alpha-value>)',
          dark: 'rgb(var(--accent-dark) / <alpha-value>)',
        },
        // 'neon.*' names repurposed to professional hues for compatibility.
        neon: {
          cyan: '#34d399',
          blue: '#38bdf8',
          purple: '#94a3b8',
          magenta: '#d9a066',
          pink: '#d9a066',
          green: '#34d399',
          yellow: '#d9b866',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(0,0,0,0.6)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 12px 40px -16px rgba(0,0,0,0.7)',
        'accent-glow': '0 0 0 1px rgb(var(--accent) / 0.25), 0 10px 30px -10px rgb(var(--accent) / 0.25)',
        'neon-cyan': '0 0 0 1px rgba(52,211,153,0.3)',
        'neon-magenta': '0 0 0 1px rgba(217,160,102,0.3)',
        'neon-purple': '0 0 0 1px rgba(148,163,184,0.3)',
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgb(var(--accent) / 0.10), transparent 60%)',
        'grid-soft':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '64px 64px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        'glow-pulse': 'pulse-soft 2.4s ease-in-out infinite',
        flicker: 'pulse-soft 2.4s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
