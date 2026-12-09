/*
# Create booking_requests table for APEX DETAILING landing

1. New Tables
- `booking_requests`
- `id` (uuid, primary key)
- `name` (text, not null) — имя клиента
- `phone` (text, not null) — контактный телефон
- `car_model` (text, not null) — марка и модель автомобиля
- `car_class` (text) — выбранный в калькуляторе класс авто
- `services` (text[]) — выбранные в калькуляторе услуги
- `total_price` (integer) — рассчитанная стоимость
- `work_days` (text) — ориентировочное время работы
- `comment` (text) — свободный комментарий
- `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `booking_requests`.
- Grant INSERT to `anon` + `authenticated` (no sign-in on the landing; visitors submit the booking form anonymously).
- INSERT-only policy: visitors can create requests but cannot read, edit or delete them (staff read via service role).
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  car_model text NOT NULL,
  car_class text,
  services text[],
  total_price integer,
  work_days text,
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON booking_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_booking_requests" ON booking_requests;
CREATE POLICY "anon_insert_booking_requests"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
