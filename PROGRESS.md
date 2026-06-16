# 📊 PROGRESS — Website Perumahan Mama Samanea

> **Terakhir diperbarui:** 15 Juni 2026  
> **Berdasarkan:** PRD Website Perumahan v1.0 (Juni 2026)  
> **Estimasi Progress Keseluruhan:** ~35–40%

---

## ⚠️ Catatan Penting: Perbedaan Tech Stack

PRD menetapkan **React + Vite + React Router v6**, namun implementasi aktual menggunakan **Next.js 16 (App Router)**. Ini bukan masalah — justru lebih baik karena Next.js menyediakan SSR, routing file-based, dan optimasi gambar built-in. Namun, beberapa nama route dan struktur folder berbeda dari PRD.

| PRD                        | Implementasi Aktual         |
|----------------------------|-----------------------------|
| React + Vite               | Next.js 16 (App Router)     |
| React Router v6            | Next.js File-based Routing  |
| Tailwind CSS               | ✅ Tailwind CSS v4           |
| JSON statis (`/src/data/`) | `data.json` di root         |
| Zustand                    | Belum diperlukan            |

---

## 📋 Progress per Phase (Berdasarkan PRD Timeline)

### Phase 0 — Setup & Planning ✅ SELESAI

| Item                     | Status | Keterangan                                                  |
|--------------------------|--------|-------------------------------------------------------------|
| Project boilerplate      | ✅      | Next.js 16 + TypeScript sudah ter-setup                     |
| Folder structure         | ✅      | `app/`, `components/`, `lib/`, `types/`, `public/`          |
| Routing setup            | ✅      | File-based routing: `/`, `/katalog`, `/kontak`, `/detail/[slug]` |
| Dependency install       | ✅      | Tailwind v4, lucide-react, clsx, twMerge, Supabase SDK      |
| Environment variables    | ✅      | `.env` dengan WA number & feature flags                     |
| Design system/theme      | ✅      | `globals.css` dengan color tokens (primary, accent, bg-warm)|
| Font setup               | ✅      | Google Fonts Inter sudah diimport                           |

---

### Phase 1 — Data & Komponen Dasar 🟡 SEBAGIAN (±60%)

| Item                          | Status | Keterangan                                                    |
|-------------------------------|--------|---------------------------------------------------------------|
| JSON data dummy lengkap       | 🟡     | `data.json` ada tapi **belum sesuai schema PRD** (kurang: `id`, `slug`, `deskripsi`, `lokasi lat/lng`, `harga`, `foto[]`, `featured`, `badge_label` di Cluster; dan `slug`, `harga`, `status`, `foto[]`, `deskripsi` di Unit) |
| Komponen Navbar               | ✅      | Sudah ada, responsive dengan hamburger menu mobile            |
| Komponen Footer               | ✅      | Sudah ada, 3-column grid dengan kontak & navigasi             |
| Komponen ClusterCard          | 🟡     | Ada sebagai `PropertyCard` tapi menggunakan **data hardcoded**, belum membaca dari JSON |
| Komponen WAButton             | ✅      | `StickyWaButton` sticky di kanan bawah, deep link ke WA berfungsi |
| Komponen UnitCard             | ❌      | Belum ada                                                     |
| Komponen PhotoGallery         | ❌      | Belum ada (detail page hanya 1 foto)                          |
| Komponen FacilityGrid         | ❌      | Belum ada                                                     |
| Komponen MapEmbed             | ❌      | Belum ada                                                     |
| Komponen Breadcrumb           | ❌      | Belum ada (hanya tombol "← Kembali")                         |
| Komponen KprCalculator        | 🟡     | Ada tapi **non-fungsional** (tampilan saja, hidden by default)|

---

### Phase 2 — Homepage 🟡 SEBAGIAN (±50%)

| Section (per PRD)            | Status | Keterangan                                                   |
|------------------------------|--------|--------------------------------------------------------------|
| Navbar                       | ✅      | Berfungsi, sticky, responsive                                |
| Hero Section                 | 🟡     | Ada tapi **tanpa featured cluster card** — hanya teks + CTA. PRD minta 2–3 featured cluster card dengan badge |
| Semua Perumahan (Preview 6)  | 🟡     | Ada section "Properti Unggulan" tapi hanya **3 card hardcoded** (PRD: 6 dari JSON) + tombol "Lihat Semua" ✅ |
| Kenapa Pilih Kami             | ✅      | Sudah ada, 3 keunggulan dengan icon                          |
| Hubungi Kami (CTA WA)        | ✅      | Ada section CTA + tombol WA                                  |
| Footer                       | ✅      | Berfungsi penuh                                              |

---

### Phase 3 — Halaman /properties (Katalog) 🟡 SEBAGIAN (±40%)

