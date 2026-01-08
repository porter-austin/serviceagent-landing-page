import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors (from logo)
        'primary-blue': {
          DEFAULT: '#2954A3',
          dark: '#1E3F7A',
          light: '#3B6BB8',
        },
        'primary-orange': {
          DEFAULT: '#E8863A',
          dark: '#D97A32',
          light: '#F09B52',
        },
        'accent-red': {
          DEFAULT: '#D94545',
          dark: '#C03A3A',
          light: '#E55A5A',
        },

        // Backgrounds
        'off-white': '#FAFAFA',
        'light-gray': '#F8FAFC',

        // Text Colors
        'text-dark': '#1E293B',
        'text-body': '#475569',
        'text-muted': '#94A3B8',

        // Borders
        'border-color': '#E2E8F0',

        // Legacy aliases for compatibility (map to new colors)
        'burnt-orange': {
          DEFAULT: '#E8863A',
          dark: '#D97A32',
          light: '#F09B52',
        },
        'warm-navy': {
          DEFAULT: '#2954A3',
          dark: '#1E3F7A',
          light: '#3B6BB8',
        },
        cream: {
          DEFAULT: '#FAFAFA',
          dark: '#F1F5F9',
        },
        'warm-white': '#FFFFFF',
        'warm-gray': {
          DEFAULT: '#475569',
          light: '#64748B',
          dark: '#334155',
        },
        'light-warm-gray': '#E2E8F0',
        'dark-warm': {
          DEFAULT: '#1E293B',
          light: '#334155',
        },

        // Semantic
        primary: {
          DEFAULT: '#2954A3',
          dark: '#1E3F7A',
          light: '#3B6BB8',
        },
        accent: {
          orange: '#E8863A',
          'orange-dark': '#D97A32',
          red: '#D94545',
          'red-dark': '#C03A3A',
        },
        background: '#FAFAFA',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      maxWidth: {
        'content': '1200px',
      },
      borderRadius: {
        'warm': '16px',
        'warm-lg': '20px',
        'warm-xl': '24px',
      },
      boxShadow: {
        'warm-sm': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'warm': '0 4px 16px rgba(0, 0, 0, 0.06)',
        'warm-lg': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'warm-xl': '0 16px 48px rgba(0, 0, 0, 0.12)',
        'warm-glow': '0 0 40px rgba(232, 134, 58, 0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
        'pulse-warm': 'pulse-warm 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        'pulse-warm': {
          '0%, 100%': { boxShadow: '0 0 30px rgba(232, 134, 58, 0.2)' },
          '50%': { boxShadow: '0 0 50px rgba(232, 134, 58, 0.35)' },
        },
      },
      transitionDuration: {
        '400': '400ms',
      },
      transitionTimingFunction: {
        'warm': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'laid-back': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
export default config
