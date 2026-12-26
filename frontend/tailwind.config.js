/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        brand: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
          950: '#052E16',
        },
        surface: {
          canvas: '#F8FAF8',
          mist: '#EEF5F0',
          frost: 'rgba(255, 255, 255, 0.72)',
          frostStrong: 'rgba(255, 255, 255, 0.88)',
        },
      },
      boxShadow: {
        glass: '0 10px 34px -10px rgba(20, 83, 45, 0.10), 0 2px 10px -2px rgba(15, 23, 42, 0.05)',
        glassLg: '0 24px 56px -16px rgba(20, 83, 45, 0.14), 0 4px 16px -4px rgba(15, 23, 42, 0.06)',
        glassInset: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.85)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.375rem',
      },
    },
  },
  plugins: [],
};
