import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Clock,
  Inbox,
  MapPin,
  SearchX,
} from "lucide-react";
import Link from "next/link";
import { addVolunteerPlan } from "~/app/trips/actions";
import { findNacByName, NAC_OPTIONS } from "~/app/trips/nacs";
import { DashboardHero } from "~/components/dashboard-hero";
import { EditAvailabilityButton } from "~/components/edit-availability-button";
import { FencingSchedulePanel } from "~/components/fencing-schedule-panel";
import { NacSwitcher } from "~/components/nac-switcher";
import { OpportunityFilters } from "~/components/opportunity-filters";
import { PlanStatusPanel } from "~/components/plan-status-panel";
import { StatCardRow } from "~/components/stat-card-row";
import { Button } from "~/components/ui/button";
import { VolunteerOpportunityCard } from "~/components/volunteer-opportunity-card";
import { getCurrentUser } from "~/lib/auth";
import {
  DEFAULT_MAX_DISTANCE_MILES,
  filterOpportunities,
} from "~/lib/filter-opportunities";
import { getTripsWithPlans } from "~/lib/get-trips-with-plans";
import { createClient } from "~/lib/supabase/server";
import { computeTripStats } from "~/lib/trip-stats";
import {
  addDays,
  FENCING_SCHEDULE_ENTRY_COLUMNS,
  type FencingScheduleEntry,
  formatDateShort,
  type Trip,
  todayDateString,
} from "~/lib/trips";
import {
  type QualificationFilter,
  VOLUNTEER_OPPORTUNITY_COLUMNS,
  type VolunteerOpportunity,
} from "~/lib/volunteer-opportunities";

function resolveSelectedNacName(
  trips: Trip[],
  requestedNac: string | undefined,
  today: string,
) {
  if (requestedNac) return requestedNac;

  const upcomingTrip = trips.filter((trip) => trip.departure_date >= today)[0];
  if (upcomingTrip) return upcomingTrip.nac_name;
  if (trips.length > 0) return trips[trips.length - 1].nac_name;

  const upcomingNac = NAC_OPTIONS.filter((nac) => nac.startDate >= today)[0];
  return (upcomingNac ?? NAC_OPTIONS[NAC_OPTIONS.length - 1]).name;
}

const STEPS = [
  { icon: CalendarCheck, title: "Add your dates", body: "Mark the days you’re free between bouts." },
  { icon: MapPin, title: "Find a shift", body: "Compare nearby options and sign up with the host." },
  { icon: Clock, title: "Log your hours", body: "Record your time after you volunteer." },
];

function EmptyNote({
  icon: Icon,
  children,
}: {
  icon: typeof Inbox;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-tone-sky/40 bg-tone-sky/5 p-8 text-center text-sm text-muted-foreground">
      <span className="flex size-12 items-center justify-center rounded-full bg-tone-sky/15 text-tone-sky">
        <Icon className="size-6" />
      </span>
      <p className="max-w-sm">{children}</p>
    </div>
  );
}

