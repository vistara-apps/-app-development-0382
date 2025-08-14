/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 15%)',
        accent: 'hsl(30, 90%, 60%)',
        danger: 'hsl(0, 70%, 50%)',
        primary: 'hsl(240, 80%, 50%)',
        success: 'hsl(120, 70%, 40%)',
        surface: 'hsl(240, 10%, 20%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
      },
      animation: {
        'tile-fall': 'tileFall 2s linear infinite',
        'pulse-glow': 'pulseGlow 0.3s ease-out',
      },
      keyframes: {
        tileFall: {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        pulseGlow: {
          '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(66, 153, 225, 0.7)' },
          '70%': { transform: 'scale(1.1)', boxShadow: '0 0 0 10px rgba(66, 153, 225, 0)' },
          '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(66, 153, 225, 0)' },
        },
      },
    },
  },
  plugins: [],
}