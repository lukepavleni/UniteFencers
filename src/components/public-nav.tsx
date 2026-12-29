"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "~/components/ui/button";
import { withOpportunity } from "~/lib/opportunity-return";
import { cn } from "~/lib/utils";

const pages = [
  ["/", "Home"],
  ["/explore", "Explore"],
  ["/mission", "Our Mission"],
  ["/about-luke", "About Luke"],
] as const;

export function PublicNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Explore UniteFencers"
      className="flex w-full shrink-0 items-stretch justify-between gap-1 md:w-52 md:flex-col"
    >
      {pages.map(([href, title]) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={cn(
            "flex min-h-10 items-center justify-center rounded-md px-1.5 text-xs font-medium whitespace-nowrap text-foreground/75 hover:bg-muted hover:text-foreground sm:px-3 sm:text-sm md:justify-start",
            pathname === href && "bg-brand/10 font-semibold text-brand",
          )}
        >
          {title}
          {href === "/explore" && (
            <span className="hidden md:inline">&nbsp;Opportunities</span>
          )}
        </Link>
      ))}
    </nav>
  );
}


// The header is shared across routes. Read the current choice on navigation.
export function GuestAccountLinks() {
  const id = useSearchParams().get("opportunity");
  return (
    <div className="flex shrink-0 items-center sm:gap-2">
      <Button asChild variant="ghost" size="sm">
        <Link href={withOpportunity("/login", id)}>Sign In</Link>
      </Button>
      <Button asChild size="sm">
        <Link href={withOpportunity("/signup", id)}>Sign Up</Link>
      </Button>
    </div>
  );
}
