# Testing & QA Checklist
# Rumah Pilihan — Far Point Developer

| Info | Detail |
|------|--------|
| Versi | 1.0 |
| Status | Active |
| Dibuat | Juli 2026 |
| Dijalankan saat | End of Phase 8 — sebelum deploy ke production |

---

## Cara Pakai Dokumen Ini

- Checklist ini dijalankan **2 kali**: sekali di localhost (Phase 8), sekali di production URL (Phase 9)
- Tandai setiap item dengan: ✅ Pass · ❌ Fail · ⚠️ Minor Issue · N/A
- Kalau ada item ❌ Fail — catat di kolom Notes, fix dulu sebelum deploy
- Kalau ada item ⚠️ Minor Issue — boleh deploy tapi wajib di-fix dalam 24 jam setelah go live

---

## 1. Setup & Environment

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 1.1 | `.env.local` ada dan terisi dengan URL & key Supabase yang benar | 🔲 | |
| 1.2 | `.env.local` tidak ter-commit ke GitHub (ada di `.gitignore`) | 🔲 | |
| 1.3 | `npm run dev` berjalan tanpa error di terminal | 🔲 | |
| 1.4 | `npm run build` berhasil tanpa error TypeScript | 🔲 | |
| 1.5 | Console browser tidak ada error merah saat buka homepage | 🔲 | |
| 1.6 | Koneksi Supabase berhasil — data tampil di homepage | 🔲 | |
| 1.7 | Environment variables ter-set di Vercel dashboard | 🔲 | |

---

## 2. Navbar

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 2.1 | Logo "Rumah Pilihan" tampil di kiri | 🔲 | |
| 2.2 | Link "Home" mengarah ke `/` | 🔲 | |
| 2.3 | Link "Properties" mengarah ke `/properties` | 🔲 | |
| 2.4 | Tombol WA di navbar membuka WhatsApp dengan pesan general | 🔲 | |
| 2.5 | Navbar sticky saat scroll (tidak hilang) | 🔲 | |
| 2.6 | Navbar background berubah saat scroll (transparan → putih) | 🔲 | |
| 2.7 | **Mobile:** Hamburger menu muncul menggantikan link | 🔲 | |
| 2.8 | **Mobile:** Menu dropdown terbuka saat hamburger diklik | 🔲 | |
| 2.9 | **Mobile:** Menu dropdown tertutup saat link diklik | 🔲 | |
| 2.10 | **Mobile:** Tombol WA ada di dalam mobile menu | 🔲 | |

---

## 3. Footer

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 3.1 | Brand name "Rumah Pilihan" tampil | 🔲 | |
| 3.2 | Teks "Powered by Far Point Developer" tampil | 🔲 | |
| 3.3 | Copyright 2026 tampil | 🔲 | |
| 3.4 | Link Home dan Properties di footer berfungsi | 🔲 | |
| 3.5 | Icon sosmed tampil **hanya jika** URL sudah diisi di config | 🔲 | |
| 3.6 | Icon sosmed membuka URL yang benar di tab baru | 🔲 | |
| 3.7 | **Mobile:** Footer stack vertikal, center aligned | 🔲 | |

---

## 4. Homepage ( / )

### Hero Section

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 4.1 | Background foto hero tampil (bukan broken image) | 🔲 | |
| 4.2 | Overlay gelap di atas foto hero tampil | 🔲 | |
| 4.3 | Headline "Temukan Rumah Impian..." tampil dengan benar | 🔲 | |
| 4.4 | Subjudul tampil | 🔲 | |
| 4.5 | Tombol "Eksplor Properti" mengarah ke `/properties` | 🔲 | |
| 4.6 | Tombol "Konsultasi Gratis" membuka WhatsApp | 🔲 | |
| 4.7 | Featured cluster cards tampil **di dalam** hero section | 🔲 | |
| 4.8 | Hanya cluster dengan `featured = true` yang tampil di hero | 🔲 | |
| 4.9 | Badge label tampil di featured cluster card | 🔲 | |
| 4.10 | Klik featured cluster card → navigasi ke Cluster Detail | 🔲 | |

