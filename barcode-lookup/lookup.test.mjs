import assert from 'node:assert/strict';
import { chunks, clean, row } from './lookup.mjs';

assert.deepEqual(clean([' 0194502875980 ', '0194502875980', '1-94502 87598 0', '', 195245980597]), ['0194502875980', '194502875980', '195245980597']);
assert.deepEqual(chunks(Array(201).fill(1)).map((c) => c.length), [100, 100, 1]);
assert.deepEqual(chunks([]), []);
assert.deepEqual(row({ query: '1', found: false, error: 'x' }), { barcode: '1', found: false, reason: 'x' });
assert.equal(row({ query: '2', found: true, product: { product_name: 'A' }, barcode: null }).sizeEu, null);

// With a token, also ask the live API.
if (process.env.BARCODES_TOKEN) {
    const { lookup } = await import('./lookup.mjs');
    console.log(await lookup(clean(process.argv.slice(2)), process.env.BARCODES_TOKEN));
}
console.log('ok');
