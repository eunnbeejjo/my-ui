import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}', './.storybook/**/*.{ts,tsx}'],
  theme: {
    extend: {
      keyframes: {
        'modal-overlay-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'modal-panel-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'modal-overlay-in': 'modal-overlay-in 150ms ease-out',
        'modal-panel-in': 'modal-panel-in 150ms ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config
