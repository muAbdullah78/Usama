import Link from "next/link";
import { Users, ArrowRight, Check } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { WhatsAppIcon } from "@/components/icons";
import { waLink, site } from "@/data/site";
import { rentalPriceLabel, rentalPriceValue, showPrices } from "@/data/pricing";
import type { Vehicle } from "@/data/vehicles";

/**
 * VehicleCard — the single card used for the rent-a-car catalogue, the
 * homepage spotlight and the service pages, so the fleet looks identical
 * everywhere.
 *
 * The photo frame has a locked 16/10 aspect ratio, which means photos of
 * different dimensions can be dropped in later without breaking the grid.
 */
export function VehicleCard({
  vehicle,
  showPrice = true,
  showFeatures = true,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  vehicle: Vehicle;
  showPrice?: boolean;
  showFeatures?: boolean;
  sizes?: string;
}) {
  const price = rentalPriceLabel(vehicle.slug);
  const hasRate = rentalPriceValue(vehicle.slug) !== null;

  return (
    <article className="card-hover flex h-full flex-col overflow-hidden">
      <PhotoFrame
        src={vehicle.image}
        alt={vehicle.name}
        className="aspect-[16/10] w-full"
        rounded="rounded-none"
        sizes={sizes}
        label="Photo coming soon"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-eyebrow uppercase text-gold-700">{vehicle.category}</p>

        <h3 className="mt-1.5 text-heading-3 text-navy-900">
          <Link
            href={`/rent-a-car/${vehicle.slug}`}
            className="rounded transition-colors hover:text-navy-700"
          >
            {vehicle.name}
          </Link>
        </h3>

        <p className="mt-1 inline-flex items-center gap-1.5 text-body-sm font-semibold text-grey-600">
          <Users className="h-4 w-4 text-grey-450" aria-hidden />
          {vehicle.seats}
        </p>

        <p className="mt-3 text-body-sm text-grey-600">{vehicle.tagline}</p>

        {showFeatures && (
          <ul className="mt-4 space-y-1.5">
            {vehicle.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-body-sm text-grey-600"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  aria-hidden
                />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Price block — pushed to the bottom so cards align in a grid. */}
        <div className="mt-auto pt-5">
          {showPrice && (
            <div className="mb-4 flex items-baseline gap-1.5 border-t border-grey-200 pt-4">
              <span
                className={
                  hasRate
                    ? "text-heading-2 font-extrabold text-navy-900"
                    : "text-heading-3 font-bold text-navy-800"
                }
              >
                {price}
              </span>
              {hasRate && showPrices && (
                <span className="text-body-sm font-medium text-grey-500">
                  / day
                </span>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <a
              href={waLink(
                `Assalam-o-Alaikum UTS! I'd like to book the ${vehicle.name} (${vehicle.seats}). Please share availability and the current rate.`,
                site.contact.ceo.whatsappRaw,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp btn-sm flex-1"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book on WhatsApp
            </a>
            <Link
              href={`/rent-a-car/${vehicle.slug}`}
              className="btn-outline btn-sm"
              aria-label={`View details for the ${vehicle.name}`}
            >
              Details
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
