import { extractEventDateRange } from "~/lib/volunteer-opportunities";

// Both Explore and the public totals count listings, not individual shift slots.
export function publicSignupUrl(
  row: { signup_url: string | null; event_date_time: string | null },
  today: string,
) {
  const url = row.signup_url?.trim();
  if (!url || !/^https?:\/\//i.test(url) || !URL.canParse(url)) return null;
  const range = extractEventDateRange(row.event_date_time);
  return range && range.end < today ? null : url;
}
