import { Link } from "react-router-dom";
import { FOTO_FALLBACK } from "../../constants/config";
import { formatRp } from "../../lib/format";
import type { UnitType } from "../../types";
import { Badge } from "../ui/Badge";

const STATUS_LABEL: Record<string, string> = {
  available: "Available",
  indent: "Indent",
  sold: "Sold",
};

interface UnitCardProps {
  unit: UnitType;
  projectSlug: string;
  clusterSlug: string;
}

export function UnitCard({ unit, projectSlug, clusterSlug }: UnitCardProps) {
  const href = `/projects/${projectSlug}/${clusterSlug}/${unit.slug}`;
  const isSold = unit.status === "sold";

  return (
    <Link
      to={href}
      className="group block overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={unit.foto_urls[0] ?? FOTO_FALLBACK}
          alt={unit.nama_tipe}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {unit.status && (
          <div className="absolute left-3 top-3">
            <Badge label={STATUS_LABEL[unit.status] ?? unit.status} />
          </div>
        )}
      </div>

      <div className="p-4">
        <h4 className={`font-bold text-dark ${isSold ? "line-through text-muted" : ""}`}>
          {unit.nama_tipe}
        </h4>

        <div className="mt-2 flex gap-3 text-xs text-muted">
          <span>LT {unit.luas_tanah ?? "-"}m²</span>
          <span>LB {unit.luas_bangunan ?? "-"}m²</span>
          <span>{unit.kamar_tidur ?? "-"} KT</span>
          <span>{unit.kamar_mandi ?? "-"} KM</span>
        </div>

        <p className={`mt-2 font-semibold ${isSold ? "line-through text-muted" : "text-primary"}`}>
          {formatRp(unit.harga)}
        </p>
      </div>
    </Link>
  );
}
