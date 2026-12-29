import Link from "next/link";
import { AccountCheck } from "~/components/account-check";
import { AuthIntro } from "~/components/auth-intro";
import { GoogleSignInButton } from "~/components/google-sign-in-button";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { PasswordInput } from "~/components/ui/password-input";
import { Separator } from "~/components/ui/separator";
import { opportunityId, withOpportunity } from "~/lib/opportunity-return";
import { login } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; opportunity?: string; reset?: string }>;
}) {
  const { message, opportunity, reset } = await searchParams;
  const id = opportunityId(opportunity);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-sm flex-col justify-center gap-5 px-4 py-10">
      <AuthIntro id={id} />

      {reset === "done" && (
        <p role="status" className="rounded-lg bg-muted p-3 text-sm">
          Password updated. Sign in with your new password.
        </p>
      )}

      {message && <p role="alert" className="text-sm text-destructive">{message}</p>}

      <AccountCheck opportunity={id} googleOnly>
        <GoogleSignInButton opportunity={id} />
      </AccountCheck>

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">or</span>
        <Separator className="flex-1" />
      </div>

      <form action={login} className="flex flex-col gap-4">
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
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="password">Password</Label>
            <Link
              href={withOpportunity("/auth/forgot-password", id)}
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="rememberMe" name="rememberMe" defaultChecked />
          <Label htmlFor="rememberMe" className="font-normal">
            Remember me
          </Label>
        </div>
        <Button type="submit">Sign in</Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={withOpportunity("/signup", id)}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </main>
  );
}
