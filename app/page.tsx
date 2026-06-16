import PropertyCard from "@/components/property/PropertyCard";
import Link from "next/link";
import { MapPin, Phone, CheckCircle, Clock, ShieldCheck } from "lucide-react";

const featuredProperties = [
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

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* HERO SECTION */}
      <section className="relative bg-primary text-text-light py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Temukan Rumah Impian <br /> dengan Proses yang Mudah
          </h1>
          <p className="text-text-light/80 text-lg mb-8 max-w-2xl mx-auto">
            Konsultasi gratis, legalitas jelas, dan harga transparan. 
            Saya bantu Anda dari pencarian awal sampai serah terima kunci.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/katalog" className="bg-accent text-text-dark px-6 py-3 rounded-lg font-semibold hover:bg-white transition-colors">
              Lihat Katalog Properti
            </Link>
            <Link href="/tentang" className="border border-text-light/30 text-text-light px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Hubungi Saya
            </Link>
          </div>
        </div>
      </section>

      {/* PROPERTI UNGGULAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">Properti Unggulan</h2>
          <p className="text-gray-600">Unit strategis dengan harga kompetitif & legalitas terjamin</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map((prop) => (
            <PropertyCard key={prop.id} {...prop} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/katalog" className="text-accent font-semibold hover:text-primary transition-colors">
            Lihat Semua Properti →
          </Link>
        </div>
      </section>

      {/* MENGAPA PILIH SAYA */}
      <section className="bg-bg-warm/20 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">Kenapa Bekerja Sama Dengan Saya?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "Legalitas Jelas", desc: "Semua properti sudah terverifikasi SHM/AJB dengan dokumen lengkap." },
              { icon: Clock, title: "Proses Cepat", desc: "Bantu proses KPR, DP, dan administrasi dengan respons cepat." },
              { icon: Phone, title: "Konsultasi Gratis", desc: "Diskusi tanpa tekanan. Saya bantu temukan unit paling sesuai budget." },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex bg-primary/10 p-3 rounded-full mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-text-dark mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM LEAD CEPAT */}
      <section className="max-w-3xl mx-auto px-4 pb-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Tertarik dengan Salah Satu Properti?</h2>
        <p className="text-gray-600 mb-8">Isi data singkat atau langsung chat WhatsApp saya. Saya respon dalam hitungan menit.</p>
        <Link 
          href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=Halo, saya tertarik dengan properti di website Anda. Boleh kirim info lengkap?`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent hover:bg-primary hover:text-white text-text-dark font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl"
        >
          <Phone className="w-5 h-5" /> Chat WhatsApp Sekarang
        </Link>
      </section>
    </div>
  );
}