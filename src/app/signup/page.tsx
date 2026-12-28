import Link from "next/link";
import { AccountCheck } from "~/components/account-check";
import { AuthIntro } from "~/components/auth-intro";
import { GoogleSignInButton } from "~/components/google-sign-in-button";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { PasswordInput } from "~/components/ui/password-input";
import { Separator } from "~/components/ui/separator";
import { opportunityId, withOpportunity } from "~/lib/opportunity-return";
import { signup } from "./actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; opportunity?: string }>;
}) {
  const { message, opportunity } = await searchParams;
  const id = opportunityId(opportunity);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-sm flex-col justify-center gap-5 px-4 py-10">
      <AuthIntro id={id} signup />

      {message && (
        <p role="status" className="rounded-md border border-border bg-muted p-3 text-sm text-muted-foreground">
          {message}
        </p>
      )}

      <AccountCheck opportunity={id}>
        <GoogleSignInButton opportunity={id} text="signup_with" />

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>

        <form id="signup" action={signup} className="flex flex-col gap-4">
          {id && <input type="hidden" name="opportunity" value={id} />}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="new-password"
              minLength={6}
              required
            />
          </div>
          <Button type="submit">Sign up</Button>
        </form>
      </AccountCheck>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={withOpportunity("/login", id)}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </main>
  );
}
