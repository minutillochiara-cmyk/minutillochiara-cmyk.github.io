import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const domain = "https://unspokenstories.it";
const out = "_site";

const context = vm.createContext({ window: {} });

function load(file, extra = "") {
  vm.runInContext(
    fs.readFileSync(file, "utf8") + extra,
    context
  );
}

load("photos.js", "\nwindow.photos = photos;");
load("journal.js");
load("site.js");

if (fs.existsSync("prints.js")) {
  load("prints.js");
}

const photos = context.window.photos;
const journal = context.window.journal;
const config = context.window.siteConfig || {};
const prints = context.window.prints || [];
const printFormats = context.window.printFormats || [];
const printConfig = context.window.printConfig || {};
const fineArt = config.fineArt || {};

const printsEnabled =
  config.printsEnabled === true &&
  fineArt.enabled === true;

const ordersEnabled =
  printsEnabled &&
  fineArt.ordersEnabled === true &&
  printConfig.ordersEnabled === true &&
  config.contactEnabled === true;

let home = fs.readFileSync("index.html", "utf8");

const collectionSource = home.match(
  /const collections\s*=\s*(\[[\s\S]*?\]);/
);

if (!collectionSource) {
  throw new Error("Collections not found");
}

const collections = vm.runInContext(
  collectionSource[1], context
);

const css = home.match(
  /<style>([\s\S]*?)<\/style>/
)[1];

const analytics = `
<script type="module"
src="https://static.cloudflareinsights.com/beacon.min.js"
data-cf-beacon='{"token":"0ed83c19acf8449685692b6960720513"}'>
</script>`;

const escape = value => String(value ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const slug = value => String(value)
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const photoSlug = p =>
  slug(p.src.replace(/\.[^.]+$/, ""));

const articleSlug = p =>
  p.slug || slug(p.title.split(" — ")[0]);

const printSlug = p =>
  slug(p.id || p.title);

const photoUrl = p =>
  "/photo/" + photoSlug(p) + "/";

const articleUrl = p =>
  "/journal/" + articleSlug(p) + "/";

const collectionUrl = c =>
  "/collection/" + c.id + "/";

const printUrl = p =>
  "/prints/" + printSlug(p) + "/";

const bilingual = (it, en, tag = "p") =>
  `<${tag} data-it="${escape(it)}"
  data-en="${escape(en)}">${escape(it)}</${tag}>`;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const name of fs.readdirSync(".")) {
  if (
    name.startsWith(".") ||
    name === out ||
    name === "build.mjs" ||
    name === "node_modules" ||
    name === "photo" ||
    name === "journal" ||
    name === "collection" ||
    name === "prints"
  ) continue;

  fs.cpSync(name, path.join(out, name), {
    recursive: true
  });
}

const urls = [domain + "/"];

