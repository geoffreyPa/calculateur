import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        bg: 'var(--color-bg)',
      },
      fontFamily: {
        sans: ['var(--font-family)', 'DM Sans', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        theme: 'var(--border-radius)',
      },
    },
  },
  plugins: [],
};

export default config;
