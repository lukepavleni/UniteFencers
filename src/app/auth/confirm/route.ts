import type { EmailOtpType } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import {
  afterAuth,
  opportunityId,
  withOpportunity,
} from "~/lib/opportunity-return";
import { finishRecovery } from "~/lib/supabase/recovery";
import { redirectWithMessage } from "~/lib/redirect-with-message";
import { createClient } from "~/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const jar = await cookies();
  const google = jar.get("uf_google_pending")?.value;
  if (google && !type && (code || searchParams.has("error"))) {
    const id = opportunityId(google);
    jar.delete("uf_google_pending");
    if (code && !searchParams.has("error")) {
      const client = await createClient();
      const { data, error } = await client.auth.exchangeCodeForSession(code);
      if (!error && data.session) redirect(afterAuth(id));
    }
    redirectWithMessage(
      withOpportunity("/login", id),
      "Google sign-in wasn’t completed. Please try again in this browser.",
    );
  }
  const pending = jar.get("uf_recovery_pending")?.value;
  if (type === "recovery" || (pending && !type && (code || searchParams.has("error")))) {
    return finishRecovery(code, type === "recovery" ? token_hash : null, pending);
  }
  const id =
    opportunityId(searchParams.get("opportunity")) ??
    opportunityId(jar.get("uf_signup_opportunity")?.value);

  if ((token_hash && type) || code) {
    const supabase = await createClient();
    const { error } =
      token_hash && type
        ? await supabase.auth.verifyOtp({ type, token_hash })
        : await supabase.auth.exchangeCodeForSession(code ?? "");
    if (!error) {
      jar.set("uf_signup_opportunity", "", { path: "/auth/confirm", maxAge: 0 });
      if (id) redirect(afterAuth(id));
      const next = searchParams.get("next");
      // Keep existing local confirmation destinations on this site.
      if (next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\")) {
        const target = new URL(next, request.url);
        if (target.origin === request.nextUrl.origin && !target.pathname.startsWith("//")) {
          redirect(target.pathname + target.search);
        }
      }
      redirect("/");
    }
  }

  redirectWithMessage(withOpportunity("/login", id), "Could not verify email");
}
