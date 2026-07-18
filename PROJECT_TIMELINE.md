# Project Timeline & Milestones
# Rumah Pilihan — Far Point Developer

| Info | Detail |
|------|--------|
| Versi | 1.0 |
| Status | Active |
| Dibuat | Juli 2026 |
| Developer | 1 orang (paruh waktu, 3–4 jam/hari) |
| Target Go Live | Agustus 2026 |

---

## 1. Ringkasan Status

| Phase | Nama | Estimasi | Status |
|-------|------|----------|--------|
| Phase 0 | Setup Project | 2–3 hari | ✅ Selesai |
| Phase 1 | Komponen & Halaman | 3–4 hari | ✅ Selesai |
| Phase 2 | Database & Supabase | 3–4 hari | 🔲 Belum dimulai |
| Phase 3–7 | Verifikasi Halaman | 2–3 hari | 🔲 Belum dimulai |
| Phase 8 | Polish & QA | 3–4 hari | 🔲 Belum dimulai |
| Phase 9 | Deploy & Go Live | 1–2 hari | 🔲 Belum dimulai |
| **Total sisa** | | **~12–17 hari** | |

---

## 2. Timeline Visual

```
JULI 2026
──────────────────────────────────────────────────────────────────
Minggu 1       Minggu 2       Minggu 3       Minggu 4
Mo Tu We Th Fr Mo Tu We Th Fr Mo Tu We Th Fr Mo Tu We Th Fr
 ✅ SELESAI    [──── Phase 2 ────][─ Ph.3-7 ─][──── Phase 8 ────]

AGUSTUS 2026
──────────────────────────────────────────────────────────────────
Minggu 1
Mo Tu We
[Ph.9]  🚀 GO LIVE
```

---

## 3. Detail Per Phase

---

### ✅ Phase 0 — Setup Project
**Durasi:** 2–3 hari | **Status:** Selesai

| Task | Status |
|------|--------|
| Init Vite + React TypeScript | ✅ |
| Install Tailwind CSS | ✅ |
| Install React Router DOM | ✅ |
| Install Supabase client | ✅ |
| Struktur folder sesuai PRD | ✅ |
| TypeScript types (index.ts) | ✅ |
| Supabase client (supabase.ts) | ✅ |
| WA helper (wa.ts) | ✅ |
| Format helper (format.ts) | ✅ |
| Constants config (config.ts) | ✅ |
| Tailwind config + brand colors | ✅ |
| .env.local template + .gitignore | ✅ |

**Output:** Project scaffold siap, koneksi Supabase terkonfigurasi.

---

### ✅ Phase 1 — Komponen & Halaman
**Durasi:** 3–4 hari | **Status:** Selesai

| Task | Status |
|------|--------|
| Badge, SectionHeader | ✅ |
| Navbar (sticky, responsive, hamburger) | ✅ |
| Footer (brand + sosmed) | ✅ |
| Breadcrumb (hash-based) | ✅ |
| WAButton | ✅ |
| MapEmbed + tombol Google Maps | ✅ |
| ClusterCard + tombol Lihat Cluster | ✅ |
| FacilityGrid | ✅ |
| UnitCard | ✅ |
| PhotoGallery (thumbnail + main) | ✅ |
| HomePage (hero + 6 cluster + kenapa kami + CTA) | ✅ |
| PropertiesPage | ✅ |
| ProjectDetailPage | ✅ |
| ClusterDetailPage | ✅ |
| UnitDetailPage | ✅ |
| NotFoundPage | ✅ |
| App.tsx (hash router) | ✅ |
| Dummy data 24 unit types | ✅ |

**Output:** Frontend lengkap berjalan dengan dummy data.

---

### 🔲 Phase 2 — Database & Supabase Integration
**Durasi estimasi:** 3–4 hari | **Status:** Belum dimulai
**Blocker:** Spesifikasi unit asli dari Far Point (LT, LB, KT, KM, harga)

#### Hari 1 — Setup Database

| Task | Estimasi | Status |
|------|----------|--------|
| Buat tabel `projects` di Supabase SQL Editor | 30 menit | 🔲 |
| Buat tabel `clusters` | 30 menit | 🔲 |
| Buat tabel `unit_types` | 30 menit | 🔲 |
| Buat tabel `leads` | 15 menit | 🔲 |
| Aktifkan RLS + buat policies (public read) | 30 menit | 🔲 |
| Setup Storage bucket `media` (public) | 15 menit | 🔲 |
| Insert data 2 project | 30 menit | 🔲 |
| Insert data 6 cluster | 1 jam | 🔲 |

#### Hari 2 — Input Data & Upload Foto

| Task | Estimasi | Status |
|------|----------|--------|
| Insert data 24 unit types | 2 jam | 🔲 |
| Upload foto cluster ke Supabase Storage | 1 jam | 🔲 |
| Upload foto project ke Supabase Storage | 30 menit | 🔲 |
| Update `foto_urls` di database dengan URL storage | 1 jam | 🔲 |
| Update `maps_url` per cluster & project | 30 menit | 🔲 |

