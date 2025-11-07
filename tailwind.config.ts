import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'koinbx-blue': '#5ae0fe',
        'koinbx-dark': '#131931',
        'koinbx-dark-secondary': '#1a2030',
        'koinbx-dark-row': '#1a213d',
      },
    },
  },
  plugins: [],
}
export default config

