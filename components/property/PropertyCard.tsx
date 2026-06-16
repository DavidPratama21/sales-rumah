import Image from "next/image";
import Link from "next/link";
import { MapPin, BedDouble, Bath, Ruler } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PropertyCardProps {
  id: string;
  title: string;
  slug: string;
  price: number;
  location: string;
  image: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
  status?: "available" | "booking" | "sold";
}

export default function PropertyCard({
  title,
  slug,
  price,
  location,
  image,
  bedrooms,
  bathrooms,
  area,
  status,
}: PropertyCardProps) {
  // Flag kondisional (default false → hidden di production)
  const showStatus = process.env.NEXT_PUBLIC_SHOW_STATUS === "true";

  const statusStyles: Record<string, string> = {
    available: "bg-green-100 text-green-800 border-green-200",
    booking: "bg-yellow-100 text-yellow-800 border-yellow-200",
    sold: "bg-red-100 text-red-800 border-red-200",
  };

  const statusLabels: Record<string, string> = {
    available: "Tersedia",
    booking: "Booking",
    sold: "Terjual",
  };

  return (
    <Link
      href={`/detail/${slug}`}
      className={cn(
        "group block bg-white rounded-xl overflow-hidden shadow-md",
        "border border-gray-100 transition-all duration-300",
        "hover:shadow-xl hover:-translate-y-1",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
        />
        {showStatus && status && (
          <span
            className={cn(
              "absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold rounded-full border",
              statusStyles[status],
            )}
          >
            {statusLabels[status]}
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-text-dark group-hover:text-primary transition-colors line-clamp-1">
          {title}
        </h3>
        <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-accent shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        <div className="flex items-center gap-3 mt-3 text-sm text-gray-600">
          {bedrooms && (
            <span className="flex items-center gap-1">
              <BedDouble className="w-4 h-4" /> {bedrooms} KT
            </span>
          )}
          {bathrooms && (
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4" /> {bathrooms} KM
            </span>
          )}
          {area && (
            <span className="flex items-center gap-1">
              <Ruler className="w-4 h-4" /> {area}
            </span>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xl font-bold text-primary">
            Rp {price.toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </Link>
  );
}
