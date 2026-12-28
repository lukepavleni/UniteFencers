import Link from "next/link";
import { SupportEmail } from "~/components/legal-page";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-8">
      <div className="mx-auto flex max-w-[90rem] flex-col items-center justify-between gap-3 text-center text-sm text-muted-foreground md:flex-row md:flex-wrap">
        <p>© 2026 UniteFencers</p>
        <nav aria-label="Legal" className="flex gap-5">
          <Link href="/privacy" className="py-1 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="py-1 hover:underline">
            Terms of Use
          </Link>
        </nav>
        <p>Need help? Email <SupportEmail /></p>
      </div>
    </footer>
  );
}
