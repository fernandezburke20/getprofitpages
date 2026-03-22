/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C3CE1',
        accent: '#00E676',
        dark: '#0D0D0D',
        'dark-card': '#161616',
        'dark-border': '#2a2a2a',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0D0D0D 0%, #1a0a3e 50%, #0D0D0D 100%)',
        'gradient-card': 'linear-gradient(145deg, #161616, #1e0e40)',
        'gradient-primary': 'linear-gradient(135deg, #6C3CE1, #9b6dff)',
        'gradient-accent': 'linear-gradient(135deg, #00E676, #00c853)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 230, 118, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 230, 118, 0.6)' },
        },
      },
      boxShadow: {
        'glow-purple': '0 0 30px rgba(108, 60, 225, 0.4)',
        'glow-green': '0 0 30px rgba(0, 230, 118, 0.4)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 40px rgba(108, 60, 225, 0.3)',
      },
    },
  },
  plugins: [],
}
