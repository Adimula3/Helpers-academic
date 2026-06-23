/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './config/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand — deep, trustworthy academic blue
        brand: {
          50: '#eff5ff',
          100: '#dbe7fe',
          200: '#bfd5fe',
          300: '#93b8fd',
          400: '#6092fa',
          500: '#3b6cf6',
          600: '#274de9',
          700: '#1f3bd6',
          800: '#2032ad',
          900: '#1f3088',
          950: '#172053',
        },
        // Ink — near-black navy for headings & dark sections
        ink: {
          50: '#f4f6fb',
          100: '#e7ecf5',
          200: '#cad6e9',
          300: '#9bb1d3',
          400: '#6585b7',
          500: '#43659d',
          600: '#324e82',
          700: '#2a3f6a',
          800: '#263759',
          900: '#0d1b3e',
          950: '#080f24',
        },
        // Accent — warm gold for premium highlights
        gold: {
          50: '#fffaeb',
          100: '#fff1c6',
          200: '#ffe188',
          300: '#ffcb4a',
          400: '#ffb420',
          500: '#f99307',
          600: '#dd6d02',
          700: '#b74c06',
          800: '#943b0c',
          900: '#7a310d',
        },
        // Success/trust green
        sage: {
          50: '#f0fdf6',
          100: '#dcfce9',
          200: '#bbf7d4',
          300: '#86efb4',
          400: '#4ade8c',
          500: '#22c56b',
          600: '#16a356',
          700: '#158045',
          800: '#16653b',
          900: '#145332',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(13, 27, 62, 0.08), 0 4px 24px -4px rgba(13, 27, 62, 0.08)',
        card: '0 1px 2px rgba(13, 27, 62, 0.04), 0 8px 32px -8px rgba(13, 27, 62, 0.12)',
        lift: '0 12px 40px -12px rgba(13, 27, 62, 0.22)',
        glow: '0 0 0 1px rgba(59, 108, 246, 0.18), 0 18px 50px -16px rgba(39, 77, 233, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%, 100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.6s ease forwards',
        'scale-in': 'scale-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(13,27,62,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,27,62,0.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
