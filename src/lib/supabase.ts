import { createClient } from '@supabase/supabase-js'

// Ambil variabel dari .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Validasi: di dev langsung throw biar ketahuan; di production jangan throw
// (throw saat module load = seluruh app blank) — biarkan fetch gagal sehingga
// halaman menampilkan ErrorMessage yang jelas.
if (!supabaseUrl || !supabaseAnonKey) {
  const pesan =
    "Supabase env vars belum diset. Pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY " +
    "ada di .env (lokal) atau di Vercel dashboard → Settings → Environment Variables (lalu redeploy).";
  if (import.meta.env.DEV) throw new Error(pesan);
  console.error(pesan);
}

// Inisialisasi client (fallback URL invalid → fetch gagal → ErrorMessage tampil)
export const supabase = createClient(
  supabaseUrl || "https://env-belum-diset.invalid",
  supabaseAnonKey || "env-belum-diset"
);