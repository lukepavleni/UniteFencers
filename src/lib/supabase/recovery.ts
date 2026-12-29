import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "~/env";
import { opportunityId, withOpportunity } from "~/lib/opportunity-return";

export const recoveryCookie = {
  sameSite: "lax",
  httpOnly: true,
  secure: env.NODE_ENV === "production",
} as const;

export function recoveryOrigin(origin: string | null) {
  if (!origin) return null;
  const allowed = ["https://www.unitefencers.com", "https://unitefencers.com"];
  if (env.VERCEL_URL) allowed.push("https://" + env.VERCEL_URL);
  if (env.VERCEL_BRANCH_URL) allowed.push("https://" + env.VERCEL_BRANCH_URL);
  if (env.NODE_ENV === "development") allowed.push("http://localhost:3000");
  return allowed.includes(origin) ? origin : null;
}

// Keep the temporary recovery session separate from any regular signed-in user.
export async function recoveryClient(writable = false) {
  const jar = await cookies();
  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookieOptions: { name: "uf-reset", path: "/auth" },
      cookies: {
        getAll: () => jar.getAll(),
        setAll(changes) {
          if (!writable) return;
          for (const { name, value, options } of changes) {
            const lifetime = name.includes("code-verifier") ? 3600 : 900;
            jar.set(name, value, {
              ...options,
              ...recoveryCookie,
              path: "/auth",
              maxAge: value && options.maxAge !== 0 ? lifetime : 0,
            });
          }
        },
      },
    },
  );
}

export function recoveryUrl(
  path: "/auth/forgot-password" | "/auth/reset-password" | "/login",
  opportunity: unknown,
  status: string,
) {
  const base = withOpportunity(path, opportunity);
  return base + (base.includes("?") ? "&" : "?") + "reset=" + status;
}

export async function finishRecovery(
  code: string | null,
  tokenHash: string | null,
  pending?: string,
) {
  const jar = await cookies();
  const id = opportunityId(pending);
  const client = await recoveryClient(true);
  const result = tokenHash
    ? await client.auth.verifyOtp({ type: "recovery", token_hash: tokenHash })
    : code && pending
      ? await client.auth.exchangeCodeForSession(code)
      : null;
  if (!result?.data.session || result.error) {
    redirect(recoveryUrl("/auth/forgot-password", id, "expired"));
  }
  jar.delete("uf_recovery_pending");
  redirect(withOpportunity("/auth/reset-password", id));
}
