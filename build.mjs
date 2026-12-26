// node build.mjs: writes docs/index.html, one page for each other language and docs/sitemap.xml.
import { mkdirSync, writeFileSync } from "node:fs";
import { compare } from "./docs/plans.js";
const SITE = "https://disable-0001.github.io/sneaker-price-api/", REPO = "https://github.com/disable-0001/sneaker-price-api", B = "https://barcodes.gg";
const CMP = B + "/compare/best-sneaker-price-api", DOC = B + "/guide/docs/api-instructions/resale-prices/", SX = "https://developer.stockx.com/";
const T = {
  en: { dir: "", name: "English", title: "Sneaker price API: cost calculator for StockX and GOAT prices", h1: "Which sneaker price API fits, and what does it cost?",
    description: "Enter how many sneakers you check and see the calls and the monthly plan at five sneaker price APIs with StockX and GOAT prices. Plans read on 26 December 2026.",
    short: "StockX has an official API for its own sellers. For prices without a seller account you need a service of a third party. This page compares five that publish their plans. The cost depends on how they count: some count one call for each marketplace, some count credits. This calculator does the count. We make one of the five, Barcodes.gg, so check the plan at the provider before you choose.",
    n: "Number of sneakers (style codes)", k: "Price checks for each sneaker in a month", age: "Age of the price", live: "Live", day: "At most 24 hours old", sites: "Marketplaces", both: "StockX and GOAT", sx: "StockX only", gt: "GOAT only",
    head: ["Provider", "Calls or credits a month", "Smallest plan", "Price a month"], none: "StockX not documented", over: "more than the largest plan", unl: "unlimited", free: "Free plan", up: "up to",
    rule: "How we count: Barcodes.gg answers StockX and GOAT (from Alias, the seller app of GOAT) in one call. Packet counts 1 credit for a live call to one marketplace and 0.3 to 0.5 for a cached one; we use 0.4, its figure for a StockX product. Retailed.io counts 2 credits for a live answer and 1 for a cached answer. SellerComps counts one request for each marketplace. SoleFetch documents GOAT and Alias prices, and we could not verify StockX. Prices are in the currency of each provider, for monthly payment, read on 26 December 2026.",
    diffT: "What the price does not show", dh: ["Question", "Answer"],
    diff: [["I start from a barcode and need the price of that size", "Barcodes.gg takes the UPC or EAN in the price call and returns only that size."], ["I need each single StockX sale", "Packet, Retailed.io and SellerComps have calls for StockX sales. Barcodes.gg returns asks, bids, the number of sales and a price history by day."], ["I need more marketplaces than StockX and GOAT", "Barcodes.gg covers 13, for example Laced, POIZON, Kaufland and eBay. Packet lists 16 sources, for example KREAM and Novelship."], ["I want to list or sell on StockX", "None of the five. Use the [official StockX API](" + SX + ") with your seller account."], ["I used KicksDB", "KicksDB takes no new accounts. Its team now runs Packet."]],
    codeT: "One request, one answer", code: "This call returns the lowest ask and the highest bid for each size on StockX and on Alias:",
    faqT: "Questions", faq: [["Does StockX have a public API for prices?", "StockX has a developer portal for sellers who ask for access. It is made for your own listings and orders. It is not an open price feed."], ["Does GOAT have a public API?", "GOAT has no open price API. Its seller app Alias has an API for sellers. The services in this table return GOAT or Alias prices without a seller account."], ["Can I test an API without payment?", "Yes. Packet, Retailed.io, SellerComps and SoleFetch have a small free plan each month. Barcodes.gg gives a new account 250 calls in 7 days without a payment method."], ["How often do I need to check a price?", "It depends on the job. The value of a stock list needs one check a day at most. A tool that changes your prices needs more. For a purchase, check at that moment. One check a day is 30 a month for each sneaker, and one check an hour is 720."]],
    links: [["Comparison of 11 sneaker price APIs with sources", CMP], ["Documentation of the Barcodes.gg price endpoints", DOC], ["Examples in Python and Node.js", REPO], ["Script: StockX and GOAT asks for each size side by side", "https://github.com/disable-0001/stockx-goat-price-compare"], ["How to get eBay sold prices with an API", "https://disable-0001.github.io/ebay-sold-prices-api/"]],
    who: "Made by [Barcodes.gg](" + B + "/). The names of the providers and marketplaces belong to their owners. Barcodes.gg is not connected to them." },
  es: { dir: "es/", name: "Español", title: "API de precios de zapatillas: calcula el coste con StockX y GOAT", h1: "¿Qué API de precios de zapatillas me conviene y cuánto cuesta?",
    description: "Indica cuántas zapatillas consultas y mira las llamadas y el plan mensual de cinco API con precios de StockX y GOAT. Planes leídos el 26 de diciembre de 2026.",
    short: "StockX tiene una API oficial para sus propios vendedores. Para ver precios sin cuenta de vendedor hace falta un servicio externo. Aquí comparamos cinco que publican sus planes. El coste depende de cómo cuentan: unos cuentan una llamada por cada marketplace y otros cuentan créditos. Esta calculadora hace la cuenta. Una de las cinco, Barcodes.gg, es nuestra, así que comprueba el plan en la web de cada proveedor antes de elegir.",
    n: "Número de zapatillas (referencias)", k: "Consultas de precio por zapatilla al mes", age: "Antigüedad del precio", live: "En vivo", day: "Como máximo 24 horas", sites: "Marketplaces", both: "StockX y GOAT", sx: "Solo StockX", gt: "Solo GOAT",
    head: ["Proveedor", "Llamadas o créditos al mes", "Plan más pequeño", "Precio al mes"], none: "StockX no documentado", over: "supera el plan más grande", unl: "sin límite", free: "Plan gratuito", up: "hasta",
    rule: "Cómo contamos: Barcodes.gg responde con StockX y GOAT (a través de Alias, la app de vendedores de GOAT) en una sola llamada. Packet cuenta 1 crédito por cada llamada en vivo a un marketplace y entre 0,3 y 0,5 por una guardada; usamos 0,4, su cifra para un producto de StockX. Retailed.io cuenta 2 créditos por una respuesta en vivo y 1 por una guardada. SellerComps cuenta una petición por marketplace. SoleFetch documenta precios de GOAT y Alias, y no pudimos verificar StockX. Los precios están en la moneda de cada proveedor, con pago mensual, leídos el 26 de diciembre de 2026.",
    diffT: "Lo que el precio no dice", dh: ["Pregunta", "Respuesta"],
    diff: [["Tengo un código de barras y quiero el precio de esa talla", "Barcodes.gg acepta el UPC o EAN en la consulta de precio y devuelve solo esa talla."], ["Necesito cada venta de StockX por separado", "Packet, Retailed.io y SellerComps tienen llamadas para las ventas de StockX. Barcodes.gg devuelve precios de venta, ofertas de compra, número de ventas y un historial de precios por día."], ["Necesito más marketplaces que StockX y GOAT", "Barcodes.gg cubre 13, por ejemplo Laced, POIZON, Kaufland y eBay. Packet indica 16 fuentes, por ejemplo KREAM y Novelship."], ["Quiero publicar o vender en StockX", "Ninguna de las cinco. Usa la [API oficial de StockX](" + SX + ") con tu cuenta de vendedor."], ["Usaba KicksDB", "KicksDB ya no acepta cuentas nuevas. Su equipo lleva ahora Packet."]],
    codeT: "Una petición, una respuesta", code: "Esta llamada devuelve el precio más bajo y la oferta de compra más alta de cada talla en StockX y en Alias:",
    faqT: "Preguntas", faq: [["¿StockX tiene una API pública de precios?", "StockX tiene un portal de desarrolladores para vendedores que piden acceso. Sirve para tus propios anuncios y pedidos. No es una fuente abierta de precios."], ["¿GOAT tiene una API pública?", "GOAT no tiene una API abierta de precios. Alias, su app para vendedores, tiene una API para vendedores. Los servicios de esta tabla devuelven precios de GOAT o Alias sin cuenta de vendedor."], ["¿Puedo probar una API sin pagar?", "Sí. Packet, Retailed.io, SellerComps y SoleFetch tienen un pequeño plan gratuito cada mes. Barcodes.gg da a cada cuenta nueva 250 llamadas en 7 días sin método de pago."], ["¿Cada cuánto conviene consultar un precio?", "Depende del uso. Para valorar un inventario basta como mucho una consulta al día. Una herramienta que cambia tus precios necesita más. Para una compra, consulta en ese momento. Una consulta al día son 30 al mes por zapatilla, y una por hora son 720."]],
    links: [["API de precios de zapatillas de Barcodes.gg", B + "/es/api-precios-zapatillas"], ["Comparación de 11 API con fuentes (en inglés)", CMP], ["Documentación de los endpoints de precios (en inglés)", DOC], ["Ejemplos en Python y Node.js", REPO], ["Script: precios de StockX y GOAT por talla (en inglés)", "https://github.com/disable-0001/stockx-goat-price-compare"]],
    who: "Hecho por [Barcodes.gg](" + B + "/). Los nombres de los proveedores y marketplaces son de sus propietarios. Barcodes.gg no está vinculado a ellos." },
  de: { dir: "de/", name: "Deutsch", title: "Sneaker-Preis-API: Kostenrechner für StockX- und GOAT-Preise", h1: "Welche Sneaker-Preis-API passt und was kostet sie?",
    description: "Gib ein, wie viele Sneaker du abfragst, und sieh Abfragen und Monatstarif von fünf Preis-APIs mit StockX- und GOAT-Preisen. Tarife vom 26. Dezember 2026.",
    short: "StockX hat eine offizielle API für die eigenen Verkäufer. Für Preise ohne Verkäuferkonto brauchst du einen Drittanbieter. Hier vergleichen wir fünf, die ihre Tarife öffentlich nennen. Die Kosten hängen von der Zählweise ab: Manche zählen eine Abfrage pro Marktplatz, manche zählen Credits. Dieser Rechner nimmt dir das Zählen ab. Einer der fünf, Barcodes.gg, ist von uns. Prüfe den Tarif also beim Anbieter, bevor du dich entscheidest.",
    n: "Anzahl Sneaker (Style-Codes)", k: "Preisabfragen pro Sneaker im Monat", age: "Alter des Preises", live: "Live", day: "Höchstens 24 Stunden", sites: "Marktplätze", both: "StockX und GOAT", sx: "Nur StockX", gt: "Nur GOAT",
    head: ["Anbieter", "Abfragen oder Credits im Monat", "Kleinster Tarif", "Preis im Monat"], none: "StockX nicht dokumentiert", over: "mehr als der größte Tarif", unl: "unbegrenzt", free: "Kostenloser Tarif", up: "bis",
    rule: "So zählen wir: Barcodes.gg liefert StockX und GOAT (über Alias, die Verkäufer-App von GOAT) in einer Abfrage. Packet berechnet 1 Credit für eine Live-Abfrage an einen Marktplatz und 0,3 bis 0,5 für eine gespeicherte; wir rechnen mit 0,4, dem Wert für ein StockX-Produkt. Retailed.io berechnet 2 Credits für eine Live-Antwort und 1 für eine gespeicherte. SellerComps zählt eine Anfrage pro Marktplatz. SoleFetch dokumentiert Preise von GOAT und Alias, StockX konnten wir nicht bestätigen. Preise in der Währung des Anbieters bei monatlicher Zahlung, gelesen am 26. Dezember 2026.",
    diffT: "Was der Preis nicht zeigt", dh: ["Frage", "Antwort"],
    diff: [["Ich habe einen Barcode und brauche den Preis dieser Größe", "Barcodes.gg nimmt UPC oder EAN direkt in der Preisabfrage an und liefert nur diese Größe."], ["Ich brauche jeden einzelnen StockX-Verkauf", "Packet, Retailed.io und SellerComps haben Abfragen für StockX-Verkäufe. Barcodes.gg liefert Angebotspreise, Gebote, die Zahl der Verkäufe und einen Preisverlauf pro Tag."], ["Ich brauche mehr Marktplätze als StockX und GOAT", "Barcodes.gg deckt 13 ab, zum Beispiel Laced, POIZON, Kaufland und eBay. Packet nennt 16 Quellen, zum Beispiel KREAM und Novelship."], ["Ich will auf StockX verkaufen", "Keine der fünf. Nutze die [offizielle StockX-API](" + SX + ") mit deinem Verkäuferkonto."], ["Ich habe KicksDB genutzt", "KicksDB nimmt keine neuen Konten an. Das Team betreibt jetzt Packet."]],
    codeT: "Eine Abfrage, eine Antwort", code: "Diese Abfrage liefert für jede Größe den niedrigsten Angebotspreis und das höchste Gebot auf StockX und auf Alias:",
    faqT: "Fragen", faq: [["Hat StockX eine öffentliche Preis-API?", "StockX hat ein Entwicklerportal für Verkäufer, die einen Zugang beantragen. Es ist für die eigenen Angebote und Bestellungen gedacht und keine offene Preisquelle."], ["Hat GOAT eine öffentliche API?", "GOAT hat keine offene Preis-API. Die Verkäufer-App Alias hat eine API für Verkäufer. Die Dienste in dieser Tabelle liefern Preise von GOAT oder Alias ohne Verkäuferkonto."], ["Kann ich eine API testen, ohne zu bezahlen?", "Ja. Packet, Retailed.io, SellerComps und SoleFetch haben jeden Monat einen kleinen kostenlosen Tarif. Barcodes.gg gibt einem neuen Konto 250 Abfragen in 7 Tagen ohne Zahlungsmittel."], ["Wie oft sollte ich einen Preis abfragen?", "Das hängt vom Zweck ab. Für den Wert eines Lagers reicht höchstens eine Abfrage am Tag. Ein Tool, das deine Preise ändert, braucht mehr. Vor einem Kauf fragst du genau in dem Moment ab. Eine Abfrage am Tag sind 30 im Monat pro Sneaker, eine pro Stunde sind 720."]],
    links: [["Vergleich von 11 Sneaker-Preis-APIs mit Quellen (Englisch)", CMP], ["Dokumentation der Preis-Endpunkte (Englisch)", DOC], ["Beispiele in Python und Node.js", REPO], ["Skript: StockX- und GOAT-Preise pro Größe nebeneinander (Englisch)", "https://github.com/disable-0001/stockx-goat-price-compare"], ["eBay-Verkaufspreise per API abfragen", "https://disable-0001.github.io/ebay-sold-prices-api/de/"]],
    who: "Von [Barcodes.gg](" + B + "/). Die Namen der Anbieter und Marktplätze gehören ihren Inhabern. Barcodes.gg ist nicht mit ihnen verbunden." },
  fr: { dir: "fr/", name: "Français", title: "API de prix de sneakers : calculez le coût avec StockX et GOAT", h1: "Quelle API de prix de sneakers choisir, et combien coûte-t-elle ?",
    description: "Indiquez combien de sneakers vous vérifiez et voyez les appels et le forfait mensuel de cinq API avec les prix StockX et GOAT. Tarifs lus le 26 décembre 2026.",
    short: "StockX a une API officielle pour ses propres vendeurs. Pour obtenir des prix sans compte vendeur, il faut un service tiers. Cette page en compare cinq qui publient leurs tarifs. Le coût dépend de leur façon de compter : certains comptent un appel par place de marché, d'autres comptent des crédits. Ce calculateur fait le compte. L'un des cinq, Barcodes.gg, est à nous : vérifiez le tarif chez le fournisseur avant de choisir.",
    n: "Nombre de sneakers (style codes)", k: "Vérifications de prix par sneaker et par mois", age: "Âge du prix", live: "En direct", day: "24 heures au maximum", sites: "Places de marché", both: "StockX et GOAT", sx: "StockX seulement", gt: "GOAT seulement",
    head: ["Fournisseur", "Appels ou crédits par mois", "Plus petit forfait", "Prix par mois"], none: "StockX non documenté", over: "plus que le plus grand forfait", unl: "illimité", free: "Forfait gratuit", up: "jusqu'à",
    rule: "Notre façon de compter : Barcodes.gg renvoie StockX et GOAT (par Alias, l'application vendeur de GOAT) en un seul appel. Packet compte 1 crédit pour un appel en direct à une place de marché et de 0,3 à 0,5 pour une réponse en cache ; nous prenons 0,4, sa valeur pour un produit StockX. Retailed.io compte 2 crédits pour une réponse en direct et 1 pour une réponse en cache. SellerComps compte une requête par place de marché. SoleFetch documente les prix de GOAT et d'Alias, et nous n'avons pas pu vérifier StockX. Les prix sont dans la devise de chaque fournisseur, pour un paiement mensuel, lus le 26 décembre 2026.",
    diffT: "Ce que le prix ne montre pas", dh: ["Question", "Réponse"],
    diff: [["J'ai un code-barres et je veux le prix de cette pointure", "Barcodes.gg accepte l'UPC ou l'EAN dans l'appel de prix et ne renvoie que cette pointure."], ["Il me faut chaque vente StockX séparément", "Packet, Retailed.io et SellerComps ont des appels pour les ventes StockX. Barcodes.gg renvoie les prix demandés, les offres d'achat, le nombre de ventes et un historique de prix par jour."], ["Il me faut plus de places de marché que StockX et GOAT", "Barcodes.gg en couvre 13, par exemple Laced, POIZON, Kaufland et eBay. Packet indique 16 sources, par exemple KREAM et Novelship."], ["Je veux vendre sur StockX", "Aucun des cinq. Utilisez l'[API officielle de StockX](" + SX + ") avec votre compte vendeur."], ["J'utilisais KicksDB", "KicksDB n'accepte plus de nouveaux comptes. Son équipe exploite maintenant Packet."]],
    codeT: "Une requête, une réponse", code: "Cet appel renvoie le prix demandé le plus bas et l'offre d'achat la plus haute pour chaque pointure sur StockX et sur Alias :",
    faqT: "Questions", faq: [["StockX a-t-il une API publique pour les prix ?", "StockX a un portail pour les vendeurs qui demandent un accès. Il sert à vos propres annonces et commandes. Ce n'est pas une source de prix ouverte."], ["GOAT a-t-il une API publique ?", "GOAT n'a pas d'API de prix ouverte. Son application vendeur Alias a une API pour les vendeurs. Les services de ce tableau renvoient les prix de GOAT ou d'Alias sans compte vendeur."], ["Puis-je tester une API sans payer ?", "Oui. Packet, Retailed.io, SellerComps et SoleFetch ont un petit forfait gratuit chaque mois. Barcodes.gg donne à un nouveau compte 250 appels en 7 jours sans moyen de paiement."], ["À quelle fréquence faut-il vérifier un prix ?", "Cela dépend de l'usage. Pour la valeur d'un stock, une vérification par jour suffit au maximum. Un outil qui modifie vos prix en demande plus. Pour un achat, vérifiez au moment même. Une vérification par jour représente 30 appels par mois et par sneaker, une par heure en représente 720."]],
    links: [["Comparatif de 11 API avec sources (en anglais)", CMP], ["Documentation des appels de prix (en anglais)", DOC], ["Exemples en Python et Node.js", REPO], ["Script : prix StockX et GOAT par pointure (en anglais)", "https://github.com/disable-0001/stockx-goat-price-compare"], ["Obtenir les prix vendus d'eBay avec une API", "https://disable-0001.github.io/ebay-sold-prices-api/fr/"]],
    who: "Réalisé par [Barcodes.gg](" + B + "/). Les noms des fournisseurs et des places de marché appartiennent à leurs propriétaires. Barcodes.gg n'est pas lié à eux." },
};
const CURL = `curl "https://barcodes.gg/api/v2/prices/DZ5485-612?sites=stockx,alias&currency=EUR&market=EU" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Accept: application/json"`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const html = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
// The same function writes the first table here and the later tables in the browser.
function rows(list, l, w) {
  const num = (x) => new Intl.NumberFormat(l, { useGrouping: "always" }).format(x);
  return list.map((p) => {
    const plan = p.units === null ? w.none : !p.plan ? w.over : p.plan[1] === Infinity ? w.unl : (p.plan[0] ? "" : w.free + ", ") + w.up + " " + num(p.plan[1]);
    const price = p.plan ? new Intl.NumberFormat(l, { style: "currency", currency: p.cur, minimumFractionDigits: p.plan[0] % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(p.plan[0]) : "–";
    return `<tr><td><a href="${p.url}">${p.name}</a></td><td class="n">${p.units === null ? "–" : num(p.units)}</td><td>${plan}</td><td class="n">${price}</td></tr>`;
  }).join("");
}
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", w = { none: t.none, over: t.over, unl: t.unl, free: t.free, up: t.up };
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "DeveloperApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "Barcodes.gg", url: B + "/" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [[t.h1, t.short], ...t.faq].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label>${esc(t.n)}<input name="n" type="number" min="1" max="1000000" value="500"></label>
<label>${esc(t.k)}<input name="k" type="number" min="1" max="1000" value="30"></label>
<label>${esc(t.sites)}<select name="s"><option value="stockx,goat">${esc(t.both)}</option><option value="stockx">${esc(t.sx)}</option><option value="goat">${esc(t.gt)}</option></select></label>
<label>${esc(t.age)}<select name="a"><option value="">${esc(t.live)}</option><option value="1">${esc(t.day)}</option></select></label>
</form>
<div class="scroll"><table aria-live="polite"><thead><tr>${t.head.map((x, i) => `<th${i % 2 ? ' class="h"' : ""}>${esc(x)}</th>`).join("")}</tr></thead><tbody id="t">${rows(compare(15000, ["stockx", "goat"]), l, w)}</tbody></table></div>
<p class="note">${esc(t.rule)}</p>
<h2>${esc(t.diffT)}</h2>
<div class="scroll"><table><tr>${t.dh.map((x) => `<th>${esc(x)}</th>`).join("")}</tr>${t.diff.map((r) => `<tr>${r.map((x) => `<td>${html(x)}</td>`).join("")}</tr>`).join("")}</table></div>
<h2>${esc(t.codeT)}</h2>
<p>${esc(t.code)}</p>
<pre>${esc(CURL)}</pre>
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul>${t.links.map(([x, u]) => `<li><a href="${u}">${esc(x)}</a></li>`).join("")}</ul>
</main>
<footer><p>${html(t.who)} <a href="${REPO}">GitHub</a></p></footer>
<script type="module">
import { compare } from "${up || "./"}plans.js";
const f = document.getElementById("f"), w = ${json(w)}, l = "${l}";
${rows}
f.addEventListener("input", () => {
  const n = Math.floor(f.n.valueAsNumber), k = Math.floor(f.k.valueAsNumber);
  if (n > 0 && k > 0) document.getElementById("t").innerHTML = rows(compare(n * k, f.s.value.split(","), !!f.a.value), l, w);
});
</script>
</body>
</html>
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