#### Hari 3 — Custom Hooks

| Task | Estimasi | Status |
|------|----------|--------|
| Buat `src/hooks/useProjects.ts` | 1 jam | 🔲 |
| Buat `src/hooks/useClusters.ts` | 1 jam | 🔲 |
| Buat `src/hooks/useUnit.ts` | 30 menit | 🔲 |
| Buat `LoadingSkeleton` component | 30 menit | 🔲 |
| Buat `ErrorMessage` component | 30 menit | 🔲 |

#### Hari 4 — Migrasi Pages

| Task | Estimasi | Status |
|------|----------|--------|
| Migrasi `HomePage` → pakai hooks | 45 menit | 🔲 |
| Migrasi `PropertiesPage` → pakai hooks | 30 menit | 🔲 |
| Migrasi `ProjectDetailPage` → pakai hooks | 45 menit | 🔲 |
| Migrasi `ClusterDetailPage` → pakai hooks | 45 menit | 🔲 |
| Migrasi `UnitDetailPage` → pakai hooks | 45 menit | 🔲 |
| Hapus `src/data/dummy.ts` | 5 menit | 🔲 |
| Test semua halaman dengan data Supabase | 1 jam | 🔲 |

**Output:** Semua halaman terhubung ke Supabase, dummy data tidak lagi dipakai.

**Milestone 1 🏁:** Homepage live dengan data Supabase real (end of Phase 2)

---

### 🔲 Phase 3–7 — Verifikasi Halaman
**Durasi estimasi:** 2–3 hari | **Status:** Belum dimulai

> Phase 3–7 secara frontend sudah selesai di Phase 1.
> Ini adalah sesi verifikasi setelah Phase 2 (data Supabase terhubung).

| Task | Estimasi | Status |
|------|----------|--------|
| Verifikasi Homepage — semua data muncul dari Supabase | 30 menit | 🔲 |
| Verifikasi PropertiesPage — semua 6 cluster tampil | 30 menit | 🔲 |
| Verifikasi ProjectDetailPage — foto, deskripsi, cluster | 30 menit | 🔲 |
| Verifikasi ClusterDetailPage — fasilitas, unit grid, maps | 45 menit | 🔲 |
| Verifikasi UnitDetailPage — foto, spek, status, WA link | 45 menit | 🔲 |
| Cek navigasi breadcrumb semua halaman | 30 menit | 🔲 |
| Cek semua WA deep link dengan pesan otomatis | 30 menit | 🔲 |
| Cek Maps embed tampil di semua cluster & project | 30 menit | 🔲 |
| Fix bug yang ditemukan | 1–2 jam | 🔲 |

**Output:** Semua halaman verified, data real, navigasi berjalan sempurna.

---

### 🔲 Phase 8 — Polish & QA
**Durasi estimasi:** 3–4 hari | **Status:** Belum dimulai

#### Mobile QA (Hari 1)

| Halaman | Mobile | Tablet | Desktop | Status |
|---------|--------|--------|---------|--------|
| Homepage | 🔲 | 🔲 | 🔲 | 🔲 |
| Properties | 🔲 | 🔲 | 🔲 | 🔲 |
| Project Detail | 🔲 | 🔲 | 🔲 | 🔲 |
| Cluster Detail | 🔲 | 🔲 | 🔲 | 🔲 |
| Unit Detail | 🔲 | 🔲 | 🔲 | 🔲 |
| 404 Page | 🔲 | 🔲 | 🔲 | 🔲 |

#### Cross-browser QA (Hari 2)

| Browser | Status |
|---------|--------|
| Chrome (latest) | 🔲 |
| Safari (iOS) | 🔲 |
| Firefox | 🔲 |
| Samsung Internet | 🔲 |

#### UI Polish (Hari 3)

| Task | Status |
|------|--------|
| Hover animation card konsisten di semua ClusterCard | 🔲 |
| Hover animation card konsisten di semua UnitCard | 🔲 |
| Loading skeleton tampil dengan benar saat data belum muncul | 🔲 |
| Error state tampil dengan benar saat Supabase error | 🔲 |
| Foto placeholder terganti foto asli di semua cluster | 🔲 |
| Foto placeholder terganti foto asli di semua unit | 🔲 |
| Social media link di footer berfungsi (isi dulu URL-nya) | 🔲 |
| Badge label sesuai di semua cluster card | 🔲 |
| Format harga Rupiah konsisten di semua halaman | 🔲 |
| Scroll to top saat navigasi antar halaman | 🔲 |

**Output:** Website rapi, responsif, dan siap ditunjukkan ke klien.

**Milestone 2 🏁:** Website siap preview — bisa ditunjukkan ke tim Far Point (end of Phase 8)

---

### 🔲 Phase 9 — Deploy & Go Live
**Durasi estimasi:** 1–2 hari | **Status:** Belum dimulai
**Blocker:** Nama domain belum dipilih

