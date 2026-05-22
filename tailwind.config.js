/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Bloom design system
        cream: '#F8F5F0',
        'soft-white': '#FDFCFB',
        'muted-blue': '#C8D9E8',
        'muted-green': '#C5D9C2',
        'dusty-rose': '#E8D5CC',
        'accent-blue': '#7AAFC8',
        'accent-green': '#7BAA78',
        'accent-peach': '#D4917A',
        'text-dark': '#2C2926',
        'text-mid': '#6B6460',
        'text-light': '#A09890',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        serif: ['DM Serif Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'wave': 'wave 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.35s ease forwards',
        'scale-in': 'scaleIn 0.2s ease forwards',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-25%)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(44, 41, 38, 0.06)',
        'card': '0 1px 8px rgba(44, 41, 38, 0.04)',
        'glow-blue': '0 0 20px rgba(122, 175, 200, 0.2)',
        'glow-green': '0 0 20px rgba(123, 170, 120, 0.2)',
      },
    },
  },
  plugins: [],
}
