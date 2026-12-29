import { CalendarCheck, Clock, Hourglass, MapPin } from "lucide-react";
import type { TripStats } from "~/lib/trip-stats";

export function StatCardRow({ stats }: { stats: TripStats }) {
  const items = [
    { label: "Nearby opportunities", value: stats.nearbyOpportunities, icon: MapPin },
    { label: "Fit your free day", value: stats.fitsFreeDay, icon: CalendarCheck },
    { label: "Logged hours", value: stats.loggedHours, icon: Clock },
    { label: "Pending confirmations", value: stats.pendingConfirmations, icon: Hourglass },
  ];

  return (
    <dl className="grid grid-cols-2 gap-y-5 rounded-2xl border bg-card py-5 shadow-xs lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-1 px-4 even:border-l lg:not-first:border-l xl:px-6">
          <dt className="text-xs font-medium text-foreground/70 sm:text-sm">{label}</dt>
          <dd className="flex items-center gap-2 text-2xl font-bold tracking-tight tabular-nums">
            <Icon aria-hidden className="size-4 text-brand" />
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
