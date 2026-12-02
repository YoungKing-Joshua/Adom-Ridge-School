/** "13 November 2026". Dates are ISO strings in content; formatted in UTC so they never shift a day. */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    ...opts,
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** "GH₵ 4,200" */
export function formatCedis(amount: number) {
  return `GH₵ ${amount.toLocaleString("en-GB")}`;
}
