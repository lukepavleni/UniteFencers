"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "~/lib/auth";
import { afterAuth, withOpportunity } from "~/lib/opportunity-return";
import { parseProfileInput, validateProfileInput } from "~/lib/profile";
import { redirectWithMessage } from "~/lib/redirect-with-message";
import { createClient } from "~/lib/supabase/server";

export async function completeOnboarding(
  opportunity: string | undefined,
  formData: FormData,
) {
  const retry = withOpportunity("/onboarding", opportunity);
  const user = await requireUser();

  const input = parseProfileInput(formData);
  const validationError = validateProfileInput(input);
  if (validationError) {
    redirectWithMessage(retry, validationError);
  }

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      name: input.name,
      role: input.role,
      date_of_birth: input.role === "minor" ? input.dateOfBirth : null,
    },
    { onConflict: "id" },
  );

  if (error) {
    redirectWithMessage(retry, error.message);
  }

  const { error: updateUserError } = await supabase.auth.updateUser({
    data: { onboarding_complete: true },
  });

  if (updateUserError) {
    redirectWithMessage(retry, updateUserError.message);
  }

  revalidatePath("/", "layout");
  redirect(afterAuth(opportunity));
}
