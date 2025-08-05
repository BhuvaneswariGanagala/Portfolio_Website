import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFFBDE',
        tealLight: '#90D1CA',
        teal: '#129990',
        tealDark: '#096B68',
      },
    },
  },
  plugins: [],
}

export default config
