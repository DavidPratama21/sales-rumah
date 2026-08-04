// ============================================================
// Import data-baru.json (konten asli brosur Far Point) -> Supabase
//
// Prasyarat: jalankan supabase/migration-002-konten-asli.sql dulu di SQL Editor.
// Jalankan: node supabase/import-data-baru.mjs
//
// ⚠️ HARGA MASIH DUMMY — lihat HARGA_DUMMY di bawah. Ganti saat price list
//    asli dari tim sales sudah ada.
// ⚠️ Script ini MENGHAPUS semua data projects/clusters/unit_types lalu isi ulang.
// ============================================================

import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const env = Object.fromEntries(
  readFileSync(join(root, ".env"), "utf8")
    .split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
);

const URL_BASE = env.VITE_SUPABASE_URL;
const KEY = env.SUPABASE_SERVICE_ROLE_KEY;
if (!URL_BASE || !KEY) {
  console.error("VITE_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY tidak ada di .env");
  process.exit(1);
}

async function rest(path, options = {}) {
  const res = await fetch(`${URL_BASE}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: KEY,
      Authorization: `Bearer ${KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...options.headers,
    },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${options.method ?? "GET"} ${path} -> ${res.status}: ${text}`);
  return text ? JSON.parse(text) : null;
}

// ============================================================
// HARGA DUMMY — ganti dengan price list asli dari tim sales.
// Acuan: brosur Cluster Avilla "mulai dari 400 jutaan".
// Key = slug unit.
// ============================================================
const HARGA_DUMMY = {
  // Maestria Residences — Amerta (desain Yori Antar, positioning premium)
  "amerta-loft": 850_000_000,
  "amerta-elite": 830_000_000,
  "amerta-deluxe": 550_000_000,
  "amerta-suite": 620_000_000,
  "amerta-double-suite": 650_000_000,
  "amerta-premier": 720_000_000,
  // Samanea Hill — Acacia (sold)
  "acacia-deluxe": 420_000_000,
  "acacia-suite": 450_000_000,
  "acacia-prime": 750_000_000,
  "acacia-business-loft": 900_000_000,
  // Samanea Hill — Albizia (sold)
  "albizia-deluxe": 480_000_000,
  "albizia-suite": 510_000_000,
  "albizia-prime": 820_000_000,
  // Samanea Hill — Avilla (available, brosur: mulai 400jt)
  "avilla-grande": 400_000_000,
  "avilla-suite": 450_000_000,
  "avilla-prime": 780_000_000,
  "avilla-business-loft": 850_000_000,
  // Samanea Hill — Avilla Nova (available)
  "avilla-nova-suite": 480_000_000,
  "avilla-nova-grandeur": 520_000_000,
  "avilla-nova-prime": 850_000_000,
};

// Status unit — dummy. Cluster sold -> semua unitnya sold.
const STATUS_DUMMY = {
  "amerta-suite": "indent",
  "amerta-premier": "indent",
  "avilla-prime": "indent",
  "avilla-nova-prime": "indent",
};

// --- Helper ---

const kebab = (s) =>
  s
    .toLowerCase()
    .replace(/\+/g, "-plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Gabung slug cluster + nama unit tanpa mengulang kata yang sama.
// contoh: cluster "avilla-nova" + "Nova Suite" -> "avilla-nova-suite"
function unitSlug(clusterSlug, namaTipe) {
  const cParts = clusterSlug.split("-");
  const nParts = kebab(namaTipe).split("-");
  while (nParts.length && cParts.includes(nParts[0])) nParts.shift();
  return [...cParts, ...nParts].join("-");
}

// "Cluster Acacia" -> "Acacia"
const bersihkanNamaCluster = (n) => n.replace(/^Cluster\s+/i, "").trim();

function deskripsiUnit(u, namaCluster) {
  const bagian = [];
  const lt = u.land_area;
  const lb = u.building_area_note ?? (u.building_area ? `${u.building_area} m²` : null);
  const spek = [];
  if (lt) spek.push(`luas tanah ${lt} m²`);
  if (lb) spek.push(`luas bangunan ${lb}`);
  if (u.bedrooms) spek.push(`${u.bedrooms} kamar tidur`);
  if (u.bathrooms) spek.push(`${u.bathrooms} kamar mandi`);
  if (u.carport ?? u.carport_car) spek.push(`${u.carport ?? u.carport_car} carport`);
  if (spek.length) {
    bagian.push(`Tipe ${u.name} di ${namaCluster} hadir dengan ${spek.join(", ")}.`);
  }
  if (u.features?.length) {
    bagian.push(`Keunggulan: ${u.features.join(", ")}.`);
  }
  if (u.usage_options?.length) {
    bagian.push(
      `Fleksibel untuk beberapa peruntukan — ${u.usage_options
        .map((o) => `${o.name} (${o.description})`)
        .join("; ")}.`
    );
  }
  if (u.unit_count) bagian.push(`Total ${u.unit_count} unit tersedia di cluster ini.`);
  return bagian.join("\n\n") || null;
}

function deskripsiCluster(c, p) {
  const bagian = [];
  if (c.positioning) bagian.push(c.positioning);
  else if (c.concept) bagian.push(`Konsep ${c.concept}.`);
  if (c.theme) bagian.push(`Mengusung tema ${c.theme}.`);
  if (c.special_material) {
    bagian.push(`${c.special_material.name}: ${c.special_material.description}`);
  }
  if (c.land_size_ha || c.total_units) {
    const d = [];
    if (c.land_size_ha) d.push(`luas ${c.land_size_ha} ha`);
    if (c.total_units) d.push(`${c.total_units} unit`);
    bagian.push(`Cluster ini memiliki ${d.join(" dengan total ")}.`);
  }
  if (p.concept && bagian.length < 2) bagian.push(p.concept);
  return bagian.join("\n\n") || null;
}

// --- Baca data ---

const data = JSON.parse(readFileSync(join(root, "data-baru.json"), "utf8"));

// --- Hapus data lama (clusters cascade ke unit_types) ---
console.log("Menghapus data lama...");
await rest("unit_types?id=not.is.null", { method: "DELETE" });
await rest("clusters?id=not.is.null", { method: "DELETE" });
await rest("projects?id=not.is.null", { method: "DELETE" });

// --- Projects ---
const projectRows = data.projects.map((p) => ({
  nama: p.name,
  slug: p.slug,
  deskripsi: [p.concept, p.tagline].filter(Boolean).join("\n\n") || null,
  lokasi_nama: [p.location?.area, p.location?.region].filter(Boolean).join(", ") || null,
  maps_url: null,
  foto_urls: [],
  fasilitas: Array.isArray(p.facilities)
    ? p.facilities
    : [
        ...(p.facilities?.area ?? []),
        ...(p.facilities?.clubhouse?.amenities ?? []),
        ...(p.facilities?.services ?? []),
      ],
  tagline: p.tagline ?? null,
  konsep: p.concept ?? null,
  spesifikasi: p.specification ?? {},
  keunggulan: p.signature_features ?? [],
}));

console.log("Insert projects...");
const projects = await rest("projects", { method: "POST", body: JSON.stringify(projectRows) });
const projectIdBySlug = Object.fromEntries(projects.map((p) => [p.slug, p.id]));
console.log(`  ${projects.length} projects`);

// --- Clusters ---
const clusterRows = [];
let urutan = 0;
for (const p of data.projects) {
  for (const c of p.clusters ?? []) {
    const nama = bersihkanNamaCluster(c.name);
    const sold = /sold/i.test(c.status ?? "");
    clusterRows.push({
      project_id: projectIdBySlug[p.slug],
      nama,
      slug: c.id,
      deskripsi: deskripsiCluster(c, p),
      lokasi_nama: p.location?.area ?? null,
      maps_url: null,
      fasilitas: c.facilities ?? [],
      foto_urls: [],
      // featured = tampil di hero homepage; hanya cluster yang masih dijual
      featured: !sold && (c.id === "avilla-nova" || c.id === "amerta"),
      badge_label: sold ? null : c.id === "avilla" ? "Unggulan" : null,
      tagline: c.tagline ?? null,
      konsep: c.concept ?? null,
      status: sold ? "sold" : "available",
      urutan: urutan++,
    });
  }
}

console.log("Insert clusters...");
const clusters = await rest("clusters", { method: "POST", body: JSON.stringify(clusterRows) });
const clusterIdBySlug = Object.fromEntries(clusters.map((c) => [c.slug, c.id]));
console.log(`  ${clusters.length} clusters`);

// --- Unit types ---
const unitRows = [];
const slugTerpakai = new Set();
for (const p of data.projects) {
  for (const c of p.clusters ?? []) {
    const namaCluster = bersihkanNamaCluster(c.name);
    const clusterSold = /sold/i.test(c.status ?? "");
    for (const u of c.unit_types ?? []) {
      const slug = unitSlug(c.id, u.name);
      if (slugTerpakai.has(slug)) throw new Error(`Slug unit duplikat: ${slug}`);
      slugTerpakai.add(slug);

      const harga = HARGA_DUMMY[slug];
      if (harga === undefined) console.warn(`  ⚠ belum ada harga dummy untuk: ${slug}`);

      unitRows.push({
        cluster_id: clusterIdBySlug[c.id],
        nama_tipe: u.name,
        slug,
        luas_tanah: u.land_area ?? null,
        luas_bangunan: u.building_area ?? null,
        kamar_tidur: u.bedrooms ?? null,
        kamar_mandi: u.bathrooms ?? null,
        harga: harga ?? null,
        status: clusterSold ? "sold" : (STATUS_DUMMY[slug] ?? "available"),
        foto_urls: [],
        deskripsi: deskripsiUnit(u, namaCluster),
        carport: u.carport ?? u.carport_car ?? null,
        lantai: u.floors ?? null,
        kavling: u.kavling ?? null,
        varian: u.variant ?? null,
        badge_label: u.badge ?? null,
        fitur: u.features ?? [],
        ruangan: u.rooms ?? u.rooms_ground_floor ?? [],
        jumlah_unit: u.unit_count ?? null,
      });
    }
  }
}

console.log("Insert unit_types...");
const units = await rest("unit_types", { method: "POST", body: JSON.stringify(unitRows) });
console.log(`  ${units.length} unit types`);

console.log("\n✅ Import selesai");
console.log(`   ${projects.length} project · ${clusters.length} cluster · ${units.length} unit`);
console.log(
  `   Cluster tampil: ${clusterRows.filter((c) => c.status === "available").map((c) => c.nama).join(", ")}`
);
console.log(
  `   Cluster sold (disembunyikan): ${clusterRows.filter((c) => c.status === "sold").map((c) => c.nama).join(", ")}`
);
console.log("\n⚠️  HARGA MASIH DUMMY — ganti di HARGA_DUMMY saat price list asli ada.");