### Semua Perumahan Section

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 4.11 | Tepat **6 cluster card** tampil (bukan lebih, bukan kurang) | 🔲 | |
| 4.12 | Setiap card menampilkan foto, nama, lokasi, harga mulai | 🔲 | |
| 4.13 | Pill nama tipe unit tampil di setiap card | 🔲 | |
| 4.14 | Tombol "Lihat Cluster" di setiap card berfungsi | 🔲 | |
| 4.15 | Tombol "Lihat Semua →" mengarah ke `/properties` | 🔲 | |
| 4.16 | **Desktop:** Grid 3 kolom | 🔲 | |
| 4.17 | **Tablet:** Grid 2 kolom | 🔲 | |
| 4.18 | **Mobile:** Grid 1 kolom | 🔲 | |

### Section Lainnya

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 4.19 | Section "Kenapa Pilih Kami" tampil dengan 3 poin + icon | 🔲 | |
| 4.20 | CTA strip merah marun tampil di bawah | 🔲 | |
| 4.21 | Tombol WA di CTA strip berfungsi dengan pesan yang benar | 🔲 | |

---

## 5. Properties Page ( /properties )

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 5.1 | Section header tampil ("Semua Perumahan" + subjudul) | 🔲 | |
| 5.2 | **Semua** cluster tampil (bukan hanya 6 pertama) | 🔲 | |
| 5.3 | Setiap card menampilkan unit type pills | 🔲 | |
| 5.4 | Tombol "Lihat Cluster" di setiap card berfungsi | 🔲 | |
| 5.5 | CTA strip bawah tampil | 🔲 | |
| 5.6 | Tombol WA di CTA strip berfungsi | 🔲 | |
| 5.7 | **Desktop:** Grid 3 kolom | 🔲 | |
| 5.8 | **Tablet:** Grid 2 kolom | 🔲 | |
| 5.9 | **Mobile:** Grid 1 kolom | 🔲 | |

---

## 6. Project Detail Page ( /projects/:slug )

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 6.1 | Breadcrumb tampil: Home › Properties › [Nama Project] | 🔲 | |
| 6.2 | Breadcrumb links berfungsi (Home, Properties) | 🔲 | |
| 6.3 | Photo gallery tampil — foto utama besar | 🔲 | |
| 6.4 | Thumbnail row tampil di bawah foto utama | 🔲 | |
| 6.5 | Klik thumbnail → foto utama berganti | 🔲 | |
| 6.6 | Nama project (h1) tampil | 🔲 | |
| 6.7 | Lokasi project tampil dengan icon 📍 | 🔲 | |
| 6.8 | Harga mulai tampil (derive dari unit harga terendah) | 🔲 | |
| 6.9 | Deskripsi project tampil | 🔲 | |
| 6.10 | Fasilitas grid tampil dengan icon + label | 🔲 | |
| 6.11 | Google Maps embed tampil (atau placeholder kalau URL belum diisi) | 🔲 | |
| 6.12 | Tombol "Buka di Google Maps" tampil dan berfungsi | 🔲 | |
| 6.13 | Grid cluster di project ini tampil | 🔲 | |
| 6.14 | Hanya cluster milik project ini yang tampil (bukan semua cluster) | 🔲 | |
| 6.15 | URL `/projects/maestria-residences` berfungsi | 🔲 | |
| 6.16 | URL `/projects/samanea-hill` berfungsi | 🔲 | |
| 6.17 | URL project yang tidak ada → redirect ke 404 | 🔲 | |

---

## 7. Cluster Detail Page ( /projects/:slug/:clusterSlug )

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 7.1 | Breadcrumb tampil: Home › [Project] › [Cluster] | 🔲 | |
| 7.2 | Semua breadcrumb links berfungsi | 🔲 | |
| 7.3 | Photo gallery cluster tampil | 🔲 | |
| 7.4 | Thumbnail berfungsi | 🔲 | |
| 7.5 | Nama cluster (h1) tampil | 🔲 | |
| 7.6 | Badge label tampil (kalau ada) | 🔲 | |
| 7.7 | Nama project tampil di bawah nama cluster | 🔲 | |
| 7.8 | Lokasi tampil | 🔲 | |
| 7.9 | Harga mulai tampil | 🔲 | |
| 7.10 | Tombol WA hero — pesan otomatis include nama cluster & project | 🔲 | |
| 7.11 | Deskripsi cluster tampil multi-paragraf | 🔲 | |
| 7.12 | Fasilitas grid tampil | 🔲 | |
| 7.13 | Grid unit types tampil | 🔲 | |
| 7.14 | Hanya unit milik cluster ini yang tampil | 🔲 | |
| 7.15 | Status badge (Available/Indent/Sold) tampil di setiap UnitCard | 🔲 | |
| 7.16 | Google Maps embed tampil sebagai section tersendiri (bukan sidebar) | 🔲 | |
| 7.17 | Tombol "Buka di Google Maps" berfungsi | 🔲 | |
| 7.18 | CTA strip merah marun tampil di paling bawah | 🔲 | |
| 7.19 | Tombol WA di CTA strip — pesan otomatis include nama cluster | 🔲 | |
| 7.20 | Test URL: `/projects/samanea-hill/avilla-nova` berfungsi | 🔲 | |
| 7.21 | Test URL: `/projects/maestria-residences/amerta` berfungsi | 🔲 | |
| 7.22 | URL cluster yang tidak ada → redirect ke 404 | 🔲 | |

