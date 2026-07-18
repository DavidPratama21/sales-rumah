import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="text-7xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold text-dark">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 max-w-md text-muted">
        Maaf, halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
