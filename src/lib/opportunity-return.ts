// Carry only an opportunity ID through auth. Never redirect to a URL from a form.
export function opportunityId(value: unknown): string | undefined {
  if (
    typeof value === "string" &&
    /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value)
  ) {
    return value.toLowerCase();
  }
}

export function withOpportunity(
  path: "/explore" | "/login" | "/signup" | "/auth/confirm" | "/onboarding"
    | "/auth/forgot-password" | "/auth/reset-password",
  value: unknown,
) {
  const id = opportunityId(value);
  return id ? `${path}?opportunity=${id}` : path;
}

export function afterAuth(value: unknown) {
  return opportunityId(value) ? withOpportunity("/explore", value) : "/";
}
