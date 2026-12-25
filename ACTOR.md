# Sneaker Resale Price API: StockX and Alias (GOAT) prices per size

This Actor returns the resale prices of a sneaker for each size: the lowest ask, the highest bid and the sales on StockX, and the ask, the bid and the last sale on Alias (GOAT).
Send a style code such as `DD1391-100`, or the UPC, EAN or GTIN barcode from the shoe box. You do not need a StockX seller account.

The data comes from the [barcodes.gg sneaker price API](https://barcodes.gg/sneaker-price-api). Reactive Systems SL runs barcodes.gg and maintains this Actor.

## What can you do with it?

- Get the StockX price of a sneaker by SKU (style code) for every US, UK and EU size.
- Get the price of one size: send the barcode of that size. The answer holds only that size.
- Compare the StockX price with the Alias (GOAT) price for the same shoe and the same size.
- Send a list of style codes and export one table to CSV, Excel or JSON.
- Run the Actor on a schedule and keep a price record for your own stock.

## Input

| Field | Meaning |
|---|---|
| `apiToken` | A barcodes.gg token with the `prices` ability. |
| `styleCodes` | Style codes, for example `DD1391-100`. |
| `barcodes` | The UPC, EAN or GTIN of one size. |
| `sites` | `all`, `stockx` or `alias`. |
| `currency` | Currency of the StockX prices, EUR by default. Alias prices are in USD. |

```json
{
  "apiToken": "YOUR_TOKEN",
  "styleCodes": ["DZ5485-612"],
  "sites": "all",
  "currency": "EUR"
}
```

## Output

The dataset holds one row for each size and each marketplace. `asOf` is the time of each price. Sales are the StockX sales of 90 days. StockX rows for style code DZ5485-612 on 22 December 2026:

| site | currency | us | eu | price (lowest ask) | bid | sales |
|---|---|---|---|---|---|---|
| StockX | EUR | 8 | 41 | 200 | 173 | 94 |
| StockX | EUR | 9 | 42 1/2 | 259 | 162 | 147 |
| StockX | EUR | 10 | 44 | 270 | 187 | 165 |

Alias rows have `ask`, `bid` and `lastSale` in USD.

## What does it cost?

The Actor has no price of its own. You pay the normal Apify platform usage. Each style code or barcode with an answer uses one call of your barcodes.gg plan.
A new barcodes.gg account can test the API with 250 calls in 7 days, without a payment method. Paid plans start at EUR 19 a month for 6,000 calls. See the [plans](https://barcodes.gg/pricing).

## Questions

**Is this an alternative to the StockX API?** The official StockX API asks for a StockX developer account. This Actor needs only a barcodes.gg token. It reads prices. It does not create listings or orders.

**Can I search by barcode?** Yes. Put the UPC or EAN from the box label in `barcodes`. The API finds the shoe and the size of that barcode.

**Which other marketplaces are there?** This Actor returns StockX and Alias. The [barcodes.gg price API](https://barcodes.gg/sneaker-price-api) also returns Laced, eBay, Poizon and more.

**Can an AI assistant use it?** Yes. Use the Apify MCP server with this Actor, or the [barcodes.gg MCP server](https://barcodes.gg/mcp-server) for barcode and style code lookups without an account.

**How fresh is a price?** Read `asOf` in each row.

## Docs

- [Resale prices documentation](https://barcodes.gg/guide/docs/api-instructions/resale-prices/)
- [OpenAPI specification](https://barcodes.gg/openapi.json)
- Questions: mail@barcodes.gg

StockX, Alias and GOAT are names of their owners. This Actor is not connected to them.
