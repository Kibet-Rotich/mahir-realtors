/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Navy — trust, professionalism (primary brand color)
        primary: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#6e8ca0',
          500: '#3d6b8e',
          600: '#1B3A6B',
          700: '#152e55',
          800: '#102240',
          900: '#0a162a',
        },
        // Gold — premium accent, CTAs, highlights
        secondary: {
          50: '#fdf8ef',
          100: '#faecd3',
          200: '#f4d9a7',
          300: '#e8c47a',
          400: '#d4aa5c',
          500: '#C9A96E',
          600: '#b08c4a',
          700: '#8e6f3a',
          800: '#6b532c',
          900: '#48381e',
        },
        // Sage — natural, growth (secondary accent)
        sage: {
          50: '#f2f5f2',
          100: '#e0e8e0',
          200: '#c1d1c1',
          300: '#9fb9a0',
          400: '#7C9A7E',
          500: '#628064',
          600: '#4d664f',
          700: '#3a4d3b',
          800: '#273328',
          900: '#141a14',
        },
        // Warm neutrals — backgrounds and surfaces
        warm: {
          50: '#FDFBF7',
          100: '#F5F0E8',
          200: '#EDE5D8',
          300: '#DED3C1',
          400: '#C8BAAA',
          500: '#B0A090',
          600: '#8A7A6A',
          700: '#645A4C',
          800: '#3E3830',
          900: '#1A1714',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'shimmer': 'shimmer 2s infinite linear',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1B3A6B 0%, #102240 60%, #0a162a 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C9A96E 0%, #e8c47a 50%, #C9A96E 100%)',
        'warm-gradient': 'linear-gradient(180deg, #FDFBF7 0%, #F5F0E8 100%)',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(26, 23, 20, 0.06), 0 6px 16px rgba(26, 23, 20, 0.04)',
        'card-hover': '0 4px 12px rgba(26, 23, 20, 0.08), 0 12px 28px rgba(26, 23, 20, 0.06)',
        'nav': '0 2px 8px rgba(26, 23, 20, 0.06)',
      },
    },
  },
  plugins: [],
};
