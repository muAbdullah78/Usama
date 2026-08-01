import Link from "next/link";
import { site } from "@/data/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 54"
      className={className}
      role="img"
      aria-label="UTS shield"
    >
      <defs>
        <linearGradient id="utsNavy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#122350" />
          <stop offset="1" stopColor="#0b1a3f" />
        </linearGradient>
      </defs>
      <path
        d="M24 1.5 L45 8 V26 C45 39.5 36.2 48.6 24 52.5 C11.8 48.6 3 39.5 3 26 V8 Z"
        fill="url(#utsNavy)"
        stroke="#d4a017"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="29.5"
        textAnchor="middle"
        fontFamily="var(--font-display), system-ui, sans-serif"
        fontSize="14.5"
        fontWeight="800"
        fill="#e2b840"
        letterSpacing="0.5"
      >
        UTS
      </text>
      <path
        d="M13 37 H35"
        stroke="#e2b840"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const primary = variant === "light" ? "text-white" : "text-navy-900";
  const secondary = variant === "light" ? "text-white/60" : "text-navy-500";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} home`}
    >
      <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${primary}`}
        >
          UTS
        </span>
        <span
          className={`text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${secondary}`}
        >
          Usama Transport
        </span>
      </span>
    </Link>
  );
}
