# Restaurant Online Ordering

A minimal restaurant ordering platform demo. Customers browse the menu, add dishes to a cart, and place an order. Staff watch incoming orders on a live feed dashboard.

Built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. No database — the menu is a TypeScript constant, orders are appended to `data/orders.json`.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Routes

- `/` — Menu (grouped by category, with ratings)
- `/menu/[slug]` — Dish detail with full description and ingredients
- `/cart` — Cart with quantity controls + checkout form
- `/orders` — Staff dashboard, live feed of incoming orders

## Customizing for your restaurant

- **Dishes, prices, categories, ratings:** edit [`src/lib/menu.ts`](src/lib/menu.ts)
- **Restaurant name, tagline, footer:** edit [`src/app/layout.tsx`](src/app/layout.tsx) and [`src/components/Header.tsx`](src/components/Header.tsx)
- **Hero image and copy:** edit [`src/app/page.tsx`](src/app/page.tsx)
- **Brand colors:** edit the `brand` palette in [`tailwind.config.ts`](tailwind.config.ts)

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 3
- File-based JSON store for orders (no database setup required)
