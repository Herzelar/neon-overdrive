/*
# Create ticket_orders table (single-tenant, no auth)

1. New Tables
- `ticket_orders`
  - `id` (uuid, primary key, auto-generated)
  - `tier` (text, not null) — выбранный тариф: Standard / VIP / Cyber-Pass
  - `name` (text, not null) — имя покупателя
  - `email` (text, not null) — email для подтверждения брони
  - `quantity` (integer, not null, default 1) — количество билетов
  - `created_at` (timestamp) — время создания брони

2. Security
- Enable RLS on `ticket_orders`.
- Grant INSERT only to `anon` + `authenticated`: the landing page is a no-auth
  app whose only write is a booking form. Bookings contain personal data
  (email), so SELECT/UPDATE/DELETE are intentionally not granted to public
  roles.
*/

CREATE TABLE IF NOT EXISTS ticket_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tier text NOT NULL CHECK (tier IN ('Standard', 'VIP', 'Cyber-Pass')),
  name text NOT NULL CHECK (length(trim(name)) BETWEEN 2 AND 80),
  email text NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity BETWEEN 1 AND 10),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ticket_orders ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON ticket_orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_ticket_orders" ON ticket_orders;
CREATE POLICY "anon_insert_ticket_orders"
ON ticket_orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);
