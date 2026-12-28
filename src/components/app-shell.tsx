import { AppSidebar } from "~/components/app-sidebar";
import { PublicNav } from "~/components/public-nav";
import { getCurrentUser } from "~/lib/auth";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-stretch gap-5 px-4 py-5 md:flex-row md:items-start md:gap-8 md:py-12">
        <PublicNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-[90rem] gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <AppSidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
