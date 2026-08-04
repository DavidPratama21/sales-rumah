import { supabase } from "../lib/supabase";
import type { UnitWithCluster } from "../types";
import { useSupabaseQuery } from "./useSupabaseQuery";

// Fetch satu unit by slug + cluster + project (untuk breadcrumb & pesan WA)
export function useUnit(unitSlug: string) {
  return useSupabaseQuery<UnitWithCluster>(
    () =>
      supabase
        .from("unit_types")
        .select(
          `
          *,
          cluster:clusters (
            id, nama, slug, status,
            project:projects (id, nama, slug, spesifikasi)
          )
        `
        )
        .eq("slug", unitSlug)
        .single(),
    [unitSlug]
  );
}
