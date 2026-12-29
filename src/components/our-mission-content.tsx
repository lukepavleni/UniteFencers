import { ArrowRight, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { SitePhoto } from "~/components/site-photo";
import { ListingSummary } from "~/components/listing-summary";
import { PageHeader } from "~/components/page-header";

export function OurMissionContent() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon={HeartHandshake}
        title="Our Mission"
        description="Helping fencers volunteer in the cities where they compete"
      />
      <section className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:flex-row">
        <SitePhoto
          photo="fencing"
          sizes="(min-width: 1024px) 440px, 100vw"
          className="relative block h-52 shrink-0 sm:h-64 lg:h-auto lg:w-[38%]"
        />
        <div className="space-y-4 p-6 leading-7 sm:p-8">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            What can I do on the day I’m not fencing?
          </h2>
          <p className="max-w-prose">
            I built UniteFencers to help fencers and families find local
            organizations that need volunteers near a tournament venue. A free
            morning on a North American Cup (NAC) weekend might be enough to
            pack groceries at a food bank or sort donations at a shelter.
          </p>
          <p className="max-w-prose">
            Choose your tournament to compare listings. Look for a time that
            fits your travel plans, check whether you need an adult with you
            and confirm the shift directly with the organization.
          </p>
          <Link href="/about-luke" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Read my story <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>
      <ListingSummary />
    </div>
  );
}
