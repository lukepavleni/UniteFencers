"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { opportunityId } from "~/lib/opportunity-return";
import {
  recoveryClient,
  recoveryCookie,
  recoveryOrigin,
  recoveryUrl,
} from "~/lib/supabase/recovery";

export async function requestReset(form: FormData) {
  const id = opportunityId(form.get("opportunity"));
  const retry = (status: string) => recoveryUrl("/auth/forgot-password", id, status);
  const email = z.string().trim().email().safeParse(form.get("email"));
  if (!email.success) redirect(retry("invalid"));
  const origin = recoveryOrigin((await headers()).get("origin"));
  if (!origin) redirect(retry("unavailable"));

  const jar = await cookies();
  const client = await recoveryClient(true);
  const { error } = await client.auth.resetPasswordForEmail(email.data, {
    redirectTo: origin + "/auth/confirm",
  });
  if (error && (!error.status || error.status >= 500)) {
    redirect(retry("unavailable"));
  }
  // Keep the response identical for unknown, existing and throttled emails.
  if (jar.get("uf_google_pending")?.value) jar.delete("uf_google_pending");
  jar.set("uf_recovery_pending", id ?? "pending", {
    ...recoveryCookie,
    path: "/",
    maxAge: 3600,
  });
  redirect(retry("sent"));
}

export async function resetPassword(form: FormData) {
  const id = opportunityId(form.get("opportunity"));
  const retry = (status: string) => recoveryUrl("/auth/reset-password", id, status);
  const expired = recoveryUrl("/auth/forgot-password", id, "expired");
  const password = form.get("password");
  if (typeof password !== "string" || password.length < 6) redirect(retry("short"));
  if (password !== form.get("confirmPassword")) redirect(retry("mismatch"));

  const client = await recoveryClient(true);
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) redirect(expired);
  const result = await client.auth.updateUser({ password });
  if (result.error) {
    if (result.error.status === 401 || result.error.status === 403) redirect(expired);
    redirect(retry("rejected"));
  }
  await client.auth.signOut({ scope: "local" });
  redirect(recoveryUrl("/login", id, "done"));
}
