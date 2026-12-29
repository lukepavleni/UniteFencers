import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CityPhoto } from "~/components/site-photo";
import { NAC_OPTIONS } from "~/app/trips/nacs";
import { publicSignupUrl } from "~/lib/public-listings";
import { createClient } from "~/lib/supabase/server";
import { todayDateString } from "~/lib/trips";

export async function ListingSummary() {
  const today = todayDateString();
  const events = NAC_OPTIONS.filter((event) => event.endDate >= today);
  if (!events.length) return null;

  const client = await createClient();
  const { data, error } = await client
    .from("volunteer_opportunities")
    .select("nac_event, signup_url, event_date_time")
    .in("nac_event", events.map((event) => event.name))
    .not("signup_url", "is", null);

  if (error || !data?.length) return null;
  const counts = new Map<string, number>();
  for (const row of data) {
    if (!publicSignupUrl(row, today)) continue;
    counts.set(row.nac_event, (counts.get(row.nac_event) ?? 0) + 1);
  }
  if (!counts.size) return null;
  const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
        {total} volunteer {total === 1 ? "listing" : "listings"} for{" "}
        {counts.size} upcoming {counts.size === 1 ? "tournament" : "tournaments"}
      </h2>
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {events.map((event) => {
          const count = counts.get(event.name);
          if (!count) return null;
          return (
            <Link
              key={event.name}
              href={"/explore?event=" + event.startDate}
              className="group flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-4 transition-colors hover:border-brand hover:bg-brand/5"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-2xl font-bold text-navy-foreground">
                {count}<span className="sr-only"> {count === 1 ? "listing" : "listings"} in </span>
              </span>
              <span className="flex flex-1 flex-col gap-1">
                <span className="font-semibold">{event.city}</span>
                <span className="text-sm text-muted-foreground">{event.name}</span>
              </span>
              <CityPhoto
                city={event.city}
                sizes="96px"
                className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-lg sm:block lg:hidden xl:block"
              />
              <ArrowUpRight aria-hidden className="size-5 shrink-0 group-hover:text-brand" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