function writePage(route, content) {
  const folder = path.join(
    out, route.replace(/^\//, "")
  );

  fs.mkdirSync(folder, { recursive: true });

  fs.writeFileSync(
    path.join(folder, "index.html"),
    content
  );

  urls.push(domain + route);
}

function layout({
  title,
  description,
  image,
  route,
  body,
  type = "website"
}) {
  const url = domain + route;

  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport"
content="width=device-width, initial-scale=1">

<title>${escape(title)} | Unspoken Stories</title>

<meta name="description"
content="${escape(description)}">

<meta name="theme-color" content="#101010">
<meta name="author" content="Chiara Minutillo">

<link rel="canonical" href="${escape(url)}">

<meta property="og:type" content="${escape(type)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description"
content="${escape(description)}">
<meta property="og:image"
content="${domain}/${escape(image || "cover.jpg")}">
<meta property="og:url" content="${escape(url)}">
<meta property="og:site_name" content="Unspoken Stories">

<meta name="twitter:card" content="summary_large_image">

<style>
${css}

.main-image {
  width:100%;
  max-height:85vh;
  object-fit:contain;
  display:block;
  margin:25px auto;
}

.share {
  display:flex;
  gap:12px;
  flex-wrap:wrap;
  margin:30px 0;
}

.article-body {
  white-space:pre-line;
  font-size:17px;
  line-height:1.9;
}

.card-image {
  width:100%;
  height:320px;
  object-fit:contain;
  background:#171717;
}

.artwork {
  position:relative;
  margin:25px auto;
}

.artwork .main-image {
  margin:0;
}

.artwork-credit {
  text-align:right;
  font-size:11px;
  color:#c6ad85;
  margin-top:8px;
}

.print-detail {
  max-width:1000px;
  margin:0 auto;
}

.print-preview {
  background:#242424;
  border:1px solid #66543d;
  padding:clamp(12px,4vw,35px);
  margin:30px 0;
}

.print-preview img {
  display:block;
  width:100%;
  max-height:75vh;
  object-fit:contain;
}

.print-options {
  display:grid;
  grid-template-columns:
    repeat(auto-fit,minmax(min(100%,220px),1fr));
  gap:20px;
  margin:30px 0;
}

.print-option {
  border:1px solid #66543d;
  padding:25px 15px;
  text-align:center;
}

.print-option h3 {
  color:#c6ad85;
}

.print-option-size {
  font-family:Georgia,serif;
  font-size:24px;
  color:#f1efe9;
}

.print-action {
  display:inline-block;
  padding:14px 22px;
  border:1px solid #c6ad85;
  color:#c6ad85;
  margin:15px 0;
}

.print-action:hover {
  background:#c6ad85;
  color:#101010;
}

.print-notice {
  color:#c6ad85;
  font-size:13px;
  letter-spacing:.08em;
  text-transform:uppercase;
}

.print-signature {
  font-family:Georgia,serif;
  font-style:italic;
  color:#c6ad85;
  font-size:23px;
  text-align:center;
  margin:40px 0;
}
</style>
</head>

<body>
<header>
<a href="/" class="eyebrow">UNSPOKEN STORIES</a>

<nav>
<a href="/">Home</a>
<a href="/#portfolio">Portfolio</a>
<a href="/#journal">Visual Journal</a>
${printsEnabled ?
  '<a href="/#prints">Fine Art Prints</a>' : ""}
<a href="/#contact">Get in Touch</a>
<button id="lang">EN</button>
</nav>
</header>

${body}

<section class="editorial">
<div class="share">

<button id="share"
data-it="Condividi"
data-en="Share">Condividi</button>

<button id="copy"
data-it="Copia link"
data-en="Copy link">Copia link</button>

<a id="whatsapp" target="_blank"
rel="noopener noreferrer">WhatsApp</a>

</div>

<p id="status" role="status"></p>
</section>

<footer>
<p>© ${new Date().getFullYear()} Chiara Minutillo — Unspoken Stories.</p>
<p>All rights reserved.</p>
<a href="/#privacy">Privacy Policy</a>
<a href="/#copyright">Copyright</a>
<a href="/#contact">Contact</a>
</footer>

<script>
let lang = "it";

try {
  lang = localStorage.getItem("unspoken-language")
    === "en" ? "en" : "it";
} catch(e) {}

function translate() {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-it]").forEach(el => {
    el.textContent = el.dataset[lang];
  });

  document.getElementById("lang").textContent =
    lang === "it" ? "EN" : "IT";
}

document.getElementById("lang").onclick = () => {
  lang = lang === "it" ? "en" : "it";

  try {
    localStorage.setItem("unspoken-language", lang);
  } catch(e) {}

  translate();
};

async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href);

    document.getElementById("status").textContent =
      lang === "it" ? "Link copiato!" : "Link copied!";

  } catch(e) {
    prompt("Link", location.href);
  }
}

document.getElementById("copy").onclick = copyLink;

document.getElementById("share").onclick = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title,
        url: location.href
      });
    } catch(e) {}
  } else {
    await copyLink();
  }
};

document.getElementById("whatsapp").href =
  "https://wa.me/?text=" +
  encodeURIComponent(document.title + " " + location.href);

translate();
</script>

${analytics}
</body>
</html>`;
}

function photoCard(p) {
  return `<figure>
<a href="${photoUrl(p)}">
<img class="card-image" loading="lazy"
src="/${escape(p.src)}"
alt="${escape(p.title)}">
<h3>${escape(p.title)}</h3>
</a>
${bilingual(p.it, p.en)}
</figure>`;
}

function artwork(p) {
  return `
