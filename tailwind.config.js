/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#040F0B',
          900: '#071A12', // Primary high-craft dark forest-green base
          850: '#0A2419',
          800: '#0D2E20', // Dark emerald
          750: '#113A28',
          700: '#164732',
          600: '#1F5E43',
          500: '#2A7A57',
        },
        emerald: {
          glow: '#10B981',
          accent: '#059669',
          tint: '#34D399',
        },
        aqi: {
          good: '#10B981',
          moderate: '#FBBF24',
          poor: '#F97316',
          veryPoor: '#EF4444',
          severe: '#B91C1C',
          hazardous: '#831843',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glass-hover': '0 12px 40px 0 rgba(0, 0, 0, 0.55)',
        'glow-emerald': '0 0 25px -4px rgba(16, 185, 129, 0.4)',
        'glow-teal': '0 0 25px -4px rgba(20, 184, 166, 0.4)',
        'glow-amber': '0 0 25px -4px rgba(251, 191, 36, 0.45)',
        'glow-red': '0 0 28px -4px rgba(239, 68, 68, 0.5)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.35s ease-out forwards',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.015)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
