import { AppShell } from "~/components/app-shell";
import { OurMissionContent } from "~/components/our-mission-content";

export const metadata = {
  title: "Our Mission | UniteFencers",
  description: "Find local volunteer opportunities near fencing tournaments that fit your competition schedule.",
};

export default function MissionPage() {
  return (
    <AppShell>
      <main className="py-4">
        <OurMissionContent />
      </main>
    </AppShell>
  );
}
