/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef7f3',
          100: '#d6efe4',
          200: '#b3e2cf',
          300: '#80cfb2',
          400: '#4fb892',
          500: '#2fa67c',
          600: '#238a66',
          700: '#1c7053',
          800: '#175b44',
          900: '#134c39'
        },
        secondary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d'
        },
        gray: {
          bg: '#f7f8fa',
          surface: '#ffffff',
          border: '#e5e7eb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827'
        },
        success: '#22c55e',
        danger: '#ef4444',
        chart: {
          green: '#34d399',
          red: '#f87171',
          grid: '#e5e7eb'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'page-title': ['20px', { fontWeight: '600' }],
        'card-title': ['14px', { fontWeight: '500' }],
        'metric-large': ['24px', { fontWeight: '600' }],
        'metric-medium': ['18px', { fontWeight: '600' }],
        'body': ['14px', { fontWeight: '400' }],
        'caption': ['12px', { fontWeight: '400' }]
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '14px'
      },
      boxShadow: {
        'card': '0 6px 16px rgba(0,0,0,0.05)',
        'container': '0 20px 40px rgba(0,0,0,0.08)'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px'
      }
    },
  },
  plugins: [],
}
