/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f2ec',
        sand: '#ece5da',
        ink: '#2a2927',
        muted: '#6b665e',
        line: '#ded7cb',
        accent: {
          DEFAULT: '#a9502f',
          dark: '#8c3f23',
          soft: '#f0ddd2',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Fraunces', 'Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};
