import { useEffect, useState } from "react";

interface QueryResult<T> {
  data: T | null;
  error: { message: string; code?: string } | null;
}

// Kode PostgREST saat .single() tidak menemukan baris — diperlakukan sebagai
// "tidak ditemukan" (data null), bukan error, supaya page bisa render 404.
const NOT_FOUND_CODE = "PGRST116";

export function useSupabaseQuery<T>(
  query: () => PromiseLike<QueryResult<T>>,
  deps: unknown[]
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    query().then(
      ({ data, error }) => {
        if (cancelled) return;
        if (error && error.code !== NOT_FOUND_CODE) {
          setError(error.message);
          setData(null);
        } else {
          setData(data);
        }
        setLoading(false);
      },
      (err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    );

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
