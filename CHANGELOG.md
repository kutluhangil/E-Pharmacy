# Changelog

## 2026-08-08

- Added the Vite + React + TypeScript project scaffold, design tokens and global styles from the Figma UI KIT.
- Added the SVG icon sprite, favicon, web manifest and self-hosted Inter font.
- Added the Firebase layer: app init, auth, and Firestore services for stores, products, reviews, customers, suppliers, orders and transactions.
- Added the Redux Toolkit store with auth and cart slices, cart persistence and route guards.
- Added the client layout: header with navigation and cart, mobile menu, and footer with social links.
- Added client pages: Home, Medicine store, Medicine (filter + pagination), Product (tabs + review pagination), Cart, Login, Register.
- Added the admin panel: vendor login, header, sidebar, Dashboard, All orders, All products (add/edit/delete modals), All suppliers (add/edit modals with date picker), Customers data.
- Added the Firestore seed script and local SVG product and avatar artwork.
- Added the Vercel SPA rewrite configuration.
- Replaced `react-ellipsis-text` with an in-house `Truncated` component; the package ships a React 16 CommonJS build that breaks under the ESM interop.
- Replaced the redux-persist web storage module with a local adapter for the same reason.
- Added Firestore security rules and the composite index definitions.
- Seed script now falls back to Application Default Credentials when no service account key is configured.
- Deployed to Vercel: https://e-pharmacy-murex.vercel.app
