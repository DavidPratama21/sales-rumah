# Rumah Pilihan — Panduan Agent

Portal properti publik untuk Far Point Developer (project: Maestria Residences & Samanea Hill).
Baca `PRD_Rumah_Pilihan_v1.docx` (product), `TECHNICAL_SPEC.md` (arsitektur & schema), `PROGRESS.md` (status terkini), `TESTING_QA_CHECKLIST.md` (QA).

## Tech Stack

React 19 + TypeScript + Vite · Tailwind CSS v4 (via `@tailwindcss/vite`, TANPA tailwind.config — theme tokens di `src/index.css` blok `@theme`) · React Router v7 (BrowserRouter) · Supabase (PostgreSQL + RLS, data fetching via custom hooks) · Deploy: Vercel (`vercel.json` rewrite untuk SPA routing).

## Commands

- `npm run dev` — port default 5173 **sering terpakai app lain** → Vite pindah ke 5174/5175; selalu cek output terminal untuk port aktual
- `npm run build` — `tsc -b && vite build` (jalankan sebelum commit)
- `npm run lint`

## Arsitektur & Konvensi

- **Data fetching hanya lewat hooks** (`src/hooks/`): `useProjects`/`useProject`, `useClusters`/`useCluster`, `useUnit` — semua dibangun di atas `useSupabaseQuery` (helper generik loading/error/cancel). Jangan fetch langsung di komponen page.
- Setiap page yang fetch wajib handle 3 state: `LoadingSkeleton` → `ErrorMessage` → `NotFoundPage` (data null).
- **`harga_mulai` bukan kolom DB** — derive dari unit termurah via `hargaMulai()` di `src/lib/format.ts`.
- **Slug tidak pernah di-hardcode** — URL dibangun dari slug hasil fetch. Slug unit di DB tidak konsisten prefix-nya (`nova-grandeur` vs `amerta-loft`); jangan berasumsi pola.
- **Nomor WA sales**: sumber kebenaran satu-satunya `src/constants/config.ts` (`WA_NUMBER = 6282311275889`, sesuai PRD). Nomor lain yang mungkin muncul di file lama tidak valid.
- Bahasa UI dan copy: Indonesia. Warna brand di `@theme` (`primary` #7C1D2E merah marun, `cream` #FDF6EC).
- Routing: `/` · `/properties` · `/projects/:slug` · `/projects/:slug/:clusterSlug` · `/projects/:slug/:clusterSlug/:unitSlug` · `*` 404.

## CMS Admin (`/admin`)

- Login: Supabase Auth (email+password). Akun dibuat manual lewat Dashboard → Authentication → Users (centang Auto Confirm). Tidak ada halaman daftar/registrasi.
- Route admin di `App.tsx` di bawah `<AdminLayout />` — layout ini yang menjaga session; belum login → redirect `/admin/login`.
- Data admin lewat `src/hooks/useAdmin.ts` — **tanpa** filter `status=sold` (admin harus lihat semua). Jangan pakai hook publik (`useClusters`) di halaman admin.
- Pola form: state lokal `form` diisi lewat `useEffect` dari data fetch, `dirty` dihitung dengan membandingkan JSON. Tombol simpan mati saat tidak ada perubahan.
- Input angka kosong disimpan sebagai `null`, bukan `0` — supaya "belum diisi" tetap terbaca (harga null → UI tampil "Hubungi Kami").
- Upload foto: `PhotoUploader` → bucket `media`, path `clusters/<slug>` · `units/<slug>` · `projects/<slug>`. Nama file diberi timestamp+random agar tidak menimpa. Foto pertama = gambar utama.
- Migration RLS admin: `supabase/migration-003-cms-admin.sql` (authenticated boleh tulis, anon tetap read-only).

## Supabase

- Schema & RLS: `supabase/schema.sql` (referensi; DB live sudah di-setup). `supabase/seed.mjs` = backup seed, tidak dipakai (data diisi manual via SQL Editor).
- RLS: anon hanya SELECT `projects`/`clusters`/`unit_types`; tabel `leads` tertutup total.
- `.env` berisi secret (service role key) — **jangan pernah di-commit** dan **jangan pernah taruh service key di Vercel/frontend**. Frontend hanya pakai `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`.
- Env Vite ditanam saat **build** — ubah env di Vercel wajib redeploy.
- supabase-js auto-retry GET yang gagal (backoff 1s/2s/4s) — error state baru tampil ±7 detik.

## Gotchas

- Folder `/assets`, `public/video/`, `public/pdf/` = materi marketing mentah ±1GB, sengaja di-gitignore. Jangan di-commit; foto real nantinya lewat Supabase Storage (bucket `media`).
- Dokumen planning (PROGRESS.md dll) pernah menyatakan progress yang belum ada kodenya — verifikasi klaim status terhadap kode aktual sebelum percaya.
- DNS resolver ISP lokal kadang gagal resolve `*.supabase.co` — kalau fetch gagal dari mesin dev tapi production normal, itu masalah lokal, bukan kode.