> **Note:** PRD menyebut `/properties`, implementasi menggunakan `/katalog`

| Section (per PRD)            | Status | Keterangan                                                   |
|------------------------------|--------|--------------------------------------------------------------|
| Navbar                       | ✅      | Identik homepage                                             |
| Section Header               | ✅      | Judul "Katalog Properti" + subjudul                          |
| Grid Cluster Card            | 🟡     | Hanya **3 card hardcoded** — belum membaca dari JSON. PRD minta semua cluster |
| Responsive grid              | ✅      | 3 col desktop / 2 col tablet / 1 col mobile                 |
| CTA Strip WA                 | ❌      | Belum ada ("Tidak menemukan yang cocok?" + tombol WA)        |
| Filter Bar                   | 🟡     | Ada UI placeholder tapi **tidak fungsional**                 |
| Footer                       | ✅      | Identik homepage                                             |

---

### Phase 4 — Halaman Detail Cluster 🟡 SEBAGIAN (±30%)

> **Note:** PRD menyebut `/properties/[slug]`, implementasi menggunakan `/detail/[slug]`

| Section (per PRD)                  | Status | Keterangan                                              |
|------------------------------------|--------|---------------------------------------------------------|
| Navbar + Breadcrumb                | ❌      | Breadcrumb belum ada, hanya link "← Kembali"           |
| Hero Cluster (Mini Gallery)        | 🟡     | Hanya **1 foto** — PRD minta gallery beberapa foto      |
| Nama, Developer, Daerah, Harga    | 🟡     | Nama & lokasi ada; **developer** & **harga mulai** belum|
| Deskripsi                          | ✅      | Ada teks deskripsi                                      |
| Fasilitas (Grid icon + label)      | ❌      | Belum ada                                               |
| Tipe Unit (Grid card → detail)     | ❌      | Belum ada — specs hanya ditampilkan sebagai tags         |
| Google Maps Embed                  | ❌      | Belum ada                                               |
| CTA WA (pesan otomatis nama cluster)| 🟡    | Ada tombol WA tapi **bukan deep link** (hanya button biasa) |
| Sidebar info (harga, KT, KM, dll) | ✅      | Ada di sidebar kanan                                    |
| Footer                            | ✅      | Identik homepage                                        |

---

### Phase 5 — Halaman Detail Unit ❌ BELUM DIMULAI

> **PRD:** `/properties/[slug]/[unit]`  
> **Implementasi:** Belum ada route ini

| Section (per PRD)                  | Status | Keterangan                |
|------------------------------------|--------|---------------------------|
| Navbar + Breadcrumb                | ❌      | Belum ada                 |
| Galeri Foto (slide/thumbnail)      | ❌      | Belum ada                 |
| Spesifikasi Unit (LT, LB, KT, KM) | ❌     | Belum ada                 |
| Deskripsi Unit                     | ❌      | Belum ada                 |
| Tombol WA (pesan otomatis unit)    | ❌      | Belum ada                 |
| Footer                            | ❌      | Belum ada                 |

---

### Phase 6 — Polish & Responsif 🟡 SEBAGIAN (±20%)

| Item                              | Status | Keterangan                                              |
|-----------------------------------|--------|---------------------------------------------------------|
| QA Mobile                         | 🟡     | Layout responsif dasar sudah ada, belum di-QA menyeluruh|
| QA Tablet                         | 🟡     | Grid 2-col sudah ada, belum dites penuh                 |
| QA Desktop                        | 🟡     | Layout 3-col sudah ada                                  |
| Animasi ringan                    | 🟡     | Hover effects pada card & tombol ada; transisi halaman belum |
| Fix UI / konsistensi              | ❌      | Belum dilakukan review final                            |

---

### Phase 7 — Deploy & Go Live ❌ BELUM DIMULAI

| Item                     | Status | Keterangan                          |
|--------------------------|--------|-------------------------------------|
| Deploy ke Vercel         | ❌      | Belum di-deploy                     |
| Setup custom domain      | ❌      | Belum                               |
| Data real dari JSON      | ❌      | Masih hardcoded + JSON belum lengkap|

---

## 🗂️ Inventaris File Saat Ini

### Pages (Routes)
| Route               | File                              | Status |
|----------------------|-----------------------------------|--------|
| `/` (Homepage)       | `app/page.tsx`                   | 🟡     |
| `/katalog`           | `app/katalog/page.tsx`           | 🟡     |
| `/kontak`            | `app/kontak/page.tsx`            | ✅     |
| `/detail/[slug]`     | `app/detail/[slug]/page.tsx`     | 🟡     |
| `/detail/[slug]/[unit]` | —                             | ❌     |

