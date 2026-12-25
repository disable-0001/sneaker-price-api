// Print the StockX and Alias prices of a sneaker for each size.
// Usage: BARCODES_TOKEN=... node prices.mjs DZ5485-612
const styleCode = process.argv[2] ?? 'DZ5485-612';
const query = new URLSearchParams({ sites: 'stockx,alias', currency: 'EUR', market: 'EU' });

const response = await fetch(`https://barcodes.gg/api/v2/prices/${encodeURIComponent(styleCode)}?${query}`, {
    headers: { Authorization: `Bearer ${process.env.BARCODES_TOKEN}`, Accept: 'application/json' },
});
const body = await response.json();
if (body.error !== false) throw new Error(body.message ?? `HTTP ${response.status}`);

for (const site of body.results.sites) {
    for (const size of site.sizes) {
        console.log(site.site, `EU ${size.eu}`, 'ask', size.price ?? size.ask, 'bid', size.bid, site.currency, size.as_of);
    }
}
