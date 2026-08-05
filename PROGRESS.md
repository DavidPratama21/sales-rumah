# PROGRESS.md — Rumah Pilihan

> Tracking progress pengembangan website Rumah Pilihan (Far Point Developer)
> Update file ini setiap kali ada phase yang selesai atau ada perubahan penting.

---

## Status Keseluruhan

| Info | Detail |
|------|--------|
| Project | Rumah Pilihan — Portal Properti Far Point |
| Tech Stack | React TS + Vite + Tailwind CSS + Supabase + Vercel |
| Repo | `website-mama-samanea` (branch: `development`) |
| Terakhir diupdate | 5 Agustus 2026 |
| Status saat ini | 🟢 Live + CMS admin aktif di `/admin`. Sisa: foto asli, harga asli, maps, sosmed, meta share WA |

---

## Progress Per Phase

### ✅ Phase 0 — Setup Project
**Status: Selesai**

- [x] Init Vite + React TypeScript
- [x] Install & konfigurasi Tailwind CSS
- [x] Install React Router DOM v6
- [x] Install Supabase client (`@supabase/supabase-js`)
- [x] Struktur folder sesuai PRD section 8
- [x] `src/types/index.ts` — TypeScript interfaces (Project, Cluster, UnitType, Lead)
- [x] `src/lib/supabase.ts` — Supabase client initialization
- [x] `src/lib/wa.ts` — WhatsApp deep link helper + template pesan kontekstual
- [x] `src/lib/format.ts` — Helper `formatRp` (Rupiah formatter)
- [x] `src/constants/config.ts` — WA_NUMBER, SITE_NAME, SOCIAL_LINKS, BRAND_COLORS
- [x] `src/styles/index.css` — Tailwind directives + CSS custom properties brand color
- [x] `tailwind.config.ts` — Extended dengan brand colors (`bg-primary`, `text-cream`, dll)
- [x] `.env.local` template + `.env.example`
- [x] `.gitignore` (pastikan `.env.local` tidak ter-commit)
- [x] `src/vite-env.d.ts` — TypeScript declaration untuk `import.meta.env`

---

### ✅ Phase 1 — Komponen Dasar
**Status: Selesai**

Semua komponen dibangun dari file monolith Gemini Canvas, kemudian di-review, diperbaiki, dan dipecah menjadi 20 file terpisah.

**Bug yang diperbaiki dari versi awal:**
- [x] Badge `.replace()` → `.replaceAll()` (hanya replace spasi pertama)
- [x] Featured cluster sekarang ada **di dalam Hero section** (bukan section terpisah)
- [x] Homepage preview cluster: 3 → **6 cluster** sesuai PRD
- [x] Tambah tombol eksplisit **"Lihat Cluster"** di footer ClusterCard
- [x] Maps di ClusterDetail dipindah jadi **section tersendiri** (bukan sidebar)
- [x] Tambah komponen **`MapEmbed.tsx`** dengan tombol "Buka di Google Maps"
- [x] Deskripsi unit sekarang dari **data field** `unit.deskripsi` (bukan hardcoded)
- [x] **`NotFoundPage`** yang proper dengan tombol kembali ke home
- [x] Dummy data unit types: 4 → **24 unit** (lengkap semua 6 cluster sesuai PRD 2.2)

**Komponen yang dibuat (`src/components/`):**

| File | Keterangan |
|------|------------|
| `common/Navbar.tsx` | Sticky, responsive, hamburger mobile |
| `common/Footer.tsx` | Brand + copyright + sosmed (kondisional) |
| `common/Breadcrumb.tsx` | Navigasi hierarki, hash-based |
| `common/WAButton.tsx` | WA deep link, icon, new tab |
| `common/MapEmbed.tsx` | Google Maps iframe + tombol Buka di Maps |
| `cluster/ClusterCard.tsx` | Card dengan tombol "Lihat Cluster" |
| `cluster/FacilityGrid.tsx` | Icon emoji + label fasilitas |
| `unit/UnitCard.tsx` | Spec grid, status badge, harga |
| `unit/PhotoGallery.tsx` | Foto utama + thumbnail row |
| `ui/Badge.tsx` | Multi-variant badge |
| `ui/SectionHeader.tsx` | Judul + subjudul section |

**Halaman yang dibuat (`src/pages/`):**

| File | Route |
|------|-------|
| `HomePage.tsx` | `/` |
| `PropertiesPage.tsx` | `/properties` |
| `ProjectDetailPage.tsx` | `/projects/:slug` |
| `ClusterDetailPage.tsx` | `/projects/:slug/:clusterSlug` |
| `UnitDetailPage.tsx` | `/projects/:slug/:clusterSlug/:unitSlug` |
| `NotFoundPage.tsx` | `*` (404) |

**Data (`src/data/`):**

| File | Keterangan |
|------|------------|
| `dummy.ts` | 2 project, 6 cluster, 24 unit types lengkap |

---

### ✅ Phase 2 — Database & Supabase Integration
**Status: Selesai (18 Juli 2026)**

