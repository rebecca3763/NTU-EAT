/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NTU-EAT Color Palette
        'ntu-orange': {
          50: '#FFF7F0',
          100: '#FFE8D4',
          200: '#FFD1A8',
          300: '#FFB380',
          400: '#FF9C5C',
          500: '#FF8C42', // primary-orange
          600: '#FF7F32', // accent-orange  
          700: '#E6661F',
          800: '#CC4D0C',
          900: '#B33400',
        },
        'ntu-green': {
          50: '#F0F7F4',
          100: '#D4E8DC',
          200: '#A8D1B8',
          300: '#7CBA94',
          400: '#50A370',
          500: '#2D6A4F', // primary-green
          600: '#40916C', // light-green
          700: '#1B4332', // dark-green
          800: '#153429',
          900: '#0F251F',
        },
        // Semantic color mapping to match existing CSS
        'coral': '#FF8C42',
        'teal': '#2D6A4F',
        'light-teal': '#40916C',
        'dark-teal': '#1B4332',
        'soft-orange': '#FFB380',
        'light-bg': '#F8F9FA',
        'text-muted': '#6C757D',
        'border-light': '#DEE2E6',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'ntu-sm': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'ntu-md': '0 4px 16px rgba(0, 0, 0, 0.12)',
        'ntu-lg': '0 8px 32px rgba(0, 0, 0, 0.16)',
      },
      borderRadius: {
        'ntu': '10px',
        'ntu-lg': '16px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-subtle': 'bounceSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-5px)' },
          '60%': { transform: 'translateY(-3px)' },
        },
      },
    },
  },
  plugins: [],
}