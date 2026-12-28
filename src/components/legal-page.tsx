import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "~/components/page-header";

export function SupportEmail() {
  return (
    <a
      href="mailto:unitefencers@gmail.com"
      className="font-medium text-foreground underline underline-offset-4"
    >
      unitefencers@gmail.com
    </a>
  );
}

export function LegalPage({
  title,
  icon,
  children,
}: {
  title: "Privacy Policy" | "Terms of Use";
  icon: LucideIcon;
  children: ReactNode;
}) {
  const privacy = title === "Privacy Policy";
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader
        icon={icon}
        title={title}
        description="Last updated December 28, 2026"
      />
      <article className="mt-8 space-y-8 leading-7 text-muted-foreground [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_p+p]:mt-3">
        <section className="rounded-xl border border-border bg-muted/40 p-5">
          <h2>Who can use UniteFencers?</h2>
          <p>
            Anyone can browse tournaments and volunteer opportunities. You must
            be <strong className="text-foreground">at least 13</strong> to
            create an account. If you’re 13–17, review these pages with a
            parent or guardian and get their permission first.
          </p>
          <p>
            If you’re under 13, explore listings with an adult. A parent or
            guardian can use their own account and contact the host directly.
            Please don’t enter personal details about a child under 13.
          </p>
        </section>
        {children}
      </article>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm font-medium">
        <Link className="underline underline-offset-4" href={privacy ? "/terms" : "/privacy"}>
          {privacy ? "Terms of Use" : "Privacy Policy"}
        </Link>
        <Link className="hover:underline" href="/explore">
          Explore opportunities <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
