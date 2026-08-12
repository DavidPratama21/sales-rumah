-- ============================================================
-- Migration 004 — Foto denah terpisah dari foto rumah
-- Jalankan di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- Aman dijalankan berulang.
--
-- foto_urls  = foto rumah (tampak depan, interior) -> galeri utama
-- denah_urls = gambar denah/floor plan             -> section sendiri
-- ============================================================

ALTER TABLE unit_types ADD COLUMN IF NOT EXISTS denah_urls TEXT[] DEFAULT '{}';

-- Verifikasi
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'unit_types' AND column_name IN ('foto_urls', 'denah_urls');
