/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07030a',
          900: '#0d0612',
          800: '#160a1d',
          700: '#22102b',
        },
        neon: {
          magenta: '#ff2bd6',
          pink: '#ff5fa2',
          violet: '#b14dff',
          ultra: '#7a5cff',
          blush: '#ffb3e6',
        },
        // Alias de la paleta anterior: apuntan a neon-* para no romper nada.
        accent: {
          lime: '#ff2bd6',
          electric: '#7a5cff',
          magenta: '#ff5fa2',
          amber: '#ffb3e6',
        },
        glass: {
          white: 'rgba(255,255,255,0.06)',
          border: 'rgba(255,255,255,0.12)',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        brutal: '6px 6px 0 0 #000',
        'brutal-lg': '10px 10px 0 0 #000',
        'brutal-accent': '6px 6px 0 0 #ff2bd6',
        glow: '0 0 40px rgba(255,43,214,0.35)',
        'glow-violet': '0 0 40px rgba(177,77,255,0.35)',
        'glow-cyan': '0 0 40px rgba(177,77,255,0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%,100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