#### Hari 1 — Deploy

| Task | Estimasi | Status |
|------|----------|--------|
| Beli domain (segera — jangan ditunda) | 30 menit | 🔲 |
| Push code ke GitHub branch `main` | 15 menit | 🔲 |
| Buat Vercel project, connect ke GitHub repo | 15 menit | 🔲 |
| Set environment variables di Vercel dashboard | 15 menit | 🔲 |
| Set custom domain di Vercel | 15 menit | 🔲 |
| Tunggu DNS propagation (bisa 1–24 jam) | — | 🔲 |

#### Hari 2 — Data Real & Smoke Test

| Task | Estimasi | Status |
|------|----------|--------|
| Input data real Far Point ke Supabase (replace dummy) | 3–4 jam | 🔲 |
| Upload foto asli properti ke Supabase Storage | 2 jam | 🔲 |
| Update `maps_url` dengan embed URL Google Maps asli | 1 jam | 🔲 |
| Update `SOCIAL_LINKS` di `constants/config.ts` | 15 menit | 🔲 |
| Smoke test semua halaman di production URL | 1 jam | 🔲 |
| Cek semua WA link di production | 30 menit | 🔲 |
| Share link ke tim Far Point untuk review final | — | 🔲 |

**Output:** Website live, data real, dapat diakses publik.

**Milestone 3 🏁 — GO LIVE:** Website Rumah Pilihan online dan siap diakses publik (end of Phase 9)

---

## 4. Blockers & Dependencies

| # | Blocker | Impact | Tindakan |
|---|---------|--------|----------|
| 1 | 🔴 Spesifikasi unit asli (LT, LB, KT, KM, harga) belum dapat dari Far Point | Blocker Phase 2 — input data unit | Minta ke tim sales Far Point ASAP |
| 2 | 🔴 Foto asli cluster & unit belum tersedia | Blocker Phase 9 — tampilan placeholder | Koordinasi dengan tim marketing Far Point |
| 3 | 🔴 Nama domain belum dipilih | Blocker Phase 9 — go live | Keputusan bisnis — segera putuskan |
| 4 | 🟡 URL Google Maps per cluster belum ada | Phase 9 — Maps embed tidak tampil | Ambil embed URL dari Google Maps tiap cluster |
| 5 | 🟡 URL Social media Far Point belum diisi | Footer sosmed tidak tampil | Minta ke tim marketing Far Point |
| 6 | 🟡 Status Nova Home Loft masih tentative | Data unit Avilla Nova belum final | Konfirmasi ke tim sales Far Point |
| 7 | 🟡 Fasilitas per project belum dikonfirmasi | Field fasilitas tabel projects kosong | Tanyakan ke tim sales Far Point |

---

## 5. Item yang Perlu Dikumpulkan dari Far Point

Kumpulkan semua ini sebelum Phase 9:

| Item | Format | Dari Siapa |
|------|--------|------------|
| Spesifikasi lengkap tiap unit (LT, LB, KT, KM, harga) | Spreadsheet / PDF | Tim Sales |
| Foto cluster (min 3 foto per cluster) | JPG/PNG, min 800x600px | Tim Marketing |
| Foto unit per tipe (min 2 foto per unit) | JPG/PNG, min 800x600px | Tim Marketing |
| Foto project (min 2 foto per project) | JPG/PNG, min 1200x800px | Tim Marketing |
| URL Google Maps tiap cluster & project | Google Maps link | Tim Sales |
| URL Instagram Far Point | Link | Tim Marketing |
| URL TikTok Far Point | Link | Tim Marketing |
| URL Facebook Far Point | Link | Tim Marketing |
| Nama domain yang dipilih | String (contoh: rumahpilihan.id) | Keputusan Bisnis |
| Deskripsi panjang per cluster (3–4 paragraf) | Teks bebas | Tim Marketing / Copywriter |

---

## 6. Post-MVP Roadmap

Setelah go live, pengembangan lanjutan mengikuti roadmap ini:

| Versi | Fitur | Estimasi |
|-------|-------|----------|
| v1.1 | Filter & pencarian cluster (harga, lokasi, KT) | 1 minggu |
| v1.2 | Google Analytics 4 — tracking visitor & traffic | 2 hari |
| v1.3 | Kalkulator KPR simulasi di halaman unit detail | 3 hari |
| v2.0 | Admin CMS — dashboard update data tanpa buka Supabase | 2–3 minggu |
| v2.1 | Fitur bandingkan unit (compare) side-by-side max 3 unit | 1 minggu |
| v2.2 | Notifikasi otomatis ke admin saat ada lead baru (Edge Functions) | 3 hari |
| v3.0 | Blog / artikel SEO untuk organic traffic Google | ongoing |
| v3.1 | Migrasi ke Next.js App Router (SSR/SSG untuk SEO optimal) | 2–3 minggu |

---

*Project Timeline & Milestones v1.0 — Rumah Pilihan (Far Point Developer) — Juli 2026*