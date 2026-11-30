/*
# Create orders table and storage bucket for photo-center order files

1. Purpose
   A single-page commercial site for a Moscow photo/copy center. Visitors submit
   an order form (name, phone, email, service type, quantity, size/format,
   description, delivery method, delivery address) and optionally attach photo/
   document files. Orders must actually persist so staff can retrieve them.

2. New Tables
   - `orders`
     - `id`              uuid, primary key
     - `name`            text, not null — customer name
     - `phone`           text, not null — contact phone
     - `email`           text, nullable — optional contact email
     - `service`         text, not null — chosen service (e.g. "Фото на документы")
     - `quantity`        text, nullable — quantity as free text (e.g. "10 шт")
     - `size_format`     text, nullable — size/format (e.g. "3x4", "A4")
     - `description`     text, nullable — free-form order description
     - `delivery_method` text, not null — 'Самовывоз' or 'Доставка по Москве'
     - `delivery_address` text, nullable — required only when delivery chosen
     - `file_urls`       text[] — array of storage URLs for uploaded files
     - `status`          text, default 'new' — order workflow status
     - `consent`         boolean, not null — user agreed to data processing
     - `spam_token`      text, nullable — honeypot field value (non-empty = spam)
     - `created_at`      timestamptz, default now()

3. Storage
   - Create public bucket `order-files` (if not exists) for user-uploaded
     photos/documents. Public read so staff can open links; uploads handled via
     anon key with a per-order folder path.

4. Security
   - Enable RLS on `orders`.
   - This is a no-auth public commercial site: visitors submit orders without
     signing in, so the anon-key client must be able to INSERT. Reading/order
     management is done by staff in the Supabase dashboard, not from the site.
     Therefore: INSERT only for anon+authenticated (no SELECT/UPDATE/DELETE from
     the frontend). This prevents anyone from scraping submitted orders.
   - Storage: allow anon+authenticated to INSERT into `order-files`; SELECT is
     public via bucket policy; no UPDATE/DELETE from the frontend.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  service text NOT NULL,
  quantity text,
  size_format text,
  description text,
  delivery_method text NOT NULL,
  delivery_address text,
  file_urls text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'new',
  consent boolean NOT NULL DEFAULT false,
  spam_token text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Storage bucket for uploaded order files
INSERT INTO storage.buckets (id, name, public)
SELECT 'order-files', 'order-files', true
WHERE NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'order-files');

-- Storage policies: anyone (anon) can upload; public can read
DROP POLICY IF EXISTS "anon_upload_order_files" ON storage.objects;
CREATE POLICY "anon_upload_order_files"
  ON storage.objects FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'order-files');

DROP POLICY IF EXISTS "public_read_order_files" ON storage.objects;
CREATE POLICY "public_read_order_files"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'order-files');
