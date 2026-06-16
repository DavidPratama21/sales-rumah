import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-text-light mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Propertiku<span className="text-accent">.</span></h3>
            <p className="text-text-light/80 text-sm leading-relaxed max-w-xs">
              Platform resmi personal branding & katalog properti. Temukan hunian strategis dengan harga transparan dan proses yang mudah.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Kontak Cepat</h4>
            <ul className="space-y-3 text-sm text-text-light/80">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent" /> +62 812-3456-7890</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent" /> sales@propertiku.id</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent" /> Jakarta & Jabodetabek</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-text-light/80">
              <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link href="/katalog" className="hover:text-white transition-colors">Katalog Properti</Link></li>
              <li><Link href="/tentang" className="hover:text-white transition-colors">Tentang Saya</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-text-light/20 mt-8 pt-6 text-center text-xs text-text-light/60">
          &copy; {new Date().getFullYear()} Propertiku. Dibuat untuk kebutuhan personal branding sales properti.
        </div>
      </div>
    </footer>
  );
}