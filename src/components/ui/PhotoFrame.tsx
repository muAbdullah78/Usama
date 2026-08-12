import Image from "next/image";
import { Camera } from "lucide-react";
import { LogoMark } from "@/components/Logo";

/**
 * PhotoFrame — renders a real photo when a path is supplied, otherwise a
 * clean, LIGHT on-brand placeholder so nothing ever looks broken before
 * the real images arrive.
 *
 * The frame is always rendered whether or not there is a photo, so every
 * image slot reserves its space now — the layout does not shift when
 * photos are added later.
 *
 * Fill layout: the PARENT must set a size / aspect ratio via className,
 * e.g. <PhotoFrame className="aspect-[16/10]" ... />
 */
export function PhotoFrame({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  rounded = "rounded-card",
  label,
  objectFit = "cover",
}: {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: string;
  label?: string;
  objectFit?: "cover" | "contain";
}) {
  const unoptimized = !!src && src.endsWith(".svg");

  return (
    <div className={`relative overflow-hidden bg-grey-50 ${rounded} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={unoptimized}
          className={objectFit === "contain" ? "object-contain" : "object-cover"}
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 border border-grey-200 bg-grey-50 text-center"
          role="img"
          aria-label={`${alt} — photo coming soon`}
        >
          {/* Soft diagonal hatch, drawn in navy-100 so it stays light. */}
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #e2eaf6 0 2px, transparent 2px 11px)",
            }}
            aria-hidden
          />
          <LogoMark className="relative h-11 w-11 text-navy-300 opacity-80" />
          <div className="relative flex items-center gap-1.5 px-3 text-[0.68rem] font-semibold uppercase tracking-wider text-grey-500">
            <Camera className="h-3.5 w-3.5 text-grey-450" aria-hidden />
            {label ?? "Photo coming soon"}
          </div>
        </div>
      )}
    </div>
  );
}
