const FACILITY_ICONS: Record<string, string> = {
  masjid: "🕌",
  taman: "🌳",
  "taman bermain": "🌳",
  cctv: "📹",
  "cctv 24 jam": "📹",
  "one gate system": "🚧",
  "ruko komersial": "🏬",
};

function iconFor(label: string): string {
  return FACILITY_ICONS[label.trim().toLowerCase()] ?? "✅";
}

interface FacilityGridProps {
  fasilitas: string[];
}

export function FacilityGrid({ fasilitas }: FacilityGridProps) {
  if (fasilitas.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {fasilitas.map((item) => (
        <div
          key={item}
          className="flex items-center gap-3 rounded-xl border border-border bg-white p-4"
        >
          <span className="text-2xl">{iconFor(item)}</span>
          <span className="text-sm font-medium text-dark">{item}</span>
        </div>
      ))}
    </div>
  );
}
