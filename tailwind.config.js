/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // TDS Color Tokens
      colors: {
        toss: {
          // Brand
          blue: {
            50:  '#E8F3FF',
            500: '#3182F6',
            600: '#1b64da',
            700: '#1252b8',
          },
          // Greyscale (cool-blue tinted)
          grey: {
            50:  '#F9FAFB',
            100: '#F2F4F6',
            200: '#E5E8EB',
            300: '#D1D6DB',
            400: '#B0B8C1',
            500: '#8B95A1',
            600: '#6B7684',
            700: '#4E5968',
            800: '#333D4B',
            900: '#191F28',
          },
          // Semantic
          red:   { 500: '#F04452' },
          green: { 500: '#1a7f4b' },
          yellow: { 500: '#FFC342' },
          white: '#FFFFFF',
        },
      },
      // TDS Spacing (4px base)
      spacing: {
        'tds-1':  '4px',
        'tds-2':  '8px',
        'tds-3':  '12px',
        'tds-4':  '16px',
        'tds-5':  '20px',
        'tds-6':  '24px',
        'tds-7':  '28px',
        'tds-8':  '32px',
        'tds-10': '40px',
        'tds-12': '48px',
        'tds-16': '64px',
        'tds-20': '80px',
      },
      // TDS Rounded (radius ladder)
      borderRadius: {
        'tds-xs':   '4px',
        'tds-s':    '8px',
        'tds-m':    '12px',
        'tds-l':    '14px',
        'tds-xl':   '16px',
        'tds-2xl':  '20px',
        'tds-3xl':  '24px',
        'tds-4xl':  '32px',
        'tds-full': '999px',
      },
      // TDS Elevation (shadow tokens)
      boxShadow: {
        'tds-1':     '0 1px 2px oklch(0.155 0.060 261 / 0.04), 0 1px 1px oklch(0.155 0.060 261 / 0.04)',
        'tds-2':     '0 4px 12px oklch(0.155 0.060 261 / 0.06), 0 1px 2px oklch(0.155 0.060 261 / 0.04)',
        'tds-3':     '0 12px 32px oklch(0.155 0.060 261 / 0.10), 0 2px 6px oklch(0.155 0.060 261 / 0.06)',
        'tds-toast': '0 8px 24px oklch(0.155 0.060 261 / 0.16)',
        'tds-sheet': '0 -2px 12px oklch(0.155 0.060 261 / 0.06)',
      },
      // TDS Font sizes
      fontSize: {
        'tds-display1': ['56px', { lineHeight: '1.30', letterSpacing: '-0.005em' }],
        'tds-display2': ['40px', { lineHeight: '1.20', letterSpacing: '-0.020em' }],
        'tds-h1':       ['28px', { lineHeight: '1.30', letterSpacing: '-0.020em' }],
        'tds-h2':       ['24px', { lineHeight: '1.30', letterSpacing: '-0.020em' }],
        'tds-h3':       ['22px', { lineHeight: '1.30', letterSpacing: '-0.015em' }],
        'tds-h4':       ['20px', { lineHeight: '1.35', letterSpacing: '-0.015em' }],
        'tds-title1':   ['18px', { lineHeight: '1.45', letterSpacing: '-0.010em' }],
        'tds-title2':   ['17px', { lineHeight: '1.45', letterSpacing: '-0.010em' }],
        'tds-body1':    ['17px', { lineHeight: '1.50', letterSpacing: '-0.005em' }],
        'tds-body2':    ['15px', { lineHeight: '1.50', letterSpacing: '-0.005em' }],
        'tds-body3':    ['13px', { lineHeight: '1.50', letterSpacing: '0em'      }],
        'tds-label-l':  ['17px', { lineHeight: '1.25', letterSpacing: '-0.005em' }],
        'tds-label-m':  ['15px', { lineHeight: '1.25', letterSpacing: '-0.005em' }],
        'tds-label-s':  ['13px', { lineHeight: '1.25', letterSpacing: '0em'      }],
        'tds-caption':  ['12px', { lineHeight: '1.40', letterSpacing: '0em'      }],
        'tds-caption-s':['11px', { lineHeight: '1.40', letterSpacing: '0em'      }],
      },
      fontFamily: {
        pretendard: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro"',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      // TDS Motion
      transitionTimingFunction: {
        'tds':     'cubic-bezier(0.22, 0.61, 0.36, 1)',
        'tds-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        'tds-fast': '120ms',
        'tds-base': '200ms',
        'tds-slow': '320ms',
      },
    },
  },
  plugins: [],
};
