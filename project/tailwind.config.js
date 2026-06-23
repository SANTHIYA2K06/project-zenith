/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary — deep night / ocean blue
        primary: {
          50: '#eef6ff',
          100: '#d9eaff',
          200: '#bcd9ff',
          300: '#8ec1ff',
          400: '#599dff',
          500: '#3477f6',
          600: '#1f57db',
          700: '#1843b4',
          800: '#18378f',
          900: '#193074',
          950: '#0c1d4d',
        },
        // Secondary — earth green
        secondary: {
          50: '#effdf6',
          100: '#d8fbe9',
          200: '#b3f4d6',
          300: '#78e8ba',
          400: '#3dd296',
          500: '#19b878',
          600: '#0d9660',
          700: '#0b774f',
          800: '#0c5e41',
          900: '#0b4e37',
          950: '#022c1f',
        },
        // Accent — celestial gold
        accent: {
          50: '#fffbeb',
          100: '#fff3c6',
          200: '#ffe588',
          300: '#ffd24a',
          400: '#ffb71f',
          500: '#f99507',
          600: '#dd6c02',
          700: '#b74d06',
          800: '#943d0c',
          900: '#7a330d',
          950: '#461802',
        },
        success: {
          50: '#effdf6', 100: '#d8fbe9', 200: '#b3f4d6', 300: '#78e8ba',
          400: '#3dd296', 500: '#19b878', 600: '#0d9660', 700: '#0b774f',
          800: '#0c5e41', 900: '#0b4e37', 950: '#022c1f',
        },
        warning: {
          50: '#fffbeb', 100: '#fff3c6', 200: '#ffe588', 300: '#ffd24a',
          400: '#ffb71f', 500: '#f99507', 600: '#dd6c02', 700: '#b74d06',
          800: '#943d0c', 900: '#7a330d', 950: '#461802',
        },
        error: {
          50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5',
          400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c',
          800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a',
        },
        // Neutral space
        space: {
          50: '#f5f7fa', 100: '#eaeef4', 200: '#cfd8e3', 300: '#a7b6c9',
          400: '#7790ac', 500: '#56708e', 600: '#455972', 700: '#3a485c',
          800: '#33404f', 900: '#1f2733', 950: '#11161f',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 120s linear infinite',
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        twinkle: { '0%,100%': { opacity: '0.3' }, '50%': { opacity: '1' } },
        glow: { '0%,100%': { opacity: '0.6' }, '50%': { opacity: '1' } },
      },
    },
  },
  plugins: [],
};
