import {
  ShieldCheck,
  GraduationCap,
  Map,
  Wallet,
  BadgeCheck,
  Smartphone,
  Sparkles,
  Route,
  Car,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  graduation: GraduationCap,
  map: Map,
  wallet: Wallet,
  badge: BadgeCheck,
  smartphone: Smartphone,
  sparkles: Sparkles,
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
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} />;
}
