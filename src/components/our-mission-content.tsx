import { Handshake, Heart, HeartHandshake, Users } from "lucide-react";
import { PageHeader } from "~/components/page-header";

const PILLARS = [
  {
    icon: Users,
    title: "Connect",
    body: "Discover local organizations near your tournament.",
    style: "border-tone-sky/30 bg-tone-sky/10",
    chip: "bg-tone-sky",
  },
  {
    icon: Handshake,
    title: "Contribute",
    body: "Turn downtime into meaningful community service.",
    style: "border-tone-emerald/30 bg-tone-emerald/10",
    chip: "bg-tone-emerald",
  },
  {
    icon: Heart,
    title: "Give Back",
    body: "Support the communities that welcome us.",
    style: "border-brand/30 bg-brand/10",
    chip: "bg-brand",
  },
];

export function OurMissionContent() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon={HeartHandshake}
        title="Our Mission"
        description="Connecting Fencers With the Communities They Visit"
      />

      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 leading-relaxed shadow-sm sm:p-8">
        <p>
          Every year, thousands of fencers travel across the country to compete
          in national tournaments. Between competition days, many athletes have
          free time that could be spent supporting local communities.
        </p>
        <p>
          UniteFencers makes it easier for athletes to discover volunteer
          opportunities near their tournament venues, connect with local
          nonprofit organizations and find opportunities that fit their
          competition schedules.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className={`flex flex-col gap-3 rounded-xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${pillar.style}`}
          >
            <span
              className={`flex size-11 items-center justify-center rounded-xl text-white shadow-sm ${pillar.chip}`}
            >
              <pillar.icon className="size-5" />
            </span>
            <p className="text-lg font-semibold">{pillar.title}</p>
            <p className="text-sm text-muted-foreground">{pillar.body}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-tone-violet/30 bg-tone-violet/10 p-6 shadow-sm sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl">
          <span className="h-6 w-1.5 rounded-full bg-tone-violet" />
          Why It Matters
        </h2>
        <p className="leading-relaxed">
          Fencing brings athletes to cities they might otherwise never visit.
          Each trip presents an opportunity to meet new people, support local
          causes and build connections beyond the fencing community.
        </p>
        <p className="font-semibold">
          We want to make giving back a natural part of every fencing trip.
        </p>
      </div>
    </div>
  );
}
