import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { withOpportunity } from "~/lib/opportunity-return";
import { createClient } from "~/lib/supabase/server";

export async function AuthIntro({
  id,
  signup = false,
}: {
  id?: string;
  signup?: boolean;
}) {
  let title = signup ? "Sign up" : "Sign in";
  let message = signup
    ? "Create an account to get started."
    : "Welcome back. Enter your details to continue.";

  if (id) {
    const client = await createClient();
    const { data } = await client
      .from("volunteer_opportunities")
      .select("event_name, organization")
      .eq("id", id)
      .maybeSingle();
    title = signup ? "Create your free account" : "Welcome back";
    message = data
      ? `We’ll take you back to ${data.event_name} with ${data.organization} to finish signing up.`
      : "We’ll take you back to your volunteer opportunity.";
  }

  return (
    <div className="flex flex-col gap-2 text-center">
      {id && (
        <Link
          href={withOpportunity("/explore", id)}
          className="mb-3 inline-flex items-center justify-center gap-1 text-sm font-medium hover:underline"
        >
          <ArrowLeft size={15} /> Back to opportunity
        </Link>
      )}
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