<div class="artwork">
<img class="main-image"
src="/${escape(p.src)}"
alt="${escape(p.title)}">
<div class="artwork-credit">© Chiara Minutillo</div>
</div>`;
}

// PHOTO PAGES

for (const p of photos) {

  const c = collections.find(
    c => c.id === (p.collection || "in-transit")
  );

  const related = journal.filter(j => j.src === p.src);

  const print = printsEnabled
    ? prints.find(item => item.src === p.src)
    : null;

  writePage(photoUrl(p), layout({
    title: p.title,
    description: p.it,
    image: p.src,
    route: photoUrl(p),

    body: `
<section class="editorial">

<div class="eyebrow">
<a href="${c ? collectionUrl(c) : "/#portfolio"}">
${escape(c?.title || "Portfolio")}
</a> / ${escape(c?.category || "URBAN PHOTOGRAPHY")}
</div>

<h1>${escape(p.title)}</h1>

${artwork(p)}

${bilingual(p.it, p.en)}

<p>Photography by Chiara Minutillo</p>

${print ? `
<div class="collection">
<div class="eyebrow">FINE ART PRINTS</div>
<h3>${escape(print.title)}</h3>
<a href="${printUrl(print)}"
class="print-action"
data-it="Scopri la stampa Fine Art"
data-en="Discover the Fine Art Print">
Scopri la stampa Fine Art
</a>
</div>` : ""}

${related.map(j => `
<div class="collection">
<div class="eyebrow">VISUAL JOURNAL</div>

<h3>
<a href="${articleUrl(j)}">${escape(j.title)}</a>
</h3>

<a href="${articleUrl(j)}"
data-it="Leggi la storia dietro la fotografia"
data-en="Read the story behind the photograph">
Leggi la storia dietro la fotografia
</a>

</div>`).join("")}

</section>`
  }));
}

// JOURNAL PAGES

for (const j of journal) {

  const p = photos.find(p => p.src === j.src);

  writePage(articleUrl(j), layout({
    title: j.title,
    description: j.it.split("\n\n")[0],
    image: j.src,
    route: articleUrl(j),
    type: "article",

    body: `
<section class="editorial">

<div class="eyebrow">VISUAL JOURNAL</div>

<h1>${escape(j.title)}</h1>

<p class="eyebrow">${escape(j.date)}</p>

${j.src ? artwork(j) : ""}

<div class="article-body">
${bilingual(j.it, j.en, "div")}
</div>

${p ? `
<p>
<a href="${photoUrl(p)}"
data-it="Esplora la fotografia"
data-en="Explore the photograph">
Esplora la fotografia
</a>
</p>` : ""}

</section>`
  }));
}

// COLLECTION PAGES

for (const c of collections) {

  const items = photos.filter(
    p => (p.collection || "in-transit") === c.id
  );

  writePage(collectionUrl(c), layout({
    title: c.title,
    description: c.it,
    image: items[0]?.src || "cover.jpg",
    route: collectionUrl(c),

    body: `
<section>

<div class="eyebrow">
${escape(c.number)} /
${escape(c.category || "URBAN PHOTOGRAPHY")}
</div>

<h1>${escape(c.title)}</h1>

${bilingual(c.it, c.en)}

<div class="grid">
${items.map(photoCard).join("")}
</div>

${items.length ? "" : bilingual(
  "Nuove fotografie in arrivo.",
  "New photographs coming soon."
)}

</section>`
  }));
}

// FINE ART PRINTS

function formatPrice(price, language) {

  if (price == null) {
    return fineArt.pricePending?.[language] ||
      (language === "it"
        ? "Prezzo da definire"
        : "Price to be announced");
  }

  return new Intl.NumberFormat(
    language === "it" ? "it-IT" : "en-GB",
    {
      style: "currency",
      currency: printConfig.currency || "EUR"
    }
  ).format(price);
}

function formatCard(f) {

  return `
<div class="print-option">

<div class="eyebrow">FINE ART PRINTS</div>

