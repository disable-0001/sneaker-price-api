// Barcode to product and size, through POST https://barcodes.gg/api/v2/barcode/lookup/bulk (100 barcodes per request).
const URL_BULK = 'https://barcodes.gg/api/v2/barcode/lookup/bulk';

// Trims, removes spaces and hyphens, drops empty lines and duplicates. Keeps leading zeros.
export const clean = (list) => [...new Set(list.map((b) => String(b).replace(/[\s-]/g, '')).filter(Boolean))];

export const chunks = (list, size = 100) =>
    Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));

// One row per barcode. A barcode without a match stays in the list with the reason.
export function row({ query, found, error, product: p, barcode: b }) {
    if (!found) return { barcode: query, found: false, reason: error ?? 'Barcode could not be found.' };
    return {
        barcode: query, found: true, type: b?.barcode_type ?? null, name: p.product_name, brand: p.product_brand,
        styleCode: p.product_style_code, colorway: p.product_colorway || null, category: p.product_category || null,
        sizeUs: b?.product_size?.us ?? null, sizeUk: b?.product_size?.uk ?? null, sizeEu: b?.product_size?.eu ?? null,
        releaseDate: p.product_release_date || null, retailPrice: p.product_retail_price || null, image: p.product_image || null,
    };
}

export async function lookup(barcodes, token, tries = 4) {
    for (let attempt = 1; ; attempt++) {
        const res = await fetch(URL_BULK, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ barcodes }),
        });
        const body = await res.json().catch(() => ({}));
        if (res.ok && !body.error) return body.results.map(row);
        const wait = Number(res.headers.get('retry-after') ?? 5);
        // A long wait is the limit of the account. Do not sleep that long.
        if (![429, 503].includes(res.status) || wait > 120 || attempt === tries) {
            throw Object.assign(new Error(`HTTP ${res.status}: ${JSON.stringify(body.message ?? '')}`), { status: res.status });
        }
        await new Promise((done) => setTimeout(done, wait * 1000));
    }
}
