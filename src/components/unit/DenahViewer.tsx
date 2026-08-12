import { useState } from "react";

interface DenahViewerProps {
  denah: string[];
  namaTipe: string;
}

/**
 * Denah tampil utuh (object-contain), bukan dipotong seperti foto rumah —
 * denah yang terpotong kehilangan informasi ukuran & tata ruang.
 */
export function DenahViewer({ denah, namaTipe }: DenahViewerProps) {
  const [active, setActive] = useState(0);
  if (denah.length === 0) return null;

  const safeActive = active < denah.length ? active : 0;

  return (
    <div>
      <div className="flex items-center justify-center rounded-xl border border-border bg-white p-4">
        <img
          src={denah[safeActive]}
          alt={`Denah ${namaTipe}`}
          className="max-h-[32rem] w-auto max-w-full object-contain"
        />
      </div>

      {denah.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto">
          {denah.map((url, i) => (
            <button
              key={url}
              type="button"
              onClick={() => setActive(i)}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 bg-white p-1 ${
                i === safeActive ? "border-primary" : "border-border"
              }`}
            >
              <img
                src={url}
                alt={`Denah ${namaTipe} ${i + 1}`}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      <p className="mt-2 text-xs text-muted">
        Denah merupakan ilustrasi. Ukuran dapat berubah sesuai kondisi lapangan.
      </p>
    </div>
  );
}
