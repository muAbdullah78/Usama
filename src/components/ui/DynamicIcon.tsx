import {
  ShieldCheck,
  GraduationCap,
  Map,
  MapPin,
  Wallet,
  BadgeCheck,
  Smartphone,
  Sparkles,
  Route,
  Car,
  CarFront,
  BookOpen,
  School,
  Briefcase,
  Headset,
  Factory,
  MountainSnow,
  CalendarCheck,
  SlidersHorizontal,
  Wrench,
  Snowflake,
  UserCheck,
  Clock,
  Users,
  Bus,
  Building2,
  Phone,
  HeartHandshake,
  Gauge,
  Leaf,
  Lightbulb,
  Scale,
  TrendingUp,
  Star,
  type LucideIcon,
} from "lucide-react";

/**
 * Maps the `icon` string fields used in the data files onto real icons.
 * Keys are kebab-case and match the lucide.dev icon names, plus a few
 * short aliases kept for backwards compatibility.
 */
const map: Record<string, LucideIcon> = {
  // ---- service icons (services.ts) ----
  "graduation-cap": GraduationCap,
  "book-open": BookOpen,
  school: School,
  briefcase: Briefcase,
  headset: Headset,
  factory: Factory,
  "car-front": CarFront,
  "mountain-snow": MountainSnow,
  "calendar-check": CalendarCheck,
  "sliders-horizontal": SlidersHorizontal,

  // ---- fleet feature icons (vehicles.ts) ----
  wrench: Wrench,
  sparkles: Sparkles,
  snowflake: Snowflake,
  "map-pin": MapPin,
  "shield-check": ShieldCheck,
  "user-check": UserCheck,

  // ---- general purpose ----
  clock: Clock,
  users: Users,
  bus: Bus,
  building: Building2,
  phone: Phone,
  handshake: HeartHandshake,
  gauge: Gauge,
  leaf: Leaf,
  lightbulb: Lightbulb,
  scale: Scale,
  "trending-up": TrendingUp,
  star: Star,

  // ---- short aliases (kept so older data keeps working) ----
  shield: ShieldCheck,
  graduation: GraduationCap,
  map: Map,
  wallet: Wallet,
  badge: BadgeCheck,
  smartphone: Smartphone,
  route: Route,
  steering: Car,
};

export function DynamicIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  // Falls back to a neutral, always-sensible icon rather than rendering nothing.
  const Icon = map[name] ?? BadgeCheck;
  return <Icon className={className} aria-hidden />;
}
