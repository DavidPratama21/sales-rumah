import { useState } from "react";

interface PhotoGalleryProps {
  photos: string[];
  alt: string;
}

export function PhotoGallery({ photos, alt }: PhotoGalleryProps) {
  const [active, setActive] = useState(0);

  // Index bisa basi kalau komponen dipakai ulang untuk galeri lain
  // (React Router tidak remount saat hanya param URL yang berubah).
  const safeActive = active < photos.length ? active : 0;

  if (photos.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-xl border border-border bg-white text-muted">
        Belum ada foto
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 h-80 overflow-hidden rounded-xl border border-border sm:h-96">
        <img src={photos[safeActive]} alt={alt} className="h-full w-full object-cover" />
      </div>

      {photos.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              onClick={() => setActive(i)}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 ${
                i === safeActive ? "border-primary" : "border-transparent"
              }`}
            >
              <img src={photo} alt={`${alt} ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
