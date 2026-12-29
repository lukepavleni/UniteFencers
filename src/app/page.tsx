import type { VolunteerPlan } from "~/lib/trips";
import { notFound } from "next/navigation";
import { AppSidebar } from "~/components/app-sidebar";
export const metadata = { robots: { index: false, follow:false } };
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
import { findNacByName, NAC_OPTIONS } from "~/app/trips/nacs";
import { DashboardHero } from "~/components/dashboard-hero";
import { NacSwitcher } from "~/components/nac-switcher";
import { OpportunityFilters } from "~/components/opportunity-filters";
import { PlanStatusPanel } from "~/components/plan-status-panel";
import { StatCardRow } from "~/components/stat-card-row";
import { Button } from "~/components/ui/button";
import { VolunteerOpportunityCard } from "~/components/volunteer-opportunity-card";
import {
  DEFAULT_MAX_DISTANCE_MILES,
  filterOpportunities,
} from "~/lib/filter-opportunities";
import { computeTripStats } from "~/lib/trip-stats";
import {
  addDays,
  formatDateShort,
  type Trip,
} from "~/lib/trips";
import {
  type QualificationFilter,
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

async function Dashboard({
  planned,
  searchParams = {},
}: {
  planned: boolean;
  searchParams?: {
    nac?: string;
    distance?: string;
    qualification?: string;
  };
}) {
  const firstName = "Luke";
  const event = findNacByName(searchParams.nac ?? "") ?? NAC_OPTIONS[2];
  const trips: Trip[] = planned ? [{
    id: "sample", nac_name:event.name, city:event.city, venue:event.venue,
    arrival_date:event.startDate, departure_date:event.endDate, available_dates:[event.startDate],
  }] : [];
  const examples: VolunteerOpportunity[] = [{"id": "5bba4795-064d-4f56-a0a7-473bab24b408", "event_name": "Donation Resource Center & Meal Prep Shift", "organization": "City Rescue Mission", "event_date_time": "Opportunities run 9am-6pm daily Jan 7-12, 2027 -- the day before, during, and after the NAC -- register 1-2 days ahead via their online calendar", "duration": "Not specified as a fixed length -- shifts scheduled via their online calendar (9am-6pm window)", "age_requirement": "No age requirement stated", "minor_policy": "Minors must be accompanied by an adult; minors may serve in all areas except Food Prep", "description": "Support the Donation Resource Center and help with meal preparation for people experiencing homelessness; family volunteering is encouraged.", "distance_miles": null, "distance_from_venue": "About 1 mile from downtown Oklahoma City (venue not yet announced by USA Fencing; distance measured from downtown)", "city_state": "Oklahoma City, OK", "walk_in_or_approval_required": "Online registration required, closing 1-2 days before an event", "nac_event": "January 2027 Junior Olympics & Para NAC", "signup_url": null, "address": null}, {"id": "50bac688-b918-4f08-b75e-108f0fcad6b3", "event_name": "Day Shelter Support Shift", "organization": "Homeless Alliance", "event_date_time": "Ongoing opportunities Jan 7-12, 2027 -- the day before, during, and after the NAC -- sign up via their volunteer portal", "duration": "Not specified on their site (Day Shelter itself operates 7am-3pm daily)", "age_requirement": "Not specified on their site", "minor_policy": "Not specified on their site -- confirm directly before bringing a minor", "description": "Support the Westtown Homeless Resource Campus Day Shelter, which serves about 300 people a day with breakfast, lunch, showers, and access to phones, computers, and mail.", "distance_miles": null, "distance_from_venue": "About 1-2 miles from downtown Oklahoma City (venue not yet announced by USA Fencing; distance measured from downtown)", "city_state": "Oklahoma City, OK", "walk_in_or_approval_required": "Online registration required via their volunteer portal", "nac_event": "January 2027 Junior Olympics & Para NAC", "signup_url": null, "address": null}, {"id": "a8f0bcea-e276-4e2f-be4c-e0defa48351b", "event_name": "Meal Delivery Shift", "organization": "Meals on Wheels Oklahoma City (Ending Hunger OKC)", "event_date_time": "Recurring weekday shifts Jan 7-12, 2027 -- the day before, during, and after the NAC -- sign up online, background check required", "duration": "Not specified on their site", "age_requirement": "No strict minimum age stated", "minor_policy": "Volunteers under 18 must be accompanied by an adult", "description": "Deliver meals to homebound seniors across Oklahoma County, often providing the only friendly visit a senior sees that day.", "distance_miles": null, "distance_from_venue": "About 1-2 miles from downtown Oklahoma City (venue not yet announced by USA Fencing; distance measured from downtown)", "city_state": "Oklahoma City, OK", "walk_in_or_approval_required": "Online application and background check required before scheduling", "nac_event": "January 2027 Junior Olympics & Para NAC", "signup_url": null, "address": null}, {"id": "60a71c2a-0fce-4073-a210-faba4718e95a", "event_name": "Food Sorting & Packing Shift", "organization": "Regional Food Bank of Oklahoma", "event_date_time": "Recurring shifts Jan 7-12, 2027 -- the day before, during, and after the NAC -- sign up online", "duration": "Not specified on their site", "age_requirement": "Minimum age of 8 years old (per organization FAQ; recommend confirming directly)", "minor_policy": "Volunteers under 16 must be accompanied by an adult", "description": "Sort, pack, and prepare food for programs like the Food for Kids Backpack Program, including bread, produce, and canned goods at the Volunteer Center.", "distance_miles": null, "distance_from_venue": "About 8-9 miles from downtown Oklahoma City (venue not yet announced by USA Fencing; distance measured from downtown)", "city_state": "Oklahoma City, OK", "walk_in_or_approval_required": "Online signup required", "nac_event": "January 2027 Junior Olympics & Para NAC", "signup_url": null, "address": null}, {"id": "0c94b9a3-0e38-467f-954b-b65904065d0b", "event_name": "Warehouse Sorting & Packing Shift", "organization": "Freestore Foodbank", "event_date_time": "Recurring morning (9-11:30am) and afternoon (1-3:30pm) shifts Apr 15-20, 2027 -- the day before, during, and after the NAC -- sign up online", "duration": "About 2.5 hours per shift (morning or afternoon)", "age_requirement": "Community Resource & Distribution Center requires age 13+; Customer Connection Center requires age 16+", "minor_policy": "Volunteers under 16 must be accompanied by an adult; ages 13-15 must be accompanied by an adult at the distribution center; minors must submit a signed Parent Consent form before arrival", "description": "Sort and pack food -- including Power Packs, Senior Food Boxes, Emergency Boxes, and Summer Kid Boxes -- or help at the retail-style Customer Connection Center pantry.", "distance_miles": null, "distance_from_venue": "About 1 mile from First Financial Center (Customer Connection Center location)", "city_state": "Cincinnati, OH", "walk_in_or_approval_required": "Online registration required", "nac_event": "April 2027 NAC", "signup_url": null, "address": null}, {"id": "112d58f0-6416-4677-a4ba-aa4f463c12b9", "event_name": "ReStore or Home Build Volunteer Shift", "organization": "Habitat for Humanity of Greater Cincinnati", "event_date_time": "Typical construction shift runs 8:30am-4pm, available Apr 15-20, 2027 -- the day before, during, and after the NAC -- sign up online", "duration": "A typical construction shift is 8:30am to 4pm; ReStore shift length not specified", "age_requirement": "Ages 18+ may volunteer independently; ages 16-17 may volunteer independently at the ReStore or with a parent/guardian (21+) at a construction site; ages 14-15 may volunteer at the ReStore only with adult supervision; under 14 not permitted", "minor_policy": "Groups with minors ages 14-17 require at least one adult (21+) per five minors; volunteers under 18 need a signed parent/guardian waiver", "description": "Work a home construction site alongside trained staff, or help in the ReStore unloading, cleaning, and shelving donations and assisting customers.", "distance_miles": null, "distance_from_venue": "About 7-8 miles from First Financial Center (approximate driving distance)", "city_state": "Cincinnati, OH", "walk_in_or_approval_required": "Online registration and a signed waiver required for volunteers under 18", "nac_event": "April 2027 NAC", "signup_url": null, "address": null}, {"id": "45fde625-00d1-47d0-add4-91ddbaeb1a62", "event_name": "Warehouse Supply Sorting Shift", "organization": "Matthew 25: Ministries", "event_date_time": "Weekday walk-in hours 9am-4pm (Mon-Fri) and shorter Saturday slots (1-3pm), available Apr 15-20, 2027 -- the day before, during, and after the NAC -- confirm ahead by phone", "duration": "About 2 hours for weekend slots; weekday walk-in window is 9am-4pm", "age_requirement": "Not independently verified -- sources conflict; recommend confirming directly (16+ suggested by a third-party volunteer listing)", "minor_policy": "Not independently verified -- recommend confirming directly by phone or email before bringing a minor", "description": "Evaluate, sort, and process donated supplies -- clothing, shoes, hygiene kits, paint, and sanitary supplies -- for domestic and international disaster relief and humanitarian aid.", "distance_miles": null, "distance_from_venue": "About 15-16 miles from First Financial Center (approximate driving distance)", "city_state": "Cincinnati, OH", "walk_in_or_approval_required": "Walk-ins accepted during posted hours; recommend calling (513) 793-6256 ahead to confirm", "nac_event": "April 2027 NAC", "signup_url": null, "address": null}, {"id": "cefab2f8-dcfe-4711-b0ab-ee6bab25d587", "event_name": "Food Pantry or Thrift Store Volunteer Shift", "organization": "Society of St. Vincent de Paul, Cincinnati District Council", "event_date_time": "Ongoing opportunities Apr 15-20, 2027 -- the day before, during, and after the NAC -- contact them to arrange a shift", "duration": "Not specified on their site", "age_requirement": "Food pantry volunteers must be over the age of 14; no age minimum stated for thrift store, call center, or home visit roles", "minor_policy": "Not specified beyond the pantry age-14 minimum -- confirm directly before bringing a minor", "description": "Stock shelves and sort donations at a food pantry, sort and merchandise donations at a thrift store, join home visits to neighbors in need, or help callers apply for aid.", "distance_miles": null, "distance_from_venue": "About 1.5 miles from First Financial Center", "city_state": "Cincinnati, OH", "walk_in_or_approval_required": "Not specified on their site -- contact them directly to arrange", "nac_event": "April 2027 NAC", "signup_url": null, "address": null}];
  const catalogList = examples.filter(r=>r.nac_event===event.name);
  const today = "2026-12-29";
  const selectedNacName = resolveSelectedNacName(
    trips,
    searchParams.nac,
    today,
  );
  const selectedTrip = trips.find((trip) => trip.nac_name === selectedNacName);
  const nacInfo = findNacByName(selectedNacName);

  if (!selectedTrip) {
    const catalogCount = catalogList.length;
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
            <Link href={`/?view=trip&nac=${encodeURIComponent(selectedNacName)}`}>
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
                  href={`/?view=new&nac=${encodeURIComponent(nac.name)}`}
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

  const tripPlans: VolunteerPlan[] = [];

  const { distance = DEFAULT_MAX_DISTANCE_MILES, qualification = "any" } =
    searchParams;
  const qualificationFilter = qualification as QualificationFilter;

  const filteredOpportunities = filterOpportunities(catalogList, {
    distance,
    qualification: qualificationFilter,
  });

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
          <section className="rounded-2xl border bg-card p-6 shadow-xs">
            <h2 className="font-semibold">Your fencing schedule</h2>
            <p className="mt-4 text-sm text-muted-foreground">Add your bouts to see when you’re free to volunteer.</p>
          </section>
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
export default async function Sample({searchParams}:{searchParams: Promise<{view?:string;nac?:string;distance?:string;qualification?:string}>}){
 if(process.env.VERCEL_ENV!=="preview") notFound();
 const params=await searchParams;
 const planned=params.view!=="new";
 return <>
   <div className="flex flex-wrap items-center justify-center gap-3 bg-navy px-4 py-2 text-xs font-medium text-white">
     Sample dashboard
     <Link className="underline underline-offset-4" href={`/?view=${planned?"new":"trip"}&nac=${encodeURIComponent(params.nac||NAC_OPTIONS[2].name)}`}>
       {planned?"View before planning a trip":"View a planned trip"}
     </Link>
   </div>

    <div className="min-h-[calc(100svh-3.5rem)] bg-slate-50 dark:bg-background">
      <div className="mx-auto flex max-w-[90rem] gap-5 px-4 py-3 sm:px-6 lg:gap-8 lg:px-8 lg:py-5">
        <AppSidebar />
        <div className="min-w-0 flex-1"><Dashboard planned={planned} searchParams={params} /></div>
      </div>
    </div>
</>
}
