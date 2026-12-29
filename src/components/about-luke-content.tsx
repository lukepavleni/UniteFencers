import { ArrowRight, UserRound } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "~/components/page-header";

export function AboutLukeContent() {
  return (
    <article className="flex flex-col gap-6">
      <PageHeader
        icon={UserRound}
        title="About Luke"
        description="Luke Pavlenishvili · Saber fencer and founder of UniteFencers"
      />

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mx-auto max-w-2xl space-y-5 leading-7">
          <h2 className="text-2xl font-bold tracking-tight">
            A morning away from the strip
          </h2>
          <p>
            I’m Luke Pavlenishvili. I fence saber, and for years I could tell
            you how I fenced in a city but almost nothing about the city
            itself. Most trips took me from the airport to the hotel to the
            convention center and back.
          </p>
          <p>
            At the April 2025 North American Cup, I spent a free morning at
            a local YMCA introducing kids to fencing. For once, I had a story
            to tell about a tournament weekend that had nothing to do with
            where I finished.
          </p>
          <h2 className="pt-2 text-xl font-bold tracking-tight">
            From spreadsheets to GivePulse
          </h2>
          <p>
            I spent two years with FencersDoGood. As Technology Head, I moved
            our volunteer coordination from spreadsheets to GivePulse.
            I helped run 26 events there. I learned that even when people
            want to volunteer, they still need clear answers to a few basic
            questions.
          </p>
          <p>
            On tournament trips, I had those same questions. Who needs help
            near the venue? Am I old enough to volunteer there? Can I finish
            a shift and still make it back in time to fence?
          </p>
          <h2 className="pt-2 text-xl font-bold tracking-tight">
            Why I built UniteFencers
          </h2>
          <p>
            I wanted to be able to pick my tournament before I packed my bag
            and see where I could help. I built UniteFencers so other fencers
            and their families could do that too.
          </p>
          <Link href="/explore" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Find a place to volunteer <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