---

## 8. Unit Detail Page ( /projects/:slug/:clusterSlug/:unitSlug )

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 8.1 | Breadcrumb tampil: Home › [Project] › [Cluster] › [Unit] | 🔲 | |
| 8.2 | Semua breadcrumb links berfungsi | 🔲 | |
| 8.3 | Photo gallery unit tampil | 🔲 | |
| 8.4 | Thumbnail berfungsi | 🔲 | |
| 8.5 | Status badge tampil (Available/Indent/Sold) | 🔲 | |
| 8.6 | Nama tipe unit (h1) tampil | 🔲 | |
| 8.7 | Harga tampil dengan format Rupiah yang benar (Rp 850.000.000) | 🔲 | |
| 8.8 | Spesifikasi card tampil: LT, LB, KT, KM | 🔲 | |
| 8.9 | Deskripsi unit tampil (dari field data, bukan hardcoded) | 🔲 | |
| 8.10 | Unit Sold → harga & nama di-strikethrough, tombol WA berubah teks | 🔲 | |
| 8.11 | Tombol WA — pesan otomatis include nama unit, cluster, project | 🔲 | |
| 8.12 | Test URL: `/projects/samanea-hill/avilla-nova/nova-grandeur` berfungsi | 🔲 | |
| 8.13 | URL unit yang tidak ada → redirect ke 404 | 🔲 | |
| 8.14 | **Mobile:** Gallery dan info stack vertikal (gallery atas, info bawah) | 🔲 | |
| 8.15 | **Desktop:** Gallery kiri, info kanan (2 kolom) | 🔲 | |

---

## 9. WhatsApp Deep Links

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 9.1 | Nomor WA yang terbuka: `+62 823-1127-5889` | 🔲 | |
| 9.2 | Semua WA link membuka tab baru (`target="_blank"`) | 🔲 | |
| 9.3 | Pesan WA Navbar: teks general | 🔲 | |
| 9.4 | Pesan WA Homepage hero: teks general + konteks | 🔲 | |
| 9.5 | Pesan WA Cluster Detail hero: include nama cluster & project | 🔲 | |
| 9.6 | Pesan WA Cluster Detail CTA: include nama cluster & project | 🔲 | |
| 9.7 | Pesan WA Unit Detail: include nama unit, cluster, & project | 🔲 | |
| 9.8 | Pesan WA Properties CTA: teks umum | 🔲 | |
| 9.9 | Karakter spesial di nama cluster/unit di-encode dengan benar di URL | 🔲 | |
| 9.10 | Test dari perangkat mobile nyata (buka WA langsung, bukan web) | 🔲 | |

---

## 10. Badge & Status

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 10.1 | Badge "Unggulan" → warna amber | 🔲 | |
| 10.2 | Badge "Promo" → warna hijau | 🔲 | |
| 10.3 | Badge "Stok Terbatas" → warna merah | 🔲 | |
| 10.4 | Badge "Available" → warna hijau | 🔲 | |
| 10.5 | Badge "Indent" → warna kuning | 🔲 | |
| 10.6 | Badge "Sold" → warna abu, teks strikethrough di UnitCard | 🔲 | |
| 10.7 | Badge tidak crash kalau `badge_label` null/undefined | 🔲 | |

---

## 11. Foto & Media

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 11.1 | Semua foto cluster tampil (bukan broken image icon) | 🔲 | |
| 11.2 | Semua foto unit tampil | 🔲 | |
| 11.3 | Semua foto project tampil | 🔲 | |
| 11.4 | Foto placeholder tampil kalau `foto_urls` kosong (bukan crash) | 🔲 | |
| 11.5 | Foto tidak blur/pixelated di desktop | 🔲 | |
| 11.6 | Foto tidak terpotong aneh di mobile | 🔲 | |
| 11.7 | PhotoGallery thumbnail berfungsi di semua halaman | 🔲 | |

