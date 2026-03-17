/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050510',
        'background-secondary': '#0a0a1a',
        'accent': '#00F0FF',
        'accent-glow': '#00F0FF',
        'neon-violet': '#8B5CF6',
        'neon-magenta': '#FF006E',
        'neon-green': '#39FF14',
        'soft-gray': '#8892B0',
        'dark-gray': '#0d0d20',
        'card-bg': 'rgba(10, 10, 30, 0.6)',
        'glass': 'rgba(0, 240, 255, 0.03)',
        'glass-border': 'rgba(0, 240, 255, 0.12)',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
        'display': ['Orbitron', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
        'glitch': 'glitchTop 2.5s infinite',
        'data-stream': 'dataStream 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #00F0FF, 0 0 10px #00F0FF' },
          '100%': { boxShadow: '0 0 10px #00F0FF, 0 0 20px #00F0FF, 0 0 30px #8B5CF6' },
        },
        neonPulse: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0,240,255,0.3), 0 0 15px rgba(0,240,255,0.1)' },
          '50%': { boxShadow: '0 0 10px rgba(0,240,255,0.5), 0 0 30px rgba(0,240,255,0.2), 0 0 50px rgba(0,240,255,0.08)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
