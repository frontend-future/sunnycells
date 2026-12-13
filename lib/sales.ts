/**
 * The Friday Zoomies sale calendar: one sale per calendar month, changing on the 1st. The offer bar on
 * the plans pages names the one running now. The month is read in US Eastern time, so the banner
 * changes at midnight Eastern for everyone.
 */
export const SALES = [
  "New Year Sale",
  "Valentine’s Day Sale",
  "National Puppy Day Sale",
  "National Pet Day Sale",
  "Mother’s Day Sale",
  "Father’s Day Sale",
  "Fourth of July Sale",
  "National Dog Day Sale",
  "Labor Day Sale",
  "Halloween Sale",
  "Black Friday Sale",
  "Christmas Sale",
];

export function currentSale(now: Date = new Date()): string {
  const month = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "numeric" }).format(now));
  return SALES[month - 1];
}
