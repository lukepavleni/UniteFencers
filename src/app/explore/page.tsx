import { Compass } from "lucide-react";
import Link from "next/link";
import { NAC_OPTIONS } from "~/app/trips/nacs";
import { AppShell } from "~/components/app-shell";
import { OpportunityBrowser } from "~/components/opportunity-browser";
import { PageHeader } from "~/components/page-header";
import { getCurrentUser } from "~/lib/auth";
import { opportunityId } from "~/lib/opportunity-return";
import { createClient } from "~/lib/supabase/server";
import { todayDateString } from "~/lib/trips";
import {
  extractEventDateRange,
  VOLUNTEER_OPPORTUNITY_COLUMNS,
  type VolunteerOpportunity,
} from "~/lib/volunteer-opportunities";

export const metadata = { title: "Explore Opportunities | UniteFencers" };

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ opportunity?: string; event?: string }>;
}) {
  const today = todayDateString();
  const events = NAC_OPTIONS.filter((event) => event.endDate >= today);
  return (
    <AppShell>
      <main className="flex flex-col gap-6">
        <PageHeader
          icon={Compass}
          title="Explore Opportunities"
          description="Choose a tournament to find local organizations looking for volunteers."
        />
        {events.length ? (
          <Catalog events={events} today={today} params={await searchParams} />
        ) : (
          <p>Check back soon for the next round of tournaments.</p>
        )}
      </main>
    </AppShell>
  );
}

async function Catalog({
  events,
  today,
  params,
}: {
  events: (typeof NAC_OPTIONS)[number][];
  today: string;
  params: { opportunity?: string; event?: string };
}) {
  const supabase = await createClient();
  const [user, { data, error }] = await Promise.all([
    getCurrentUser(),
    supabase
      .from("volunteer_opportunities")
      .select(VOLUNTEER_OPPORTUNITY_COLUMNS)
      .in("nac_event", events.map((event) => event.name))
      .not("signup_url", "is", null)
      .order("organization"),
  ]);

  if (error) {
    return (
      <p role="alert">
        We couldn’t load opportunities right now.{" "}
        <Link className="underline" href="/explore">Try again</Link>
      </p>
    );
  }

  // Keep signup links out of the guest page, including its serialized props.
  const listings = (data as VolunteerOpportunity[]).flatMap((row) => {
    const url = row.signup_url?.trim();
    if (!url || !/^https?:\/\//i.test(url) || !URL.canParse(url)) return [];
    const window = extractEventDateRange(row.event_date_time);
    if (window && window.end < today) return [];
    return [{ ...row, signup_url: user ? url : null }];
  });
  const requested = opportunityId(params.opportunity);
  const selected = listings.find((row) => row.id === requested);
  const initialEvent = selected?.nac_event ??
    events.find((event) => event.startDate === params.event)?.name ??
    events.find((event) => listings.some((row) => row.nac_event === event.name))?.name ??
    events[0].name;

  return (
    <>
      {requested && !selected && (
        <p role="status">That listing is no longer available. Here are the upcoming opportunities.</p>
      )}
      <OpportunityBrowser
        key={selected?.id ?? initialEvent}
        events={events}
        listings={listings}
        initialEvent={initialEvent}
        selectedId={selected?.id}
      />
    </>
  );
}