### Components
| Komponen (PRD)     | File                                   | Status |
|--------------------|----------------------------------------|--------|
| Navbar             | `components/layout/Navbar.tsx`         | ✅     |
| Footer             | `components/layout/Footer.tsx`         | ✅     |
| StickyWaButton     | `components/layout/StickyWaButton.tsx`  | ✅     |
| PropertyCard       | `components/property/PropertyCard.tsx`  | 🟡     |
| KprCalculator      | `components/property/KprCalculator.tsx` | 🟡     |
| UnitCard           | —                                      | ❌     |
| PhotoGallery       | —                                      | ❌     |
| FacilityGrid       | —                                      | ❌     |
| MapEmbed           | —                                      | ❌     |
| Breadcrumb         | —                                      | ❌     |

### Data & Assets
| Item                    | Lokasi                        | Status                            |
|-------------------------|-------------------------------|-----------------------------------|
| JSON data utama         | `data.json`                   | 🟡 Ada tapi belum sesuai schema PRD|
| Data mentah             | `data rumah mama.txt`         | ✅ Referensi data real             |
| PDF Brochure            | `public/pdf/` (6 file)        | ✅ Asset tersedia                  |
| Video poster promo      | `public/video/poster/` (6 file)| ✅ Asset tersedia                 |
| Video unit rumah        | `public/video/rumah/` (9 file) | ✅ Asset tersedia                 |

---

## 🔴 Hal Kritis yang Harus Dikerjakan

### 1. Data Layer — JSON Belum Sesuai PRD
Data di `data.json` **belum mengikuti schema** yang ditentukan PRD:
- Cluster belum punya: `id`, `slug`, `deskripsi`, `lokasi (lat/lng)`, `harga`, `foto[]`, `featured`, `badge_label`
- Tipe Unit belum punya: `id`, `slug`, `harga`, `status`, `foto[]`, `deskripsi`
- Data masih hardcoded di tiap page, bukan dibaca dari JSON

### 2. Halaman Detail Unit Belum Ada
Route `/detail/[slug]/[unit]` belum ada sama sekali — ini salah satu dari 4 halaman utama MVP.

### 3. Komponen Penting Belum Dibuat
- **PhotoGallery** — dibutuhkan di detail cluster & detail unit
- **FacilityGrid** — dibutuhkan di detail cluster
- **MapEmbed** — Google Maps embed di detail cluster
- **Breadcrumb** — navigasi hierarki di semua halaman detail
- **UnitCard** — card tipe unit di halaman detail cluster

### 4. WA Deep Link Belum Konsisten
Beberapa tombol WA sudah benar (`wa.me` deep link), tapi tombol di halaman detail hanya `<button>` biasa tanpa link.

---

## 📊 Ringkasan Visual

```
Phase 0: Setup & Planning      ████████████████████ 100%  ✅
Phase 1: Data & Komponen Dasar  ████████████░░░░░░░░  60%  🟡
Phase 2: Homepage               ██████████░░░░░░░░░░  50%  🟡
Phase 3: Halaman /properties    ████████░░░░░░░░░░░░  40%  🟡
Phase 4: Detail Cluster         ██████░░░░░░░░░░░░░░  30%  🟡
Phase 5: Detail Unit            ░░░░░░░░░░░░░░░░░░░░   0%  ❌
Phase 6: Polish & Responsif     ████░░░░░░░░░░░░░░░░  20%  🟡
Phase 7: Deploy & Go Live       ░░░░░░░░░░░░░░░░░░░░   0%  ❌
─────────────────────────────────────────────────────
OVERALL                         ███████░░░░░░░░░░░░░ ~35%
```

---

## ✅ Yang Sudah Beres (Bisa Dipertahankan)

1. ✅ Project setup Next.js 16 + TypeScript + Tailwind v4
2. ✅ Design system (warna, font, theme tokens)
3. ✅ Navbar responsive + hamburger mobile
4. ✅ Footer 3-column dengan kontak
5. ✅ Sticky WhatsApp button (deep link berfungsi)
6. ✅ PropertyCard component (perlu adaptasi ke data JSON)
7. ✅ Halaman kontak/tentang lengkap
8. ✅ Homepage skeleton (Hero + Featured + Keunggulan + CTA)
9. ✅ Asset video & PDF sudah tersedia di `public/`

---

## 🎯 Prioritas Pengerjaan Selanjutnya (Rekomendasi)

1. **Perbaiki `data.json`** sesuai schema PRD (Developer → Cluster → Unit hierarchy)
2. **Buat data layer** — fungsi helper untuk membaca JSON, bukan hardcoded
3. **Buat komponen PhotoGallery** — dipakai di 2 halaman
4. **Bangun halaman Detail Unit** (`/detail/[slug]/[unit]`)
5. **Lengkapi Detail Cluster** — tambah FacilityGrid, UnitCard, MapEmbed, Breadcrumb
6. **Konsistenkan WA deep link** di semua tombol
7. **Polish & deploy**
