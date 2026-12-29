"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CityPhoto } from "~/components/site-photo";
import type { NacOption } from "~/app/trips/nacs";
import { Button } from "~/components/ui/button";
import { withOpportunity } from "~/lib/opportunity-return";
import { cn } from "~/lib/utils";
import type { VolunteerOpportunity } from "~/lib/volunteer-opportunities";

function tournamentDates(event: NacOption) {
  const date = (iso: string) => new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).formatRange(date(event.startDate), date(event.endDate));
}

function rank(row: VolunteerOpportunity, city: string) {
  const local = row.city_state?.startsWith(city);
  return (local ? 4 : 0) + (row.event_date_time ? 2 : 0) + (row.description ? 1 : 0);
}

export function OpportunityBrowser({
  events,
  listings,
  initialEvent,
  selectedId,
}: {
  events: NacOption[];
  listings: VolunteerOpportunity[];
  initialEvent: string;
  selectedId?: string;
}) {
  const [name, setName] = useState(initialEvent);
  const [search, setSearch] = useState("");
  const active = events.find((event) => event.name === name) ?? events[0];
  const query = search.trim().toLowerCase();
  const matches = listings
    .filter((row) => row.nac_event === active.name)
    .filter((row) =>
      [row.event_name, row.organization, row.city_state, row.description]
        .some((field) => field?.toLowerCase().includes(query)),
    )
    .sort((a, b) => {
      if (a.id === selectedId) return -1;
      if (b.id === selectedId) return 1;
      return (
        rank(b, active.city) - rank(a, active.city) ||
        (a.distance_miles ?? Infinity) - (b.distance_miles ?? Infinity) ||
        a.organization.localeCompare(b.organization)
      );
    });

  function choose(event: NacOption) {
    if (event.name === name) return;
    setName(event.name);
    setSearch("");
    window.history.replaceState(null, "", `/explore?event=${event.startDate}`);
  }

  return (
    <>
      <section aria-label="Upcoming tournaments" className="grid gap-3 lg:grid-cols-2">
        {events.map((event) => {
          const current = active.name === event.name;
          return (
            <button
              type="button"
              key={event.name}
              aria-pressed={current}
              onClick={() => choose(event)}
              className={cn(
                "flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-card text-left transition-colors hover:border-brand/60 focus-visible:ring-2 focus-visible:ring-ring",
                current && "border-brand bg-brand/5 ring-1 ring-brand",
              )}
            >
              <CityPhoto
                city={event.city}
                className="relative block h-24 w-full sm:h-36"
              />
              <span className="flex w-full flex-1 items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-bold tracking-tight">{event.city}</span>
                  <span className="text-sm font-medium">{event.name}</span>
                  <span className="text-sm text-foreground/75">{tournamentDates(event)}</span>
                </span>
                {current ? (
                  <CheckCircle2 aria-hidden className="size-5 shrink-0 text-brand" />
                ) : (
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-muted-foreground" />
                )}
              </span>
            </button>
          );
        })}
      </section>

      <section aria-label="Volunteer opportunities" className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <h2 aria-live="polite" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="h-5 w-1 shrink-0 rounded-full bg-brand" />
            {matches.length} {matches.length === 1 ? "opportunity" : "opportunities"}
          </h2>
          <label className="relative block lg:w-80">
            <span className="sr-only">Search opportunities</span>
            <Search aria-hidden className="absolute top-3 left-3 size-4 text-foreground/60" />
            <input
              type="search"
              placeholder="Search by activity, group or city"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-card pr-3 pl-9 text-base placeholder:text-foreground/60 focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
            />
          </label>
        </div>
        {matches.length ? (
          <ul className="grid items-start gap-4 xl:grid-cols-2">
            {matches.map((row) => (
              <Listing key={row.id} row={row} selected={row.id === selectedId} />
            ))}
          </ul>
        ) : query ? (
          <div className="rounded-xl border p-6 text-center wrap-anywhere">
            <p>No matches for “{search}” in this tournament.</p>
            <Button variant="link" onClick={() => setSearch("")}>Clear search</Button>
          </div>
        ) : (
          <p>There are no listings for this tournament yet. Please check back soon.</p>
        )}
      </section>
    </>
  );
}

function Listing({
  row,
  selected,
}: {
  row: VolunteerOpportunity;
  selected: boolean;
}) {
  // Some older imports use the city center as their reference, not the venue.
  const distance = row.distance_from_venue
    ?.replace(/\s*\(venue not yet announced.*$/i, "")
    .replace(/^Distance unknown.*$/i, "");
  const city = row.city_state?.replace(/, USA$/, "");
  const details = [
    ["When", row.event_date_time],
    ["Duration", row.duration],
    ["Location", row.address],
    ["Age requirement", row.age_requirement],
    ["For minors", row.minor_policy],
    ["Before you go", row.walk_in_or_approval_required],
  ].filter(([, value]) => value && !/^Not specified on their site$/i.test(value));

  return (
    <li
      className={cn(
        "min-w-0 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm sm:p-6",
        selected && "border-brand ring-1 ring-brand",
      )}
    >
      {selected && <p className="mb-2 text-sm font-semibold text-brand">Your selection</p>}
      <h3 className="text-lg leading-snug font-bold tracking-tight">{row.event_name}</h3>
      <p className="mt-1 text-sm font-medium text-foreground/80">{row.organization}</p>
      {(city || distance) && (
        <p className="mt-3 flex items-start gap-1.5 text-sm text-foreground/75">
          <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
          {[city, distance].filter(Boolean).join(" · ")}
        </p>
      )}
      {row.description && <p className="mt-3 text-sm leading-relaxed">{row.description.replaceAll(" -- ", " — ")}</p>}
      <div className="mt-4 grid grid-cols-[1fr_auto] items-start border-t pt-4">
        {details.length > 0 && (
          <details open={selected || undefined} className="group col-span-2 col-start-1 row-start-1 min-w-0">
            <summary className="flex min-h-10 w-fit cursor-pointer list-none items-center gap-1 text-sm font-semibold hover:underline [&::-webkit-details-marker]:hidden">
              Details
              <span className="sr-only"> for {row.organization}</span>
              <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
            </summary>
            <dl className="space-y-3 pt-2 wrap-anywhere text-sm leading-relaxed">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-foreground/80">{value?.replaceAll(" -- ", " — ")}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
        <Button asChild className="z-10 col-start-2 row-start-1 h-10 rounded-lg px-4">
          {row.signup_url ? (
            <a href={row.signup_url} target="_blank" rel="noopener noreferrer">
              Sign up <span className="sr-only">with {row.organization}</span>
              <ArrowUpRight aria-hidden />
            </a>
          ) : (
            <Link href={withOpportunity("/signup", row.id)} prefetch={false}>
              Sign up <span className="sr-only">with {row.organization}</span>
              <ArrowRight aria-hidden />
            </Link>
          )}
        </Button>
      </div>
    </li>
  );
}
