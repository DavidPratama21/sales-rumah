import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

/**
 * Session admin. `loading` true selama Supabase memulihkan session dari
 * localStorage — penting supaya route terproteksi tidak sempat menendang
 * user yang sebenarnya masih login saat halaman di-refresh.
 */
export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setLoading(false);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  return { session, loading, user: session?.user ?? null };
}

export async function login(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(pesanErrorLogin(error.message));
}

export async function logout() {
  await supabase.auth.signOut();
}

// Terjemahkan pesan error Supabase ke Bahasa Indonesia
function pesanErrorLogin(pesan: string): string {
  if (/invalid login credentials/i.test(pesan)) return "Email atau password salah.";
  if (/email not confirmed/i.test(pesan)) return "Email belum dikonfirmasi.";
  if (/too many requests|rate limit/i.test(pesan))
    return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  return pesan;
}
