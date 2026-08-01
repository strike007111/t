/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#FFFDF9',
          100: '#FAF8F5',
          200: '#F5EFE6',
          300: '#E8DCCB',
          400: '#D4C0A8',
        },
        champagne: {
          light: '#FAF0E6',
          DEFAULT: '#F7EBE1',
          dark: '#E8D5C4',
        },
        rose: {
          soft: '#FBE4E8',
          gold: '#E8A598',
          deep: '#D9777F',
          romantic: '#C85265',
        },
        gold: {
          light: '#F8E8BA',
          DEFAULT: '#D4AF37',
          dark: '#AA820A',
        },
        midnight: {
          900: '#0B0711',
          800: '#140D21',
          700: '#1E1430',
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Outfit', 'Inter', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'Dancing Script', 'Great Vibes', 'cursive'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'swing': 'swing 4s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(232, 165, 152, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.8))' },
        },
        swing: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        }
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(238, 168, 160, 0.15), 0 0 25px rgba(212, 175, 55, 0.08)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.4)',
      }
    },
  },
  plugins: [],
};
