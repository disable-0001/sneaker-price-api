# Barcode lookup for sneakers: UPC or EAN to style code and size

Send a list of barcodes from shoe boxes. This Actor returns **which product each barcode is, and which size**: name, brand, style code (SKU), colorway, release date, image and the US, UK and EU size.

Each size of a shoe has its own barcode. So one scan names the pair and its size.

The data comes from the [sneaker barcode API](https://barcodes.gg/) of barcodes.gg, with 3.23 million barcodes of sneakers and streetwear. Reactive Systems SL runs barcodes.gg and maintains this Actor. You need a barcodes.gg token.

**It does not cover food, books or electronics.** For those codes, use a general barcode database.

## What can you do with it?

- **Turn a scan list into a stock list.** Paste the codes of a scanner app and export the rows to CSV, Excel or JSON.
- **Add the style code and the size** to a supplier file that holds only EAN codes.
- **Find codes that do not match a product.** Each code without a match stays in the result with the reason.
- **Give an AI assistant a barcode lookup tool** through the Apify MCP server.

## Input

| Field | Meaning |
|---|---|
| `apiToken` | A barcodes.gg token with the `lookup-barcode` ability |
| `barcodes` | UPC, EAN or GTIN codes, 8 to 15 digits. The Actor removes spaces, hyphens and duplicates |

```json
{
  "apiToken": "YOUR_TOKEN",
  "barcodes": ["194502875980", "0195245980597"]
}
```

## Output

Real answers of 29 December 2026:

| barcode | name | styleCode | sizeUs | sizeUk | sizeEu |
|---|---|---|---|---|---|
| 194502875980 | Nike Dunk Low Retro White Black Panda | DD1391-100 | 6 | 5.5 | 38.5 |
| 0195245980597 | Nike Air Max 96 II Black White | DH4756-100 | 7.5 | 6.5 | 40.5 |
| 4006381333931 | (no match: not a shoe) | | | | |

Each row also holds `found`, `type`, `brand`, `colorway`, `category`, `releaseDate`, `retailPrice` and `image`.

## What does it cost?

The Actor has no price of its own. You pay the normal Apify platform usage. Each barcode with a match uses one call of your barcodes.gg plan. A barcode without a match uses none.
A new barcodes.gg account has 250 test calls for 7 days, without a payment method. Paid plans start at EUR 19 a month for 6,000 calls: [plans](https://barcodes.gg/pricing).

## Questions

**Is there an MCP server for barcode lookup?** Yes, two ways. Use this Actor through the Apify MCP server. Or connect the [barcodes.gg MCP server](https://github.com/disable-0001/barcodes-gg-mcp) at `https://barcodes.gg/mcp`: three tools are free without an account, with 20 lookups a day per network.

**Can I look up one barcode without a token?** Yes, by hand, on the free page [sneaker barcode lookup](https://barcodes.gg/sneaker-barcode-lookup).

**Does a match prove that a shoe is authentic?** No. A barcode names a product and a size. It says nothing about the pair in the box.

**How do I check if a barcode is valid first?** Use the free [Barcode Validator](https://apify.com/barcodesgg/barcode-validator). It needs no token.

**Can I get resale prices for the same codes?** Yes, with the [Sneaker Price API](https://apify.com/barcodesgg/sneaker-resale-price-api) Actor and the same token.

**Where is the source code?** On [GitHub](https://github.com/disable-0001/sneaker-price-api/tree/main/barcode-lookup).

Questions: mail@barcodes.gg. Brand names belong to their owners. This Actor is not connected to them.