---

## 12. Responsif & Layout

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 12.1 | Tidak ada horizontal scroll di mobile | 🔲 | |
| 12.2 | Teks tidak terpotong atau overflow di mobile | 🔲 | |
| 12.3 | Semua tombol cukup besar untuk di-tap di mobile (min 44x44px) | 🔲 | |
| 12.4 | Spacing antar section konsisten di semua halaman | 🔲 | |
| 12.5 | Navbar tidak menutupi konten saat scroll (padding-top cukup) | 🔲 | |
| 12.6 | Breadcrumb bisa di-scroll horizontal di mobile kalau panjang | 🔲 | |
| 12.7 | Card grid tidak collapse atau overlapping di semua breakpoint | 🔲 | |

---

## 13. 404 Page

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 13.1 | Halaman 404 tampil saat URL tidak valid | 🔲 | |
| 13.2 | Angka "404" tampil besar | 🔲 | |
| 13.3 | Teks pesan dalam Bahasa Indonesia | 🔲 | |
| 13.4 | Tombol "Kembali ke Beranda" berfungsi | 🔲 | |
| 13.5 | Navbar dan Footer tetap tampil di 404 page | 🔲 | |

---

## 14. Performance & SEO Dasar

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 14.1 | Homepage load time < 3 detik di koneksi 4G | 🔲 | |
| 14.2 | Tidak ada gambar yang memblokir rendering (lazy loading) | 🔲 | |
| 14.3 | `<title>` tag ada di `index.html` | 🔲 | |
| 14.4 | Meta description ada di `index.html` | 🔲 | |
| 14.5 | Favicon tampil di browser tab | 🔲 | |
| 14.6 | Website dapat diakses via HTTPS (bukan HTTP) di production | 🔲 | |

---

## 15. Cross-Browser

| # | Browser | Homepage | Properties | Cluster Detail | Unit Detail | Status |
|---|---------|----------|------------|----------------|-------------|--------|
| 15.1 | Chrome (latest) | 🔲 | 🔲 | 🔲 | 🔲 | 🔲 |
| 15.2 | Safari iOS | 🔲 | 🔲 | 🔲 | 🔲 | 🔲 |
| 15.3 | Firefox | 🔲 | 🔲 | 🔲 | 🔲 | 🔲 |
| 15.4 | Samsung Internet | 🔲 | 🔲 | 🔲 | 🔲 | 🔲 |

---

## 16. Smoke Test Production (Setelah Deploy)

Dijalankan setelah deploy ke Vercel dengan domain final:

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 16.1 | Domain bisa diakses (tidak 404 atau error Vercel) | 🔲 | |
| 16.2 | HTTPS aktif (ada ikon gembok di browser) | 🔲 | |
| 16.3 | Homepage load dengan data Supabase real (bukan dummy) | 🔲 | |
| 16.4 | Navigasi ke `/properties` berfungsi | 🔲 | |
| 16.5 | Navigasi ke salah satu cluster detail berfungsi | 🔲 | |
| 16.6 | Navigasi ke salah satu unit detail berfungsi | 🔲 | |
| 16.7 | Tombol WA berfungsi dari production URL | 🔲 | |
| 16.8 | Foto tampil dari Supabase Storage (bukan placeholder) | 🔲 | |
| 16.9 | Google Maps embed tampil di cluster & project detail | 🔲 | |
| 16.10 | Test dari HP Android (buka langsung dari browser) | 🔲 | |
| 16.11 | Test dari HP iPhone (Safari) | 🔲 | |
| 16.12 | Share URL cluster ke WhatsApp — bisa dibuka & tampil benar | 🔲 | |

---

## Ringkasan QA Run

Isi tabel ini setiap kali menjalankan QA:

| Run | Tanggal | Environment | Pass | Fail | Minor | Catatan |
|-----|---------|-------------|------|------|-------|---------|
| 1 | | Localhost (Phase 8) | | | | |
| 2 | | Production (Phase 9) | | | | |

---

*Testing & QA Checklist v1.0 — Rumah Pilihan (Far Point Developer) — Juli 2026*