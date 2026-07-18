# Technical Specification Document
# Rumah Pilihan — Far Point Developer

| Info | Detail |
|------|--------|
| Versi | 1.0 |
| Status | Final — Ready to Implement |
| Dibuat | Juli 2026 |
| Tech Stack | React TS + Vite + Tailwind CSS + Supabase + Vercel |

---

## 1. Arsitektur Sistem

```
┌─────────────────────────────────────────────────────┐
│                   CLIENT (Browser)                  │
│                                                     │
│   React + TypeScript + Vite                         │
│   ├── Routing     : Hash-based (window.location)    │
│   ├── Styling     : Tailwind CSS                    │
│   ├── State       : React useState / useEffect      │
│   └── Data Fetch  : Custom hooks → Supabase JS SDK  │
└────────────────────┬────────────────────────────────┘
                     │ HTTPS / REST
┌────────────────────▼────────────────────────────────┐
│                  SUPABASE (Backend)                 │
│                                                     │
│   ├── Database    : PostgreSQL                      │
│   ├── Storage     : Supabase Storage (foto)         │
│   ├── Auth        : Belum dipakai (post-MVP)        │
│   └── API         : Auto-generated REST via PostgREST│
└─────────────────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│                  VERCEL (Deployment)                │
│   ├── Auto deploy dari GitHub (branch: main)        │
│   └── Environment variables via Vercel dashboard    │
└─────────────────────────────────────────────────────┘
```

**Tidak ada backend server custom** — semua data fetching langsung ke Supabase REST API via SDK.

---

## 2. Environment Variables

File `.env.local` di root project (jangan di-commit):

