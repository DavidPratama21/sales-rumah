import { Link } from "react-router-dom";
import { FOTO_FALLBACK } from "../../constants/config";
import { formatRp } from "../../lib/format";
import { Badge } from "../ui/Badge";

interface ClusterCardProps {
  slug: string;
  nama: string;
  projectNama: string;
  projectSlug: string;
  lokasiNama: string | null;
  fotoUrl: string | undefined;
  hargaMulai: number | null;
  badgeLabel?: string | null;
  unitTypeNames?: string[];
}

export function ClusterCard({
  slug,
  nama,
  projectNama,
  projectSlug,
  lokasiNama,
  fotoUrl,
  hargaMulai,
  badgeLabel,
  unitTypeNames = [],
}: ClusterCardProps) {
  const href = `/projects/${projectSlug}/${slug}`;

  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link to={href} className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={fotoUrl ?? FOTO_FALLBACK}
            alt={nama}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {badgeLabel && (
            <div className="absolute left-3 top-3">
              <Badge label={badgeLabel} />
            </div>
          )}
        </div>
      </Link>

      <div className="p-5">
        <Link to={href}>
          <h3 className="text-lg font-bold text-dark hover:text-primary">{nama}</h3>
        </Link>
        <p className="text-sm text-muted">
          {projectNama}
          {lokasiNama ? ` · ${lokasiNama}` : ""}
        </p>

        <p className="mt-2 font-semibold text-primary">
          Mulai {formatRp(hargaMulai)}
        </p>

        {unitTypeNames.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {unitTypeNames.map((name) => (
              <span
                key={name}
                className="rounded-full bg-cream px-2.5 py-1 text-xs text-muted"
              >
                {name}
              </span>
            ))}
          </div>
        )}

        <Link
          to={href}
          className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
        >
          Lihat Cluster →
        </Link>
      </div>
    </div>
  );
}
