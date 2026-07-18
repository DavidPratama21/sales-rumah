import { createClient } from '@supabase/supabase-js'

// Ambil variabel dari .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Validasi sederhana
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Supabase env vars belum diset. Pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY ada di file .env.local. " +
      "Cek .env.example untuk referensi."
  );
}

// Inisialisasi client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)