- [x] Schema + seed dijalankan di Supabase SQL Editor (2 project, 6 cluster, 24 unit — versi SQL milik user, bukan `supabase/seed.mjs`)
- [x] RLS aktif: anon hanya bisa SELECT projects/clusters/unit_types; leads tertutup
- [x] Buat `src/hooks/useSupabaseQuery.ts` (helper generik loading/error/cancel)
- [x] Buat `src/hooks/useProjects.ts` (`useProjects` + `useProject`)
- [x] Buat `src/hooks/useClusters.ts` (`useClusters` + `useCluster`)
- [x] Buat `src/hooks/useUnit.ts`
- [x] Buat `LoadingSkeleton` + `ErrorMessage` components
- [x] Ganti semua import dari `../data/dummy` ke hooks Supabase (dummy.ts dihapus)
- [x] Error state terverifikasi (DB mati → pesan error + tombol Muat Ulang, muncul ±7 detik setelah retry supabase-js)
- [x] Semua 6 route terverifikasi headless browser dengan data live (termasuk 404 untuk slug salah)

> Catatan: slug unit di database TIDAK semua pakai prefix cluster (contoh: `nova-grandeur`,
> `casa-suite`, tapi `amerta-loft`, `avilla-grande`). Aman karena app membangun URL dari
> slug hasil fetch, tidak ada slug yang di-hardcode.
> `supabase/seed.mjs` tidak dipakai (data sudah diisi via SQL) — biarkan sebagai referensi/backup.

---

### 🔲 Phase 3 — Homepage
**Status: Selesai di Phase 1 (frontend-only)**
> Perlu re-check setelah Phase 2 selesai (data dari Supabase)

- [x] Hero section dengan featured clusters
- [x] Grid 6 cluster preview
- [x] Kenapa Pilih Kami section
- [x] CTA strip WA
- [x] Footer
- [ ] Verifikasi tampil benar dengan data Supabase (after Phase 2)

---

### 🔲 Phase 4 — Halaman /properties
**Status: Selesai di Phase 1 (frontend-only)**
> Perlu re-check setelah Phase 2

- [x] Grid semua cluster
- [x] Section header
- [x] CTA strip bawah
- [ ] Verifikasi dengan data Supabase (after Phase 2)

---

### 🔲 Phase 5 — Detail Project
**Status: Selesai di Phase 1 (frontend-only)**

- [x] Gallery foto
- [x] Deskripsi
- [x] Fasilitas grid
- [x] Maps embed + tombol Google Maps
- [x] Grid cluster
- [ ] Verifikasi dengan data Supabase (after Phase 2)

---

### 🔲 Phase 6 — Detail Cluster
**Status: Selesai di Phase 1 (frontend-only)**

- [x] Gallery foto
- [x] Hero info + harga + WA button
- [x] Deskripsi multi-paragraf
- [x] Fasilitas grid
- [x] Grid unit types
- [x] Maps embed (section tersendiri)
- [x] CTA strip merah marun
- [ ] Verifikasi dengan data Supabase (after Phase 2)

---

### 🔲 Phase 7 — Detail Unit
**Status: Selesai di Phase 1 (frontend-only)**

- [x] Gallery foto dengan thumbnail
- [x] Spec card (LT/LB/KT/KM/Harga/Status)
- [x] Deskripsi dari data field
- [x] WA button kontekstual
- [ ] Verifikasi dengan data Supabase (after Phase 2)

---

### 🔲 Phase 8 — Polish & QA
**Status: Belum dimulai**

- [ ] QA Homepage — mobile, tablet, desktop
- [ ] QA Properties — mobile, tablet, desktop
- [ ] QA Project Detail — mobile, tablet, desktop
- [ ] QA Cluster Detail — mobile, tablet, desktop
- [ ] QA Unit Detail — mobile, tablet, desktop
- [ ] QA 404 Page
- [ ] Cek semua WA deep link berfungsi
- [ ] Cek semua navigasi breadcrumb
- [ ] Cek semua foto placeholder terganti foto asli
- [ ] Cek Maps embed tampil di semua cluster & project
- [ ] Animasi hover card semua konsisten
- [ ] Cek responsive grid di semua halaman

---

### 🔲 Phase 9 — Deploy & Go Live
**Status: Belum dimulai**

- [ ] Pilih & beli domain
- [ ] Setup Vercel project dari GitHub
- [ ] Set environment variables di Vercel dashboard
- [ ] Input data real Far Point ke Supabase
- [ ] Upload foto asli ke Supabase Storage
- [ ] Update `maps_url` per cluster & project
- [ ] Update `SOCIAL_LINKS` di `constants/config.ts`
- [ ] Smoke test semua halaman di production
- [ ] Share link ke tim Far Point untuk review

---

## Item Pending — Konten (update 19 Juli 2026)

> ✅ Website SUDAH LIVE di https://rumahpilihan.vercel.app dengan data dummy.
> Sisa item di bawah semuanya soal KONTEN, bukan kode. Website tetap berfungsi
> normal tanpa item-item ini (ada fallback), tapi wajib diisi sebelum promosi resmi.

