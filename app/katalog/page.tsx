import PropertyCard from "@/components/property/PropertyCard";
import { MapPin, Filter } from "lucide-react";

// Mock data layer (nanti ganti dengan query Supabase)
const properties = [
  {
    id: "1",
    title: "Green Residence Cluster A",
    slug: "green-residence-cluster-a",
    price: 850000000,
    location: "Cibubur, Bogor",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    bedrooms: 3,
    bathrooms: 2,
    area: "90/45 m²",
    status: "available" as const,
  },
  {
    id: "2",
    title: "The Peak Apartment",
    slug: "the-peak-apartment",
    price: 1250000000,
    location: "BSD City, Tangerang",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    bedrooms: 2,
    bathrooms: 1,
    area: "60 m²",
    status: "booking" as const,
  },
  {
    id: "3",
    title: "Hijau Asri Permai",
    slug: "hijau-asri-permai",
    price: 675000000,
    location: "Depok, Jawa Barat",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    bedrooms: 2,
    bathrooms: 1,
    area: "72/36 m²",
    status: "available" as const,
  },
];

export default function KatalogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">Katalog Properti</h1>
        <p className="text-gray-600">Jelajahi koleksi hunian & investasi terbaik</p>
      </div>

      {/* Filter Bar (Placeholder untuk nanti integrasi Supabase) */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8 flex flex-wrap gap-4 items-center">
        <button className="flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary font-medium rounded-lg hover:bg-primary/10 transition-colors">
          <Filter className="w-4 h-4" /> Filter
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-accent" />
          <span>Semua Lokasi</span>
        </div>
        <span className="text-gray-400">|</span>
        <span className="text-sm text-gray-600">Harga: Semua</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop) => (
          <PropertyCard key={prop.id} {...prop} />
        ))}
      </div>
    </div>
  );
}