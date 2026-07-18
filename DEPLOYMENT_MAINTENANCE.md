# Deployment & Maintenance Plan
# Rumah Pilihan — Far Point Developer

| Info | Detail |
|------|--------|
| Versi | 1.0 |
| Status | Final |
| Dibuat | Juli 2026 |
| Platform | Vercel (frontend) + Supabase (backend + storage) |

---

## 1. Arsitektur Deployment

```
GitHub (repo: website-mama-samanea)
    │
    │  push ke branch main
    ▼
Vercel (auto deploy)
    │
    ├── Frontend: React + Vite build
    ├── Domain: [nama-domain].com (TBD)
    └── HTTPS: otomatis via Vercel
            │
            │  fetch data via Supabase JS SDK
            ▼
        Supabase
            ├── PostgreSQL (projects, clusters, unit_types, leads)
            └── Storage (foto cluster, project, unit)
```

---

## 2. Prerequisites Sebelum Deploy

Pastikan semua ini sudah selesai sebelum mulai Phase 9:

| # | Item | Status |
|---|------|--------|
| 1 | Phase 8 (Polish & QA) selesai & semua QA Pass | 🔲 |
| 2 | Domain sudah dibeli | 🔲 |
| 3 | Supabase project sudah ada & semua tabel dibuat | 🔲 |
| 4 | Data real Far Point sudah diinput ke Supabase | 🔲 |
| 5 | Foto asli sudah diupload ke Supabase Storage | 🔲 |
| 6 | `maps_url` semua cluster & project sudah diisi | 🔲 |
| 7 | `SOCIAL_LINKS` di `constants/config.ts` sudah diisi | 🔲 |
| 8 | `npm run build` berhasil tanpa error di lokal | 🔲 |
| 9 | Semua `.env.local` tidak ter-commit ke GitHub | 🔲 |

---

## 3. Step-by-Step Deployment

### Step 1 — Persiapan GitHub

```bash
# Pastikan di branch yang benar
git checkout development

# Cek semua perubahan sudah di-commit
git status

# Push ke development dulu, test sekali lagi
git push origin development

# Kalau sudah oke, merge ke main
git checkout main
git merge development
git push origin main
```

> **Penting:** Vercel auto-deploy dari branch `main`. Jangan push langsung ke main sebelum QA selesai.

---

### Step 2 — Setup Vercel Project

