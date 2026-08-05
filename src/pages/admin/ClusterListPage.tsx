import { useState } from "react";
import { Link } from "react-router-dom";
import { Field, Select, TextInput } from "../../components/admin/Field";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import {
  buatCluster,
  useAdminClusters,
  useAdminProjects,
  useRefresh,
} from "../../hooks/useAdmin";
import { slugify } from "../../lib/slug";

export default function ClusterListPage() {
  const { key, refresh } = useRefresh();
  const { data: clusters, loading, error } = useAdminClusters(key);
  const { data: projects } = useAdminProjects();

  const [buka, setBuka] = useState(false);
  const [nama, setNama] = useState("");
  const [projectId, setProjectId] = useState("");
  const [simpanError, setSimpanError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;

  const daftarProject = projects ?? [];

  async function tambah() {
    setSimpanError(null);
    if (!nama.trim() || !projectId) {
      setSimpanError("Nama cluster dan project wajib diisi.");
      return;
    }
    setSaving(true);
    try {
      await buatCluster({
        project_id: projectId,
        nama: nama.trim(),
        slug: slugify(nama),
        status: "available",
        featured: false,
        fasilitas: [],
        foto_urls: [],
      });
      setNama("");
      setBuka(false);
      refresh();
    } catch (e) {
      setSimpanError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Cluster & Unit</h1>
          <p className="mt-1 text-muted">Kelola cluster beserta tipe unitnya</p>
        </div>
        <button
          type="button"
          onClick={() => setBuka((b) => !b)}
          className="ml-auto rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-hover"
        >
          {buka ? "Batal" : "+ Cluster Baru"}
        </button>
      </div>

      {buka && (
        <div className="mt-6 rounded-xl border border-border bg-white p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama cluster" hint={nama ? `URL: /${slugify(nama)}` : undefined}>
              <TextInput value={nama} onChange={setNama} placeholder="Contoh: Avilla Prima" />
            </Field>
            <Field label="Bagian dari project">
              <Select
                value={projectId}
                onChange={setProjectId}
                options={[
                  { value: "", label: "— pilih project —" },
                  ...daftarProject.map((p) => ({ value: p.id, label: p.nama })),
                ]}
              />
            </Field>
          </div>
          {simpanError && (
            <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {simpanError}
            </p>
          )}
          <button
            type="button"
            onClick={tambah}
            disabled={saving}
            className="mt-4 rounded-lg bg-primary px-5 py-2 font-semibold text-white hover:bg-primary-hover disabled:opacity-50"
          >
            {saving ? "Menyimpan..." : "Buat Cluster"}
          </button>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(clusters ?? []).map((c) => (
          <Link
            key={c.id}
            to={`/admin/clusters/${c.id}`}
            className="rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-bold text-dark">{c.nama}</h2>
              {c.status === "sold" && (
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
                  Sold
                </span>
              )}
            </div>
            <p className="text-sm text-muted">{c.project.nama}</p>
            <p className="mt-2 text-sm text-muted">
              {c.unit_types.length} tipe unit · {c.foto_urls.length} foto
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
