// ============================================
// Konfigurasi global — satu tempat semua config
// PRD section 7 (Branding) & section 8 (Struktur Folder)
// ============================================

// Format internasional tanpa "+" — dipakai langsung di wa.me link
export const WA_NUMBER = "6282311275889";

// Format display untuk ditampilkan di UI (footer, dll)
export const WA_NUMBER_DISPLAY = "+62 823-1127-5889";

export const SITE_NAME = "Rumah Pilihan";

export const SITE_TAGLINE = "Temukan Rumah Impian yang Tepat untuk Anda";

export const DEVELOPER_NAME = "Far Point";

export const SOCIAL_LINKS = {
  instagram: "", // TODO: isi URL Instagram Far Point
  tiktok: "", // TODO: isi URL TikTok Far Point
  facebook: "", // TODO: isi URL Facebook Far Point
};

// Placeholder saat foto_urls kosong di database (foto asli menyusul via Supabase Storage)
export const FOTO_FALLBACK =
  "https://placehold.co/800x600/E8DDD0/6B6B6B?text=Foto+Menyusul";

// Brand colors (PRD section 7) — duplikat dari CSS custom properties,
// dipakai kalau perlu akses warna lewat JS/TS (misal logic kondisional, bukan styling biasa)
export const BRAND_COLORS = {
  primary: "#7C1D2E", // Merah Marun
  primaryHover: "#9B2335",
  cream: "#FDF6EC",
  white: "#FFFFFF",
  textDark: "#1A1A1A",
  textMuted: "#6B6B6B",
  border: "#E8DDD0",
} as const;
