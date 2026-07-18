type BadgeVariant =
  | "unggulan"
  | "promo"
  | "stok-terbatas"
  | "available"
  | "indent"
  | "sold";

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  unggulan: "bg-amber-100 text-amber-800",
  promo: "bg-green-100 text-green-800",
  "stok-terbatas": "bg-red-100 text-red-700",
  available: "bg-green-100 text-green-800",
  indent: "bg-yellow-100 text-yellow-800",
  sold: "bg-gray-200 text-gray-600",
};

function toVariant(label: string): BadgeVariant | null {
  const key = label.trim().toLowerCase().replaceAll(" ", "-");
  return key in VARIANT_STYLES ? (key as BadgeVariant) : null;
}

interface BadgeProps {
  label: string;
}

export function Badge({ label }: BadgeProps) {
  const variant = toVariant(label);
  const style = variant ? VARIANT_STYLES[variant] : "bg-gray-100 text-gray-700";

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${style}`}
    >
      {label}
    </span>
  );
}
