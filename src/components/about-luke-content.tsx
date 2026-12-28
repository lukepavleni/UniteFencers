import { UserRound } from "lucide-react";
import { PageHeader } from "~/components/page-header";

export function AboutLukeContent() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon={UserRound}
        title="Meet Luke"
        description="Competitive Saber Fencer & Founder of UniteFencers"
      />

      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 leading-relaxed shadow-sm sm:p-8">
        <p>
          Hi, I’m Luke Pavlenishvili. As a competitive saber fencer, I’ve spent
          years traveling across the country for national competitions. Despite
          visiting so many cities, I often found myself experiencing little
          beyond the hotel, convention center and airport.
        </p>
        <p>
          With fencing taking up much of my schedule, finding time to volunteer
          was challenging. During the April 2025 North American Cup, I spent a
          morning volunteering at a local YMCA, introducing children to the
          sport of fencing.
        </p>
        <p>
          That experience changed how I viewed tournament travel. I realized
          that the free time many of us have during competitions could become
          an opportunity to connect with the communities we visit.
        </p>
        <p>
          However, finding volunteer opportunities in unfamiliar cities that
          fit around competition schedules was often difficult and
          time-consuming.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-brand/30 bg-brand/10 p-6 shadow-sm sm:p-8">
        <p className="text-lg font-semibold">
          That’s why I created UniteFencers.
        </p>
        <p className="leading-relaxed">
          My goal is to make volunteering accessible to every traveling fencer
          and help athletes leave a positive impact wherever they compete.
        </p>
      </div>
    </div>
  );
}
