// ============================================
// Type definitions — Rumah Pilihan
// Mengikuti database schema di PRD section 5
// ============================================

export type UnitStatus = "available" | "indent" | "sold";

export type ClusterStatus = "available" | "sold";

export type BadgeLabel = "Unggulan" | "Promo" | "Stok Terbatas";

// Keunggulan project (Innercourt, High Ceiling, dll) — kolom JSONB `keunggulan`
export interface Keunggulan {
  name: string;
  description: string;
}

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
  // --- kolom konten asli (migration 002) ---
  tagline: string | null;
  konsep: string | null;
  /** Spesifikasi bangunan: { pondasi: "Batu Kali", dinding: "...", ... } */
  spesifikasi: Record<string, string> | null;
  keunggulan: Keunggulan[] | null;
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
  // --- kolom konten asli (migration 002) ---
  tagline: string | null;
  konsep: string | null;
  /** 'sold' = habis terjual, disembunyikan dari listing publik */
  status: ClusterStatus | null;
  urutan: number | null;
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
  foto_urls: string[]; // foto rumah — galeri utama
  denah_urls: string[]; // gambar denah — section tersendiri
  deskripsi: string | null;
  created_at: string;
  // --- kolom konten asli (migration 002) ---
  carport: number | null;
  lantai: number | null;
  /** Ukuran kavling, contoh: "6x12" */
  kavling: string | null;
  /** Contoh: "Corner Unit" */
  varian: string | null;
  /** Contoh: "Designer's Choice" */
  badge_label: string | null;
  /** Innercourt, High Ceiling, Open Plan, ... */
  fitur: string[];
  /** Daftar ruangan: Carport, Entrance, Living Room, ... */
  ruangan: string[];
  jumlah_unit: number | null;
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
  cluster: Pick<Cluster, "id" | "nama" | "slug" | "status"> & {
    project: Pick<Project, "id" | "nama" | "slug" | "spesifikasi">;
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
