export const BROWSE_ONLY_COOKIE = "uf_browse_only";

export function canCreateAccount(ageGroup: unknown, hasPermission: boolean) {
  return ageGroup === "adult" || (ageGroup === "teen" && hasPermission);
}
