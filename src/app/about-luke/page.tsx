import { AboutLukeContent } from "~/components/about-luke-content";
import { AppShell } from "~/components/app-shell";

export const metadata = {
  title: "About Luke | UniteFencers",
  description: "How saber fencer Luke Pavlenishvili went from organizing volunteer events with FencersDoGood to building UniteFencers.",
};

export default function AboutLukePage() {
  return (
    <AppShell>
      <main className="py-4">
        <AboutLukeContent />
      </main>
    </AppShell>
  );
}