| # | Item | Keterangan | Status |
|---|------|------------|--------|
| 1 | Foto asli properti | Upload ke Supabase Storage bucket `media`, lalu update `foto_urls` di tabel. Sekarang: placeholder | 🔴 Menyusul |
| 2 | URL Google Maps | Embed URL per cluster & project → kolom `maps_url` (sekarang NULL, tampil fallback) | 🔴 Menyusul |
| 3 | Link sosmed | Instagram/TikTok/Facebook → `SOCIAL_LINKS` di `src/constants/config.ts` (footer auto-muncul kalau diisi) | 🟡 Menyusul |
| 4 | Spesifikasi unit asli | Data sekarang dummy — ganti via Supabase Table Editor saat data real ada | 🔴 Menyusul |
| 5 | Deskripsi real per cluster | Teks sekarang hasil generate — minta copy asli dari tim marketing | 🟡 Menyusul |
| 6 | Nama domain custom | Sementara pakai rumahpilihan.vercel.app — beli domain lalu attach di Vercel | 🟡 Nanti |
| 7 | Nova Home Loft | Status tipe unit masih tentative — konfirmasi sales | 🟡 Nanti |
| 8 | Fasilitas per project | Konfirmasi fasilitas bersama antar cluster ke sales | 🟡 Nanti |

**Resolved:** ✅ Nomor WA = `+62 823-1127-5889` (PRD, sudah dikonfirmasi; nomor lama di .env tidak valid, sudah dihapus) · ✅ Deploy Vercel + env vars · ✅ Supabase live + seeded

---

## Konten Asli (4 Agustus 2026)

Data brosur asli sudah masuk lewat `supabase/import-data-baru.mjs` (sumber: `data-baru.json`).

| | Isi |
|---|---|
| Project | Maestria Residences, Samanea Hill |
| Cluster tampil | Amerta, Avilla, Avilla Nova |
| Cluster disembunyikan | Acacia, Albizia (status `sold`) |
| Unit | 20 total, 13 di cluster yang tampil |

**Foto yang masih kurang** (unit di cluster yang tampil):
- ✅ Amerta — 6/6 unit ada
- ✅ Avilla Nova — 3/3 unit ada (3 foto masing-masing)
- ❌ **Avilla — 0/4 unit** (Grande, Suite, Prime, Business Loft) — folder hanya berisi 21 halaman booklet, belum dipisah per tipe
- ❌ Foto cluster Amerta & foto project (Maestria, Samanea)

---

## CMS Admin — Selesai (5 Agustus 2026)

Panel admin live di **https://rumahpilihan.vercel.app/admin** · login: `davidprt202@gmail.com`

| Fitur | Status |
|---|---|
| Login Supabase Auth + proteksi route | ✅ diuji |
| Ubah harga & status unit | ✅ diuji (simpan → reload → tetap tersimpan) |
| Edit spesifikasi, deskripsi, keunggulan, ruangan | ✅ |
| Edit cluster (tagline, fasilitas, badge, maps, sembunyikan sold) | ✅ |
| Edit project (deskripsi, fasilitas, foto, maps) | ✅ |
| Tambah & hapus cluster / unit | ✅ |
| Upload foto ke Supabase Storage + atur urutan | ✅ diuji (URL publik HTTP 200) |
| Dashboard peringatan unit tanpa harga/foto | ✅ |

Migration: `supabase/migration-003-cms-admin.sql` (sudah dijalankan).
Bucket Storage `media` sudah dibuat (publik baca, hanya admin yang boleh upload).

**Cara menambah admin baru:** Supabase Dashboard → Authentication → Users → Add user → centang *Auto Confirm User*.

**Catatan teknis:**
- ⚠️ Harga masih **dummy** — ada di `HARGA_DUMMY` dalam `supabase/import-data-baru.mjs`, acuan brosur Avilla "mulai 400 jutaan". Ganti saat price list asli ada.
- ⚠️ Foto di `public/images/` masih PNG besar (84 MB total, ada yang 6 MB/file). Perlu dikompres ke WebP sebelum dipakai di web, atau dipindah ke Supabase Storage.
- Lokasi Maestria mengikuti brosur (**Parung Panjang**) — masih perlu konfirmasi sales karena PRD menyebut Bogor.

---

## Catatan Dev

- Routing: hash-based (`#/properties`, `#/projects/...`) — sesuai setup saat ini
- Semua WA link pakai nomor `6282311275889` dari `constants/config.ts`
- Dummy data ada di `src/data/dummy.ts` — hapus dan ganti dengan Supabase hooks di Phase 2
- `harga_mulai` di data dummy bukan field di Supabase schema — harus di-derive dari unit harga terendah saat fetch data real
- `src/assets/hero.png` belum dipakai — Hero masih pakai placeholder URL

---

*PROGRESS.md — Rumah Pilihan (Far Point Developer) — Juli 2026*