import { CalendarDays, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { SitePhoto } from "~/components/site-photo";
import { cityPhoto } from "~/lib/site-photos";
import { formatDateShort } from "~/lib/trips";

export function DashboardHero({
  firstName,
  nacName,
  city,
  venue,
  startDate,
  endDate,
  actions,
}: {
  firstName?: string;
  nacName: string;
  city?: string;
  venue?: string;
  startDate?: string;
  endDate?: string;
  actions: ReactNode;
}) {
  const photo = cityPhoto(city) ?? "travel";
  const [place, state] = city?.split(", ") ?? [];

  return (
    <section className="relative isolate flex min-h-72 flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-navy p-5 text-white sm:p-8 xl:min-h-80 xl:p-10">
      <SitePhoto
        key={photo}
        photo={photo}
        className="absolute inset-0 -z-20 block md:left-[18%]"
        sizes="(min-width: 1280px) 960px, 100vw"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/70 to-transparent md:from-20% md:via-navy/50 md:via-55%" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2.5 text-sm font-medium wrap-anywhere">
          <span aria-hidden className="h-0.5 w-6 shrink-0 bg-red-400" />
          {firstName ? `Welcome, ${firstName}` : "Your tournament"}
        </p>
        <div className="flex items-center gap-2 [&_button]:border-white/30 [&_button]:bg-navy/75 [&_button]:text-white">
          {actions}
        </div>
      </div>
      <div>
        <h1 className="flex flex-wrap items-baseline gap-x-3 text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
          {place || nacName}
          {state && <span className="text-lg font-medium tracking-normal text-white/80">{state}</span>}
        </h1>
        {place && <p className="mt-2 text-base font-semibold sm:text-lg">{nacName}</p>}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/95">
          {startDate && endDate && (
            <span className="inline-flex items-center gap-2">
              <CalendarDays aria-hidden className="size-4 shrink-0" />
              {formatDateShort(startDate)} – {formatDateShort(endDate)}
            </span>
          )}
          {venue && (
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden className="size-4 shrink-0" />
              {venue}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
