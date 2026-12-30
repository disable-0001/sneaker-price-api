# Sneaker Price API: StockX, GOAT (Alias) and eBay prices by SKU or barcode

A REST API for **sneaker prices per size**. Send a style code (SKU) such as `DZ5485-612`, or the UPC / EAN barcode from the shoe box.
The API returns the lowest ask, the highest bid and the sales for each US, UK and EU size as JSON.

[Barcodes.gg](https://barcodes.gg/sneaker-price-api) runs the API. This repository is ours: it holds the documentation, examples in cURL, Python and Node.js, and the source of our [Apify Actor](https://apify.com/barcodesgg/sneaker-resale-price-api).

- **StockX API alternative:** you do not need a StockX seller account or a StockX developer account to read prices.
- **13 marketplaces:** StockX, Alias (GOAT), eBay, Laced, POIZON, Kaufland, Hypeboost, Kicks Crew, Limited Resell, Nordic Sneakers, Woovin, SneakerAsk and Sneak.
- **Barcode to price:** one call goes from a UPC or EAN to the shoe, the size and the price of that size.
- **Price history:** daily minimum, median and maximum ask for 1 to 365 days.
- **eBay sold prices:** what any product sold for on 16 eBay sites, with the median, the units sold and the sell-through. Examples: [ebay-sold-prices-api](https://github.com/disable-0001/ebay-sold-prices-api).

**Cost calculator:** [Which sneaker price API fits, and what does it cost?](https://disable-0001.github.io/sneaker-price-api/) compares the monthly plans of five services for your number of sneakers. Also in [Spanish](https://disable-0001.github.io/sneaker-price-api/es/), [French](https://disable-0001.github.io/sneaker-price-api/fr/) and [German](https://disable-0001.github.io/sneaker-price-api/de/).

## Quick start

1. Create an account on [barcodes.gg](https://barcodes.gg/pricing). A new account can test the API with 250 calls in 7 days, without a payment method.
2. Make a token with the ability "Resale Prices".
3. Call the API:

```bash
curl "https://barcodes.gg/api/v2/prices/DZ5485-612?sites=stockx,alias&currency=EUR&market=EU" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

More examples: [examples/prices.py](examples/prices.py) (Python, no packages) and [examples/prices.mjs](examples/prices.mjs) (Node.js 18 or later).

## Which endpoint do I need?

| I have | I want | Endpoint |
|---|---|---|
| A style code (SKU) | Prices per size | `GET /api/v2/prices/{style_code}` |
| A UPC or EAN barcode | The price of that size | `GET /api/v2/prices/barcode/{barcode}` |
| Up to 25 style codes | Cached prices in one call | `POST /api/v2/prices/batch` |
| A style code | Daily price history | `GET /api/v2/prices/history/{style_code}?days=90` |
| A keyword, a style code or a barcode | eBay sold prices | `GET /api/v2/prices/sold?q=...` |
| A UPC or EAN barcode | Name, brand, style code, colorway, size, images | `GET /api/v2/barcode/lookup/{barcode}?fields=*` |
| A style code | The product | `GET /api/v2/product/lookup/sku/{style_code}` |

The base URL is `https://barcodes.gg`. Each call needs the header `Authorization: Bearer YOUR_TOKEN`.

## Parameters of the price endpoints

| Parameter | Values | Default |
|---|---|---|
| `sites` | A comma list of marketplaces, or `all` | `all` |
| `currency` | 30 currencies for StockX prices, for example `EUR`, `GBP`, `USD`. Alias prices are in USD | `EUR` |
| `market` | StockX market: `EU`, or a country such as `GB` or `US`. At most 3 | `EU` |
| `region` | Alias region, for example `EU`, `GB`, `US`, `global` | `EU` |
| `consign` | `false`, `true` (StockX Flex, Alias consignment), `both` | `false` |
| `fresh` | `auto` pulls a live price when the cache is older than 60 minutes. `cache` answers at once | `auto` |
| `seller_level` | StockX seller level 1 to 5 for the payout estimate | `1` |

## Example answer

`GET /api/v2/prices/DZ5485-612?fresh=cache` on 22 December 2026, shortened to one size for each marketplace:

```json
{
  "error": false,
  "results": {
    "style_code": "DZ5485-612",
    "as_of": "2026-12-22T17:15:35+00:00",
    "sites": [
      {
        "site": "StockX", "currency": "EUR", "market": "EU", "is_consign": false,
        "sizes": [
          { "size": "9", "us": "9", "eu": "42 1/2", "uk": "8", "price": 259, "bid": 162, "sales": 147 }
        ]
      },
      {
        "site": "Alias", "currency": "USD", "region": "EU", "is_consign": false,
        "sizes": [
          { "size": "5", "us": "5", "eu": "37 1/2", "uk": "4.5", "ask": 220, "bid": 97, "last_sale": null, "sales": 2 }
        ]
      }
    ]
  }
}
```

`price` (StockX) and `ask` (Alias) are the lowest ask. `sales` on StockX counts 90 days. Each size has its own `as_of` time.

## Cost

One answered request costs one call. A request without prices costs nothing. Paid plans start at EUR 19 a month for 6,000 calls: [plans](https://barcodes.gg/pricing).

## Questions

**Is there a StockX API for prices without a seller account?**
Yes. This API returns StockX asks, bids and sales by style code with only a Barcodes.gg token. It reads prices. It cannot create StockX listings or orders. For that, use the official StockX API.

**Is there a GOAT API?**
The API returns the prices of Alias, the seller app of GOAT, in USD and per region.

**Can I get a sneaker price from a barcode?**
Yes. `GET /api/v2/prices/barcode/{barcode}` returns only the size of that barcode.

**Can I get eBay sold prices, not only asking prices?**
Yes. `GET /api/v2/prices/sold` searches the eBay sold listings by keyword, style code or barcode, up to 3 years back. For one size of a shoe, send `style_code=DD1391-100&size=US 10`. The repository [ebay-sold-prices-api](https://github.com/disable-0001/ebay-sold-prices-api) has tested scripts for one item and for a CSV list.

**Can an AI assistant use it?**
Yes. The MCP server at `https://barcodes.gg/mcp` works in Claude, ChatGPT, Cursor and VS Code: [barcodes-gg-mcp](https://github.com/disable-0001/barcodes-gg-mcp).

**Can I use it without code?**
Yes. The [Apify Actor](https://apify.com/barcodesgg/sneaker-resale-price-api) exports the prices to CSV or Excel. Its text is in [ACTOR.md](ACTOR.md). The [barcode lookup Actor](https://apify.com/barcodesgg/sneaker-barcode-lookup) turns a list of UPC or EAN codes into style codes and sizes (source: [barcode-lookup](barcode-lookup)).

## More

- [Documentation of the price endpoints](https://barcodes.gg/guide/docs/api-instructions/resale-prices/)
- [OpenAPI 3.1 specification](https://barcodes.gg/openapi.json)
- Clients for [Python](https://github.com/disable-0001/barcodes-gg-python), [Ruby](https://github.com/disable-0001/barcodes-gg-ruby), [Go](https://github.com/disable-0001/barcodes-gg-go), [Rust](https://github.com/disable-0001/barcodes-gg-rust), [PHP](https://github.com/disable-0001/barcodes-gg-php), [Dart and Flutter](https://github.com/disable-0001/barcodes-gg-dart), [TypeScript](https://github.com/Murked/barcodes-js-sdk)
- [sneaker-price-drop-alert](https://github.com/disable-0001/sneaker-price-drop-alert): a price alert per size for StockX, GOAT and European shops with GitHub Actions
- [barcode-validator](https://github.com/disable-0001/barcode-validator): check and repair a list of UPC and EAN codes before you ask for prices
- [sneaker-resale-data](https://github.com/disable-0001/sneaker-resale-data): open CSV tables on StockX asks against retail, size premium and retail prices
- [Free barcode lookup](https://barcodes.gg/sneaker-barcode-lookup)
- Questions: open an issue or write to mail@barcodes.gg

StockX, GOAT, Alias and the other marketplace names belong to their owners. Barcodes.gg is not connected to them.
