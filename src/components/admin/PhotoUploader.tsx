import { useRef, useState } from "react";
import { supabase } from "../../lib/supabase";

const BUCKET = "media";
const MAX_BYTES = 10 * 1024 * 1024; // sesuai limit bucket

interface PhotoUploaderProps {
  /** Sub-folder di bucket, contoh: "clusters/avilla-nova" */
  folder: string;
  value: string[];
  onChange: (urls: string[]) => void;
}

export function PhotoUploader({ folder, value, onChange }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    setUploading(true);

    const berhasil: string[] = [];
    const gagal: string[] = [];

    for (const file of Array.from(files)) {
      if (file.size > MAX_BYTES) {
        gagal.push(`${file.name} (lebih dari 10 MB)`);
        continue;
      }
      // Nama file dibuat unik supaya tidak saling menimpa
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, { cacheControl: "31536000", upsert: false });

      if (uploadError) {
        gagal.push(`${file.name} (${uploadError.message})`);
        continue;
      }
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
      berhasil.push(data.publicUrl);
    }

    if (berhasil.length) onChange([...value, ...berhasil]);
    if (gagal.length) setError(`Gagal upload: ${gagal.join(", ")}`);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function hapus(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  function pindah(index: number, arah: -1 | 1) {
    const target = index + arah;
    if (target < 0 || target >= value.length) return;
    const baru = [...value];
    [baru[index], baru[target]] = [baru[target], baru[index]];
    onChange(baru);
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          disabled={uploading}
          className="text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-white hover:file:bg-primary-hover"
        />
        {uploading && <span className="text-sm text-muted">Mengunggah...</span>}
      </div>

      {error && (
        <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      {value.length === 0 ? (
        <p className="text-sm text-muted">Belum ada foto.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {value.map((url, i) => (
            <div key={url} className="overflow-hidden rounded-lg border border-border bg-white">
              <img src={url} alt="" className="h-28 w-full object-cover" />
              <div className="flex items-center justify-between gap-1 p-1.5">
                <span className="text-xs text-muted">
                  {i === 0 ? "Utama" : `#${i + 1}`}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => pindah(i, -1)}
                    disabled={i === 0}
                    title="Geser kiri"
                    className="rounded px-1.5 text-sm hover:bg-cream disabled:opacity-30"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => pindah(i, 1)}
                    disabled={i === value.length - 1}
                    title="Geser kanan"
                    className="rounded px-1.5 text-sm hover:bg-cream disabled:opacity-30"
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => hapus(i)}
                    title="Hapus dari daftar"
                    className="rounded px-1.5 text-sm text-red-600 hover:bg-red-50"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="mt-2 text-xs text-muted">
        Foto pertama dipakai sebagai gambar utama. JPG/PNG/WebP, maks 10 MB per file.
      </p>
    </div>
  );
}
