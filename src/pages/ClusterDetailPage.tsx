import { useParams } from "react-router-dom";
import { FacilityGrid } from "../components/cluster/FacilityGrid";
import { Breadcrumb } from "../components/common/Breadcrumb";
import { MapEmbed } from "../components/common/MapEmbed";
import { WAButton } from "../components/common/WAButton";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
import { SectionHeader } from "../components/ui/SectionHeader";
import { PhotoGallery } from "../components/unit/PhotoGallery";
import { UnitCard } from "../components/unit/UnitCard";
import { useCluster } from "../hooks/useClusters";
import { formatRp, hargaMulai } from "../lib/format";
import { waMessageCluster } from "../lib/wa";
import NotFoundPage from "./NotFoundPage";

export default function ClusterDetailPage() {
  const { slug = "", clusterSlug = "" } = useParams();
  const { data: cluster, loading, error } = useCluster(clusterSlug);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  // Cluster tidak ada, atau slug project di URL tidak cocok dengan project induknya
  if (!cluster || cluster.project.slug !== slug) return <NotFoundPage />;

  const waMessage = waMessageCluster(cluster.nama, cluster.project.nama);

  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            { label: cluster.project.nama, to: `/projects/${cluster.project.slug}` },
            { label: cluster.nama },
          ]}
        />

        <div className="mt-6">
          <PhotoGallery photos={cluster.foto_urls} alt={cluster.nama} />
        </div>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-dark">{cluster.nama}</h1>
            {cluster.tagline && (
              <p className="mt-1 font-medium text-primary">{cluster.tagline}</p>
            )}
            <p className="mt-1 text-muted">{cluster.project.nama}</p>
            {cluster.lokasi_nama && (
              <p className="mt-1 text-muted">📍 {cluster.lokasi_nama}</p>
            )}
            <p className="mt-2 font-semibold text-primary">
              Mulai {formatRp(hargaMulai(cluster.unit_types))}
            </p>
          </div>
          <WAButton message={waMessage} />
        </div>

        <div className="mt-8 max-w-3xl space-y-4 whitespace-pre-line text-dark">
          {cluster.deskripsi}
        </div>

        {cluster.fasilitas.length > 0 && (
          <div className="mt-10">
            <SectionHeader title="Fasilitas" align="left" />
            <FacilityGrid fasilitas={cluster.fasilitas} />
          </div>
        )}

        <div className="mt-10">
          <SectionHeader title="Tipe Unit Tersedia" align="left" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cluster.unit_types.map((unit) => (
              <UnitCard
                key={unit.id}
                unit={unit}
                projectSlug={cluster.project.slug}
                clusterSlug={cluster.slug}
              />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <SectionHeader title="Lokasi" align="left" />
          <MapEmbed mapsUrl={cluster.maps_url} title={cluster.nama} />
        </div>
      </div>

      <section className="mt-4 bg-primary py-14 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold md:text-2xl">
            Tertarik dengan {cluster.nama}?
          </h2>
          <p className="mt-2 text-white/85">
            Hubungi tim sales kami sekarang untuk info lebih lanjut.
          </p>
          <div className="mt-6 flex justify-center">
            <WAButton message={waMessage} variant="outline" />
          </div>
        </div>
      </section>
    </div>
  );
}
