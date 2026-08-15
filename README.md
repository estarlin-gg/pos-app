# Mima Pos

A modern, professional **Point of Sale (POS)** web application built with React, TypeScript, and Firebase. It helps small businesses manage their product catalog, take customer orders, generate PDF invoices, and track daily sales — all from the browser.

## Features

- **Authentication** — Login and registration powered by Firebase Auth.
- **Product management** — Create, edit, and delete products with optional image upload. Products can be created without an image; a failed upload never blocks the operation.
- **Category management** — Create, edit, and delete categories. Renaming a category automatically renames it on every associated product.
- **Menu / ordering** — Browse products by category and search, add items to the cart, adjust quantities, and set a customer name.
- **Checkout & invoices** — Computes subtotal, tax (10%), and total; generates a branded PDF invoice and stores it in Firebase Storage.
- **Dashboard** — Sales today, number of sales today, and a recent sales table.
- **Invoice history** — Browse past invoices and open their PDFs in a new tab.
- **Professional UI** — Inter font with JetBrains Mono for monetary amounts, custom daisyUI theme, fully responsive (dedicated mobile menu, large-screen order panel).
- **Full-screen loading states** on every create/edit/delete/payment operation, plus toast notifications and confirmation dialogs (SweetAlert2).

## Tech Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS + daisyUI**
- **Firebase** — Auth, Firestore, and Cloud Storage
- **TanStack React Query** — caches server data (products, categories, invoices) to minimize Firestore reads and bandwidth
- **Zustand** — global state management
- **Zod** — runtime schema validation
- **React Hook Form** + `@hookform/resolvers` — forms
- **@react-pdf/renderer** — PDF invoice generation
- **sweetalert2**, **react-icons**, **react-router-dom**, **uid**
- **pnpm** — package manager

## Architecture

The app follows a clean separation between the data layer and the UI:

```
src/
├── firebase/    # Firebase initialization (local-first Firestore config)
├── schemas/     # Zod schemas and inferred TypeScript types
├── services/    # Data access layer (auth, storage, category, product, invoice)
├── stores/      # Zustand stores (ui, auth, products, orders)
├── query/       # React Query client and query key factories
├── components/  # Reusable UI components
├── pages/       # Route pages (dashboard, menu, history, products, settings)
├── layouts/     # App layouts
└── routes/      # Protected / public route guards
```

- **Services** talk directly to Firebase (Firestore and Storage).
- **Zustand stores** hold UI state and derived data (cart, modals, search, loading).
- **React Query** caches server data with a 5-minute stale time, so revisits and refreshes are served from memory without re-reading Firestore. Mutations update the cache in place.
- **Local-first Firestore** uses a persistent local cache (IndexedDB), so the app works smoothly even with limited connectivity.

## Getting Started

### Prerequisites

- **Node.js** — [Download here](https://nodejs.org/)
- **pnpm** — `npm install -g pnpm`
- **A Firebase project** — [Create one here](https://firebase.google.com/) with **Authentication (Email/Password)**, **Cloud Firestore**, and **Cloud Storage** enabled.

### Setup

1. **Clone the repository**:

   ```bash
   git clone https://github.com/estarlin-gg/pos-app.git
   cd pos-app
   ```

2. **Install dependencies**:

   ```bash
   pnpm install
   ```

3. **Create a `.env` file** in the project root with your Firebase config:

   ```bash
   VITE_FIREBASE_API_KEY=your-firebase-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

   You can find these values under **Project settings → Your apps** in the Firebase console.

4. **Apply Firestore security rules** (reference file included in the repo):

   ```bash
   firebase deploy --only firestore:rules
   ```

   The `firestore.rules` file at the root is a starting point — review it and adjust the rules to match your security needs.

5. **Start the development server**:

   ```bash
   pnpm dev
   ```

## Available Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `pnpm dev`      | Start the Vite development server        |
| `pnpm build`    | Type-check and build for production      |
| `pnpm lint`     | Run ESLint                               |
| `pnpm preview`  | Preview the production build locally     |

## Deployment

The project includes a `vercel.json` for easy deployment to **Vercel**. Configure the same environment variables above in your hosting provider, then deploy the `dist/` output produced by `pnpm build`.
