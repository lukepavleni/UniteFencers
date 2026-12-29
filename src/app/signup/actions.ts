"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "~/env";
import { BROWSE_ONLY_COOKIE, canCreateAccount } from "~/lib/account-age";
import {
  afterAuth,
  opportunityId,
  withOpportunity,
} from "~/lib/opportunity-return";
import { redirectWithMessage } from "~/lib/redirect-with-message";
import { createClient } from "~/lib/supabase/server";

export async function signup(formData: FormData) {
  const id = opportunityId(formData.get("opportunity"));
  const jar = await cookies();
  if (
    jar.get(BROWSE_ONLY_COOKIE)?.value === "1" ||
    !canCreateAccount(formData.get("ageGroup"), formData.get("permission") === "on")
  ) {
    redirectWithMessage(
      withOpportunity("/signup", id),
      "Please check the account age and permission requirements.",
    );
  }

  // A new email sign-up supersedes any outstanding same-browser recovery.
  if (jar.get("uf_recovery_pending")?.value) jar.delete("uf_recovery_pending");
  if (jar.get("uf_google_pending")?.value) jar.delete("uf_google_pending");
  const supabase = await createClient();
  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin") ?? requestHeaders.get("referer");

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: origin
        ? new URL(withOpportunity("/auth/confirm", id), origin).href
        : undefined,
    },
  });

  if (error) {
    redirectWithMessage(withOpportunity("/signup", id), error.message);
  }

  if (data.session) {
    revalidatePath("/", "layout");
    redirect(afterAuth(id));
  }

  // Some email templates send a fixed confirmation URL without a query.
  jar.set("uf_signup_opportunity", id ?? "", {
    path: "/auth/confirm",
    maxAge: id ? 3600 : 0,
    sameSite: "lax",
    httpOnly: true,
    secure: env.NODE_ENV === "production",
  });
  redirectWithMessage(
    withOpportunity("/signup", id),
    "Check your email to confirm your account.",
  );
}
