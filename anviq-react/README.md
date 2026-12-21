# ANVIQ website — React + Tailwind

Same design as the old static site (Aarogya-AI), rebuilt with React components and Tailwind CSS.

## Run it

```bash
npm install          # first time only
npm run dev          # website + form backend → http://localhost:5173
```

Production:

```bash
npm run build        # builds into dist/
npm start            # website + form backend → http://localhost:4545
```

Copy `.env.example` to `.env` and fill in `SMTP_PASS` to send real emails (see the old `BACKEND.md`).
Without it, form emails are printed in the terminal.

## Folder structure

```
src/
  main.jsx, App.jsx        routes (clean URLs: /scribe, /pricing …; old /#scribe links redirect)
  index.css                design tokens (CSS variables) + per-product theme
  context/UiContext.jsx    toasts + "Request Early Access" modal → useUi()
  lib/                     constants (signup URL, email check), api (postForm), cn (class merge)
  hooks/useReveal.js       fade-in on scroll for cards
  data/                    page content (text, cards, tags) kept out of the JSX
  components/
    ui/                    Button, Container, Section, SectionHeader, Eyebrow, Tag, Logo, CtaBanner
    layout/                Navbar, MobileNav, Footer, Layout, SignupModal, Toaster
    home/                  Hero, CareJourney, ProductsSection, TrustSection
  pages/                   one file per page
api/, lib/mailer.js        form backend (also works as Vercel functions)
server.js                  local/production Node server
public/assets/             images and icons
```

## Tailwind notes

- Colours: `primary`, `secondary` follow the product theme (Rose Red / Teal / Orchid / Orange) —
  set automatically per page in `Layout.jsx`. Fixed colours: `onyx`, `ink`, `muted`, `subtle`, `line`.
- Breakpoints are desktop-first, same as the old CSS: `max-1024:`, `max-768:`, `max-480:` …
- Type scale: `text-display-1`, `text-heading-1`, `text-heading-2`, `text-body-lg` …
- Radius: `rounded-sm` 10, `rounded-md` 14, `rounded-lg` 16, `rounded-btn` 12, `rounded-tag` 6.
- No drop shadows anywhere (Design System v1 is flat).
