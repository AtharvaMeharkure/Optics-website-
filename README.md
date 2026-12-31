# SHREE SHYAM OPTICS

Modern optical retail e-commerce storefront built with **React**, **Vite**, **TypeScript**, **CSS Modules**, and **Vitest**.

## Features

- **Full-Bleed 3D Parallax Video Hero** with smooth fade-in and side-aligned typography.
- **Editorial Bento Grid (`Shop by Category`)** for Eyeglasses, Sunglasses, Contact Lenses, and full catalogue access.
- **Interactive 3D Browline Frame Assembly Studio** (`public/assembly-studio.html`) with orbit controls, camera presets, timeline scrubber, explode/assemble toggle, and Bright/Dark Studio modes.
- **Prescription Power Input (`Enter Your Prescription`)** on optical eyeglasses product pages:
  - Three selection options (`I have my prescription`, `I need an eye test`, `Frame only`).
  - Five lens types (`Single Vision`, `Bifocal`, `Progressive`, `Blue Light Filter`, `Zero Power / Plano`).
  - Manual OD/OS optical table (responsive two-eye-card layout on mobile) with strict TypeScript validation for SPH, CYL, AXIS, ADD, and binocular/monocular PD.
  - Prescription file upload (`JPG`, `JPEG`, `PNG`, `PDF`, max `5 MB`) with preview, replace, and remove controls.
  - Collapsible *“How to read your prescription?”* guide and safety reminders.
- **Persistent Cart & Wishlist** backed by `localStorage`, keeping separate cart lines for different prescriptions on the same frame.
- **Product Search, Filters, Sorting, Quick View, and Integration-Ready Checkout Preview** (no real payments processed).

## Scripts

```bash
npm run dev        # Start Vite development server
npm run typecheck  # Type-check with tsconfig.app.json
npm run lint       # Run ESLint
npm run test       # Run Vitest unit & component tests
npm run build      # Type-check and build for production
```

## Notes

- Store address, phone number, email, policies, and social links are intentional placeholders.
- Products, INR pricing, and sample testimonials are demonstration storefront content.
