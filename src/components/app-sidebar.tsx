"use client";

import { Clock, Compass, Heart, Home, MapPin, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SitePhoto } from "~/components/site-photo";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/trips", label: "My Trips", icon: MapPin },
  { href: "/service-hours", label: "Service Hours", icon: Clock },
  { href: "/mission", label: "Our Mission", icon: Heart },
  { href: "/about-luke", label: "About Luke", icon: User },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-44 shrink-0 flex-col gap-1.5 self-start py-4 md:flex lg:w-52">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Button
            key={item.href}
            asChild
            variant="ghost"
            className={cn(
              "h-11 justify-start gap-3 rounded-xl px-4",
              isActive && "bg-navy font-semibold text-white hover:bg-navy/90 hover:text-white",
            )}
          >
            <Link href={item.href} aria-current={isActive ? "page" : undefined}>
              <item.icon className="size-4" />
              {item.label}
            </Link>
          </Button>
        );
      })}
      {(pathname === "/" || pathname === "/trips" || pathname === "/explore") && (
        <div aria-hidden className="pointer-events-none relative mt-6 h-72 overflow-hidden [mask-image:radial-gradient(ellipse_closest-side,black_38%,transparent_100%)]">
          <SitePhoto
            photo="fencing"
            sizes="320px"
            className="absolute -inset-x-12 inset-y-0 opacity-45 mix-blend-multiply grayscale dark:mix-blend-screen dark:opacity-25"
          />
        </div>
      )}
    </aside>
  );
}
