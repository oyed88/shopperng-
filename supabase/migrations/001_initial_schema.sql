-- ============================================================
-- ShopNG — Supabase migration
-- Run this in: Supabase Dashboard > SQL Editor
-- ============================================================

-- Products table
create table if not exists products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text not null default '',
  price       bigint not null,         -- stored in kobo (NGN × 100)
  stock       integer not null default 0,
  images      text[] not null default '{}',
  category    text not null default 'general',
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- Orders table
create table if not exists orders (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid references auth.users(id) on delete set null,
  status              text not null default 'pending'
                        check (status in ('pending','processing','shipped','delivered','cancelled')),
  total               bigint not null,     -- kobo
  shipping_fee        bigint not null default 150000,
  customer_name       text not null,
  customer_email      text not null,
  customer_phone      text not null,
  delivery_address    text not null,
  city                text not null,
  state               text not null,
  payment_reference   text,
  payment_method      text not null default 'card'
                        check (payment_method in ('card','bank_transfer','ussd')),
  created_at          timestamptz not null default now()
);

-- Order items table
create table if not exists order_items (
  id             uuid primary key default gen_random_uuid(),
  order_id       uuid not null references orders(id) on delete cascade,
  product_id     uuid references products(id) on delete set null,
  product_name   text not null,    -- snapshot
  product_price  bigint not null,  -- snapshot in kobo
  quantity       integer not null check (quantity > 0)
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

alter table products   enable row level security;
alter table orders     enable row level security;
alter table order_items enable row level security;

-- Products: anyone can read active products
create policy "Anyone can view active products"
  on products for select
  using (is_active = true);

-- Products: only service_role (admin API) can write
create policy "Service role manages products"
  on products for all
  using (auth.role() = 'service_role');

-- Orders: users can see their own orders; service_role sees all
create policy "Users view own orders"
  on orders for select
  using (auth.uid() = user_id or auth.role() = 'service_role');

create policy "Anyone can create orders"
  on orders for insert
  with check (true);

create policy "Service role updates orders"
  on orders for update
  using (auth.role() = 'service_role');

-- Order items: follow order access
create policy "Users view own order items"
  on order_items for select
  using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
        and (orders.user_id = auth.uid() or auth.role() = 'service_role')
    )
  );

create policy "Anyone can create order items"
  on order_items for insert
  with check (true);

-- ============================================================
-- Helper function: decrement stock safely
-- ============================================================
create or replace function decrement_stock(product_id uuid, amount integer)
returns void language plpgsql as $$
begin
  update products
  set stock = greatest(0, stock - amount)
  where id = product_id;
end;
$$;

-- ============================================================
-- Seed data — remove before going live
-- ============================================================
insert into products (name, description, price, stock, category) values
  ('Wireless Headphones', 'Premium sound quality, 30hr battery, foldable design.', 2500000, 15, 'electronics'),
  ('Smart Watch',         'Fitness tracking, heart rate monitor, 7-day battery.',  3800000, 8,  'electronics'),
  ('Phone Case',          'Slim shockproof case, available for major brands.',       350000,  50, 'accessories'),
  ('Laptop Stand',        'Adjustable aluminium stand, fits 10-17 inch laptops.',  1200000, 20, 'accessories'),
  ('USB-C Hub',           '7-in-1 hub: HDMI, USB-A ×3, SD card, PD charging.',     950000,  12, 'electronics'),
  ('Desk Lamp',           'LED eye-care lamp, 3 colour temps, touch dimmer.',       720000,  25, 'home');
