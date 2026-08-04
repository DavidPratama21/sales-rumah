import { supabase } from "../lib/supabase";
import type { ClusterFull } from "../types";
import { useSupabaseQuery } from "./useSupabaseQuery";

// Fetch cluster yang masih dijual + project induk + unit types (untuk harga_mulai & pills).
// Cluster berstatus 'sold' sengaja disembunyikan dari listing publik.
export function useClusters() {
  return useSupabaseQuery<ClusterFull[]>(
    () =>
      supabase
        .from("clusters")
        .select(
          `
          *,
          project:projects (id, nama, slug),
          unit_types (*)
        `
        )
        .neq("status", "sold")
        .order("urutan", { ascending: true }),
    []
  );
}

// Fetch satu cluster by slug + project induk + semua unit types-nya.
// Cluster sold ikut difilter → data null → page menampilkan 404.
export function useCluster(clusterSlug: string) {
  return useSupabaseQuery<ClusterFull>(
    () =>
      supabase
        .from("clusters")
        .select(
          `
          *,
          project:projects (id, nama, slug),
          unit_types (*)
        `
        )
        .eq("slug", clusterSlug)
        .neq("status", "sold")
        .single(),
    [clusterSlug]
  );
}
