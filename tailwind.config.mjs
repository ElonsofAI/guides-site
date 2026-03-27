/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#1a1a1a',
            a: {
              color: '#2563eb',
              '&:hover': { color: '#1d4ed8' },
            },
            h1: { color: '#0f0f0f', fontWeight: '700' },
            h2: { color: '#0f0f0f', fontWeight: '600' },
            h3: { color: '#0f0f0f', fontWeight: '600' },
            code: {
              backgroundColor: '#f4f4f5',
              padding: '0.2em 0.4em',
              borderRadius: '4px',
              fontWeight: '400',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
