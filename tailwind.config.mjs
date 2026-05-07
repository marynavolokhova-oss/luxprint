/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Brand
        accent: {
          DEFAULT: '#FF642C', // помаранчевий — основний акцент, CTA
          50: '#FFF1EB',
          100: '#FFE0D2',
          500: '#FF642C',
          600: '#E5571F',
          700: '#C04518',
        },
        ink: {
          DEFAULT: '#272729', // основний темний (текст, footer)
          900: '#272729',
          700: '#5A5853', // вторинний текст
        },
        // Backgrounds
        cream: '#FFFAEB',     // основний фон сайту
        sand: '#F7F2E2',      // фон секцій / карток
        // Категорійні кольори
        mint: '#C6E0C1',      // вишивка
        sky: '#CADBF4',       // сувенірка
        lemon: '#EAE8A9',     // друк
        // System
        white: '#FFFFFF',
        black: '#000000',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Desktop hero
        'hero': ['80px', { lineHeight: '92px', letterSpacing: '-0.03em', fontWeight: '600' }],
        'h1': ['56px', { lineHeight: '64px', letterSpacing: '-0.03em', fontWeight: '500' }],
        'h2': ['32px', { lineHeight: '40px', letterSpacing: '-0.03em', fontWeight: '500' }],
        'h3': ['24px', { lineHeight: '32px', letterSpacing: '-0.03em', fontWeight: '500' }],
        // Body
        'lead': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'small': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        // Eyebrow (помаранчева підпис над H1)
        'eyebrow': ['18px', { lineHeight: '24px', fontWeight: '600' }],
      },
      borderRadius: {
        'pill': '100px',
        'card': '24px',
        'card-sm': '16px',
        'chip': '24px',
      },
      maxWidth: {
        container: '1440px',
      },
      spacing: {
        // Container padding (відповідно Figma: 60px desktop, 16px mobile)
        'container-x': '60px',
        'container-x-mobile': '16px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
      },
    },
  },
  plugins: [],
};
