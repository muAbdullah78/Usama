import Link from "next/link";
import { Home, Map } from "lucide-react";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="container-page relative text-center">
        <LogoMark className="mx-auto h-16 w-16" />
        <p className="mt-6 font-display text-6xl font-extrabold text-gold-400">
          404
        </p>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          This stop isn&rsquo;t on our route
        </h1>
        <p className="mx-auto mt-3 max-w-md text-navy-200">
          The page you&rsquo;re looking for doesn&rsquo;t exist. Let&rsquo;s get
          you back on board.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-gold">
            <Home className="h-4 w-4" />
            Back home
          </Link>
          <Link href="/routes" className="btn-ghost-light">
            <Map className="h-4 w-4" />
            View routes
          </Link>
        </div>
      </div>
    </section>
  );
}
