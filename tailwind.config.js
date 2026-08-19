/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#07080c',
        foreground: '#f1f5f9',
        card: {
          DEFAULT: '#0d0f18',
          foreground: '#f8fafc',
          muted: '#131624',
        },
        popover: {
          DEFAULT: '#0d0f18',
          foreground: '#f8fafc',
        },
        primary: {
          DEFAULT: '#EC4E02',
          foreground: '#ffffff',
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#EC4E02',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        secondary: {
          DEFAULT: '#1e2438',
          foreground: '#94a3b8',
        },
        muted: {
          DEFAULT: '#141824',
          foreground: '#94a3b8',
        },
        accent: {
          DEFAULT: '#EC4E02',
          foreground: '#ffffff',
          cyan: '#00F0FF',
          amber: '#F59E0B',
          emerald: '#10B981',
          violet: '#8B5CF6',
        },
        border: 'rgba(255, 255, 255, 0.08)',
        'border-strong': 'rgba(236, 78, 2, 0.3)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
        '5xl': '48px',
      },
      boxShadow: {
        'glow-primary': '0 0 40px -10px rgba(236, 78, 2, 0.45)',
        'glow-cyan': '0 0 40px -10px rgba(0, 240, 255, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'ping-slow': 'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'ticker': 'ticker 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        ticker: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
