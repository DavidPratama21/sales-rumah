import { supabase } from "../lib/supabase";
import type { Project, ProjectFull } from "../types";
import { useSupabaseQuery } from "./useSupabaseQuery";

// Fetch semua project
export function useProjects() {
  return useSupabaseQuery<Project[]>(
    () =>
      supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: true }),
    []
  );
}

// Fetch satu project by slug, beserta clusters + preview unit types-nya
export function useProject(slug: string) {
  return useSupabaseQuery<ProjectFull>(
    () =>
      supabase
        .from("projects")
        .select(
          `
          *,
          clusters (
            *,
            unit_types (*)
          )
        `
        )
        // Cluster sold disembunyikan juga di halaman detail project
        .neq("clusters.status", "sold")
        .eq("slug", slug)
        .single(),
    [slug]
  );
}