1. Buka [vercel.com](https://vercel.com) → Login dengan GitHub
2. Klik **"Add New Project"**
3. Import repo `website-mama-samanea`
4. Konfigurasi build:

```
Framework Preset : Vite
Root Directory   : ./  (root, bukan subfolder)
Build Command    : npm run build
Output Directory : dist
Install Command  : npm install
```

5. Klik **"Deploy"** — tunggu build selesai (biasanya 1–2 menit)

---

### Step 3 — Set Environment Variables di Vercel

Setelah project dibuat di Vercel:

```
Project Settings → Environment Variables → Add
```

| Key | Value | Environment |
|-----|-------|-------------|
| `VITE_SUPABASE_URL` | `https://xxxxx.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | `your-anon-key` | Production, Preview, Development |

> Setelah menambah env vars, **redeploy** project:
> `Deployments → pilih deployment terbaru → Redeploy`

---

### Step 4 — Setup Custom Domain

```
Project Settings → Domains → Add Domain
```

1. Masukkan domain yang sudah dibeli (contoh: `rumahpilihan.id`)
2. Vercel akan tampilkan DNS records yang perlu ditambah:

```
Type  : A
Name  : @
Value : 76.76.21.21

Type  : CNAME
Name  : www
Value : cname.vercel-dns.com
```

3. Buka dashboard domain registrar (Niagahoster, Domainesia, dll)
4. Tambahkan DNS records di atas
5. Tunggu propagasi DNS — bisa 15 menit hingga 24 jam
6. Vercel akan otomatis issue SSL certificate (HTTPS)

---

### Step 5 — Verifikasi Production

Setelah domain aktif, jalankan **Section 16 (Smoke Test)** dari QA Checklist:

```
✅ Domain bisa diakses via HTTPS
✅ Homepage load dengan data Supabase real
✅ Semua navigasi berfungsi
✅ WA links berfungsi dari production URL
✅ Foto tampil dari Supabase Storage
✅ Test dari HP Android & iPhone
```

---

### Step 6 — Go Live Announcement

Setelah smoke test passed:

1. Share URL ke tim internal Far Point untuk review final
2. Minta feedback dalam 24 jam
3. Fix minor issues kalau ada
4. Announce ke tim marketing untuk mulai share di sosmed

---

## 4. Branching Strategy

```
main          ← production (auto-deploy ke Vercel)
  │
  └── development  ← semua development work di sini
        │
        └── feature/[nama]  ← fitur baru (opsional untuk post-MVP)
```

**Rules:**
- Jangan pernah push langsung ke `main` tanpa QA
- Semua dev work di branch `development`
- Merge ke `main` hanya kalau sudah QA pass
- Vercel bisa di-set untuk preview deploy dari branch `development` juga (auto preview URL)

---

## 5. Cara Update Data (Post Go Live)

Semua update data dilakukan **langsung via Supabase Dashboard** — tidak perlu deploy ulang.

### 5.1 Update Harga Unit

```
Supabase Dashboard
→ Table Editor
→ unit_types
→ Cari row berdasarkan nama_tipe atau slug
→ Klik cell kolom "harga"
→ Edit nilai
→ Save
```

### 5.2 Update Status Unit (Available / Indent / Sold)

```
Supabase Dashboard
→ Table Editor
→ unit_types
→ Cari unit yang mau diupdate
→ Klik kolom "status"
→ Pilih: available / indent / sold
→ Save
```

### 5.3 Tambah Unit Type Baru

```
Supabase Dashboard
→ Table Editor
→ unit_types
→ Insert Row
→ Isi semua field (cluster_id, nama_tipe, slug, spek, harga, status)
→ Save
```

> **Penting:** `slug` harus unik dan lowercase-kebab-case. Contoh: `amerta-corner-suite`

### 5.4 Update Foto

```
1. Upload foto baru ke Supabase Storage:
   Storage → media → [folder cluster/unit] → Upload

2. Salin URL publik foto:
   Klik foto → Copy URL

3. Update array foto_urls di tabel:
   Table Editor → [projects/clusters/unit_types]
   → Edit kolom foto_urls
   → Tambah/replace URL
```

### 5.5 Tambah Cluster Baru

```
1. Insert row baru di tabel clusters
2. Isi: project_id, nama, slug, deskripsi, fasilitas, foto_urls, maps_url
3. Insert unit types untuk cluster baru di tabel unit_types
4. Website otomatis menampilkan cluster baru (tidak perlu deploy ulang)
```

### 5.6 Update Badge Label / Featured

```
Supabase Dashboard
→ Table Editor
→ clusters
→ Edit kolom "badge_label" atau "featured"
→ Save
```

---

## 6. Cara Update Kode (Deploy Ulang)

Untuk perubahan kode (bukan data):

```bash
# 1. Buat perubahan di branch development
git checkout development

# 2. Edit file yang perlu diubah
# ...

# 3. Commit
git add .
git commit -m "fix: [deskripsi perubahan]"

# 4. Push ke development (Vercel buat preview deploy)
git push origin development

# 5. Test di preview URL Vercel
# https://website-mama-samanea-git-development-[username].vercel.app

# 6. Kalau sudah oke, merge ke main
git checkout main
git merge development
git push origin main

# 7. Vercel otomatis deploy ke production dalam ~1-2 menit
```

---

## 7. Monitoring & Alerting

### 7.1 Vercel Dashboard

Monitor deployment status di:
```
vercel.com → [project] → Deployments
```

- ✅ **Ready** — deploy berhasil, live
- ❌ **Error** — build gagal, cek logs
- 🔄 **Building** — sedang proses

### 7.2 Supabase Dashboard

Monitor database & API usage:
```
supabase.com → [project] → Reports
```

Perhatikan:
- **Database size** — free tier limit 500MB
- **Storage size** — free tier limit 1GB
- **API requests** — free tier limit 500.000 req/bulan
- **Bandwidth** — free tier limit 5GB/bulan

### 7.3 Cek Rutin (Mingguan)

| Check | Cara | Frekuensi |
|-------|------|-----------|
| Website bisa diakses | Buka URL di browser | Mingguan |
| Data tampil dengan benar | Cek homepage & 1 cluster | Mingguan |
| WA link masih berfungsi | Tap tombol WA di mobile | Mingguan |
| Supabase usage masih di bawah limit | Cek Reports di dashboard | Bulanan |
| Vercel deployment status | Cek Deployments tab | Setiap deploy |

---

## 8. Troubleshooting Umum

### Website tidak bisa diakses

```
1. Cek status Vercel: vercel.com/status
2. Cek DNS sudah propagate: dnschecker.org
3. Cek deployment status di Vercel dashboard
4. Kalau build error → cek logs di Vercel → Deployments → klik deployment → View Logs
```

### Data tidak tampil / halaman kosong

```
1. Buka browser DevTools → Console tab
2. Kalau ada error "Supabase" → kemungkinan:
   a. Env vars belum di-set di Vercel → cek Project Settings → Environment Variables
   b. RLS policy belum dibuat → cek Supabase → Authentication → Policies
   c. Data belum diinput → cek Supabase → Table Editor
3. Redeploy setelah fix env vars
```

### Foto tidak tampil

```
1. Cek bucket "media" di Supabase Storage → pastikan Public
2. Cek URL di kolom foto_urls di database → pastikan URL lengkap & valid
3. Coba buka URL foto langsung di browser tab baru
4. Kalau 403 → bucket belum public → Storage → media → Settings → Public ON
```

### WA link tidak berfungsi

```
1. Cek WA_NUMBER di src/constants/config.ts
   → Format benar: "6282311275889" (tanpa + atau 0 di depan)
2. Cek buildWaLink() di src/lib/wa.ts
3. Test URL manual: https://wa.me/6282311275889
```

### Build error di Vercel

```
1. Cek error message di Vercel Deployment Logs
2. Coba build lokal dulu: npm run build
3. Fix TypeScript errors yang muncul
4. Commit & push ulang
```

---

## 9. Upgrade & Scaling (Post-MVP)

Saat traffic mulai tinggi atau kebutuhan bertambah:

| Kondisi | Solusi |
|---------|--------|
| Supabase free tier mendekati limit | Upgrade ke Supabase Pro ($25/bulan) |
| Perlu SEO yang lebih baik | Migrasi ke Next.js App Router (SSR/SSG) |
| Admin perlu update data tanpa buka Supabase | Bangun Admin CMS (v2.0 roadmap) |
| Traffic tinggi, foto lambat | Tambah Cloudflare CDN di depan Supabase Storage |
| Perlu tracking visitor | Tambah Google Analytics 4 (v1.2 roadmap) |

---

## 10. Kontak & Akses Penting

> Isi tabel ini dengan info akses yang relevan setelah go live.

| Layanan | URL | Login | Pemegang Akses |
|---------|-----|-------|----------------|
| Vercel Dashboard | vercel.com | — | — |
| Supabase Dashboard | supabase.com | — | — |
| GitHub Repo | github.com/[username]/website-mama-samanea | — | — |
| Domain Registrar | — | — | — |
| WhatsApp Sales | wa.me/6282311275889 | — | Tim Sales Far Point |

---

*Deployment & Maintenance Plan v1.0 — Rumah Pilihan (Far Point Developer) — Juli 2026*