import { WA_NUMBER } from "../constants/config";

/**
 * Generate wa.me deep link dengan pesan otomatis.
 * Nomor di constants/config.ts harus format internasional tanpa "+" atau "0" di depan,
 * contoh: "6282311275889"
 */
export function buildWaLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;
}

// --- Template pesan kontekstual per halaman (PRD section 4) ---

export function waMessageGeneral(): string {
  return "Halo, saya tertarik dengan properti Far Point di Rumah Pilihan. Bisa minta info lebih lanjut?";
}

export function waMessageCluster(clusterNama: string, projectNama: string): string {
  return `Halo, saya tertarik dengan cluster ${clusterNama} di ${projectNama}. Bisa minta info lebih lanjut?`;
}

export function waMessageUnit(
  unitNamaTipe: string,
  clusterNama: string,
  projectNama: string
): string {
  return `Halo, saya tertarik dengan tipe ${unitNamaTipe} di cluster ${clusterNama}, ${projectNama}. Bisa minta info lebih lanjut?`;
}
