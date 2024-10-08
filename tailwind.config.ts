import type { Config } from 'tailwindcss';

/** @type {import('tailwindcss').Config} */
const twConfig: Config = {
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default twConfig;
