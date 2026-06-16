import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Ruler, Calendar, Share2 } from "lucide-react";
import Link from "next/link";
import KprCalculator from "@/components/property/KprCalculator";

// Mock data layer
const properties = [
  {
    id: "1",
    title: "Green Residence Cluster A",
    slug: "green-residence-cluster-a",
    price: 850000000,
    location: "Cibubur, Bogor",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    bedrooms: 3,
    bathrooms: 2,
    area: "90/45 m²",
    status: "available" as const,
    description: "Hunian strategis dengan konsep hijau modern. Dekat tol, kampus, dan pusat perbelanjaan. Legalitas Sertifikat SHM, siap huni & bisa cicilan ringan.",
    specs: ["SHM", "Siap Huni", "KPR/Full DP", "24 Jam Security", "Cluster Terbuka"],
  },
  // Tambah mock lain sesuai kebutuhan...
];

export default async function PropertyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = properties.find((p) => p.slug === params.slug);

  if (!property) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/" className="text-sm text-gray-500 hover:text-primary mb-6 inline-block">
        ← Kembali ke Katalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gallery */}
        <div className="lg:col-span-2">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-6">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">{property.title}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin className="w-5 h-5 text-accent" />
              <span>{property.location}</span>
            </div>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
            
            <div className="mt-6">
              <h3 className="font-semibold text-text-dark mb-3">Spesifikasi</h3>
              <div className="flex flex-wrap gap-2">
                {property.specs.map((spec, i) => (
                  <span key={i} className="px-3 py-1 bg-bg-warm/30 text-text-dark text-sm rounded-full">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
            <p className="text-3xl font-bold text-primary mb-4">
              Rp {property.price.toLocaleString("id-ID")}
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2"><BedDouble className="w-4 h-4 text-accent" /> {property.bedrooms} KT</div>
              <div className="flex items-center gap-2"><Bath className="w-4 h-4 text-accent" /> {property.bathrooms} KM</div>
              <div className="flex items-center gap-2"><Ruler className="w-4 h-4 text-accent" /> {property.area}</div>
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-accent" /> 2024</div>
            </div>
            <button className="w-full bg-accent hover:bg-primary hover:text-white text-text-dark font-semibold py-3 rounded-lg transition-all">
              💬 Chat WhatsApp
            </button>
            <button className="w-full mt-3 bg-white border border-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" /> Bagikan
            </button>
          </div>

          {/* KPR Calculator (Conditional) */}
          <KprCalculator />
        </div>
      </div>
    </div>
  );
}