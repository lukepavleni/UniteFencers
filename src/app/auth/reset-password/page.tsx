import { redirect } from "next/navigation";
import { resetPassword } from "~/app/auth/actions";
import { RecoverySubmit } from "~/components/recovery-form";
import { Label } from "~/components/ui/label";
import { PasswordInput } from "~/components/ui/password-input";
import { opportunityId } from "~/lib/opportunity-return";
import { recoveryClient, recoveryUrl } from "~/lib/supabase/recovery";

export const metadata = { title: "Reset password | UniteFencers" };

export default async function ResetPassword({
  searchParams,
}: {
  searchParams: Promise<{ opportunity?: string; reset?: string }>;
}) {
  const { opportunity, reset } = await searchParams;
  const id = opportunityId(opportunity);
  const client = await recoveryClient();
  const { data, error } = await client.auth.getUser();
  if (!data.user || error) {
    redirect(recoveryUrl("/auth/forgot-password", id, "expired"));
  }
  const message =
    reset === "short"
      ? "Use at least 6 characters."
      : reset === "mismatch"
        ? "The passwords don’t match. Please enter them again."
        : reset === "rejected"
          ? "We couldn’t update your password. Try a stronger password that you haven’t used before."
          : null;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-sm flex-col justify-center gap-6 px-4 py-10">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Choose a new password</h1>
        <p className="text-sm text-muted-foreground">
          Use at least 6 characters and choose a password you don’t use elsewhere.
        </p>
      </div>
      <form action={resetPassword} className="flex flex-col gap-4">
        {id && <input type="hidden" name="opportunity" value={id} />}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">New password</Label>
          <PasswordInput id="password" name="password" autoComplete="new-password" minLength={6} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirmPassword">Confirm new password</Label>
          <PasswordInput id="confirmPassword" name="confirmPassword" autoComplete="new-password" minLength={6} required />
        </div>
        {message && <p role="alert" className="text-sm text-destructive">{message}</p>}
        <RecoverySubmit update />
      </form>
    </main>
  );
}
