import { useParams } from "react-router-dom";
import { Breadcrumb } from "../components/common/Breadcrumb";
import { WAButton } from "../components/common/WAButton";
import { Badge } from "../components/ui/Badge";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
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
  { key: "luas_tanah" as const, label: "Luas Tanah", suffix: "m²" },
  { key: "luas_bangunan" as const, label: "Luas Bangunan", suffix: "m²" },
  { key: "kamar_tidur" as const, label: "Kamar Tidur", suffix: "" },
  { key: "kamar_mandi" as const, label: "Kamar Mandi", suffix: "" },
];

export default function UnitDetailPage() {
  const { slug = "", clusterSlug = "", unitSlug = "" } = useParams();
  const { data: unit, loading, error } = useUnit(unitSlug);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  // Unit tidak ada, atau slug cluster/project di URL tidak cocok dengan induknya
  if (!unit || unit.cluster.slug !== clusterSlug || unit.cluster.project.slug !== slug) {
    return <NotFoundPage />;
  }

  const isSold = unit.status === "sold";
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
            </h1>
            <p className="mt-1 text-muted">
              {unit.cluster.nama} · {unit.cluster.project.nama}
            </p>

            <p className={`mt-3 text-2xl font-bold ${isSold ? "line-through text-muted" : "text-primary"}`}>
              {formatRp(unit.harga)}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border bg-white p-5">
              {SPECS.map((spec) => (
                <div key={spec.key}>
                  <p className="text-xs text-muted">{spec.label}</p>
                  <p className="font-semibold text-dark">
                    {unit[spec.key] ?? "-"}
                    {spec.suffix}
                  </p>
                </div>
              ))}
            </div>

            {unit.deskripsi && <p className="mt-6 text-dark">{unit.deskripsi}</p>}

            <div className="mt-6">
              <WAButton
                message={waMessage}
                label={isSold ? "Tanya Unit Serupa" : "Hubungi via WhatsApp"}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
