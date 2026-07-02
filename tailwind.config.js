/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        orange: {
          brand: '#FF6B1A',
          deep: '#E2540A',
        },
        ink: {
          DEFAULT: '#1A1410',
          soft: '#3A2E25',
        },
        cream: {
          DEFAULT: '#FFF7EC',
          2: '#FBEDD8',
        },
        beige: '#F3E2C7',
        paper: '#FFFCF6',
        pink: {
          brand: '#FF8FB1',
          soft: '#FFE3EC',
        },
      },
      fontFamily: {
        han: ['"Black Han Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        doodle: ['"Gaegu"', 'cursive'],
      },
      borderRadius: {
        'lg-x': '30px',
        'md-x': '22px',
      },
      boxShadow: {
        brand: '0 18px 40px -22px rgba(226,84,10,.45)',
        soft: '0 10px 30px -18px rgba(26,20,16,.4)',
      },
      keyframes: {
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-9px)' } },
        pulse2: { '0%,100%': { transform: 'scale(1)', opacity: '1' }, '50%': { transform: 'scale(1.5)', opacity: '.4' } },
        scrollX: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        bob: 'bob 4s ease-in-out infinite',
        'bob-delay': 'bob 4s ease-in-out .8s infinite',
        pulse2: 'pulse2 1.6s infinite',
        marquee: 'scrollX 22s linear infinite',
      },
    },
  },
  plugins: [],
}
