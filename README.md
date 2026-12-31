# Calyvra — Fragrance House

A production-quality React application for Calyvra, a small fragrance house built like a deck of cards. Rebuilt from a single-file HTML prototype into a fully typed, accessible, tested React + Vite + TypeScript app.

## Setup

```bash
npm install
npm run dev
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Run Prettier |
| `npm run test` | Run Vitest test suite |
| `npm run typecheck` | TypeScript type-check only |

## Folder Structure

```
src/
  components/   Navbar, Hero, SectionHead, FragranceGrid, FragranceCard, SizeSelector, JokerTeaser, About, Footer, Toast
  context/      CartContext.tsx — provider, reducer, useCart hook
  data/         fragrances.ts, pricing.ts
  hooks/        useToast.ts
  styles/       tokens.css, global.css
  types/        fragrance.ts
  App.tsx, main.tsx
```

## Design Tokens (`tokens.css`)

| Token | Value |
|-------|-------|
| `--ink` | `#0b0b0d` |
| `--ink-soft` | `#16151a` |
| `--paper` | `#f6f1e7` |
| `--paper-dim` | `#cfc8b6` |
| `--gold` | `#cba35c` |
| `--gold-bright` | `#f0d999` |
| `--line` | `rgba(246,241,231,0.14)` |
| `--queen` | `#d9b06a` |
| `--queen-deep` | `#7a5a28` |
| `--spade` | `#5a5a63` |
| `--spade-deep` | `#17171a` |
| `--ace` | `#c9d4d8` |
| `--ace-deep` | `#4a5a60` |
| `--radius` | `2px` |

## Accessibility Notes

- Skip-to-content link at top of page (`:focus-visible` only)
- Single `<h1>` in Hero; correct heading hierarchy throughout
- `SizeSelector` uses `role="radiogroup"` with `role="radio"` buttons — arrow-key navigable
- Toast rendered in `aria-live="polite"` region
- Hamburger menu: `aria-expanded`, `aria-controls`, closes on Escape, focus returned to toggle
- All decorative elements (`aria-hidden="true"`): suit marks, glow, patterns
- Color contrast all pass WCAG 2.2 AA
- `prefers-reduced-motion` supported

## Notes

- **Typo fixed**: Original HTML had `'Glided Queen'` — corrected to `'Gilded Queen'` (gilded = covered in gold)
- Fonts self-hosted via `@fontsource` (no Google Fonts network request)
- Cart merges same fragrance + size into one line item; badge shows total quantity
