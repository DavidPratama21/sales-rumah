import { useParams } from "react-router-dom";
import { ClusterCard } from "../components/cluster/ClusterCard";
import { FacilityGrid } from "../components/cluster/FacilityGrid";
import { Breadcrumb } from "../components/common/Breadcrumb";
import { MapEmbed } from "../components/common/MapEmbed";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
import { SectionHeader } from "../components/ui/SectionHeader";
import { PhotoGallery } from "../components/unit/PhotoGallery";
import { useProject } from "../hooks/useProjects";
import { formatRp, hargaMulai } from "../lib/format";
import NotFoundPage from "./NotFoundPage";

export default function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const { data: project, loading, error } = useProject(slug);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  if (!project) return <NotFoundPage />;

  const clusterHarga = project.clusters
    .map((c) => hargaMulai(c.unit_types))
    .filter((h): h is number => h !== null);
  const projectHargaMulai = clusterHarga.length > 0 ? Math.min(...clusterHarga) : null;
  // Signature features dari brosur (kolom JSONB `keunggulan`)
  const keunggulan = project.keunggulan ?? [];

  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            { label: "Properties", to: "/properties" },
            { label: project.nama },
          ]}
        />

        <div className="mt-6">
          <PhotoGallery photos={project.foto_urls} alt={project.nama} />
        </div>

        <div className="mt-6">
          <h1 className="text-3xl font-bold text-dark">{project.nama}</h1>
          {project.lokasi_nama && (
            <p className="mt-1 text-muted">📍 {project.lokasi_nama}</p>
          )}
          <p className="mt-2 font-semibold text-primary">
            Mulai {formatRp(projectHargaMulai)}
          </p>
        </div>

        <div className="mt-8 max-w-3xl space-y-4 whitespace-pre-line text-dark">
          {project.deskripsi}
        </div>

        {keunggulan.length > 0 && (
          <div className="mt-12">
            <SectionHeader
              title="Keunggulan Hunian"
              subtitle={`Yang membuat ${project.nama} berbeda`}
              align="left"
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {keunggulan.map((k) => (
                <div
                  key={k.name}
                  className="rounded-xl border border-border bg-white p-5"
                >
                  <h3 className="font-bold text-primary">{k.name}</h3>
                  <p className="mt-2 text-sm text-muted">{k.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.fasilitas.length > 0 && (
          <div className="mt-10">
            <SectionHeader title="Fasilitas Project" align="left" />
            <FacilityGrid fasilitas={project.fasilitas} />
          </div>
        )}

        <div className="mt-10">
          <SectionHeader title="Lokasi" align="left" />
          <MapEmbed mapsUrl={project.maps_url} title={project.nama} />
        </div>

        <div className="mt-10">
          <SectionHeader title="Cluster di Project Ini" align="left" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.clusters.map((cluster) => (
              <ClusterCard
                key={cluster.id}
                slug={cluster.slug}
                nama={cluster.nama}
                projectNama={project.nama}
                projectSlug={project.slug}
                lokasiNama={cluster.lokasi_nama}
                fotoUrl={cluster.foto_urls[0]}
                hargaMulai={hargaMulai(cluster.unit_types)}
                badgeLabel={cluster.badge_label}
                unitTypeNames={cluster.unit_types.slice(0, 3).map((u) => u.nama_tipe)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
