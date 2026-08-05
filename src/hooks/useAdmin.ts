import { useCallback, useState } from "react";
import { supabase } from "../lib/supabase";
import type { Cluster, ClusterFull, Project, UnitType } from "../types";
import { useSupabaseQuery } from "./useSupabaseQuery";

// Admin melihat SEMUA data — termasuk cluster berstatus 'sold' yang
// disembunyikan dari pengunjung.

/** Penanda untuk memaksa fetch ulang setelah simpan/hapus. */
export function useRefresh() {
  const [key, setKey] = useState(0);
  return { key, refresh: useCallback(() => setKey((k) => k + 1), []) };
}

export function useAdminClusters(refreshKey = 0) {
  return useSupabaseQuery<ClusterFull[]>(
    () =>
      supabase
        .from("clusters")
        .select(`*, project:projects (id, nama, slug), unit_types (*)`)
        .order("urutan", { ascending: true }),
    [refreshKey]
  );
}

export function useAdminProjects(refreshKey = 0) {
  return useSupabaseQuery<Project[]>(
    () => supabase.from("projects").select("*").order("nama", { ascending: true }),
    [refreshKey]
  );
}

export function useAdminUnit(id: string, refreshKey = 0) {
  return useSupabaseQuery<UnitType & { cluster: Pick<Cluster, "id" | "nama" | "slug"> }>(
    () =>
      supabase
        .from("unit_types")
        .select(`*, cluster:clusters (id, nama, slug)`)
        .eq("id", id)
        .single(),
    [id, refreshKey]
  );
}

export function useAdminCluster(id: string, refreshKey = 0) {
  return useSupabaseQuery<ClusterFull>(
    () =>
      supabase
        .from("clusters")
        .select(`*, project:projects (id, nama, slug), unit_types (*)`)
        .eq("id", id)
        .single(),
    [id, refreshKey]
  );
}

// --- Simpan / hapus ---

async function jalankan<T>(p: PromiseLike<{ data: T; error: { message: string } | null }>) {
  const { data, error } = await p;
  if (error) throw new Error(error.message);
  return data;
}

export const simpanUnit = (id: string, patch: Partial<UnitType>) =>
  jalankan(supabase.from("unit_types").update(patch).eq("id", id).select().single());

export const buatUnit = (data: Partial<UnitType> & { cluster_id: string }) =>
  jalankan(supabase.from("unit_types").insert(data).select().single());

export const hapusUnit = (id: string) =>
  jalankan(supabase.from("unit_types").delete().eq("id", id).select());

export const simpanCluster = (id: string, patch: Partial<Cluster>) =>
  jalankan(supabase.from("clusters").update(patch).eq("id", id).select().single());

export const buatCluster = (data: Partial<Cluster> & { project_id: string }) =>
  jalankan(supabase.from("clusters").insert(data).select().single());

export const hapusCluster = (id: string) =>
  jalankan(supabase.from("clusters").delete().eq("id", id).select());

export const simpanProject = (id: string, patch: Partial<Project>) =>
  jalankan(supabase.from("projects").update(patch).eq("id", id).select().single());