export async function Dashboard({
  userId,
  searchParams = {},
}: {
  userId: string;
  searchParams?: {
    nac?: string;
    distance?: string;
    qualification?: string;
  };
}) {
  const supabase = await createClient();
  const user = await getCurrentUser();
  const fullName = user?.user_metadata?.full_name as string | undefined;
  const firstName = fullName?.trim().split(/\s+/)[0];
  const { trips, plansByTripId } = await getTripsWithPlans(supabase, userId);

  const today = todayDateString();
  const selectedNacName = resolveSelectedNacName(
    trips,
    searchParams.nac,
    today,
  );
  const selectedTrip = trips.find((trip) => trip.nac_name === selectedNacName);
  const nacInfo = findNacByName(selectedNacName);

  if (!selectedTrip) {
    const { count: catalogCount } = await supabase
      .from("volunteer_opportunities")
      .select("id", { count: "exact", head: true })
      .eq("nac_event", selectedNacName)
      .not("signup_url", "is", null);

    return (
      <main className="flex flex-col gap-6 py-4">
        <DashboardHero
          firstName={firstName}
          nacName={nacInfo?.name ?? selectedNacName}
          city={nacInfo?.city}
          venue={nacInfo?.venue}
          startDate={nacInfo?.startDate}
          endDate={nacInfo?.endDate}
          actions={
            <NacSwitcher
              nacOptions={NAC_OPTIONS}
              selectedNacName={selectedNacName}
            />
          }
        />

        <section className="flex flex-col gap-5 rounded-2xl border bg-card p-5 shadow-xs sm:p-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Plan your time off the strip</h2>
            <p className="mt-1 text-sm leading-relaxed text-foreground/70">
              {catalogCount
                ? `Choose your free days to explore ${catalogCount} local ${catalogCount === 1 ? "opportunity" : "opportunities"}.`
                : "Choose your free days to plan volunteering around your bouts."}
            </p>
          </div>
          <Button asChild variant="cta" size="cta" className="shrink-0 self-start lg:self-center">
            <Link href={`/trips/new?nac=${encodeURIComponent(selectedNacName)}`}>
              Plan this trip <ArrowRight aria-hidden />
            </Link>
          </Button>
        </section>

        <div className="grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">
          <section>
            <h2 className="mb-4 text-lg font-semibold tracking-tight">Upcoming tournaments</h2>
            <div className="divide-y overflow-hidden rounded-2xl border bg-card">
              {NAC_OPTIONS.filter((nac) => nac.endDate >= today).map((nac) => (
                <Link
                  key={nac.name}
                  href={`/?nac=${encodeURIComponent(nac.name)}`}
                  aria-current={nac.name === selectedNacName ? "true" : undefined}
                  className="flex items-center gap-4 p-5 hover:bg-muted aria-current:bg-brand/5"
                >
                  <CalendarDays aria-hidden className="size-5 shrink-0 text-brand" />
                  <div className="flex-1">
                    <p className="font-semibold">{nac.city}</p>
                    <p className="mt-1 text-sm text-foreground/75">{nac.name}</p>
                    <p className="mt-1 text-sm text-foreground/75">
                      {formatDateShort(nac.startDate)} – {formatDateShort(nac.endDate)}
                    </p>
                  </div>
                  {nac.name === selectedNacName ? (
                    <span className="text-xs font-semibold text-brand">Selected</span>
                  ) : (
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  )}
                </Link>
              ))}
              {!NAC_OPTIONS.some((nac) => nac.endDate >= today) && (
                <p className="p-5 text-sm">No upcoming tournaments listed yet.</p>
              )}
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-lg font-semibold tracking-tight">How it works</h2>
            <ol className="space-y-5 rounded-2xl border bg-card p-5">
              {STEPS.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-3 text-sm">
                  <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-foreground/70" />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-foreground/70">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    );
  }

  const tripPlans = plansByTripId.get(selectedTrip.id) ?? [];

  const { distance = DEFAULT_MAX_DISTANCE_MILES, qualification = "any" } =
    searchParams;
  const qualificationFilter = qualification as QualificationFilter;

  const { data: opportunities } = await supabase
    .from("volunteer_opportunities")
    .select(VOLUNTEER_OPPORTUNITY_COLUMNS)
    .eq("nac_event", selectedTrip.nac_name)
    .not("signup_url", "is", null)
    .order("organization", { ascending: true });

  const catalogList = (opportunities ?? []) as VolunteerOpportunity[];
  const filteredOpportunities = filterOpportunities(catalogList, {
    distance,
    qualification: qualificationFilter,
  });

  const { data: scheduleEntries } = await supabase
    .from("fencing_schedule_entries")
    .select(FENCING_SCHEDULE_ENTRY_COLUMNS)
    .eq("trip_id", selectedTrip.id)
    .eq("user_id", userId)
    .order("event_date", { ascending: true });

  const stats = computeTripStats({
    trip: selectedTrip,
    tripPlans,
    filteredOpportunities,
    today,
  });

  const durationByOpportunityId = new Map(
    catalogList.map((opportunity) => [opportunity.id, opportunity.duration]),
  );
  const savedOpportunityIds = new Set(
    tripPlans.map((plan) => plan.opportunity_id).filter(Boolean),
  );
  const venueAnnounced = selectedTrip.venue !== "Venue TBA";
  const canLogHours = selectedTrip.departure_date < today;

  return (
    <main className="flex flex-col gap-6 py-4">
      <DashboardHero
        firstName={firstName}
        nacName={selectedTrip.nac_name}
        city={selectedTrip.city}
        venue={selectedTrip.venue}
        startDate={nacInfo?.startDate ?? selectedTrip.arrival_date}
        endDate={nacInfo?.endDate ?? selectedTrip.departure_date}
        actions={
          <>
            <NacSwitcher
              nacOptions={NAC_OPTIONS}
              selectedNacName={selectedNacName}
            />
            <EditAvailabilityButton trip={selectedTrip} />
          </>
        }
      />

      <StatCardRow stats={stats} />

      <div className="flex flex-col gap-6 xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <span className="h-5 w-1.5 rounded-full bg-brand" />
            Recommended opportunities
          </h2>
          <OpportunityFilters
            defaultDistance={distance}
            defaultQualification={qualification}
          />
          {filteredOpportunities.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {filteredOpportunities.map((opportunity) => (
                <VolunteerOpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  isSaved={savedOpportunityIds.has(opportunity.id)}
                  addAction={addVolunteerPlan.bind(
                    null,
                    selectedTrip.id,
                    opportunity.id,
                  )}
                  venueAnnounced={venueAnnounced}
                />
              ))}
            </ul>
          ) : catalogList.length > 0 ? (
            <EmptyNote icon={SearchX}>
              No opportunities match your filters — try widening the distance or
              sign-up type above.
            </EmptyNote>
          ) : (
            <EmptyNote icon={Inbox}>
              No volunteer opportunities are in our catalog for this NAC yet —
              check back closer to the tournament.
            </EmptyNote>
          )}
        </div>

        <div className="flex w-full flex-col gap-6 xl:w-80 xl:shrink-0">
          <FencingSchedulePanel
            tripId={selectedTrip.id}
            entries={(scheduleEntries ?? []) as FencingScheduleEntry[]}
          />
          <PlanStatusPanel
            plans={tripPlans}
            durationByOpportunityId={durationByOpportunityId}
            canLogHours={canLogHours}
            logHoursAvailableFrom={addDays(selectedTrip.departure_date, 1)}
          />
        </div>
      </div>
    </main>
  );
}
