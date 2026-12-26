// Plans that the providers published on 26 December 2026: [price per month, calls or credits per month].
export const READ = "2026-12-26";
export const PROVIDERS = [
  { name: "Barcodes.gg", url: "https://barcodes.gg/pricing", cur: "EUR", sites: ["stockx", "goat"], together: true, unit: 1, plans: [[19, 6000], [49, 30000], [99, 150000], [199, 500000]] },
  { name: "Packet", url: "https://pckt.sh/pricing", cur: "USD", sites: ["stockx", "goat"], unit: 1, day: 0.4, plans: [[0, 500], [39, 50000], [119, 150000], [449, 600000]] },
  { name: "Retailed.io", url: "https://www.retailed.io/datasources/pricing", cur: "USD", sites: ["stockx", "goat"], unit: 2, day: 1, plans: [[0, 250], [49, 18000], [99, 40000], [249, 110000], [499, 230000], [999, 530000]] },
  { name: "SellerComps", url: "https://sellercomps.com/pricing", cur: "USD", sites: ["stockx", "goat"], unit: 1, plans: [[0, 100], [9.99, 3000], [29.99, 15000], [59.99, 40000], [129.99, 100000], [199, 250000], [299, 500000], [399, Infinity]] },
  { name: "SoleFetch", url: "https://solefetch.com", cur: "EUR", sites: ["goat"], unit: 1, plans: [[0, 100], [19, 3000], [49, 25000], [99, 250000]] },
];
// unit: calls or credits for one check of one marketplace. day: the same for an answer from the cache, at most 24 hours old.
// checks: price checks a month (sneakers x checks for each sneaker). sites: "stockx", "goat". plan: null = larger than every plan. units: null = a site is not documented.
export function compare(checks, sites, cached = false) {
  return PROVIDERS.map((p) => {
    if (!sites.length || !sites.every((s) => p.sites.includes(s))) return { ...p, units: null, plan: null };
    const units = Math.round(checks * (cached && p.day || p.unit) * (p.together ? 1 : sites.length));
    return { ...p, units, plan: p.plans.find(([, max]) => units <= max) || null };
  });
}
