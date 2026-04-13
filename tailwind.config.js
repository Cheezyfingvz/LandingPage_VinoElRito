/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505', // Slightly lifted black for better depth 
        burgundy: {
          light: '#3a0808',
          DEFAULT: '#270404', 
          dark: '#140101', 
        },
        gold: {
          light: '#d4c1a0',
          DEFAULT: '#bda67a', // Softer, more elegant gold
          dark: '#8b7a5a',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
        display: ['"Cinzel"', 'serif'],
      },
      transitionTimingFunction: {
        'sacro': 'cubic-bezier(0.25, 1, 0.5, 1)', // smoother elegant curve
      },
      keyframes: {
        'reveal-up': {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'mask-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'blur-fade': {
          '0%': { opacity: '0', filter: 'blur(12px)', transform: 'scale(1.05)' },
          '100%': { opacity: '1', filter: 'blur(0)', transform: 'scale(1)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1.05)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slow-zoom-in': {
          '0%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1.15)' },
        },
        'fade-in-shimmer': {
          '0%': { opacity: '0.4', backgroundPosition: '-200% center' },
          '100%': { opacity: '1', backgroundPosition: '200% center' },
        }
      },
      animation: {
        'reveal-up': 'reveal-up 1.2s cubic-bezier(0.25, 1, 0.5, 1) both',
        'mask-up': 'mask-up 1.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'blur-fade': 'blur-fade 1.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slow-zoom': 'slow-zoom 3s cubic-bezier(0.25, 1, 0.5, 1) both',
        'slow-zoom-in': 'slow-zoom-in 20s linear infinite alternate',
        'fade-in-shimmer': 'fade-in-shimmer 4s linear infinite',
      }
    },
  },
  plugins: [],
}
