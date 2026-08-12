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
import { hapusUnit, simpanUnit, useAdminUnit, useRefresh } from "../../hooks/useAdmin";
import { formatRp } from "../../lib/format";
import { slugify } from "../../lib/slug";
import type { UnitType } from "../../types";
import NotFoundPage from "../NotFoundPage";

type FormUnit = Pick<
  UnitType,
  | "nama_tipe"
  | "slug"
  | "harga"
  | "status"
  | "luas_tanah"
  | "luas_bangunan"
  | "kamar_tidur"
  | "kamar_mandi"
  | "carport"
  | "lantai"
  | "kavling"
  | "varian"
  | "badge_label"
  | "deskripsi"
  | "fitur"
  | "ruangan"
  | "foto_urls"
  | "denah_urls"
>;

const FIELD_ANGKA = [
  { key: "luas_tanah", label: "Luas Tanah (m²)" },
  { key: "luas_bangunan", label: "Luas Bangunan (m²)" },
  { key: "kamar_tidur", label: "Kamar Tidur" },
  { key: "kamar_mandi", label: "Kamar Mandi" },
  { key: "carport", label: "Carport" },
  { key: "lantai", label: "Jumlah Lantai" },
] as const;

export default function UnitEditPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { key, refresh } = useRefresh();
  const { data: unit, loading, error } = useAdminUnit(id, key);

  const [form, setForm] = useState<FormUnit | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (unit) setForm(pilihField(unit));
  }, [unit]);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;
  if (!unit || !form) return <NotFoundPage />;

  const dirty = JSON.stringify(form) !== JSON.stringify(pilihField(unit));
  const set = <K extends keyof FormUnit>(k: K, v: FormUnit[K]) =>
    setForm((f) => (f ? { ...f, [k]: v } : f));

  // Input angka: string kosong -> null (bukan 0), supaya "belum diisi" tetap terbaca
  const setAngka = (k: keyof FormUnit, v: string) =>
    set(k, (v.trim() === "" ? null : Number(v.replace(/\D/g, ""))) as FormUnit[typeof k]);

  async function simpan() {
    if (!form) return;
    setSaving(true);
    setStatus(null);
    try {
      await simpanUnit(id, form);
      setStatus("Perubahan tersimpan.");
      refresh();
    } catch (e) {
      setStatus(`Gagal: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setSaving(false);
    }
  }

  async function hapus() {
    if (!window.confirm(`Hapus tipe unit "${unit!.nama_tipe}" secara permanen?`)) return;
    try {
      await hapusUnit(id);
      navigate(`/admin/clusters/${unit!.cluster.id}`, { replace: true });
    } catch (e) {
      setStatus(`Gagal menghapus: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  return (
    <div className="max-w-4xl">
      <Link
        to={`/admin/clusters/${unit.cluster.id}`}
        className="text-sm text-muted hover:text-dark"
      >
        ← {unit.cluster.nama}
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-dark">{unit.nama_tipe}</h1>

      {/* --- Yang paling sering diubah --- */}
      <section className="mt-8 rounded-xl border-2 border-primary/20 bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Harga & Ketersediaan</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Harga (Rupiah)"
            hint={form.harga != null ? formatRp(form.harga) : "Kosongkan → tampil 'Hubungi Kami'"}
          >
            <TextInput
              value={form.harga}
              onChange={(v) => setAngka("harga", v)}
              placeholder="850000000"
            />
          </Field>
          <Field label="Status ketersediaan">
            <Select
              value={form.status}
              onChange={(v) => set("status", v as UnitType["status"])}
              options={[
                { value: "available", label: "Available — masih tersedia" },
                { value: "indent", label: "Indent — inden" },
                { value: "sold", label: "Sold — habis terjual" },
              ]}
            />
          </Field>
        </div>
      </section>

      {/* --- Spesifikasi --- */}
      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Spesifikasi</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {FIELD_ANGKA.map((f) => (
            <Field key={f.key} label={f.label}>
              <TextInput value={form[f.key]} onChange={(v) => setAngka(f.key, v)} />
            </Field>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label="Ukuran kavling" hint="Contoh: 6x12">
            <TextInput value={form.kavling} onChange={(v) => set("kavling", v || null)} />
          </Field>
          <Field label="Varian" hint="Contoh: Corner Unit">
            <TextInput value={form.varian} onChange={(v) => set("varian", v || null)} />
          </Field>
          <Field label="Badge" hint="Contoh: Designer's Choice">
            <TextInput
              value={form.badge_label}
              onChange={(v) => set("badge_label", v || null)}
            />
          </Field>
        </div>
      </section>

      {/* --- Teks --- */}
      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Deskripsi & Keunggulan</h2>
        <Field label="Deskripsi" hint="Baris kosong memisahkan paragraf">
          <TextArea value={form.deskripsi} onChange={(v) => set("deskripsi", v)} rows={5} />
        </Field>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Keunggulan" hint="Satu per baris — contoh: Innercourt">
            <ListInput value={form.fitur} onChange={(v) => set("fitur", v)} rows={6} />
          </Field>
          <Field label="Daftar ruangan" hint="Satu per baris — contoh: Living Room">
            <ListInput value={form.ruangan} onChange={(v) => set("ruangan", v)} rows={6} />
          </Field>
        </div>
      </section>

      {/* --- Foto --- */}
      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-1 font-bold text-dark">Foto Rumah</h2>
        <p className="mb-4 text-sm text-muted">
          Tampak depan, interior, dan sekitar rumah. Tampil sebagai galeri utama.
        </p>
        <PhotoUploader
          folder={`units/${form.slug}`}
          value={form.foto_urls}
          onChange={(v) => set("foto_urls", v)}
        />
      </section>

      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-1 font-bold text-dark">Denah Rumah</h2>
        <p className="mb-4 text-sm text-muted">
          Gambar denah / floor plan. Tampil di section terpisah dan ditampilkan utuh
          (tidak dipotong) supaya ukuran ruangan tetap terbaca.
        </p>
        <PhotoUploader
          folder={`denah/${form.slug}`}
          value={form.denah_urls}
          onChange={(v) => set("denah_urls", v)}
        />
      </section>

      {/* --- Lanjutan --- */}
      <section className="mt-6 rounded-xl border border-border bg-white p-6">
        <h2 className="mb-4 font-bold text-dark">Lanjutan</h2>
        <Field label="Nama tipe">
          <TextInput value={form.nama_tipe} onChange={(v) => set("nama_tipe", v)} />
        </Field>
        <div className="mt-4">
          <Field label="Slug URL" hint="Mengubah ini akan mengubah alamat halaman unit">
            <TextInput value={form.slug} onChange={(v) => set("slug", slugify(v))} />
          </Field>
        </div>
      </section>

      <SaveBar onSave={simpan} saving={saving} dirty={dirty} status={status}>
        <button
          type="button"
          onClick={hapus}
          className="rounded-lg border border-red-300 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Hapus unit
        </button>
      </SaveBar>
    </div>
  );
}

function pilihField(u: FormUnit): FormUnit {
  return {
    nama_tipe: u.nama_tipe,
    slug: u.slug,
    harga: u.harga,
    status: u.status,
    luas_tanah: u.luas_tanah,
    luas_bangunan: u.luas_bangunan,
    kamar_tidur: u.kamar_tidur,
    kamar_mandi: u.kamar_mandi,
    carport: u.carport,
    lantai: u.lantai,
    kavling: u.kavling,
    varian: u.varian,
    badge_label: u.badge_label,
    deskripsi: u.deskripsi,
    fitur: u.fitur,
    ruangan: u.ruangan,
    foto_urls: u.foto_urls,
    denah_urls: u.denah_urls ?? [],
  };
}