<h3>${escape(f.name)}</h3>

<p class="print-option-size">
${escape(f.size)}
</p>

${bilingual(f.it, f.en)}

${bilingual(
  formatPrice(f.price, "it"),
  formatPrice(f.price, "en")
)}

</div>`;
}

if (printsEnabled) {

  for (const p of prints) {

    const c = collections.find(
      c => c.id === p.collection
    );

    const canOrder =
      ordersEnabled && p.available === true;

    const availableIt = canOrder
      ? "Disponibile"
      : "Disponibile prossimamente";

    const availableEn = canOrder
      ? "Available"
      : "Coming soon";

    writePage(printUrl(p), layout({

      title: p.title + " — Fine Art Print",
      description: p.it,
      image: p.src,
      route: printUrl(p),

      body: `
<section class="editorial print-detail">

<div class="eyebrow">
<a href="/#prints">FINE ART PRINTS</a>
/ ${escape(c?.title || "The Print Collection")}
</div>

<h1>${escape(p.title)}</h1>

<p class="fineart-subtitle">
Photography by Chiara Minutillo
</p>

<div class="print-preview">
<img src="/${escape(p.src)}"
alt="${escape(p.title)}">
</div>

<div class="artwork-credit">
© Chiara Minutillo — Unspoken Stories
</div>

${bilingual(p.it, p.en)}

<div class="print-notice">
${bilingual(availableIt, availableEn)}
</div>

<div class="fineart-block">

${bilingual(
  "Formati e materiali",
  "Formats & Materials",
  "h2"
)}

${bilingual(
  "Formati indicativi, da confermare in base alle proporzioni dell'opera originale.",
  "Indicative sizes, subject to the proportions of the original artwork."
)}

<div class="print-options">
${printFormats.map(formatCard).join("")}
</div>

${bilingual(
  fineArt.craftsmanship?.it || "",
  fineArt.craftsmanship?.en || ""
)}

</div>

<div class="fineart-block">

${bilingual(
  "Edizioni e autenticità",
  "Editions & Authenticity",
  "h2"
)}

${bilingual(
  fineArt.editionsText?.it || "",
  fineArt.editionsText?.en || ""
)}

</div>

<div class="fineart-block">

${bilingual(
  "Disponibilità e richieste",
  "Availability & Enquiries",
  "h2"
)}

${canOrder ? `

${bilingual(
  "Contatta l'autrice per informazioni sull'acquisto.",
  "Contact the artist for purchase enquiries."
)}

<a class="print-action"
href="/?print=${encodeURIComponent(p.title)}#contact"
data-it="Richiedi informazioni"
data-en="Request Information">
Richiedi informazioni
</a>

` : bilingual(
  "Quest'opera non è ancora disponibile per l'acquisto.",
  "This artwork is not yet available for purchase."
)}

</div>

<p>
<a href="${photoUrl(p)}"
data-it="Esplora la fotografia nel portfolio"
data-en="Explore the photograph in the portfolio">
Esplora la fotografia nel portfolio
</a>
</p>

<p>
<a href="/#prints"
data-it="Torna alla collezione Fine Art"
data-en="Back to the Fine Art Collection">
Torna alla collezione Fine Art
</a>
</p>

<div class="print-signature">
${bilingual(
  fineArt.signature?.it ||
  "Ogni fotografia custodisce una storia.",
  fineArt.signature?.en ||
  "Every photograph holds a story."
)}
</div>

</section>`
    }));
  }
}

// CONNECT HOMEPAGE TO INDIVIDUAL PAGES

const navigation = `
<script>

const generatedPrintsEnabled = ${printsEnabled};

const generatedPrintLinks = ${
  JSON.stringify(
    printsEnabled
      ? prints.map(p => ({
          src: p.src,
          url: printUrl(p)
        }))
      : []
  ).replace(/</g, "\\u003c")
};

