export function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="container mx-auto px-4 pb-20 pt-32 text-center">
      <p className="mb-4 font-medium text-red-500">
        Terjadi kesalahan. Coba muat ulang halaman.
      </p>
      <p className="text-sm text-muted">{message}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-4 rounded-lg bg-primary px-6 py-2 text-white hover:bg-primary-hover"
      >
        Muat Ulang
      </button>
    </div>
  );
}
