import { Link } from "react-router-dom";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAdminClusters } from "../../hooks/useAdmin";
import { formatRp } from "../../lib/format";

export default function DashboardPage() {
  const { data: clusters, loading, error } = useAdminClusters();

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;

  const semua = clusters ?? [];
  const tampil = semua.filter((c) => c.status !== "sold");
  const totalUnit = semua.reduce((a, c) => a + c.unit_types.length, 0);
  const tanpaHarga = semua.flatMap((c) => c.unit_types).filter((u) => u.harga == null).length;
  const tanpaFoto = semua.flatMap((c) => c.unit_types).filter((u) => u.foto_urls.length === 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-dark">Dashboard</h1>
      <p className="mt-1 text-muted">Ringkasan konten website</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kartu label="Cluster tampil" nilai={`${tampil.length} dari ${semua.length}`} />
        <Kartu label="Total tipe unit" nilai={String(totalUnit)} />
        <Kartu
          label="Unit belum ada harga"
          nilai={String(tanpaHarga)}
          peringatan={tanpaHarga > 0}
        />
        <Kartu
          label="Unit belum ada foto"
          nilai={String(tanpaFoto.length)}
          peringatan={tanpaFoto.length > 0}
        />
      </div>

      <h2 className="mt-10 mb-3 text-lg font-bold text-dark">Cluster</h2>
      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-border text-left text-muted">
            <tr>
              <th className="p-3 font-medium">Nama</th>
              <th className="p-3 font-medium">Project</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Unit</th>
              <th className="p-3 font-medium">Harga mulai</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {semua.map((c) => {
              const harga = c.unit_types
                .map((u) => u.harga)
                .filter((h): h is number => h != null);
              return (
                <tr key={c.id} className="border-b border-border last:border-0">
                  <td className="p-3 font-medium text-dark">{c.nama}</td>
                  <td className="p-3 text-muted">{c.project.nama}</td>
                  <td className="p-3">
                    {c.status === "sold" ? (
                      <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
                        Sold — disembunyikan
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">
                        Tampil
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-muted">{c.unit_types.length}</td>
                  <td className="p-3 text-muted">
                    {harga.length ? formatRp(Math.min(...harga)) : "—"}
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      to={`/admin/clusters/${c.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      Kelola →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {tanpaFoto.length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-medium text-amber-900">
            {tanpaFoto.length} tipe unit belum punya foto
          </p>
          <p className="mt-1 text-sm text-amber-800">
            {tanpaFoto
              .slice(0, 8)
              .map((u) => u.nama_tipe)
              .join(", ")}
            {tanpaFoto.length > 8 ? ", ..." : ""}
          </p>
        </div>
      )}
    </div>
  );
}

function Kartu({
  label,
  nilai,
  peringatan,
}: {
  label: string;
  nilai: string;
  peringatan?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        peringatan ? "border-amber-200 bg-amber-50" : "border-border bg-white"
      }`}
    >
      <p className="text-sm text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${peringatan ? "text-amber-700" : "text-dark"}`}>
        {nilai}
      </p>
    </div>
  );
}
