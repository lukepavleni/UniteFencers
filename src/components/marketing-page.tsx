import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Heart,
  MapPin,
  Search,
} from "lucide-react";
import Link from "next/link";
import { Button } from "~/components/ui/button";

const steps = [
  {
    icon: MapPin,
    title: "Find your tournament",
    description: "See what's nearby.",
    card: "border-tone-sky/30 bg-tone-sky/10",
    chip: "bg-tone-sky",
  },
  {
    icon: Search,
    title: "Browse opportunities",
    description: "Pick a time that fits your schedule.",
    card: "border-navy/30 bg-navy/10",
    chip: "bg-navy",
  },
  {
    icon: Heart,
    title: "Sign up and help out",
    description: "Register with the local organization.",
    card: "border-brand/30 bg-brand/10",
    chip: "bg-brand",
  },
];

const highlights = [
  {
    icon: MapPin,
    label: "Opportunities near NACs",
    style: "border-tone-sky/30 bg-tone-sky/10 text-tone-sky",
  },
  {
    icon: CalendarCheck,
    label: "Fits around your bouts",
    style: "border-navy/30 bg-navy/10 text-navy",
  },
  {
    icon: Clock,
    label: "Track your service hours",
    style: "border-brand/30 bg-brand/10 text-brand",
  },
];

export function MarketingPage() {
  return (
    <main className="flex flex-col">
      <section className="relative overflow-hidden rounded-2xl bg-navy shadow-lg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero-food-service.webp)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-navy/90 via-navy/70 to-navy/40"
        />
        <div className="relative flex max-w-2xl flex-col items-center gap-4 px-6 py-8 text-center text-navy-foreground sm:items-start sm:px-10 sm:py-12 sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Turn Downtime Into{" "}
            <span className="text-tone-amber">Impact.</span>
          </h1>
          <p className="text-lg text-white/85">
            Volunteer near your next fencing tournament.
          </p>
          <Button
            size="lg"
            asChild
            className="h-12 max-w-full gap-2 bg-brand px-4 text-sm sm:px-8 sm:text-base font-bold text-brand-foreground shadow-lg shadow-brand/30 transition-transform hover:scale-105 hover:bg-brand/90"
          >
            <Link href="/explore">
              Explore Opportunities
              <ArrowRight className="size-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 py-6 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${item.style}`}
          >
            <item.icon className="size-5 shrink-0" />
            {item.label}
          </div>
        ))}
      </section>

      <section className="pt-10 pb-10 sm:pt-12 sm:pb-12">
        <div className="flex flex-col gap-6">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="h-6 w-1.5 rounded-full bg-brand" />
            How It Works
          </h2>

          <div className="grid w-full gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`flex flex-col gap-3 rounded-xl border p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${step.card}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex size-12 items-center justify-center rounded-xl text-white shadow-sm ${step.chip}`}
                  >
                    <step.icon className="size-6" />
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-navy via-navy to-brand px-6 py-14 text-navy-foreground shadow-lg sm:px-8 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 left-1/3 size-56 rounded-full bg-tone-amber/20 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Where are you competing next?
          </h2>
          <Button
            size="lg"
            asChild
            className="h-12 max-w-full gap-2 bg-brand px-4 text-sm sm:px-8 sm:text-base font-bold text-brand-foreground shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:bg-brand/90"
          >
            <Link href="/explore">
              Explore Opportunities
              <ArrowRight className="size-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
