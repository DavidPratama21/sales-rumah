// ============================================
// Type definitions — Rumah Pilihan
// Mengikuti database schema di PRD section 5
// ============================================

export type UnitStatus = "available" | "indent" | "sold";

export type BadgeLabel = "Unggulan" | "Promo" | "Stok Terbatas";

// --- 5.1 Tabel: projects ---
export interface Project {
  id: string; // uuid
  nama: string;
  slug: string;
  deskripsi: string | null;
  lokasi_nama: string | null;
  maps_url: string | null;
  foto_urls: string[];
  fasilitas: string[];
  created_at: string; // timestamptz (ISO string)
}

// --- 5.2 Tabel: clusters ---
export interface Cluster {
  id: string; // uuid
  project_id: string; // FK -> projects.id
  nama: string;
  slug: string;
  deskripsi: string | null;
  lokasi_nama: string | null;
  maps_url: string | null;
  fasilitas: string[];
  foto_urls: string[];
  featured: boolean;
  badge_label: BadgeLabel | string | null;
  created_at: string;
}

// --- 5.3 Tabel: unit_types ---
export interface UnitType {
  id: string; // uuid
  cluster_id: string; // FK -> clusters.id
  nama_tipe: string;
  slug: string;
  luas_tanah: number | null; // m²
  luas_bangunan: number | null; // m²
  kamar_tidur: number | null;
  kamar_mandi: number | null;
  harga: number | null; // Rupiah (bigint di DB, number cukup di FE)
  status: UnitStatus | null;
  foto_urls: string[];
  deskripsi: string | null;
  created_at: string;
}

// --- 5.4 Tabel: leads ---
export interface Lead {
  id: string; // uuid
  nama: string;
  nomor_hp: string;
  pesan: string | null;
  cluster_id: string | null; // FK -> clusters.id (opsional)
  unit_id: string | null; // FK -> unit_types.id (opsional)
  created_at: string;
}

// ============================================
// Joined / composed types — dipakai di UI saat
// data hasil query Supabase sudah di-join (select dengan nested relation)
// ============================================

// Cluster + relasi ke project induknya (dipakai di halaman /properties, detail unit, dll)
export interface ClusterWithProject extends Cluster {
  project: Pick<Project, "id" | "nama" | "slug">;
}

// Cluster + preview unit types-nya (dipakai di ClusterCardWithUnits, detail project)
export interface ClusterWithUnits extends Cluster {
  unit_types: UnitType[];
}

// Project + semua cluster-nya (dipakai di halaman detail project)
export interface ProjectWithClusters extends Project {
  clusters: Cluster[];
}

// Unit + cluster & project induknya (dipakai di halaman detail unit untuk breadcrumb & WA message)
export interface UnitWithCluster extends UnitType {
  cluster: Pick<Cluster, "id" | "nama" | "slug"> & {
    project: Pick<Project, "id" | "nama" | "slug">;
  };
}

// Cluster + project induk + unit types — bentuk hasil query useClusters/useCluster
export interface ClusterFull extends Cluster {
  project: Pick<Project, "id" | "nama" | "slug">;
  unit_types: UnitType[];
}

// Project + clusters yang masing-masing bawa unit_types — bentuk hasil query useProject
export interface ProjectFull extends Project {
  clusters: ClusterWithUnits[];
}
