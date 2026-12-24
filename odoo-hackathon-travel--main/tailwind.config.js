/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-slate': '#0F172A',
        'navy-card': '#1E293B',
        'ocean-blue': '#0284C7',
        'sky-blue': '#0EA5E9',
        'teal-accent': '#0D9488',
        'amber-warn': '#F59E0B',
        'rose-alert': '#EF4444',
        'slate-neutral': '#F8FAFC',
        'slate-text': '#475569',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        'card-hover': '0 12px 30px -4px rgba(15, 23, 42, 0.1), 0 4px 12px -2px rgba(15, 23, 42, 0.05)',
      }
    },
  },
  plugins: [],
}
