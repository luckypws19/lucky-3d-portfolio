/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        obsidian: '#0A0A12',
        cyan: {
          neon: '#00F5FF',
        },
        purple: {
          electric: '#8B5CF6',
        },
        blue: {
          accent: '#2563EB',
        },
        chalk: '#F5F5F5',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(to right, rgba(0, 245, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 245, 255, 0.05) 1px, transparent 1px)',
      },
      boxShadow: {
        'neon-cyan': '0 0 24px rgba(0, 245, 255, 0.25), inset 0 0 12px rgba(0, 245, 255, 0.08)',
        'neon-purple': '0 0 28px rgba(139, 92, 246, 0.28), inset 0 0 12px rgba(139, 92, 246, 0.08)',
      },
    },
  },
  plugins: [],
};