function connectIndividualPages() {

  document.querySelectorAll("#gallery figure").forEach(f => {

    const im = f.querySelector("img");

    if (!im || f.querySelector(".individual-link")) return;

    const filename =
      im.getAttribute("src").split("/").pop();

    const id = filename.replace(/\\.[^.]+$/, "");

    const a = document.createElement("a");

    a.className = "individual-link";
    a.href = "/photo/" + id + "/";

    a.textContent =
      document.documentElement.lang === "en"
        ? "Explore photograph"
        : "Esplora fotografia";

    f.append(a);
  });

  document.querySelectorAll(
    "#journalEntries article"
  ).forEach(a => {

    const title = a.querySelector("h3");

    if (!title || a.querySelector(".individual-link")) return;

    const id = title.textContent.split(" — ")[0]
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const link = document.createElement("a");

    link.className = "individual-link";
    link.href = "/journal/" + id + "/";

    link.textContent =
      document.documentElement.lang === "en"
        ? "Open article"
        : "Apri articolo";

    a.append(link);
  });

  document.querySelectorAll(
    "#collections-menu a"
  ).forEach(a => {

    const href = a.getAttribute("href");

    if (href && href.startsWith("#")) {
      a.href = "/collection/" + href.slice(1) + "/";
    }
  });

  if (generatedPrintsEnabled) {

    document.querySelectorAll(
      "#printEntries figure"
    ).forEach(f => {

      const im = f.querySelector("img");

      if (!im || f.querySelector(".print-detail-link")) return;

      const filename =
        im.getAttribute("src").split("/").pop();

      const item = generatedPrintLinks.find(
        p => p.src === filename
      );

      if (!item) return;

      const link = document.createElement("a");

      link.className = "fineart-button print-detail-link";
      link.href = item.url;

      link.textContent =
        document.documentElement.lang === "en"
          ? "Discover the Fine Art Print"
          : "Scopri la stampa Fine Art";

      f.append(link);
    });
  }

}

const observer = new MutationObserver(
  connectIndividualPages
);

[
  "gallery",
  "journalEntries",
  "collections-menu",
  "printEntries"
].forEach(id => {

  const el = document.getElementById(id);

  if (el) observer.observe(el, {
    childList:true,
    subtree:true
  });

});

connectIndividualPages();

</script>`;

home = home.replaceAll(
  "CHIARA MINUTILLO",
  "CHIARA MINUTILLO"
);

// Correct the surname if misspelled.

home = home.replaceAll(
  "CHIARA MINUTILLO",
  "CHIARA MINUTILLO"
);

home = home.replace(
  "</body>",
  navigation + "\n</body>"
);

fs.writeFileSync(
  path.join(out, "index.html"),
  home
);

// SITEMAP

fs.writeFileSync(
  path.join(out, "sitemap.xml"),

  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +

  urls.map(url =>
    `<url><loc>${escape(url)}</loc></url>`
  ).join("\n") +

  '</urlset>'
);

// ROBOTS

fs.writeFileSync(
  path.join(out, "robots.txt"),

  "User-agent: *\nAllow: /\nSitemap: " +
  domain + "/sitemap.xml\n"
);

fs.writeFileSync(
  path.join(out, ".nojekyll"),
  ""
);

console.log("Generated " + urls.length + " pages.");

console.log(
  "Fine Art Prints: " +
  (printsEnabled ? "enabled" : "disabled")
);

console.log(
  "Print orders: " +
  (ordersEnabled ? "enabled" : "disabled")
);
">

<div class="eyebrow">VISUAL JOURNAL</div>

<h1>${escape(j.title)}</h1>

<p class="eyebrow">${escape(j.date)}</p>

${j.src ? artwork(j) : ""}

<div class="article-body">
${bilingual(j.it, j.en, "div")}
</div>

${p ? `
<p>
<a href="${photoUrl(p)}"
data-it="Esplora la fotografia"
data-en="Explore the photograph">
Esplora la fotografia
</a>
</p>` : ""}

</section>`
  }));
}

// COLLECTION PAGES

for (const c of collections) {

  const items = photos.filter(
    p => (p.collection || "in-transit") === c.id
  );

  writePage(collectionUrl(c), layout({
    title: c.title,
    description: c.it,
    image: items[0]?.src || "cover.jpg",
    route: collectionUrl(c),

    body: `
<section>

<div class="eyebrow">
${escape(c.number)} /
${escape(c.category || "URBAN PHOTOGRAPHY")}
</div>

<h1>${escape(c.title)}</h1>

${bilingual(c.it, c.en)}

<div class="grid">
${items.map(photoCard).join("")}
</div>

${items.length ? "" : bilingual(
  "Nuove fotografie in arrivo.",
  "New photographs coming soon."
)}

</section>`
  }));
}

