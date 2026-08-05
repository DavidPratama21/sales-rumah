import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Field,
  ListInput,
  SaveBar,
  TextArea,
  TextInput,
} from "../../components/admin/Field";
import { PhotoUploader } from "../../components/admin/PhotoUploader";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { simpanProject, useAdminProjects, useRefresh } from "../../hooks/useAdmin";
import type { Project } from "../../types";
import NotFoundPage from "../NotFoundPage";

type FormProject = Pick<
  Project,
  | "nama"
  | "tagline"
  | "deskripsi"
  | "lokasi_nama"
  | "maps_url"
  | "fasilitas"
  | "foto_urls"
>;

export default function ProjectEditPage() {
  const { id = "" } = useParams();
  const { key, refresh } = useRefresh();
  const { data: projects, loading, error } = useAdminProjects(key);
  const project = projects?.find((p) => p.id === id);

  const [form, setForm] = useState<FormProject | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (project) setForm(pilihField(project));
  }, [project]);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  if (!project || !form) return <NotFoundPage />;

  const dirty = JSON.stringify(form) !== JSON.stringify(pilihField(project));
  const set = <K extends keyof FormProject>(k: K, v: FormProject[K]) =>
    setForm((f) => (f ? { ...f, [k]: v } : f));

  async function simpan() {
    if (!form) return;
    setSaving(true);
    setStatus(null);
    try {
      await simpanProject(id, form);
      setStatus("Perubahan tersimpan.");
      refresh();
    } catch (e) {
      setStatus(`Gagal: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setSaving(false);
    }
  }

  const spesifikasi = Object.entries(project.spesifikasi ?? {});

  return (
    <div className="max-w-4xl">
      <Link to="/admin/projects" className="text-sm text-muted hover:text-dark">
        ← Semua project
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-dark">{project.nama}</h1>

      <section className="mt-8 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Info Dasar</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama project">
            <TextInput value={form.nama} onChange={(v) => set("nama", v)} />
          </Field>
          <Field label="Lokasi">
            <TextInput value={form.lokasi_nama} onChange={(v) => set("lokasi_nama", v)} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Tagline">
            <TextInput value={form.tagline} onChange={(v) => set("tagline", v)} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Deskripsi">
            <TextArea value={form.deskripsi} onChange={(v) => set("deskripsi", v)} rows={6} />
          </Field>
        </div>
        <div className="mt-4">
          <Field
            label="Google Maps embed URL"
            hint='Google Maps → Share → Embed a map → salin isi src="..." saja'
          >
            <TextInput value={form.maps_url} onChange={(v) => set("maps_url", v || null)} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Fasilitas project" hint="Satu fasilitas per baris">
            <ListInput value={form.fasilitas} onChange={(v) => set("fasilitas", v)} rows={6} />
          </Field>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Foto Project</h2>
        <PhotoUploader
          folder={`projects/${project.slug}`}
          value={form.foto_urls}
          onChange={(v) => set("foto_urls", v)}
        />
      </section>

      {spesifikasi.length > 0 && (
        <section className="mt-6 rounded-xl border border-border bg-white p-6">
          <h2 className="mb-1 font-bold text-dark">Spesifikasi Bangunan</h2>
          <p className="mb-4 text-sm text-muted">
            Tampil di semua halaman unit project ini. Belum bisa diedit lewat CMS —
            hubungi developer kalau perlu diubah.
          </p>
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {spesifikasi.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border pb-1">
                <dt className="text-sm text-muted">{k.replaceAll("_", " ")}</dt>
                <dd className="text-right text-sm text-dark">{String(v)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <SaveBar onSave={simpan} saving={saving} dirty={dirty} status={status} />
    </div>
  );
}

function pilihField(p: FormProject): FormProject {
  return {
    nama: p.nama,
    tagline: p.tagline,
    deskripsi: p.deskripsi,
    lokasi_nama: p.lokasi_nama,
    maps_url: p.maps_url,
    fasilitas: p.fasilitas,
    foto_urls: p.foto_urls,
  };
}
