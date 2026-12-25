"""Print the StockX and Alias prices of a sneaker for each size.

Usage: BARCODES_TOKEN=... python prices.py DZ5485-612
"""
import json
import os
import sys
import urllib.parse
import urllib.request

style_code = sys.argv[1] if len(sys.argv) > 1 else "DZ5485-612"
query = urllib.parse.urlencode({"sites": "stockx,alias", "currency": "EUR", "market": "EU"})
request = urllib.request.Request(
    f"https://barcodes.gg/api/v2/prices/{urllib.parse.quote(style_code)}?{query}",
    headers={
        "Authorization": f"Bearer {os.environ['BARCODES_TOKEN']}",
        "Accept": "application/json",
        "User-Agent": "sneaker-price-api-example",
    },
)
with urllib.request.urlopen(request, timeout=60) as response:
    body = json.load(response)

if body["error"]:
    sys.exit(body["message"])
for site in body["results"]["sites"]:
    for size in site["sizes"]:
        ask = size.get("price", size.get("ask"))
        print(site["site"], f"EU {size['eu']}", "ask", ask, "bid", size["bid"], site["currency"], size["as_of"])
