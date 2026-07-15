/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        handwriting: ['"ZCOOL XiaoWei"', '"Ma Shan Zheng"', 'cursive'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      colors: {
        notebook: {
          bg: '#faf6f0',
          line: '#e8e0d0',
          text: '#3c3c3c',
          accent: '#b8860b',
          accent2: '#8b4513',
          muted: '#9c9c9c',
          card: '#fefcf8',
          border: '#d4c5a9',
          highlight: '#fff3d6',
        },
      },
      backgroundImage: {
        'paper-texture': "url('/textures/paper.png')",
      },
      boxShadow: {
        'notebook': '2px 2px 0px rgba(0,0,0,0.1)',
        'notebook-hover': '3px 3px 0px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