```env
VITE_SUPABASE_URL=https://xxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Cara ambil dari Supabase:
`Dashboard → Project Settings → API → Project URL & anon/public key`

Di Vercel, set lewat:
`Project Settings → Environment Variables → tambah dua key di atas`

---

## 3. Database Schema (Supabase PostgreSQL)

### 3.1 Tabel: `projects`

```sql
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
```

**Contoh data:**
```sql
INSERT INTO projects (nama, slug, deskripsi, lokasi_nama) VALUES
(
  'Maestria Residences',
  'maestria-residences',
  'Hunian premium di jantung kota Bogor dengan konsep modern tropis.',
  'Bogor'
),
(
  'Samanea Hill',
  'samanea-hill',
  'Hunian asri di kawasan Parung Panjang dengan fasilitas lengkap.',
  'Parung Panjang, Bogor'
);
```

---

### 3.2 Tabel: `clusters`

```sql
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
```

**Contoh data (6 cluster):**
```sql
-- Ambil project_id dulu dari tabel projects
-- Contoh insert Amerta:
INSERT INTO clusters (project_id, nama, slug, lokasi_nama, featured, badge_label, fasilitas) VALUES
(
  (SELECT id FROM projects WHERE slug = 'maestria-residences'),
  'Amerta', 'amerta', 'Bogor Selatan', TRUE, 'Unggulan',
  ARRAY['Masjid', 'Taman', 'CCTV', 'One Gate System']
),
(
  (SELECT id FROM projects WHERE slug = 'samanea-hill'),
  'Avilla Nova', 'avilla-nova', 'Parung Panjang', TRUE, 'Promo',
  ARRAY['Masjid', 'Taman', 'CCTV']
),
(
  (SELECT id FROM projects WHERE slug = 'samanea-hill'),
  'Avilla Casa', 'avilla-casa', 'Parung Panjang', FALSE, NULL,
  ARRAY['Taman', 'CCTV', 'One Gate System']
),
(
  (SELECT id FROM projects WHERE slug = 'samanea-hill'),
  'Avilla', 'avilla', 'Parung Panjang', FALSE, NULL,
  ARRAY['Taman', 'CCTV']
),
(
  (SELECT id FROM projects WHERE slug = 'samanea-hill'),
  'Albizia', 'albizia', 'Parung Panjang', FALSE, 'Stok Terbatas',
  ARRAY['Masjid', 'Taman', 'CCTV']
),
(
  (SELECT id FROM projects WHERE slug = 'samanea-hill'),
  'Acacia', 'acacia', 'Parung Panjang', FALSE, NULL,
  ARRAY['Taman', 'CCTV', 'One Gate System']
);
```

---

### 3.3 Tabel: `unit_types`

```sql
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
```

**Contoh data (sebagian — Amerta):**
```sql
INSERT INTO unit_types (cluster_id, nama_tipe, slug, luas_tanah, luas_bangunan, kamar_tidur, kamar_mandi, harga, status) VALUES
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Loft', 'amerta-loft', 60, 36, 2, 1, 550000000, 'available'
),
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Elite', 'amerta-elite', 84, 60, 3, 2, 750000000, 'available'
),
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Deluxe', 'amerta-deluxe', 90, 65, 3, 2, 820000000, 'available'
),
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Suite', 'amerta-suite', 96, 70, 4, 2, 890000000, 'indent'
),
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Double Suite', 'amerta-double-suite', 120, 90, 4, 3, 1100000000, 'available'
),
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Premier', 'amerta-premier', 105, 78, 4, 3, 950000000, 'indent'
),
(
  (SELECT id FROM clusters WHERE slug = 'amerta'),
  'Premier Corner', 'amerta-premier-corner', 130, 95, 5, 3, 1350000000, 'available'
);
-- Lanjutkan untuk cluster lainnya mengikuti pola yang sama
```

---

### 3.4 Tabel: `leads` (Opsional MVP)

```sql
CREATE TABLE leads (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama       TEXT NOT NULL,
  nomor_hp   TEXT NOT NULL,
  pesan      TEXT,
  cluster_id UUID REFERENCES clusters(id),
  unit_id    UUID REFERENCES unit_types(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

> Tabel ini disiapkan untuk post-MVP — saat ada form kontak atau notifikasi lead otomatis via Supabase Edge Functions.

---

### 3.5 Row Level Security (RLS)

RLS wajib diaktifkan. Karena MVP ini **read-only publik** (tidak ada auth user), semua tabel cukup pakai policy `SELECT` untuk `anon` role:

```sql
-- Aktifkan RLS di semua tabel
ALTER TABLE projects   ENABLE ROW LEVEL SECURITY;
ALTER TABLE clusters   ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads      ENABLE ROW LEVEL SECURITY;

-- Policy: publik bisa SELECT (read-only)
CREATE POLICY "Public read projects"
  ON projects FOR SELECT TO anon USING (true);

CREATE POLICY "Public read clusters"
  ON clusters FOR SELECT TO anon USING (true);

CREATE POLICY "Public read unit_types"
  ON unit_types FOR SELECT TO anon USING (true);

-- leads: anon TIDAK bisa baca (data sensitif)
-- INSERT juga tidak diizinkan lewat frontend MVP ini
-- (leads ditangani via WA, bukan form)
```

---

## 4. Supabase Storage

### 4.1 Struktur Bucket

Buat **satu bucket publik** bernama `media`:

```
media/                          ← public bucket
├── projects/
│   ├── maestria-residences/
│   │   ├── hero.jpg
│   │   └── gallery-2.jpg
│   └── samanea-hill/
│       └── hero.jpg
├── clusters/
│   ├── amerta/
│   │   ├── hero.jpg
│   │   └── view-2.jpg
│   ├── avilla-nova/
│   └── ... (per cluster)
└── units/
    ├── amerta-elite/
    │   ├── exterior.jpg
    │   └── interior.jpg
    └── ... (per unit slug)
```

### 4.2 Cara Setup Bucket

```
Supabase Dashboard
→ Storage
→ New Bucket
→ Name: "media"
→ Public bucket: ✅ ON
→ Create
```

### 4.3 Format URL Foto

Setelah upload, URL publik foto:
```
https://<project-id>.supabase.co/storage/v1/object/public/media/clusters/amerta/hero.jpg
```

URL ini yang disimpan di field `foto_urls` (array) di database.

### 4.4 Upload Foto (Manual via Dashboard)

```
Storage → media → clusters → amerta → Upload file
```

Atau via Supabase CLI (opsional, untuk batch upload):
```bash
supabase storage cp ./foto-amerta.jpg ss:///media/clusters/amerta/hero.jpg
```

---

## 5. Custom Hooks (Data Fetching)

Semua data fetching dilakukan lewat custom hooks. Tidak ada fetch langsung di page component.

### 5.1 `src/hooks/useProjects.ts`

```typescript
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Project } from "../types";

// Fetch semua project
export function useProjects() {
  const [data, setData] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const { data: projects, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) setError(error.message);
      else setData(projects ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  return { data, loading, error };
}

// Fetch satu project by slug, beserta clusters-nya
export function useProject(slug: string) {
  const [data, setData] = useState<(Project & { clusters: any[] }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    const fetch = async () => {
      const { data: project, error } = await supabase
        .from("projects")
        .select(`
          *,
          clusters (
            id, nama, slug, lokasi_nama, foto_urls,
            featured, badge_label, fasilitas,
            unit_types (id, nama_tipe, harga, status)
          )
        `)
        .eq("slug", slug)
        .single();

      if (error) setError(error.message);
      else setData(project);
      setLoading(false);
    };
    fetch();
  }, [slug]);

  return { data, loading, error };
}
```

---

### 5.2 `src/hooks/useClusters.ts`

```typescript
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Cluster } from "../types";

// Fetch semua cluster + info project induknya
export function useClusters() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const { data: clusters, error } = await supabase
        .from("clusters")
        .select(`
          *,
          project:projects (id, nama, slug),
          unit_types (id, nama_tipe, harga, status)
        `)
        .order("created_at", { ascending: true });

      if (error) setError(error.message);
      else setData(clusters ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  return { data, loading, error };
}

// Fetch satu cluster by slug + unit types-nya
export function useCluster(projectSlug: string, clusterSlug: string) {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!projectSlug || !clusterSlug) return;
    const fetch = async () => {
      const { data: cluster, error } = await supabase
        .from("clusters")
        .select(`
          *,
          project:projects (id, nama, slug, lokasi_nama),
          unit_types (*)
        `)
        .eq("slug", clusterSlug)
        .single();

      if (error) setError(error.message);
      else setData(cluster);
      setLoading(false);
    };
    fetch();
  }, [projectSlug, clusterSlug]);

  return { data, loading, error };
}
```

---

### 5.3 `src/hooks/useUnit.ts`

```typescript
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

// Fetch satu unit by slug + cluster + project (untuk breadcrumb & WA message)
export function useUnit(unitSlug: string) {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!unitSlug) return;
    const fetch = async () => {
      const { data: unit, error } = await supabase
        .from("unit_types")
        .select(`
          *,
          cluster:clusters (
            id, nama, slug, maps_url, lokasi_nama,
            project:projects (id, nama, slug)
          )
        `)
        .eq("slug", unitSlug)
        .single();

      if (error) setError(error.message);
      else setData(unit);
      setLoading(false);
    };
    fetch();
  }, [unitSlug]);

  return { data, loading, error };
}
```

---

## 6. Loading & Error State

Setiap page component yang fetch data wajib handle 3 state:

```tsx
// Pattern standar di semua page
const { data, loading, error } = useCluster(projectSlug, clusterSlug);

if (loading) return <LoadingSkeleton />;
if (error)   return <ErrorMessage message={error} />;
if (!data)   return <EmptyState />;
```

### Komponen helper yang perlu dibuat:

```tsx
// src/components/ui/LoadingSkeleton.tsx
export const LoadingSkeleton = () => (
  <div className="container mx-auto px-4 pt-32 pb-20">
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-gray-200 rounded w-1/3" />
      <div className="h-64 bg-gray-200 rounded-xl" />
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-48 bg-gray-200 rounded-xl" />
        ))}
      </div>
    </div>
  </div>
);

// src/components/ui/ErrorMessage.tsx
export const ErrorMessage = ({ message }: { message: string }) => (
  <div className="container mx-auto px-4 pt-32 pb-20 text-center">
    <p className="text-red-500 font-medium mb-4">
      Terjadi kesalahan. Coba muat ulang halaman.
    </p>
    <p className="text-[#6B6B6B] text-sm">{message}</p>
    <button
      onClick={() => window.location.reload()}
      className="mt-4 bg-[#7C1D2E] text-white px-6 py-2 rounded-lg"
    >
      Muat Ulang
    </button>
  </div>
);
```

---

## 7. Cara Migrasi dari Dummy Data ke Supabase

Urutan yang benar agar tidak error dependency:

```
1. Jalankan SQL schema (section 3) di Supabase SQL Editor
2. Aktifkan RLS + buat policies (section 3.5)
3. Setup Storage bucket "media" (section 4.2)
4. Insert data projects dulu (karena clusters FK ke projects)
5. Insert data clusters (karena unit_types FK ke clusters)
6. Insert data unit_types
7. Upload foto ke Storage, salin URL ke field foto_urls
8. Buat hooks (section 5)
9. Di setiap page, ganti import dummy dengan hook:
```

**Contoh migrasi `ClusterDetailPage.tsx`:**

```tsx
// SEBELUM (dummy data)
import { clusters, projects, unitTypes } from "../data/dummy";
const cluster = clusters.find(c => c.slug === clusterSlug);

// SESUDAH (Supabase hook)
import { useCluster } from "../hooks/useClusters";
const { data: cluster, loading, error } = useCluster(projectSlug, clusterSlug);
```

---

## 8. Kalkulasi `harga_mulai`

Field `harga_mulai` tidak ada di schema Supabase (tidak perlu disimpan terpisah). Derive dari unit harga terendah di cluster:

```typescript
// Di hook useClusters, setelah data fetch:
const clustersWithHarga = clusters.map(cluster => ({
  ...cluster,
  harga_mulai: cluster.unit_types.length > 0
    ? Math.min(...cluster.unit_types.map((u: any) => u.harga ?? Infinity))
    : null
}));
```

---

## 9. Routing

Routing saat ini menggunakan hash-based (tidak perlu konfigurasi server-side):

| Hash URL | Halaman |
|----------|---------|
| `#/` | HomePage |
| `#/properties` | PropertiesPage |
| `#/projects/:slug` | ProjectDetailPage |
| `#/projects/:slug/:clusterSlug` | ClusterDetailPage |
| `#/projects/:slug/:clusterSlug/:unitSlug` | UnitDetailPage |

> **Catatan:** Kalau di Phase 9 nanti mau migrasi ke React Router v6 dengan history-based routing (`/properties` bukan `#/properties`), perlu tambah `vercel.json` untuk redirect semua path ke `index.html`:
> ```json
> {
>   "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
> }
> ```

---

## 10. Struktur File Final (Target End of Phase 2)

```
src/
├── App.tsx
├── main.tsx
├── vite-env.d.ts
├── index.css
├── assets/
│   └── hero.png
├── components/
│   ├── common/
│   │   ├── Navbar.tsx        ✅
│   │   ├── Footer.tsx        ✅
│   │   ├── Breadcrumb.tsx    ✅
│   │   ├── WAButton.tsx      ✅
│   │   └── MapEmbed.tsx      ✅
│   ├── cluster/
│   │   ├── ClusterCard.tsx   ✅
│   │   └── FacilityGrid.tsx  ✅
│   ├── unit/
│   │   ├── UnitCard.tsx      ✅
│   │   └── PhotoGallery.tsx  ✅
│   └── ui/
│       ├── Badge.tsx         ✅
│       ├── SectionHeader.tsx ✅
│       ├── LoadingSkeleton.tsx  🔲 (Phase 2)
│       └── ErrorMessage.tsx     🔲 (Phase 2)
├── pages/
│   ├── HomePage.tsx          ✅
│   ├── PropertiesPage.tsx    ✅
│   ├── ProjectDetailPage.tsx ✅
│   ├── ClusterDetailPage.tsx ✅
│   ├── UnitDetailPage.tsx    ✅
│   └── NotFoundPage.tsx      ✅
├── hooks/
│   ├── useProjects.ts        🔲 (Phase 2)
│   ├── useClusters.ts        🔲 (Phase 2)
│   └── useUnit.ts            🔲 (Phase 2)
├── data/
│   └── dummy.ts              ✅ (dihapus setelah Phase 2)
├── lib/
│   ├── supabase.ts           ✅
│   ├── wa.ts                 ✅
│   └── format.ts             ✅
├── types/
│   └── index.ts              ✅
└── constants/
    └── config.ts             ✅
```

---

*Technical Specification v1.0 — Rumah Pilihan (Far Point Developer) — Juli 2026*