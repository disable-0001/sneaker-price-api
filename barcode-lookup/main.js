import { Actor } from 'apify';
import { chunks, clean, lookup } from './lookup.mjs';

await Actor.init();
const { apiToken, barcodes = [] } = (await Actor.getInput()) ?? {};

if (!apiToken) {
    // Apify test runs have no token. Say so instead of a failed run.
    await Actor.pushData({ notice: 'Set apiToken. Get a token at https://barcodes.gg/pricing (test: 250 calls in 7 days, no payment method).' });
    await Actor.exit('No API token.');
}

const list = clean(barcodes);
let found = 0;
for (const part of chunks(list)) {
    try {
        const rows = await lookup(part, apiToken);
        await Actor.pushData(rows);
        found += rows.filter((r) => r.found).length;
    } catch (error) {
        await Actor.fail(`${found} barcodes found before the API refused a request. ${error.message}`);
    }
}
await Actor.exit(`${found} of ${list.length} barcodes found.`);
