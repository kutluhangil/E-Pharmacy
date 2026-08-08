# E-Pharmacy

**Live:** https://e-pharmacy-murex.vercel.app — storefront at `/home`, vendor panel at `/admin/login`.

A web platform for ordering medicine from online pharmacies, plus the vendor dashboard that runs
the store behind it. Both briefs of the assignment live in one React application:

- **Storefront** — home, pharmacy list, medicine catalogue with server-side filtering and
  pagination, product page with description and reviews, cart and checkout, registration and login.
- **Admin panel** — vendor login, statistics dashboard, orders, products (create / edit / delete),
  suppliers (create / edit) and customer data, each with name filtering and pagination.

## Tech stack

| Area | Choice |
| --- | --- |
| Build | Vite + React 19 + TypeScript |
| Routing | react-router-dom (lazy-loaded pages, private routes) |
| State | Redux Toolkit + redux-persist (cart) |
| Backend | Firebase Authentication + Cloud Firestore |
| Forms | react-hook-form + yup |
| UI | CSS Modules with design tokens, MUI X Date Picker, react-hot-toast, react-ellipsis-text |
| Deploy | Vercel |

## Design

- Figma: [E-PHARMACY (franchise)](https://www.figma.com/design/Y63xRRr90KDcrpYTznH2yf/E-PHARMACY--franchise-?node-id=0-1)
- Technical specification: `docs/superpowers/specs/2026-08-08-e-pharmacy-design.md`

Screens that the Figma file does not cover (home, pharmacy list, cart, orders, customers,
suppliers) are built from the same UI KIT tokens: green `#59B17A`, background `#F7F8FA`,
ink `#1D1E21`, pill-shaped controls, white cards and a solid green footer.

Breakpoints: fluid from 320px, responsive from 375px, tablet from 768px, desktop from 1440px.

## Routes

| Path | Access | Page |
| --- | --- | --- |
| `/home` | public | Home |
| `/medicine-store` | public | Medicine store |
| `/medicine` | private | Medicine catalogue |
| `/product/:productId` | public | Product |
| `/cart` | private | Cart |
| `/login`, `/register` | public | Customer authentication |
| `/admin/login` | public | Vendor authentication |
| `/dashboard`, `/orders`, `/products`, `/customers`, `/suppliers` | private (vendor) | Admin panel |

## Getting started

```bash
npm install
cp .env.example .env   # fill in the Firebase web config
npm run dev
```

### Firebase setup

1. Create a Firebase project and enable **Authentication → Email/Password**.
2. Create a **Cloud Firestore** database.
3. Copy the web app config into `.env` (`VITE_FIREBASE_*`).
4. Download a service account key (Project settings → Service accounts) and point
   `FIREBASE_SERVICE_ACCOUNT` at it, then set `SEED_VENDOR_EMAIL` and `SEED_VENDOR_PASSWORD`.
5. Seed the demo data and create the vendor account:

```bash
npm run seed
```

The seed writes stores, products, reviews, customers, suppliers, orders and transactions, and
creates the vendor user used to sign in at `/admin/login`.

### Firestore indexes

Filtered queries combine a range filter with an ordering, so Firestore asks for composite indexes
the first time each query runs. The error message in the console contains a direct link that
creates the required index.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run oxlint |
| `npm run format` | Format sources with Prettier |
| `npm run seed` | Populate Firestore with the demo dataset |

## Project structure

```
src/
  app/          route guards, session bootstrap
  features/     auth, cart, products, stores, admin building blocks
  layouts/      client layout (header/footer/menu), admin layout (header/sidebar)
  pages/        one folder per route, component + CSS module
  services/     Firebase app, auth and Firestore access
  shared/       design-system components and helpers
  store/        Redux Toolkit slices, hooks and selectors
  styles/       design tokens and global styles
```