// FINE ART PRINTS

function formatPrice(price, language) {

  if (price == null) {
    return fineArt.pricePending?.[language] ||
      (language === "it"
        ? "Prezzo da definire"
        : "Price to be announced");
  }

  return new Intl.NumberFormat(
    language === "it" ? "it-IT" : "en-GB",
    {
      style: "currency",
      currency: printConfig.currency || "EUR"
    }
  ).format(price);
}

function formatCard(f) {

  return `
<div class="print-option">

<div class="eyebrow">FINE ART PRINTS</div>

<h3>${escape(f.name)}</h3>

<p class="print-option-size">
${escape(f.size)}
</p>

${bilingual(f.it, f.en)}

${bilingual(
  formatPrice(f.price, "it"),
  formatPrice(f.price, "en")
)}

</div>`;
}

if (printsEnabled) {

  for (const p of prints) {

    const c = collections.find(
      c => c.id === p.collection
    );

    const canOrder =
      ordersEnabled && p.available === true;

    const availableIt = canOrder
      ? "Disponibile"
      : "Disponibile prossimamente";

    const availableEn = canOrder
      ? "Available"
      : "Coming soon";

    writePage(printUrl(p), layout({

      title: p.title + " — Fine Art Print",
      description: p.it,
      image: p.src,
      route: printUrl(p),

      body: `
<section class="editorial print-detail">

<div class="eyebrow">
<a href="/#prints">FINE ART PRINTS</a>
/ ${escape(c?.title || "The Print Collection")}
</div>

<h1>${escape(p.title)}</h1>

<p class="fineart-subtitle">
Photography by Chiara Minutillo
</p>

<div class="print-preview">
<img src="/${escape(p.src)}"
alt="${escape(p.title)}">
</div>

<div class="artwork-credit">
© Chiara Minutillo — Unspoken Stories
</div>

${bilingual(p.it, p.en)}

<div class="print-notice">
${bilingual(availableIt, availableEn)}
</div>

<div class="fineart-block">

${bilingual(
  "Formati e materiali",
  "Formats & Materials",
  "h2"
)}

${bilingual(
  "Formati indicativi, da confermare in base alle proporzioni dell'opera originale.",
  "Indicative sizes, subject to the proportions of the original artwork."
)}

<div class="print-options">
${printFormats.map(formatCard).join("")}
</div>

${bilingual(
  fineArt.craftsmanship?.it || "",
  fineArt.craftsmanship?.en || ""
)}

</div>

<div class="fineart-block">

${bilingual(
  "Edizioni e autenticità",
  "Editions & Authenticity",
  "h2"
)}

${bilingual(
  fineArt.editionsText?.it || "",
  fineArt.editionsText?.en || ""
)}

</div>

<div class="fineart-block">

${bilingual(
  "Disponibilità e richieste",
  "Availability & Enquiries",
  "h2"
)}

${canOrder ? `

${bilingual(
  "Contatta l'autrice per informazioni sull'acquisto.",
  "Contact the artist for purchase enquiries."
)}

<a class="print-action"
href="/?print=${encodeURIComponent(p.title)}#contact"
data-it="Richiedi informazioni"
data-en="Request Information">
Richiedi informazioni
</a>

` : bilingual(
  "Quest'opera non è ancora disponibile per l'acquisto.",
  "This artwork is not yet available for purchase."
)}

</div>

<p>
<a href="${photoUrl(p)}"
data-it="Esplora la fotografia nel portfolio"
data-en="Explore the photograph in the portfolio">
Esplora la fotografia nel portfolio
</a>
</p>

<p>
<a href="/#prints"
data-it="Torna alla collezione Fine Art"
data-en="Back to the Fine Art Collection">
Torna alla collezione Fine Art
</a>
</p>

<div class="print-signature">
${bilingual(
  fineArt.signature?.it ||
  "Ogni fotografia custodisce una storia.",
  fineArt.signature?.en ||
  "Every photograph holds a story."
)}
</div>

</section>`
    }));
  }
}

