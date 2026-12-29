import { SitePhoto } from "~/components/site-photo";
import type { photos } from "~/lib/site-photos";

// Illustrative activity photos, never inferred from a user's private details.
const activities: [RegExp, keyof typeof photos][] = [
  [/thrift|clothing/i, "clothing"],
  [/habitat|home build|construction/i, "tools"],
  [/warehouse/i, "warehouse"],
  [/grocery|food sorting|pantry/i, "produce"],
  [/meal prep|kitchen/i, "donations"],
  [/meal|delivery/i, "meals"],
  [/shelter|donation/i, "service"],
  [/mentor|big brother|big sister/i, "support"],
];

export function ActivityPhoto({ name, compact = false }: {
  name: string;
  compact?: boolean;
}) {
  const photo = activities.find(([pattern]) => pattern.test(name))?.[1];
  if (!photo) return null;

  return (
    <SitePhoto
      key={photo}
      photo={photo}
      className={compact
        ? "relative block size-16 shrink-0 overflow-hidden rounded-lg"
        : "relative block h-20 w-24 shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-36"}
      sizes={compact ? "64px" : "(min-width: 640px) 144px, 96px"}
    />
  );
}
