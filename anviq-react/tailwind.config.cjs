/**
 * ANVIQ Design System v1 → Tailwind.
 *
 * Colours point to CSS variables (see src/index.css) so the per-product theme
 * (body[data-product="…"]) re-colours every page without changing class names:
 *   primary     → Rose Red on most pages, Teal on Scribe, Orchid on Radiologist, Orange on Rx
 *   secondary   → Teal (Rose Red on the Scribe page)
 *
 * Breakpoints are desktop-first (max-width), exactly like the original CSS:
 *   max-768:hidden  =  @media (max-width: 768px) { display: none }
 */

/** Theme colour from a CSS variable that still supports Tailwind's /opacity modifier */
const themed = (cssVar) => `color-mix(in srgb, var(${cssVar}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Larger screens first so smaller ones win in the cascade.
    screens: {
      'max-1200': { max: '1200px' },
      'max-1100': { max: '1100px' },
      'max-1024': { max: '1024px' },
      'max-992': { max: '992px' },
      'max-900': { max: '900px' },
      'max-768': { max: '768px' },
      'max-576': { max: '576px' },
      'max-520': { max: '520px' },
      'max-480': { max: '480px' },
      'min-769': '769px',
      'min-901': '901px',
      'min-992': '992px',
      short: { raw: '(max-height: 700px)' },
    },
    fontFamily: {
      sans: ['Manrope', 'sans-serif'],
    },
    // Plain sizes (no built-in line-height): line-height comes from the body (1.5)
    // or is set explicitly, the same as the original CSS.
    fontSize: {
      '2xs': '.6875rem', // 11px – tags
      xs: '.75rem', // 12px
      sm: '.875rem', // 14px
      base: '1rem', // 16px
      lg: '1.125rem', // 18px
      // Type scale of the site
      'display-1': ['clamp(2.8rem, 5vw, 4.8rem)', { lineHeight: '1.1', fontWeight: '900' }],
      'display-3': ['clamp(2rem, 4.5vw, 3.6rem)', { lineHeight: '1.12', fontWeight: '800' }],
      'heading-1': ['clamp(1.6rem, 3.5vw, 2.6rem)', { lineHeight: '1.2', fontWeight: '700' }],
      'heading-2': ['clamp(1.25rem, 2.5vw, 1.8rem)', { lineHeight: '1.3', fontWeight: '700' }],
      'heading-3': ['1.2rem', { lineHeight: '1.35', fontWeight: '700' }],
      'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
      'body-md': ['1rem', { lineHeight: '1.65', fontWeight: '400' }],
      'body-sm': ['.875rem', { lineHeight: '1.6', fontWeight: '400' }],
    },
    extend: {
      colors: {
        // brand palette (fixed)
        rose: '#BE404B',
        teal: '#24A7B0',
        orange: '#ED804C',
        orchid: '#CC68A9',
        onyx: { DEFAULT: '#141314', 2: '#2A2829' },
        success: '#2E7D5B',

        // semantic, follows the product theme.
        // Opacity works too: bg-primary/20, border-secondary/35 (mixed with transparent).
        primary: {
          DEFAULT: themed('--color-action-primary'),
          soft: 'var(--color-action-primary-soft)',
          hover: 'var(--color-action-primary-hover)',
          text: 'var(--color-action-primary-text)',
          'on-dark': themed('--color-on-dark-accent'), // tinted primary for Onyx backgrounds
        },
        secondary: {
          DEFAULT: themed('--color-accent-secondary'),
          soft: 'var(--color-accent-secondary-soft)',
          text: 'var(--color-accent-secondary-text)',
          'on-dark': themed('--color-accent-secondary-on-dark'),
        },
        surface: 'var(--bg-surface-2)', // very light tint of the primary
        ink: '#141314', // main text
        muted: '#726E6A', // secondary text
        subtle: '#8C8783', // muted text
        line: {
          DEFAULT: 'rgba(20,19,20,.08)', // hairline border
          strong: 'rgba(20,19,20,.16)',
        },
      },
      borderRadius: {
        sm: '10px',
        md: '14px',
        lg: '16px',
        btn: '12px',
        tag: '6px',
      },
      maxWidth: {
        container: '1200px',
      },
      transitionDuration: {
        fast: '120ms',
        base: '150ms',
      },
      backgroundImage: {
        // light sections: white at the top fading into a soft tint of the brand colour
        fade: 'linear-gradient(180deg, #fff 0%, var(--bg-fade-end) 100%)',
      },
      keyframes: {
        'cs-sug-in': { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'none' } },
        'cs-pop': { from: { opacity: '0', transform: 'scale(.92) translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
        'cs-fly': { '0%': { transform: 'none', opacity: '1' }, '30%': { transform: 'translate(-6px,4px) rotate(-10deg)' }, '100%': { transform: 'translate(240px,-120px) rotate(-25deg) scale(.6)', opacity: '0' } },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'blink-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '.3', transform: 'scale(1.6)' },
        },
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(20px) scale(.97)' },
          to: { opacity: '1', transform: 'none' },
        },
        // product hero phone mock
        'pm-float': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'pm-blink': { '50%': { opacity: '.3' } },
        'pm-in': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
        wave: { '0%, 100%': { height: '22%' }, '50%': { height: '100%' } },
        'ph-tilt': {
          '0%, 100%': { transform: 'rotateY(-12deg) rotateX(5deg) rotateZ(-2deg) translateY(0)' },
          '50%': { transform: 'rotateY(-8deg) rotateX(3deg) rotateZ(-1deg) translateY(-10px)' },
        },
        'ph-spark': {
          '0%, 100%': { transform: 'translateY(-.06em) scale(1) rotate(0)' },
          '50%': { transform: 'translateY(-.06em) scale(1.12) rotate(18deg)' },
        },
        'pm-id-scan': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(92px)' } },
        'pm-sweep': { '0%': { transform: 'translateY(-40px)' }, '100%': { transform: 'translateY(150px)' } },
        // "How it works" step visuals
        'sf-dot': { '0%': { left: '0', opacity: '0' }, '10%, 90%': { opacity: '1' }, '100%': { left: '100%', opacity: '0' } },
        'sf-blink': { '50%': { opacity: '.25' } },
        'sf-line': { '0%': { width: '0' }, '20%, 88%': { width: 'var(--w)' }, '100%': { width: 'var(--w)', opacity: '0' } },
        'sf-tick': { '0%, 18%': { opacity: '0', transform: 'scale(.5)' }, '25%, 88%': { opacity: '1', transform: 'none' }, '100%': { opacity: '0' } },
        'sf-pop': { '0%, 8%': { opacity: '0', transform: 'translateY(14px) scale(.85)' }, '18%, 90%': { opacity: '1', transform: 'none' }, '100%': { opacity: '0' } },
        'sf-fade': { '0%, 25%': { opacity: '0' }, '35%, 90%': { opacity: '1' }, '100%': { opacity: '0' } },
        'sf-msg-l': { '0%, 4%': { opacity: '0', transform: 'translateX(-12px)' }, '12%, 88%': { opacity: '1', transform: 'none' }, '96%, 100%': { opacity: '0' } },
        'sf-msg-r': { '0%, 24%': { opacity: '0', transform: 'translateX(12px)' }, '32%, 88%': { opacity: '1', transform: 'none' }, '96%, 100%': { opacity: '0' } },
        'sf-catch': { '0%, 46%': { opacity: '0', transform: 'scale(.85)' }, '54%, 88%': { opacity: '1', transform: 'none' }, '96%, 100%': { opacity: '0' } },
        'rad-in': { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'none' } },
        'scan-move': { from: { left: '-100%' }, to: { left: '100%' } },
        'fade-in': { to: { opacity: '1' } },
        // resources hero preview
        'rh-float': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        'rh-twinkle': { '0%, 100%': { opacity: '.2', transform: 'scale(.7) rotate(0deg)' }, '50%': { opacity: '1', transform: 'scale(1.15) rotate(45deg)' } },
        'rh-write': { '0%': { transform: 'scaleX(0)', opacity: '.4' }, '35%, 80%': { transform: 'scaleX(1)', opacity: '1' }, '100%': { transform: 'scaleX(1)', opacity: '0' } },
        'rh-eq': { '0%, 100%': { transform: 'scaleY(.25)' }, '50%': { transform: 'scaleY(1)' } },
        'rh-fill': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        'rh-grow': { '0%, 100%': { transform: 'scaleY(.35)' }, '50%': { transform: 'scaleY(1)' } },
        reveal: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'cs-sug-in': 'cs-sug-in .35s ease both',
        'cs-pop': 'cs-pop .5s cubic-bezier(.2,.8,.2,1)',
        'cs-fly': 'cs-fly .65s ease-in forwards',
        'fade-in-up': 'fade-in-up .6s ease both',
        'blink-dot': 'blink-dot 1.5s infinite',
        'modal-in': 'modal-in .3s ease',
        'toast-in': 'toast-in .3s ease',
        reveal: 'reveal .5s ease backwards',
        'rh-float': 'rh-float 6s ease-in-out infinite',
        'rh-twinkle': 'rh-twinkle 3s ease-in-out infinite',
        'rh-write': 'rh-write 4s ease-in-out infinite',
        'rh-eq': 'rh-eq 1s ease-in-out infinite',
        'rh-fill': 'rh-fill 6s linear infinite',
        'rh-grow': 'rh-grow 3.2s ease-in-out infinite',

        'fade-in': 'fade-in .8s forwards',
        'scan-move': 'scan-move 2.5s linear infinite',
        'rad-in': 'rad-in .45s ease',
        'pm-float': 'pm-float 6s ease-in-out infinite',
        'pm-blink': 'pm-blink 1.2s infinite',
        'pm-in': 'pm-in .55s ease both',
        wave: 'wave 1.1s ease-in-out infinite',
        'ph-tilt': 'ph-tilt 7s ease-in-out infinite',
        'ph-spark': 'ph-spark 3s ease-in-out infinite',
        'pm-id-scan': 'pm-id-scan 2.4s ease-in-out infinite alternate',
        'pm-sweep': 'pm-sweep 3s linear infinite',
        'sf-dot': 'sf-dot 4.5s ease-in-out 1.8s infinite',
        'sf-blink': 'sf-blink 1.2s infinite',
        'sf-line': 'sf-line 5s ease infinite',
        'sf-tick': 'sf-tick 5s ease infinite',
        'sf-pop': 'sf-pop 4s ease infinite',
        'sf-fade': 'sf-fade 4s ease infinite',
        'sf-msg-l': 'sf-msg-l 6s ease infinite',
        'sf-msg-r': 'sf-msg-r 6s ease infinite',
        'sf-catch': 'sf-catch 6s ease infinite',

      },
    },
  },
  plugins: [],
};
