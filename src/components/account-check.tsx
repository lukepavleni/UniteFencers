"use client";

import Link from "next/link";
import { type FormEvent, type ReactNode, useEffect, useState, useTransition } from "react";
import { openGoogle } from "~/app/auth/google";
import { Button } from "~/components/ui/button";
import { Label } from "~/components/ui/label";
import { Select } from "~/components/ui/select";
import { BROWSE_ONLY_COOKIE, canCreateAccount } from "~/lib/account-age";
import { withOpportunity } from "~/lib/opportunity-return";

function isBrowseOnly() {
  return document.cookie.split("; ").includes(BROWSE_ONLY_COOKIE + "=1");
}

function AccountNotice() {
  const link = "font-medium text-foreground underline underline-offset-2";
  return (
    <p className="text-center text-sm leading-6 text-muted-foreground">
      By creating an account, you agree to our{" "}
      <Link href="/terms" target="_blank" rel="noopener noreferrer" className={link}>
        Terms of Use
      </Link>
      . Read our{" "}
      <Link href="/privacy" target="_blank" rel="noopener noreferrer" className={link}>
        Privacy Policy
      </Link>
      .
    </p>
  );
}

// Google sign-in can create an account too. Ask before mounting Google's script.
export function AccountCheck({
  opportunity,
  children,
  googleOnly = false,
}: {
  opportunity?: string;
  children: ReactNode;
  googleOnly?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [group, setGroup] = useState("");
  const [step, setStep] = useState<"age" | "browse" | "ready">("age");

  useEffect(() => {
    function checkBrowser() {
      if (isBrowseOnly()) {
        setStep("browse");
      }
    }
    checkBrowser();
    window.addEventListener("pageshow", checkBrowser);
    window.addEventListener("focus", checkBrowser);
    return () => {
      window.removeEventListener("pageshow", checkBrowser);
      window.removeEventListener("focus", checkBrowser);
    };
  }, []);

  function continueToAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (group === "child" || isBrowseOnly()) {
      // Remember only that sign-up is unavailable for this browser session.
      document.cookie = BROWSE_ONLY_COOKIE + "=1; Path=/; SameSite=Lax";
      setStep("browse");
      return;
    }
    const data = new FormData(event.currentTarget);
    if (!canCreateAccount(group, data.has("permission"))) return;
    if (googleOnly && window.location.hostname.endsWith(".vercel.app")) {
      startTransition(() => openGoogle(opportunity));
      return;
    }
    setStep("ready");
  }

  if (step === "browse") {
    return (
      <div role="status" className="space-y-4 text-center text-sm leading-6">
        <p>
          Accounts are for ages 13 and up. You can still explore every listing
          with a parent or guardian. They can contact the host for you.
        </p>
        <Button asChild variant="outline">
          <Link href={withOpportunity("/explore", opportunity)}>
            Explore opportunities
          </Link>
        </Button>
      </div>
    );
  }

  if (step === "ready") {
    return (
      <>
        {!googleOnly && (
          <>
            <input form="signup" type="hidden" name="ageGroup" value={group} />
            {group === "teen" && (
              <input form="signup" type="hidden" name="permission" value="on" />
            )}
          </>
        )}
        {children}
        <AccountNotice />
      </>
    );
  }

  const check = (
    <form onSubmit={continueToAccount} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="ageGroup">What’s your age range?</Label>
        <Select
          id="ageGroup"
          required
          value={group}
          onChange={(event) => setGroup(event.target.value)}
        >
          <option value="" disabled>Choose an age range</option>
          <option value="child">Under 13</option>
          <option value="teen">13–17</option>
          <option value="adult">18 or older</option>
        </Select>
      </div>
      {group === "teen" && (
        <label className="flex items-start gap-2 text-sm leading-5">
          <input
            type="checkbox"
            name="permission"
            required
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          I have permission from my parent or guardian to use UniteFencers.
        </label>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "Opening Google…" : googleOnly ? "Continue with Google" : "Continue"}
      </Button>
      <AccountNotice />
    </form>
  );

  if (!googleOnly) return check;
  return (
    <details className="group">
      <summary className="cursor-pointer list-none rounded-md border border-input p-2 text-center text-sm font-medium hover:bg-muted group-open:mb-3">
        <span className="group-open:hidden">Sign in with Google</span>
        <span className="hidden group-open:inline">Cancel Google sign-in</span>
      </summary>
      <p className="mb-4 text-sm leading-5 text-muted-foreground">
        Google can also create a new account. We check your age before opening Google.
      </p>
      {check}
    </details>
  );
}
