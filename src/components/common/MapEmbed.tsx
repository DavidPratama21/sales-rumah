interface MapEmbedProps {
  mapsUrl: string | null;
  title: string;
}

export function MapEmbed({ mapsUrl, title }: MapEmbedProps) {
  if (!mapsUrl) {
    return (
      <div className="flex h-72 items-center justify-center rounded-xl border border-border bg-white text-muted">
        Lokasi peta belum tersedia
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <iframe
        src={mapsUrl}
        title={`Peta lokasi ${title}`}
        className="h-72 w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="bg-white p-3">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:underline"
        >
          Buka di Google Maps →
        </a>
      </div>
    </div>
  );
}
