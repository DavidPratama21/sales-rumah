-- ============================================================
-- Migration 002 — Kolom untuk konten asli (dari brosur Far Point)
-- Jalankan di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- Aman dijalankan berulang (IF NOT EXISTS).
-- ============================================================

-- --- unit_types: info tambahan dari brosur ---
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS carport      INTEGER;
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS lantai       INTEGER;   -- jumlah lantai
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS kavling      TEXT;      -- contoh: "6x12"
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS varian       TEXT;      -- contoh: "Corner Unit"
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS badge_label  TEXT;      -- contoh: "Designer's Choice"
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS fitur        TEXT[] DEFAULT '{}';  -- Innercourt, High Ceiling, ...
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS ruangan      TEXT[] DEFAULT '{}';  -- daftar ruangan
ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS jumlah_unit  INTEGER;   -- total unit tersedia di cluster

-- --- clusters: info marketing ---
ALTER TABLE clusters ADD COLUMN IF NOT EXISTS tagline    TEXT;
ALTER TABLE clusters ADD COLUMN IF NOT EXISTS konsep     TEXT;
-- status cluster: 'available' = dijual & tampil di web; 'sold' = habis, disembunyikan
ALTER TABLE clusters ADD COLUMN IF NOT EXISTS status     TEXT DEFAULT 'available'
  CHECK (status IN ('available', 'sold'));
ALTER TABLE clusters ADD COLUMN IF NOT EXISTS urutan     INTEGER DEFAULT 0;  -- urutan tampil

-- --- projects: spesifikasi teknis & profil (dipakai bersama semua cluster) ---
-- spesifikasi bangunan (pondasi, dinding, lantai, dst) — JSON key-value
ALTER TABLE projects ADD COLUMN IF NOT EXISTS spesifikasi JSONB DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS tagline     TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS konsep      TEXT;
-- keunggulan utama (Innercourt, Cahaya Alami, dst) — array of {name, description}
ALTER TABLE projects ADD COLUMN IF NOT EXISTS keunggulan  JSONB DEFAULT '[]';

-- Index untuk filter cluster yang tampil
CREATE INDEX IF NOT EXISTS idx_clusters_status ON clusters(status);

-- Verifikasi
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'unit_types'
ORDER BY ordinal_position;
