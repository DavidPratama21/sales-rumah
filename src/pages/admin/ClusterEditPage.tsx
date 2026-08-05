import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Field,
  ListInput,
  SaveBar,
  Select,
  TextArea,
  TextInput,
} from "../../components/admin/Field";
import { PhotoUploader } from "../../components/admin/PhotoUploader";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import {
  buatUnit,
  hapusCluster,
  simpanCluster,
  useAdminCluster,
  useRefresh,
} from "../../hooks/useAdmin";
import { formatRp } from "../../lib/format";
import { slugify } from "../../lib/slug";
import type { Cluster } from "../../types";
import NotFoundPage from "../NotFoundPage";

type FormCluster = Pick<
  Cluster,
  | "nama"
  | "slug"
  | "tagline"
  | "deskripsi"
  | "lokasi_nama"
  | "maps_url"
  | "fasilitas"
  | "foto_urls"
  | "featured"
  | "badge_label"
  | "status"
>;

export default function ClusterEditPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { key, refresh } = useRefresh();
  const { data: cluster, loading, error } = useAdminCluster(id, key);

  const [form, setForm] = useState<FormCluster | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [namaUnitBaru, setNamaUnitBaru] = useState("");

  // Isi form saat data selesai dimuat / setelah refresh
  useEffect(() => {
    if (!cluster) return;
    setForm({
      nama: cluster.nama,
      slug: cluster.slug,
      tagline: cluster.tagline,
      deskripsi: cluster.deskripsi,
      lokasi_nama: cluster.lokasi_nama,
      maps_url: cluster.maps_url,
      fasilitas: cluster.fasilitas,
      foto_urls: cluster.foto_urls,
      featured: cluster.featured,
      badge_label: cluster.badge_label,
      status: cluster.status,
    });
  }, [cluster]);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  if (!cluster || !form) return <NotFoundPage />;

  const dirty = JSON.stringify(form) !== JSON.stringify(pilihField(cluster));
  const set = <K extends keyof FormCluster>(k: K, v: FormCluster[K]) =>
    setForm((f) => (f ? { ...f, [k]: v } : f));

  async function simpan() {
    if (!form) return;
    setSaving(true);
    setStatus(null);
    try {
      await simpanCluster(id, form);
      setStatus("Perubahan tersimpan.");
      refresh();
    } catch (e) {
      setStatus(`Gagal: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setSaving(false);
    }
  }

  async function tambahUnit() {
    if (!namaUnitBaru.trim()) return;
    setStatus(null);
    try {
      const unit = await buatUnit({
        cluster_id: id,
        nama_tipe: namaUnitBaru.trim(),
        slug: `${cluster!.slug}-${slugify(namaUnitBaru)}`,
        status: "available",
        foto_urls: [],
        fitur: [],
        ruangan: [],
      });
      setNamaUnitBaru("");
      navigate(`/admin/units/${unit.id}`);
    } catch (e) {
      setStatus(`Gagal menambah unit: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  async function hapus() {
    const jumlahUnit = cluster!.unit_types.length;
    const konfirmasi = window.confirm(
      `Hapus cluster "${cluster!.nama}"?\n\n` +
        `${jumlahUnit} tipe unit di dalamnya ikut terhapus permanen. ` +
        `Tindakan ini tidak bisa dibatalkan.`
    );
    if (!konfirmasi) return;
    try {
      await hapusCluster(id);
      navigate("/admin/clusters", { replace: true });
    } catch (e) {
      setStatus(`Gagal menghapus: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  return (
    <div className="max-w-4xl">
      <Link to="/admin/clusters" className="text-sm text-muted hover:text-dark">
        ← Semua cluster
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-dark">{cluster.nama}</h1>
      <p className="mt-1 text-muted">{cluster.project.nama}</p>

      {/* --- Info dasar --- */}
      <section className="mt-8 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Info Dasar</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama cluster">
            <TextInput value={form.nama} onChange={(v) => set("nama", v)} />
          </Field>
          <Field label="Slug URL" hint={`/projects/${cluster.project.slug}/${form.slug}`}>
            <TextInput value={form.slug} onChange={(v) => set("slug", slugify(v))} />
          </Field>
          <Field label="Tagline" hint="Tampil di bawah nama cluster">
            <TextInput value={form.tagline} onChange={(v) => set("tagline", v)} />
          </Field>
          <Field label="Lokasi">
            <TextInput value={form.lokasi_nama} onChange={(v) => set("lokasi_nama", v)} />
          </Field>
        </div>

        <div className="mt-4">
          <Field label="Deskripsi" hint="Baris kosong memisahkan paragraf">
            <TextArea value={form.deskripsi} onChange={(v) => set("deskripsi", v)} rows={6} />
          </Field>
        </div>
      </section>

      {/* --- Tampilan di website --- */}
      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Tampilan di Website</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Status"
            hint="Sold = disembunyikan total dari pengunjung website"
          >
            <Select
              value={form.status}
              onChange={(v) => set("status", v as Cluster["status"])}
              options={[
                { value: "available", label: "Tampil di website" },
                { value: "sold", label: "Sold — sembunyikan" },
              ]}
            />
          </Field>
          <Field label="Badge" hint="Label kecil di kartu cluster">
            <Select
              value={form.badge_label ?? ""}
              onChange={(v) => set("badge_label", v || null)}
              options={[
                { value: "", label: "— tanpa badge —" },
                { value: "Unggulan", label: "Unggulan" },
                { value: "Promo", label: "Promo" },
                { value: "Stok Terbatas", label: "Stok Terbatas" },
              ]}
            />
          </Field>
        </div>

        <label className="mt-4 flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => set("featured", e.target.checked)}
            className="h-4 w-4"
          />
          <span className="text-sm text-dark">Tampilkan di hero halaman depan</span>
        </label>

        <div className="mt-4">
          <Field
            label="Google Maps embed URL"
            hint='Google Maps → Share → Embed a map → salin isi src="..." saja'
          >
            <TextInput value={form.maps_url} onChange={(v) => set("maps_url", v || null)} />
          </Field>
        </div>

        <div className="mt-4">
          <Field label="Fasilitas" hint="Satu fasilitas per baris">
            <ListInput value={form.fasilitas} onChange={(v) => set("fasilitas", v)} rows={5} />
          </Field>
        </div>
      </section>

      {/* --- Foto --- */}
      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Foto Cluster</h2>
        <PhotoUploader
          folder={`clusters/${cluster.slug}`}
          value={form.foto_urls}
          onChange={(v) => set("foto_urls", v)}
        />
      </section>

      <SaveBar onSave={simpan} saving={saving} dirty={dirty} status={status}>
        <button
          type="button"
          onClick={hapus}
          className="rounded-lg border border-red-300 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Hapus cluster
        </button>
      </SaveBar>

      {/* --- Tipe unit --- */}
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-dark">
          Tipe Unit ({cluster.unit_types.length})
        </h2>

        <div className="overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-border text-left text-muted">
              <tr>
                <th className="p-3 font-medium">Tipe</th>
                <th className="p-3 font-medium">LT / LB</th>
                <th className="p-3 font-medium">Harga</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Foto</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {cluster.unit_types.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0">
                  <td className="p-3 font-medium text-dark">{u.nama_tipe}</td>
                  <td className="p-3 text-muted">
                    {u.luas_tanah ?? "—"} / {u.luas_bangunan ?? "—"} m²
                  </td>
                  <td className="p-3 text-muted">
                    {u.harga != null ? formatRp(u.harga) : <span className="text-amber-600">belum diisi</span>}
                  </td>
                  <td className="p-3 text-muted capitalize">{u.status}</td>
                  <td className="p-3 text-muted">
                    {u.foto_urls.length || <span className="text-amber-600">0</span>}
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      to={`/admin/units/${u.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      Edit →
                    </Link>
                  </td>
                </tr>
              ))}
              {cluster.unit_types.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-muted">
                    Belum ada tipe unit.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div className="min-w-56 flex-1">
            <Field label="Tambah tipe unit baru">
              <TextInput
                value={namaUnitBaru}
                onChange={setNamaUnitBaru}
                placeholder="Contoh: Nova Deluxe"
              />
            </Field>
          </div>
          <button
            type="button"
            onClick={tambahUnit}
            disabled={!namaUnitBaru.trim()}
            className="rounded-lg bg-primary px-5 py-2 font-semibold text-white hover:bg-primary-hover disabled:opacity-50"
          >
            + Tambah Unit
          </button>
        </div>
      </section>
    </div>
  );
}

function pilihField(c: ClusterLike): FormCluster {
  return {
    nama: c.nama,
    slug: c.slug,
    tagline: c.tagline,
    deskripsi: c.deskripsi,
    lokasi_nama: c.lokasi_nama,
    maps_url: c.maps_url,
    fasilitas: c.fasilitas,
    foto_urls: c.foto_urls,
    featured: c.featured,
    badge_label: c.badge_label,
    status: c.status,
  };
}

type ClusterLike = FormCluster;
