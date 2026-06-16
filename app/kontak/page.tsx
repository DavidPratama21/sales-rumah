import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Award,
  Users,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default function KontakPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* BIO & KREDENSIAL */}
      <section>
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-3">
            Tentang Saya
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Agen properti terdaftar & berpengalaman membantu ratusan keluarga
            menemukan hunian impian di Jabodetabek.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-semibold text-primary mb-4">
              Kualifikasi & Pengalaman
            </h3>
            <ul className="space-y-3">
              {[
                {
                  icon: Award,
                  text: "5+ Tahun Pengalaman di Industri Properti",
                },
                { icon: Users, text: "100+ Unit Berhasil Dijual & Dikunci" },
                { icon: MapPin, text: "Melayani Jabodetabek & Sekitarnya" },
                { icon: ShieldCheck, text: "Agen Resmi Developer (Terdaftar)" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <item.icon className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary text-text-light p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">Filosofi Kerja</h3>
            <p className="leading-relaxed mb-4">
              Saya percaya membeli rumah bukan sekadar transaksi, tapi langkah
              strategis untuk masa depan keluarga. Transparansi harga, kepastian
              legalitas, dan pendampingan penuh adalah standar yang saya
              terapkan.
            </p>
            <p className="font-medium text-accent">
              "Tidak ada penjualan yang dipaksakan. Hanya solusi yang sesuai
              kebutuhan."
            </p>
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section className="bg-bg-warm/20 rounded-2xl p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-8">
          Hubungi Saya
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 bg-white p-6 rounded-xl shadow-sm hover:-translate-y-1 transition-transform"
          >
            <Phone className="w-8 h-8 text-accent" />
            <span className="font-semibold text-text-dark">WhatsApp</span>
            <span className="text-sm text-gray-600">+62 812-3456-7890</span>
          </a>
          <a
            href="mailto:sales@propertiku.id"
            className="flex flex-col items-center gap-2 bg-white p-6 rounded-xl shadow-sm hover:-translate-y-1 transition-transform"
          >
            <Mail className="w-8 h-8 text-accent" />
            <span className="font-semibold text-text-dark">Email</span>
            <span className="text-sm text-gray-600">sales@propertiku.id</span>
          </a>
          <div className="flex flex-col items-center gap-2 bg-white p-6 rounded-xl shadow-sm">
            <Clock className="w-8 h-8 text-accent" />
            <span className="font-semibold text-text-dark">
              Jam Operasional
            </span>
            <span className="text-sm text-gray-600">08.00 - 21.00 WIB</span>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/katalog"
            className="inline-block bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Lihat Katalog Properti
          </Link>
        </div>
      </section>
    </div>
  );
}
