import Image from "next/image";
import { ImageOff } from "lucide-react";
import { LogoMark } from "@/components/Logo";

/**
 * PhotoFrame — renders a real photo when a path is supplied, otherwise a
 * clean, on-brand placeholder so nothing ever looks broken before the
 * client adds real images. Fill layout: the PARENT must set a size /
 * aspect ratio via className.
 */
export function PhotoFrame({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  rounded = "rounded-2xl",
  label,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: string;
  label?: string;
}) {
  const unoptimized = !!src && src.endsWith(".svg");

  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={unoptimized}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 text-center">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
            aria-hidden
          />
          <LogoMark className="relative h-14 w-14 opacity-90" />
          <div className="relative flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-navy-300">
            <ImageOff className="h-3.5 w-3.5" />
            {label ?? "Photo coming soon"}
          </div>
        </div>
      )}
    </div>
  );
}
