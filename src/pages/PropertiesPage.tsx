import { ClusterCard } from "../components/cluster/ClusterCard";
import { WAButton } from "../components/common/WAButton";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
import { SectionHeader } from "../components/ui/SectionHeader";
import { useClusters } from "../hooks/useClusters";
import { hargaMulai } from "../lib/format";
import { waMessageGeneral } from "../lib/wa";

export default function PropertiesPage() {
  const { data: clusters, loading, error } = useClusters();

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 py-12">
        <SectionHeader
          title="Our Properties"
          subtitle="Semua pilihan cluster dari seluruh project Far Point Developer"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(clusters ?? []).map((cluster) => (
            <ClusterCard
              key={cluster.id}
              slug={cluster.slug}
              nama={cluster.nama}
              projectNama={cluster.project.nama}
              projectSlug={cluster.project.slug}
              lokasiNama={cluster.lokasi_nama}
              fotoUrl={cluster.foto_urls[0]}
              hargaMulai={hargaMulai(cluster.unit_types)}
              badgeLabel={cluster.badge_label}
              unitTypeNames={cluster.unit_types.slice(0, 3).map((u) => u.nama_tipe)}
            />
          ))}
        </div>
      </div>

      <section className="bg-primary py-14 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold md:text-2xl">
            Tidak menemukan yang cocok?
          </h2>
          <p className="mt-2 text-white/85">
            Ceritakan kebutuhan Anda, tim sales kami akan bantu carikan pilihan terbaik.
          </p>
          <div className="mt-6 flex justify-center">
            <WAButton message={waMessageGeneral()} variant="outline" />
          </div>
        </div>
      </section>
    </div>
  );
}
