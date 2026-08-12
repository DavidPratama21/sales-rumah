import { useParams } from "react-router-dom";
import { Breadcrumb } from "../components/common/Breadcrumb";
import { WAButton } from "../components/common/WAButton";
import { Badge } from "../components/ui/Badge";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
import { DenahViewer } from "../components/unit/DenahViewer";
import { PhotoGallery } from "../components/unit/PhotoGallery";
import { useUnit } from "../hooks/useUnit";
import { formatRp } from "../lib/format";
import { waMessageUnit } from "../lib/wa";
import NotFoundPage from "./NotFoundPage";

const STATUS_LABEL: Record<string, string> = {
  available: "Available",
  indent: "Indent",
  sold: "Sold",
};

const SPECS = [
  { key: "luas_tanah" as const, label: "Luas Tanah", suffix: " m²" },
  { key: "luas_bangunan" as const, label: "Luas Bangunan", suffix: " m²" },
  { key: "kamar_tidur" as const, label: "Kamar Tidur", suffix: "" },
  { key: "kamar_mandi" as const, label: "Kamar Mandi", suffix: "" },
  { key: "carport" as const, label: "Carport", suffix: "" },
  { key: "lantai" as const, label: "Jumlah Lantai", suffix: "" },
];

// Ubah snake_case jadi label enak dibaca: "kanopi_teras" -> "Kanopi Teras"
function labelSpesifikasi(key: string): string {
  return key
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function UnitDetailPage() {
  const { slug = "", clusterSlug = "", unitSlug = "" } = useParams();
  const { data: unit, loading, error } = useUnit(unitSlug);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  // Unit tidak ada, slug di URL tidak cocok dengan induknya,
  // atau cluster-nya sudah sold (sengaja disembunyikan dari publik)
  if (
    !unit ||
    unit.cluster.slug !== clusterSlug ||
    unit.cluster.project.slug !== slug ||
    unit.cluster.status === "sold"
  ) {
    return <NotFoundPage />;
  }

  const isSold = unit.status === "sold";
  const spesifikasi = Object.entries(unit.cluster.project.spesifikasi ?? {});
  const waMessage = waMessageUnit(unit.nama_tipe, unit.cluster.nama, unit.cluster.project.nama);

  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            { label: unit.cluster.project.nama, to: `/projects/${unit.cluster.project.slug}` },
            {
              label: unit.cluster.nama,
              to: `/projects/${unit.cluster.project.slug}/${unit.cluster.slug}`,
            },
            { label: unit.nama_tipe },
          ]}
        />

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <PhotoGallery photos={unit.foto_urls} alt={unit.nama_tipe} />

          <div>
            {unit.status && (
              <div className="mb-3">
                <Badge label={STATUS_LABEL[unit.status] ?? unit.status} />
              </div>
            )}

            <h1 className={`text-3xl font-bold text-dark ${isSold ? "line-through text-muted" : ""}`}>
              {unit.nama_tipe}
              {unit.varian && (
                <span className="ml-2 align-middle text-base font-medium text-muted">
                  {unit.varian}
                </span>
              )}
            </h1>
            <p className="mt-1 text-muted">
              {unit.cluster.nama} · {unit.cluster.project.nama}
              {unit.kavling ? ` · Kavling ${unit.kavling}` : ""}
            </p>

            <p className={`mt-3 text-2xl font-bold ${isSold ? "line-through text-muted" : "text-primary"}`}>
              {formatRp(unit.harga)}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border bg-white p-5">
              {SPECS.filter((s) => unit[s.key] !== null && unit[s.key] !== undefined).map(
                (spec) => (
                  <div key={spec.key}>
                    <p className="text-xs text-muted">{spec.label}</p>
                    <p className="font-semibold text-dark">
                      {unit[spec.key]}
                      {spec.suffix}
                    </p>
                  </div>
                )
              )}
            </div>

            {unit.fitur.length > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-semibold text-dark">Keunggulan Unit</p>
                <div className="flex flex-wrap gap-2">
                  {unit.fitur.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-cream px-3 py-1 text-sm text-dark"
                    >
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {unit.deskripsi && (
              <p className="mt-6 whitespace-pre-line text-dark">{unit.deskripsi}</p>
            )}

            <div className="mt-6">
              <WAButton
                message={waMessage}
                label={isSold ? "Tanya Unit Serupa" : "Hubungi via WhatsApp"}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>

        {/* Gambar denah — tampil utuh, tidak dipotong seperti foto rumah */}
        {unit.denah_urls?.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-1 text-xl font-bold text-dark">Denah Rumah</h2>
            <p className="mb-4 text-sm text-muted">Tata ruang tipe {unit.nama_tipe}</p>
            <DenahViewer denah={unit.denah_urls} namaTipe={unit.nama_tipe} />
          </section>
        )}

        {/* Daftar ruangan */}
        {unit.ruangan.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-bold text-dark">Ruangan</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {unit.ruangan.map((r) => (
                <div
                  key={r}
                  className="rounded-lg border border-border bg-white px-4 py-3 text-sm text-dark"
                >
                  {r}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Spesifikasi bangunan — berlaku untuk seluruh unit di project ini */}
        {spesifikasi.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-1 text-xl font-bold text-dark">Spesifikasi Bangunan</h2>
            <p className="mb-4 text-sm text-muted">
              Standar bangunan {unit.cluster.project.nama}
            </p>
            <dl className="grid gap-x-8 gap-y-3 rounded-xl border border-border bg-white p-6 sm:grid-cols-2">
              {spesifikasi.map(([key, value]) => (
                <div key={key} className="flex justify-between gap-4 border-b border-border pb-2">
                  <dt className="text-sm text-muted">{labelSpesifikasi(key)}</dt>
                  <dd className="text-right text-sm font-medium text-dark">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
