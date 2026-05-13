-- Run this script once against your cloud PostgreSQL database
-- (Neon, Supabase, Railway, or any Postgres provider)

CREATE TABLE IF NOT EXISTS contact_requests (
  id           SERIAL PRIMARY KEY,
  full_name    TEXT NOT NULL,
  email        TEXT NOT NULL,
  company_name TEXT NOT NULL,
  message      TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
