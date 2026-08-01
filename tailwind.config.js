/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0d0e12',
        node: '#1a1c24',
        'node-header': '#23263a',
        border: '#2e3148',
        accent: {
          DEFAULT: '#6c63ff',
          hover: '#7c74ff',
          light: 'rgba(108, 99, 255, 0.15)',
        },
        'text-primary': '#e8eaf0',
        'text-secondary': '#8b8fa8',
        handle: '#6c63ff',
        'handle-hover': '#9d97ff',
        success: '#4caf7d',
        error: '#e05c5c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        node: '10px',
        input: '6px',
      },
      boxShadow: {
        node: '0 4px 24px rgba(0, 0, 0, 0.4)',
        'node-selected': '0 0 0 2px #6c63ff, 0 8px 32px rgba(108, 99, 255, 0.3)',
      },
    },
  },
  plugins: [],
}
