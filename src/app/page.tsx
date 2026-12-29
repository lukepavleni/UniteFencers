import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarCheck, Clock, MapPin } from "lucide-react";
import { DashboardHero } from "~/components/dashboard-hero";
import { SitePhoto } from "~/components/site-photo";
import { NAC_OPTIONS } from "~/app/trips/nacs";
import { VolunteerOpportunityCard } from "~/components/volunteer-opportunity-card";
import { PageHeader } from "~/components/page-header";

export const metadata = { robots: { index: false, follow: false } };

const BENEFITS = [
  {
    icon: MapPin,
    tone: "sky",
    photo: "donations",
    title: "Opportunities near the venue",
    body: "Browse volunteer events sorted by distance from your tournament.",
  },
  {
    icon: CalendarCheck,
    tone: "emerald",
    photo: "fencing",
    title: "Fits your fencing schedule",
    body: "Add your bouts and free days so service never clashes with fencing.",
  },
  {
    icon: Clock,
    tone: "violet",
    photo: "support",
    title: "Track your service hours",
    body: "Save plans, log hours after the trip, and get them confirmed.",
  },
] as const;

const BENEFIT_STYLES = {
  sky: "bg-tone-sky/10 border-tone-sky/30 [&_span]:bg-tone-sky",
  emerald: "bg-navy/10 border-navy/30 [&_span]:bg-navy",
  violet: "bg-brand/10 border-brand/30 [&_span]:bg-brand",
} as const;


const examples = [["Donation Resource Center & Meal Prep Shift", "City Rescue Mission", "January 2027 Junior Olympics & Para NAC"], ["Day Shelter Support Shift", "Homeless Alliance", "January 2027 Junior Olympics & Para NAC"], ["Meal Delivery Shift", "Meals on Wheels Oklahoma City (Ending Hunger OKC)", "January 2027 Junior Olympics & Para NAC"], ["Food Sorting & Packing Shift", "Regional Food Bank of Oklahoma", "January 2027 Junior Olympics & Para NAC"], ["Warehouse Sorting & Packing Shift", "Freestore Foodbank", "April 2027 NAC"], ["ReStore or Home Build Volunteer Shift", "Habitat for Humanity of Greater Cincinnati", "April 2027 NAC"], ["Warehouse Supply Sorting Shift", "Matthew 25: Ministries", "April 2027 NAC"], ["Food Pantry or Thrift Store Volunteer Shift", "Society of St. Vincent de Paul, Cincinnati District Council", "April 2027 NAC"], ["Grocery Assistant", "Skyline", "January 2027 Junior Olympics & Para NAC"]];
export default async function Preview({searchParams}:{searchParams:Promise<{city?:string}>}) {
  if(process.env.VERCEL_ENV !== "preview") notFound();
  const {city}=await searchParams;
  const event = NAC_OPTIONS[city==="cincinnati"?3:2];
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
      <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
        <span className="mr-auto">Dashboard photo preview · Sample trips</span>
        {["Oklahoma City","Cincinnati"].map((name)=>
          <Link key={name} href={name==="Cincinnati"?"/?city=cincinnati":"/"} className={event.city.startsWith(name)?"rounded-lg bg-navy px-3 py-2 text-white":"rounded-lg border px-3 py-2"}>{name}</Link>)}
      </div>
      <DashboardHero nacName={event.name} city={event.city} venue={event.venue} startDate={event.startDate} endDate={event.endDate} actions={null} />

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold tracking-tight">
            What you'll get
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, tone, photo, title, body }) => (
              <div
                key={title}
                className={`flex flex-col gap-3 overflow-hidden rounded-xl border p-5 ${BENEFIT_STYLES[tone]}`}
              >
                <SitePhoto
                  photo={photo}
                  className="relative -mx-5 -mt-5 block h-32"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <span className="relative -mt-9 flex size-10 items-center justify-center rounded-xl text-white shadow-sm">
                  <Icon className="size-5" />
                </span>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>
      <h2 className="text-lg font-bold">Recommended opportunities</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {examples.filter(r=>r[2]===event.name).map(([event_name,organization,nac_event])=>
          <VolunteerOpportunityCard key={organization} opportunity={{
            id: organization, event_name, organization, nac_event, signup_url:null,
            event_date_time:null, duration:null, address:null, city_state:null,
            walk_in_or_approval_required:null, age_requirement:null, minor_policy:null,
            description:null, distance_from_venue:null, distance_miles:null
          }} />
        )}
      </ul>
      <PageHeader icon={MapPin} title="My Trips" photo="travel" description="Every fencing trip you've planned, and the volunteering saved against each one." />
      <PageHeader icon={Clock} title="Service Hours" photo="service" description="Track your volunteering activity across every trip." />
    </main>
  );
}
