/**
 * The Friday Zoomies sale calendar. Every day of the year falls in exactly one sale, and the
 * offer bar on the plans pages names the one running today. Dates are inclusive and read in
 * US Eastern time, so the banner changes at midnight Eastern for everyone.
 */
export const SALES: { name: string; from: [number, number]; to: [number, number] }[] = [
  { name: "New Year Sale", from: [1, 1], to: [1, 31] },
  { name: "Valentine’s Day Sale", from: [2, 1], to: [2, 14] },
  { name: "National Puppy Day Sale", from: [2, 15], to: [4, 30] },
  { name: "Mother’s Day Sale", from: [5, 1], to: [5, 9] },
  { name: "Memorial Day Sale", from: [5, 10], to: [5, 31] },
  { name: "Father’s Day Sale", from: [6, 1], to: [6, 20] },
  { name: "Fourth of July Sale", from: [6, 21], to: [7, 5] },
  { name: "Summer Sale", from: [7, 6], to: [8, 15] },
  { name: "National Dog Day Sale", from: [8, 16], to: [9, 6] },
  { name: "Fall Sale", from: [9, 7], to: [10, 31] },
  { name: "Black Friday Sale", from: [11, 1], to: [12, 2] },
  { name: "Christmas Sale", from: [12, 3], to: [12, 31] },
];

export function currentSale(now: Date = new Date()): string {
  const [m, d] = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "numeric", day: "numeric" })
    .format(now)
    .split("/")
    .map(Number);
  const day = m * 100 + d;
  return SALES.find((s) => day >= s.from[0] * 100 + s.from[1] && day <= s.to[0] * 100 + s.to[1])!.name;
}
