-- ============================================
-- Rumah Pilihan — Database Schema (Phase 2)
-- Jalankan di: Supabase Dashboard → SQL Editor → New Query
-- Sumber: TECHNICAL_SPEC.md section 3
-- ============================================

-- --- 3.1 projects ---
CREATE TABLE projects (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama        TEXT NOT NULL,
  slug        TEXT UNIQUE NOT NULL,
  deskripsi   TEXT,
  lokasi_nama TEXT,
  maps_url    TEXT,
  foto_urls   TEXT[] DEFAULT '{}',
  fasilitas   TEXT[] DEFAULT '{}',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- --- 3.2 clusters ---
CREATE TABLE clusters (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  nama        TEXT NOT NULL,
  slug        TEXT UNIQUE NOT NULL,
  deskripsi   TEXT,
  lokasi_nama TEXT,
  maps_url    TEXT,
  fasilitas   TEXT[] DEFAULT '{}',
  foto_urls   TEXT[] DEFAULT '{}',
  featured    BOOLEAN DEFAULT FALSE,
  badge_label TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_clusters_project_id ON clusters(project_id);
CREATE INDEX idx_clusters_slug ON clusters(slug);
CREATE INDEX idx_clusters_featured ON clusters(featured);

-- --- 3.3 unit_types ---
CREATE TABLE unit_types (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cluster_id     UUID NOT NULL REFERENCES clusters(id) ON DELETE CASCADE,
  nama_tipe      TEXT NOT NULL,
  slug           TEXT UNIQUE NOT NULL,
  luas_tanah     INTEGER,
  luas_bangunan  INTEGER,
  kamar_tidur    INTEGER,
  kamar_mandi    INTEGER,
  harga          BIGINT,
  status         TEXT DEFAULT 'available'
                 CHECK (status IN ('available', 'indent', 'sold')),
  foto_urls      TEXT[] DEFAULT '{}',
  deskripsi      TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_unit_types_cluster_id ON unit_types(cluster_id);
CREATE INDEX idx_unit_types_slug ON unit_types(slug);
CREATE INDEX idx_unit_types_status ON unit_types(status);

-- --- 3.4 leads (disiapkan untuk post-MVP) ---
CREATE TABLE leads (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama       TEXT NOT NULL,
  nomor_hp   TEXT NOT NULL,
  pesan      TEXT,
  cluster_id UUID REFERENCES clusters(id),
  unit_id    UUID REFERENCES unit_types(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- --- 3.5 Row Level Security ---
ALTER TABLE projects   ENABLE ROW LEVEL SECURITY;
ALTER TABLE clusters   ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads      ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read projects"
  ON projects FOR SELECT TO anon USING (true);

CREATE POLICY "Public read clusters"
  ON clusters FOR SELECT TO anon USING (true);

CREATE POLICY "Public read unit_types"
  ON unit_types FOR SELECT TO anon USING (true);

-- leads: anon TIDAK bisa baca/tulis (lead masuk via WA, bukan form)

-- --- 4.1 Storage bucket "media" (public read) ---
-- Buat bucket lewat Dashboard → Storage → New Bucket → "media" → Public ON,
-- atau via SQL berikut:
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;
