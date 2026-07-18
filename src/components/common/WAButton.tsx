import { buildWaLink } from "../../lib/wa";

interface WAButtonProps {
  message: string;
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
}

export function WAButton({
  message,
  label = "Hubungi via WhatsApp",
  variant = "solid",
  className = "",
}: WAButtonProps) {
  const style =
    variant === "solid"
      ? "bg-primary text-white hover:bg-primary-hover"
      : "border border-white text-white hover:bg-white/10";

  return (
    <a
      href={buildWaLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors ${style} ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.462 3.48 1.34 4.997L2 22l5.146-1.32a9.96 9.96 0 0 0 4.858 1.237h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.93-7.07a9.935 9.935 0 0 0-7.07-2.847zm0 18.16h-.003a8.14 8.14 0 0 1-4.15-1.138l-.298-.177-3.055.783.816-2.978-.194-.306a8.147 8.147 0 0 1-1.253-4.347c0-4.508 3.669-8.176 8.18-8.176a8.12 8.12 0 0 1 5.783 2.398 8.12 8.12 0 0 1 2.394 5.782c0 4.508-3.669 8.177-8.177 8.177z" />
      </svg>
      {label}
    </a>
  );
}
