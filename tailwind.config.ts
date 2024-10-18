import type { Config } from 'tailwindcss';

/** @type {import('tailwindcss').Config} */
const twConfig: Config = {
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default twConfig;
