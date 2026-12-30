import { notFound } from "next/navigation";
import { SidebarPhotoPrint, sections } from "~/components/sidebar-art";

export const metadata = {
  title: "Sidebar preview | UniteFencers",
  robots: { index: false, follow: false },
};

export default function SidebarReview() {
  if (process.env.VERCEL_ENV !== "preview") notFound();
  const names = ["Home", "Explore", "My Trips", "Service Hours", "Our Mission", "About Luke"];
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-navy">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Design preview</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Signed-in sidebar</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
          Each photo sits below the menu on its page. On longer pages, a second photo appears as you scroll.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3">
          {sections.map(({ path, first }, i) => (
            <section key={path} className="border-t border-slate-200 pt-4 text-center">
              <h2 className="font-semibold">{names[i]}</h2>
              <div className="mx-auto max-w-52">
                <SidebarPhotoPrint photo={first} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
