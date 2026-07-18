// ============================================
// Seed script — isi database Supabase dengan data dummy dari src/data/dummy.ts
// Prasyarat: supabase/schema.sql sudah dijalankan di SQL Editor.
// Jalankan: node supabase/seed.mjs
// Pakai SERVICE_ROLE key dari .env (bypass RLS) — JANGAN dipakai di frontend.
// ============================================

import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Parse .env manual (tanpa dependency dotenv)
const env = Object.fromEntries(
  readFileSync(join(root, ".env"), "utf8")
    .split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
);

const URL_BASE = env.VITE_SUPABASE_URL;
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
if (!URL_BASE || !SERVICE_KEY) {
  console.error("VITE_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY tidak ditemukan di .env");
  process.exit(1);
}

async function rest(path, options = {}) {
  const res = await fetch(`${URL_BASE}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...options.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`${options.method ?? "GET"} ${path} -> ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

// --- Data (mirror dari src/data/dummy.ts, tanpa id dummy — DB generate uuid) ---

function photos(seed, count = 3) {
  return Array.from(
    { length: count },
    (_, i) => `https://picsum.photos/seed/${seed}-${i + 1}/1000/700`
  );
}

const MAPS_PLACEHOLDER = null; // isi embed URL asli nanti (Phase 9)

const projectsData = [
  {
    nama: "Maestria Residences",
    slug: "maestria-residences",
    deskripsi:
      "Hunian premium di jantung Bogor dengan konsep modern tropis. Maestria Residences dirancang untuk keluarga yang menginginkan kenyamanan, keamanan, dan kedekatan dengan pusat kota tanpa mengorbankan ketenangan lingkungan tinggal.",
    lokasi_nama: "Bogor",
    maps_url: MAPS_PLACEHOLDER,
    foto_urls: photos("maestria-residences"),
    fasilitas: ["Masjid", "Taman Bermain", "CCTV 24 Jam", "One Gate System"],
  },
  {
    nama: "Samanea Hill",
    slug: "samanea-hill",
    deskripsi:
      "Hunian asri di kawasan Parung Panjang dengan fasilitas lengkap dan udara yang masih sejuk. Samanea Hill menawarkan 5 cluster dengan beragam tipe unit, cocok untuk keluarga muda maupun investor yang mencari kawasan berkembang.",
    lokasi_nama: "Parung Panjang, Bogor",
    maps_url: MAPS_PLACEHOLDER,
    foto_urls: photos("samanea-hill"),
    fasilitas: ["Masjid", "Taman", "CCTV 24 Jam", "One Gate System", "Ruko Komersial"],
  },
];

const clustersData = [
  {
    projectSlug: "maestria-residences",
    nama: "Amerta",
    slug: "amerta",
    deskripsi:
      "Amerta adalah cluster unggulan Maestria Residences dengan desain fasad modern tropis. Terdiri dari 7 tipe unit mulai dari Loft hingga Premier Corner, cocok untuk berbagai kebutuhan keluarga.\n\nSetiap unit dibangun dengan material pilihan dan tata ruang yang efisien, memaksimalkan cahaya alami dan sirkulasi udara.\n\nLokasi Amerta strategis, dekat dengan akses tol dan pusat perbelanjaan Bogor Selatan.",
    lokasi_nama: "Bogor Selatan",
    fasilitas: ["Masjid", "Taman", "CCTV", "One Gate System"],
    featured: true,
    badge_label: "Unggulan",
  },
  {
    projectSlug: "samanea-hill",
    nama: "Avilla Nova",
    slug: "avilla-nova",
    deskripsi:
      "Avilla Nova menghadirkan hunian dengan harga terjangkau tanpa mengorbankan kualitas. Promo spesial sedang berlangsung untuk 4 tipe unit pilihan.\n\nDesain minimalis modern dengan tata letak yang fungsional, cocok untuk pasangan muda yang baru memulai keluarga.\n\nAkses mudah menuju pusat kota Parung Panjang dan area komersial sekitarnya.",
    lokasi_nama: "Parung Panjang",
    fasilitas: ["Masjid", "Taman", "CCTV"],
    featured: true,
    badge_label: "Promo",
  },
  {
    projectSlug: "samanea-hill",
    nama: "Avilla Casa",
    slug: "avilla-casa",
    deskripsi:
      "Avilla Casa menawarkan hunian nyaman dengan 3 pilihan tipe unit. Lingkungan yang asri dan tenang menjadikan cluster ini pilihan tepat untuk keluarga yang mengutamakan kenyamanan.\n\nSetiap unit dilengkapi dengan tata ruang yang optimal untuk kebutuhan sehari-hari.",
    lokasi_nama: "Parung Panjang",
    fasilitas: ["Taman", "CCTV", "One Gate System"],
    featured: false,
    badge_label: null,
  },
  {
    projectSlug: "samanea-hill",
    nama: "Avilla",
    slug: "avilla",
    deskripsi:
      "Avilla adalah cluster inti Samanea Hill dengan 4 pilihan tipe unit dari Grande hingga Business Loft. Menggabungkan hunian dan potensi usaha dalam satu kawasan.\n\nCocok untuk investor maupun pemilik usaha yang ingin tinggal sekaligus membuka usaha kecil di rumah.",
    lokasi_nama: "Parung Panjang",
    fasilitas: ["Taman", "CCTV"],
    featured: false,
    badge_label: null,
  },
  {
    projectSlug: "samanea-hill",
    nama: "Albizia",
    slug: "albizia",
    deskripsi:
      "Albizia hadir dengan stok terbatas untuk 4 tipe unit pilihan. Desain kompak namun tetap luas dan nyaman, ideal untuk keluarga kecil.\n\nSegera hubungi sales kami sebelum unit favorit Anda habis terjual.",
    lokasi_nama: "Parung Panjang",
    fasilitas: ["Masjid", "Taman", "CCTV"],
    featured: false,
    badge_label: "Stok Terbatas",
  },
  {
    projectSlug: "samanea-hill",
    nama: "Acacia",
    slug: "acacia",
    deskripsi:
      "Acacia menawarkan 2 tipe unit dengan harga paling terjangkau di Samanea Hill. Pilihan ideal untuk pembeli rumah pertama yang mencari value terbaik.\n\nLingkungan yang tenang dengan akses mudah ke fasilitas umum sekitar.",
    lokasi_nama: "Parung Panjang",
    fasilitas: ["Taman", "CCTV", "One Gate System"],
    featured: false,
    badge_label: null,
  },
];

// [clusterSlug, nama_tipe, slug, LT, LB, KT, KM, harga, status]
const unitsData = [
  ["amerta", "Loft", "amerta-loft", 60, 36, 2, 1, 550000000, "available"],
  ["amerta", "Elite", "amerta-elite", 84, 60, 3, 2, 750000000, "available"],
  ["amerta", "Deluxe", "amerta-deluxe", 90, 65, 3, 2, 820000000, "available"],
  ["amerta", "Suite", "amerta-suite", 96, 70, 4, 2, 890000000, "indent"],
  ["amerta", "Double Suite", "amerta-double-suite", 120, 90, 4, 3, 1100000000, "available"],
  ["amerta", "Premier", "amerta-premier", 105, 78, 4, 3, 950000000, "indent"],
  ["amerta", "Premier Corner", "amerta-premier-corner", 130, 95, 5, 3, 1350000000, "available"],
  ["avilla-nova", "Nova Grandeur", "avilla-nova-grandeur", 72, 45, 2, 1, 480000000, "available"],
  ["avilla-nova", "Nova Suite", "avilla-nova-suite", 84, 55, 3, 2, 590000000, "available"],
  ["avilla-nova", "Nova Prime+", "avilla-nova-prime-plus", 98, 68, 3, 2, 680000000, "indent"],
  ["avilla-nova", "Nova Home Loft", "avilla-nova-home-loft", 60, 50, 2, 1, 420000000, "available"],
  ["avilla-casa", "Casa Grandeur", "avilla-casa-grandeur", 66, 40, 2, 1, 430000000, "available"],
  ["avilla-casa", "Casa Suite", "avilla-casa-suite", 78, 52, 3, 2, 540000000, "available"],
  ["avilla-casa", "Casa Prime", "avilla-casa-prime", 90, 60, 3, 2, 630000000, "sold"],
  ["avilla", "Grande", "avilla-grande", 84, 56, 3, 2, 560000000, "available"],
  ["avilla", "Suite", "avilla-suite", 96, 64, 3, 2, 650000000, "available"],
  ["avilla", "Prime Corner", "avilla-prime-corner", 110, 75, 4, 3, 780000000, "available"],
  ["avilla", "Business Loft", "avilla-business-loft", 72, 48, 2, 2, 510000000, "indent"],
  ["albizia", "Deluxe", "albizia-deluxe", 60, 38, 2, 1, 390000000, "available"],
  ["albizia", "Suite", "albizia-suite", 72, 48, 3, 2, 470000000, "available"],
  ["albizia", "Prime Corner", "albizia-prime-corner", 90, 60, 3, 2, 560000000, "available"],
  ["albizia", "Home Loft", "albizia-home-loft", 66, 50, 2, 1, 430000000, "sold"],
  ["acacia", "Deluxe", "acacia-deluxe", 60, 36, 2, 1, 370000000, "available"],
  ["acacia", "Prime", "acacia-prime", 78, 50, 3, 2, 460000000, "available"],
];

// --- Run ---

const existing = await rest("projects?select=slug");
if (existing.length > 0) {
  console.error(
    `Tabel projects sudah berisi ${existing.length} baris (${existing.map((p) => p.slug).join(", ")}).\n` +
      "Seed dibatalkan agar tidak duplikat. Kosongkan tabel dulu kalau mau seed ulang."
  );
  process.exit(1);
}

console.log("Insert projects...");
const insertedProjects = await rest("projects", {
  method: "POST",
  body: JSON.stringify(projectsData),
});
const projectIdBySlug = Object.fromEntries(insertedProjects.map((p) => [p.slug, p.id]));
console.log(`  ${insertedProjects.length} projects`);

console.log("Insert clusters...");
const insertedClusters = await rest("clusters", {
  method: "POST",
  body: JSON.stringify(
    clustersData.map(({ projectSlug, ...c }) => ({
      ...c,
      project_id: projectIdBySlug[projectSlug],
      maps_url: MAPS_PLACEHOLDER,
      foto_urls: photos(c.slug),
    }))
  ),
});
const clusterIdBySlug = Object.fromEntries(insertedClusters.map((c) => [c.slug, c.id]));
console.log(`  ${insertedClusters.length} clusters`);

console.log("Insert unit_types...");
const insertedUnits = await rest("unit_types", {
  method: "POST",
  body: JSON.stringify(
    unitsData.map(([clusterSlug, nama_tipe, slug, lt, lb, kt, km, harga, status]) => ({
      cluster_id: clusterIdBySlug[clusterSlug],
      nama_tipe,
      slug,
      luas_tanah: lt,
      luas_bangunan: lb,
      kamar_tidur: kt,
      kamar_mandi: km,
      harga,
      status,
      foto_urls: photos(slug, 2),
      deskripsi: `Tipe ${nama_tipe} menawarkan hunian dengan luas tanah ${lt}m² dan luas bangunan ${lb}m², dilengkapi ${kt} kamar tidur dan ${km} kamar mandi. Desain efisien dengan pencahayaan alami yang maksimal, cocok untuk kebutuhan keluarga modern.`,
    }))
  ),
});
console.log(`  ${insertedUnits.length} unit types`);

console.log("\nSeed selesai ✅");
