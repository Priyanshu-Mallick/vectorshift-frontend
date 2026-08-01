/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#11100e',
        node: '#1a1815',
        'node-header': '#24211d',
        border: '#36312a',
        accent: {
          DEFAULT: '#c89446',
          hover: '#d4a354',
          brand: '#614b27',
          light: 'rgba(200, 148, 70, 0.15)',
        },
        'text-primary': '#f4f2ee',
        'text-secondary': '#9c968a',
        handle: '#c89446',
        'handle-hover': '#e6b56a',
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
        'node-selected': '0 0 0 2px #c89446, 0 8px 32px rgba(200, 148, 70, 0.25)',
      },
    },
  },
  plugins: [],
}
