"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "~/env";
import { BROWSE_ONLY_COOKIE } from "~/lib/account-age";
import { opportunityId, withOpportunity } from "~/lib/opportunity-return";
import { redirectWithMessage } from "~/lib/redirect-with-message";
import { recoveryOrigin } from "~/lib/supabase/recovery";
import { createClient } from "~/lib/supabase/server";

// Use the hosted Google flow on temporary domains that cannot embed Google's widget.
export async function openGoogle(opportunity?: string) {
  const id = opportunityId(opportunity);
  const retry = withOpportunity("/login", id);
  const origin = recoveryOrigin((await headers()).get("origin"));
  const jar = await cookies();
  if (jar.get(BROWSE_ONLY_COOKIE)?.value === "1") {
    redirect(withOpportunity("/explore", id));
  }
  if (!origin) {
    redirectWithMessage(retry, "Please open UniteFencers in a full browser to sign in.");
  }

  const client = await createClient();
  const { data, error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: origin + "/auth/confirm",
      skipBrowserRedirect: true,
      queryParams: { prompt: "select_account" },
    },
  });
  if (error || !data.url) {
    redirectWithMessage(retry, "Google sign-in couldn’t start. Please try again.");
  }

  // Recovery uses a different session. Only the latest flow owns this callback.
  if (jar.get("uf_recovery_pending")?.value) jar.delete("uf_recovery_pending");
  jar.set("uf_google_pending", id ?? "pending", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  redirect(data.url);
}
