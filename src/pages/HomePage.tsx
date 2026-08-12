import { Link } from "react-router-dom";
import heroImage from "../assets/hero.webp";
import { ClusterCard } from "../components/cluster/ClusterCard";
import { WAButton } from "../components/common/WAButton";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SITE_TAGLINE } from "../constants/config";
import { useClusters } from "../hooks/useClusters";
import { hargaMulai } from "../lib/format";
import { waMessageGeneral } from "../lib/wa";

const WHY_POINTS = [
  {
    icon: "🏆",
    title: "Kurasi Terpercaya",
    desc: "Setiap project dan tipe unit dikurasi langsung dari portofolio Far Point — bukan agregator pihak ketiga.",
  },
  {
    icon: "💬",
    title: "Respon Cepat via WhatsApp",
    desc: "Tim sales siap membantu Anda langsung lewat WhatsApp, tanpa perlu isi form atau menunggu lama.",
  },
  {
    icon: "📍",
    title: "Lokasi Strategis",
    desc: "Semua project berada di kawasan Bogor dan sekitarnya dengan akses yang mudah dan berkembang.",
  },
];

export default function HomePage() {
  const { data: clusters, loading, error } = useClusters();

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;

  const allClusters = clusters ?? [];
  const featured = allClusters.filter((c) => c.featured);
  const preview = allClusters.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex min-h-160 items-center overflow-hidden pt-24">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="container relative mx-auto px-4 py-16 text-white">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            {SITE_TAGLINE}
          </h1>
          <p className="mt-4 max-w-xl text-white/85">
            Jelajahi pilihan rumah dari Far Point Developer — informasi lengkap, foto
            terkurasi, dan konsultasi langsung via WhatsApp.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/properties"
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover"
            >
              Eksplor Properti
            </Link>
            <WAButton
              message={waMessageGeneral()}
              label="Konsultasi Gratis"
              variant="outline"
            />
          </div>

          {featured.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((cluster) => (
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
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Semua Perumahan */}
      <section className="container mx-auto px-4 py-20">
        <SectionHeader
          title="Semua Perumahan"
          subtitle="Pilihan cluster dari seluruh project Far Point Developer"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((cluster) => (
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

        <div className="mt-10 text-center">
          <Link
            to="/properties"
            className="inline-block rounded-lg border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-white"
          >
            Lihat Semua →
          </Link>
        </div>
      </section>

      {/* Kenapa Pilih Kami */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <SectionHeader title="Kenapa Pilih Kami" />
          <div className="grid gap-8 sm:grid-cols-3">
            {WHY_POINTS.map((point) => (
              <div key={point.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-3xl">
                  {point.icon}
                </div>
                <h3 className="font-bold text-dark">{point.title}</h3>
                <p className="mt-2 text-sm text-muted">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hubungi Kami */}
      <section className="bg-primary py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold md:text-3xl">
            Siap Menemukan Rumah Impian Anda?
          </h2>
          <p className="mt-2 text-white/85">
            Hubungi tim sales kami sekarang untuk konsultasi gratis.
          </p>
          <div className="mt-6 flex justify-center">
            <WAButton message={waMessageGeneral()} variant="outline" />
          </div>
        </div>
      </section>
    </div>
  );
}
