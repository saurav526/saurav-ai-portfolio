/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', '"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#0b0707',
        obsidianElevated: '#140c0b',
        obsidianCard: '#1a100e',
        orangeAccent: '#f97316',
        redAccent: '#ef4444',
        pearlWhite: '#fffdfb',
      },
      opacity: {
        12: '0.12',
        14: '0.14',
        16: '0.16',
        88: '0.88',
        98: '0.98',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float3d 6s ease-in-out infinite',
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse-slow': 'spin-reverse 32s linear infinite',
      },
      keyframes: {
        float3d: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -5px, 12px)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
      },
    },
  },
  plugins: [],
};
