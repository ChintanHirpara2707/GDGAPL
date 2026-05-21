/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cricket-green': '#0a2818',
        'cricket-gold': '#FFD700',
        'csk-yellow': '#F9CD05',
        'mi-blue': '#1C4B9B',
        'neu-base': '#e0e5ec',
        'neu-text': '#4a5568',
      },
      boxShadow: {
        'neumorphic': '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255, 0.5)',
        'neumorphic-inset': 'inset 6px 6px 10px 0 rgba(163,177,198, 0.7), inset -6px -6px 10px 0 rgba(255,255,255, 0.8)',
        'neumorphic-sm': '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255, 0.5)',
        'neumorphic-pressed': 'inset 4px 4px 8px rgba(163,177,198, 0.7), inset -4px -4px 8px rgba(255,255,255, 0.8)',
      }
    },
  },
  plugins: [],
}
