import { supabase } from "../lib/supabase";
import type { ClusterFull } from "../types";
import { useSupabaseQuery } from "./useSupabaseQuery";

// Fetch semua cluster + project induk + unit types (untuk harga_mulai & pills)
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
        .order("created_at", { ascending: true }),
    []
  );
}

// Fetch satu cluster by slug + project induk + semua unit types-nya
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
        .single(),
    [clusterSlug]
  );
}
