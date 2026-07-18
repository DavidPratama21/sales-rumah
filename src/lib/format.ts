import type { UnitType } from "../types";

// Format angka Rupiah, contoh: 850000000 -> "Rp 850.000.000"
export function formatRp(value: number | null | undefined): string {
  if (value === null || value === undefined) return "Hubungi Kami";
  return `Rp ${value.toLocaleString("id-ID")}`;
}

// harga_mulai bukan field DB — di-derive dari unit harga terendah
// (lihat TECHNICAL_SPEC section 8)
export function hargaMulai(units: Pick<UnitType, "harga">[] | undefined): number | null {
  if (!units || units.length === 0) return null;
  const harga = units
    .map((u) => u.harga)
    .filter((h): h is number => h !== null && h !== undefined);
  return harga.length > 0 ? Math.min(...harga) : null;
}
