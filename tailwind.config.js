/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#0f131a',
        slatepeak: '#1b2230',
        ocean: '#0b2340',
        trench: '#040b13',
        abyss: '#010408',
        bio: '#52f7ff',
        tealglow: '#2dd4bf',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        monoDisplay: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glass: '0 20px 60px rgba(3, 10, 22, 0.35)',
        glow: '0 0 40px rgba(82, 247, 255, 0.15)',
      },
      backgroundImage: {
        journey:
          'linear-gradient(180deg, #0f131a 0%, #19202b 14%, #10233b 42%, #071420 68%, #02060a 100%)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateX(0px) translateY(0px)' },
          '50%': { transform: 'translateX(60px) translateY(-12px)' },
        },
        bubble: {
          '0%': { transform: 'translateY(60px) scale(0.92)', opacity: '0' },
          '15%': { opacity: '1' },
          '100%': { transform: 'translateY(-260px) scale(1.08)', opacity: '0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.65' },
        },
      },
      animation: {
        drift: 'drift 22s ease-in-out infinite',
        bubble: 'bubble 12s linear infinite',
        floaty: 'floaty 8s ease-in-out infinite',
        pulseGlow: 'pulseGlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