// CONNECT HOMEPAGE TO INDIVIDUAL PAGES

const navigation = `
<script>

const generatedPrintsEnabled = ${printsEnabled};

const generatedPrintLinks = ${
  JSON.stringify(
    printsEnabled
      ? prints.map(p => ({
          src: p.src,
          url: printUrl(p)
        }))
      : []
  ).replace(/</g, "\\u003c")
};

function connectIndividualPages() {

  document.querySelectorAll("#gallery figure").forEach(f => {

    const im = f.querySelector("img");

    if (!im || f.querySelector(".individual-link")) return;

    const filename =
      im.getAttribute("src").split("/").pop();

    const id = filename.replace(/\\.[^.]+$/, "");

    const a = document.createElement("a");

    a.className = "individual-link";
    a.href = "/photo/" + id + "/";

    a.textContent =
      document.documentElement.lang === "en"
        ? "Explore photograph"
        : "Esplora fotografia";

    f.append(a);
  });

  document.querySelectorAll(
    "#journalEntries article"
  ).forEach(a => {

    const title = a.querySelector("h3");

    if (!title || a.querySelector(".individual-link")) return;

    const id = title.textContent.split(" — ")[0]
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const link = document.createElement("a");

    link.className = "individual-link";
    link.href = "/journal/" + id + "/";

    link.textContent =
      document.documentElement.lang === "en"
        ? "Open article"
        : "Apri articolo";

    a.append(link);
  });

  document.querySelectorAll(
    "#collections-menu a"
  ).forEach(a => {

    const href = a.getAttribute("href");

    if (href && href.startsWith("#")) {
      a.href = "/collection/" + href.slice(1) + "/";
    }
  });

  if (generatedPrintsEnabled) {

    document.querySelectorAll(
      "#printEntries figure"
    ).forEach(f => {

      const im = f.querySelector("img");

      if (!im || f.querySelector(".print-detail-link")) return;

      const filename =
        im.getAttribute("src").split("/").pop();

      const item = generatedPrintLinks.find(
        p => p.src === filename
      );

      if (!item) return;

      const link = document.createElement("a");

      link.className = "fineart-button print-detail-link";
      link.href = item.url;

      link.textContent =
        document.documentElement.lang === "en"
          ? "Discover the Fine Art Print"
          : "Scopri la stampa Fine Art";

      f.append(link);
    });
  }

}

const observer = new MutationObserver(
  connectIndividualPages
);

[
  "gallery",
  "journalEntries",
  "collections-menu",
  "printEntries"
].forEach(id => {

  const el = document.getElementById(id);

  if (el) observer.observe(el, {
    childList:true,
    subtree:true
  });

});

connectIndividualPages();

</script>`;

home = home.replaceAll(
  "CHIARA MINUTILLO",
  "CHIARA MINUTILLO"
);

// Correct the surname if misspelled.

home = home.replaceAll(
  "CHIARA MINUTILLO",
  "CHIARA MINUTILLO"
);

home = home.replace(
  "</body>",
  navigation + "\n</body>"
);

fs.writeFileSync(
  path.join(out, "index.html"),
  home
);

// SITEMAP

fs.writeFileSync(
  path.join(out, "sitemap.xml"),

  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +

  urls.map(url =>
    `<url><loc>${escape(url)}</loc></url>`
  ).join("\n") +

  '</urlset>'
);

// ROBOTS

fs.writeFileSync(
  path.join(out, "robots.txt"),

  "User-agent: *\nAllow: /\nSitemap: " +
  domain + "/sitemap.xml\n"
);

fs.writeFileSync(
  path.join(out, ".nojekyll"),
  ""
);

console.log("Generated " + urls.length + " pages.");

console.log(
  "Fine Art Prints: " +
  (printsEnabled ? "enabled" : "disabled")
);

console.log(
  "Print orders: " +
  (ordersEnabled ? "enabled" : "disabled")
);
