-- ============================================================
-- Migration 003 — Izin untuk CMS Admin
-- Jalankan di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- Aman dijalankan berulang.
--
-- Konsep: pengunjung (anon) tetap HANYA BISA BACA.
--         admin yang sudah login (authenticated) boleh tulis/ubah/hapus.
-- ============================================================

-- --- Hapus policy lama kalau ada (biar bisa re-run) ---
DROP POLICY IF EXISTS "Admin kelola projects"   ON projects;
DROP POLICY IF EXISTS "Admin kelola clusters"   ON clusters;
DROP POLICY IF EXISTS "Admin kelola unit_types" ON unit_types;
DROP POLICY IF EXISTS "Admin baca leads"        ON leads;

-- --- Admin (user login) boleh SELECT/INSERT/UPDATE/DELETE ---
CREATE POLICY "Admin kelola projects"
  ON projects FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "Admin kelola clusters"
  ON clusters FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "Admin kelola unit_types"
  ON unit_types FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

-- Leads tetap tertutup untuk publik, tapi admin boleh baca
CREATE POLICY "Admin baca leads"
  ON leads FOR SELECT TO authenticated USING (true);

-- ============================================================
-- Storage: bucket "media" (sudah dibuat lewat API)
-- Publik boleh lihat foto; hanya admin yang boleh upload/hapus.
-- ============================================================

DROP POLICY IF EXISTS "Publik lihat media"   ON storage.objects;
DROP POLICY IF EXISTS "Admin upload media"   ON storage.objects;
DROP POLICY IF EXISTS "Admin update media"   ON storage.objects;
DROP POLICY IF EXISTS "Admin hapus media"    ON storage.objects;

CREATE POLICY "Publik lihat media"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'media');

CREATE POLICY "Admin upload media"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media');

CREATE POLICY "Admin update media"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media');

CREATE POLICY "Admin hapus media"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media');

-- --- Verifikasi ---
SELECT tablename, policyname, roles::text
FROM pg_policies
WHERE schemaname IN ('public', 'storage')
ORDER BY tablename, policyname;
