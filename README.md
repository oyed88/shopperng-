# ShopNG — E-commerce Starter

A full-stack e-commerce app built with **Next.js 14**, **Supabase**, and **Paystack**.

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 14 (App Router) + Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Payments | Paystack |
| Hosting | Vercel |

---

## Setup — Step by step

### 1. Clone and install

```bash
cd shopng
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click **New Project**, give it a name (e.g. `shopng`)
3. Wait for it to provision (~1 min)
4. Go to **Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Run the database migration

1. In your Supabase project, go to **SQL Editor**
2. Open `supabase/migrations/001_initial_schema.sql`
3. Paste the entire file content into the editor and click **Run**
4. This creates your tables, RLS policies, and seed products

### 4. Set up Paystack

1. Sign up at [dashboard.paystack.com](https://dashboard.paystack.com)
2. Go to **Settings → API Keys**
3. Copy your **Test Public Key** and **Test Secret Key**

### 5. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in all four values:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_...
PAYSTACK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the shop with seed products.

---

## Project structure

```
src/
├── app/
│   ├── shop/              # Product listing (Server Component)
│   ├── cart/              # Cart page (Client Component)
│   ├── checkout/          # Checkout + Paystack (Client Component)
│   ├── order-confirmation/# Success page
│   ├── admin/
│   │   ├── orders/        # Admin orders table
│   │   └── products/      # Admin products management
│   └── api/
│       └── orders/        # POST /api/orders — create order
├── components/
│   ├── layout/Navbar.tsx
│   ├── shop/ProductCard.tsx
│   └── ...
├── hooks/
│   └── useCart.tsx        # Cart state (localStorage)
├── lib/
│   ├── supabase/          # client.ts, server.ts, middleware.ts
│   └── utils.ts           # formatNaira, statusColor, etc.
└── types/index.ts         # TypeScript types
```

---

## Key decisions

**Prices stored in kobo** — like Paystack, all prices are in kobo (smallest currency unit). Divide by 100 to display in Naira. This avoids floating point bugs.

**Cart in localStorage** — cart state lives in the browser, not the database. This means guest checkout works out of the box and there's no need to sync cart to Supabase.

**Product snapshots in order_items** — `product_name` and `product_price` are copied into `order_items` at checkout time. This means historical orders always show the correct price even if you later change a product.

**RLS policies** — Row Level Security is enabled on all tables. Customers can only read their own orders. The admin dashboard uses the service role (server-side only).

---

## Deploying to Vercel

```bash
npm install -g vercel
vercel
```

Add all four environment variables in the Vercel dashboard under **Project → Settings → Environment Variables**.

For production Paystack, swap test keys (`pk_test_` / `sk_test_`) for live keys (`pk_live_` / `sk_live_`).

---

## Next steps

- [ ] Add product images via Supabase Storage
- [ ] Build admin products CRUD page
- [ ] Add Paystack webhook to auto-update order status
- [ ] Add email notifications (Resend or Nodemailer)
- [ ] Add order tracking page for customers
