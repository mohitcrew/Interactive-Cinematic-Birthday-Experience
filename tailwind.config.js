/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12080d',
        velvet: '#4a1227',
        burgundy: '#6f1d3a',
        rose: '#b85c75',
        dusty: '#d79aaa',
        cream: '#fff3ea',
        honey: '#f7c873',
        arcade: '#45f5c7',
        warning: '#ff3d5a',
      },
      fontFamily: {
        display: ['Impact', 'Arial Black', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['Consolas', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        note: ['Comic Sans MS', 'Segoe Print', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 28px rgba(216, 113, 144, 0.45)',
        arcade: '0 0 22px rgba(69, 245, 199, 0.45)',
      },
      animation: {
        scan: 'scan 2.4s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        warning: 'warning 0.8s step-end infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        warning: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.22' },
        },
      },
    },
  },
  plugins: [],
};
