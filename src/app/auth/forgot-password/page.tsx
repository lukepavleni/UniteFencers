import { ArrowLeft, MailCheck } from "lucide-react";
import Link from "next/link";
import { requestReset } from "~/app/auth/actions";
import { RecoverySubmit } from "~/components/recovery-form";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { opportunityId, withOpportunity } from "~/lib/opportunity-return";

export const metadata = { title: "Forgot password? | UniteFencers" };

export default async function ForgotPassword({
  searchParams,
}: {
  searchParams: Promise<{ opportunity?: string; reset?: string }>;
}) {
  const { opportunity, reset } = await searchParams;
  const id = opportunityId(opportunity);
  const error =
    reset === "expired"
      ? "This link is invalid or has expired. Request a new one and open it in this browser."
      : reset === "invalid"
        ? "Enter a valid email address."
        : reset === "unavailable"
          ? "We couldn’t send a reset link right now. Please try again later."
          : null;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-sm flex-col justify-center gap-6 px-4 py-10">
      {reset === "sent" ? (
        <div role="status" className="space-y-3 text-center">
          <MailCheck className="mx-auto size-9 text-primary" aria-hidden />
          <h1 className="text-2xl font-bold tracking-tight">Check your email</h1>
          <p className="text-sm leading-6 text-muted-foreground">
            If there’s an account for that email, look for a password reset
            link. Open the newest link in this browser on this device.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Nothing yet? Check your spam folder or wait a few minutes and{" "}
            <Link className="font-medium text-foreground underline underline-offset-4"
              href={withOpportunity("/auth/forgot-password", id)}>
              try again
            </Link>.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-bold tracking-tight">Forgot password?</h1>
            <p className="text-sm leading-6 text-muted-foreground">
              Enter the email you use for UniteFencers and we’ll send you a link to reset your password.
            </p>
          </div>
          <form action={requestReset} className="flex flex-col gap-4">
            {id && <input type="hidden" name="opportunity" value={id} />}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <RecoverySubmit />
          </form>
          <p className="text-center text-sm leading-6 text-muted-foreground">
            Usually sign in with Google? Go back and choose Sign in with Google.
          </p>
        </>
      )}
      <Link href={withOpportunity("/login", id)}
        className="inline-flex items-center justify-center gap-1 text-sm font-medium hover:underline">
        <ArrowLeft size={15} aria-hidden /> Back to sign in
      </Link>
    </main>
  );
}
