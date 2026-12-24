
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const domain = 'https://unspokenstories.it';
const out = '_site';
const ctx = vm.createContext({window:{}});

function load(file, extra='') {
  vm.runInContext(
    fs.readFileSync(file,'utf8')+extra,ctx
  );
}

load('photos.js','\nwindow.photos = photos;');
load('journal.js');
load('site.js');

if(fs.existsSync('prints.js')) load('prints.js');

const {
  photos,
  journal,
  siteConfig:config={},
  prints=[],
  printFormats=[],
  printConfig={}
}=ctx.window;

const fine=config.fineArt||{};

const enabled=
  config.printsEnabled===true &&
  fine.enabled===true;

const orders=
  enabled &&
  fine.ordersEnabled===true &&
  printConfig.ordersEnabled===true &&
  config.contactEnabled &&
  config.formEndpoint &&
  config.privacy?.it &&
  config.privacy?.en;

let home=fs.readFileSync('index.html','utf8');

const match=home.match(
  /const collections\s*=\s*(\[[\s\S]*?\]);/
);

if(!match) throw Error('Collections not found');

const collections=vm.runInContext(match[1],ctx);

const css=home.match(
  /<style>([\s\S]*?)<\/style>/
)[1];

const esc=v=>String(v??'')
  .replace(/&/g,'&amp;')
  .replace(/</g,'&lt;')
  .replace(/>/g,'&gt;')
  .replace(/"/g,'&quot;')
  .replace(/'/g,'&#39;');

const slug=v=>String(v)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g,'-')
  .replace(/^-|-$/g,'');

const photo=p=>
  '/photo/'+slug(p.src.replace(/\.[^.]+$/,''))+'/';

const article=j=>
  '/journal/'+(j.slug||slug(j.title.split(' — ')[0]))+'/';

const collection=c=>
  '/collection/'+c.id+'/';

const print=p=>
  '/prints/'+slug(p.id||p.title)+'/';

const bi=(it,en,tag='p')=>
  `<${tag} data-it="${esc(it)}" data-en="${esc(en)}">${esc(it)}</${tag}>`;

const link=(url,it,en)=>
  `<a href="${esc(url)}" data-it="${esc(it)}" data-en="${esc(en)}">${esc(it)}</a>`;

const image=p=>
  `<img class="main-image" src="/${esc(p.src)}" alt="${esc(p.title)}"><p class="credit">© Chiara Minutillo</p>`;

fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});

for(const name of fs.readdirSync('.')) {

  if(
    name.startsWith('.')||
    [
      out,
      'build.mjs',
      'node_modules',
      'photo',
      'journal',
      'collection',
      'prints'
    ].includes(name)
  ) continue;

  fs.cpSync(
    name,
    path.join(out,name),
    {recursive:true}
  );
}

const urls=[domain+'/'];

function write(route,html){

  const folder=path.join(out,route.slice(1));

  fs.mkdirSync(folder,{recursive:true});

  fs.writeFileSync(
    path.join(folder,'index.html'),
    html
  );

  urls.push(domain+route);
}

function page(
  title,
  description,
  src,
  route,
  body,
  type='website'
){

return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<title>${esc(title)} | Unspoken Stories</title>

<meta name="description" content="${esc(description)}">
<meta name="author" content="Chiara Minutillo">
<meta name="theme-color" content="#101010">

<link rel="canonical" href="${esc(domain+route)}">

<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${domain}/${esc(src||'cover.jpg')}">
<meta property="og:url" content="${esc(domain+route)}">
<meta property="og:site_name" content="Unspoken Stories">

<meta name="twitter:card" content="summary_large_image">

<style>
${css}

.main-image{
width:100%;
max-height:85vh;
object-fit:contain;
display:block;
margin:25px auto 0;
}

.credit{
text-align:right;
font-size:11px;
color:#c6ad85;
}

.share{
display:flex;
gap:12px;
flex-wrap:wrap;
}

.article-body{
white-space:pre-line;
line-height:1.9;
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

${enabled?'<a href="/#prints">Fine Art Prints</a>':''}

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

<a id="whatsapp"
target="_blank"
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

let lang='it';

try{
lang=localStorage.getItem('unspoken-language')==='en'?'en':'it';
}catch(e){}

const el=id=>document.getElementById(id);

function translate(){

document.documentElement.lang=lang;

document.querySelectorAll('[data-it]').forEach(x=>{
x.textContent=x.dataset[lang];
});

el('lang').textContent=lang==='it'?'EN':'IT';

}

el('lang').onclick=()=>{

lang=lang==='it'?'en':'it';

try{
localStorage.setItem('unspoken-language',lang);
}catch(e){}

translate();

};

async function copy(){

try{

await navigator.clipboard.writeText(location.href);

el('status').textContent=
lang==='it'?'Link copiato!':'Link copied!';

}catch(e){

prompt('Link',location.href);

}

}

el('copy').onclick=copy;

el('share').onclick=async()=>{

if(navigator.share){

try{
await navigator.share({
title:document.title,
url:location.href
});
}catch(e){}

}else{

await copy();

}

};

el('whatsapp').href=
'https://wa.me/?text='+
encodeURIComponent(document.title+' '+location.href);

translate();

</script>

<script type="module"
src="https://static.cloudflareinsights.com/beacon.min.js"
data-cf-beacon='{"token":"0ed83c19acf8449685692b6960720513"}'>
</script>

</body>
</html>`;

}

// PHOTO PAGES

for(const p of photos){

 const c=collections.find(
   c=>c.id===(p.collection||'in-transit')
 );

 
const related=journal.filter(
  j=>j.src===p.src ||
  (
    Array.isArray(j.sections) &&
    j.sections.some(
      s=>s.type==="image" && s.src===p.src
    )
  )
);


 const pr=enabled
   ?prints.find(x=>x.src===p.src)
   :null;

 write(
   photo(p),
   page(
     p.title,
     p.it,
     p.src,
     photo(p),
     `<section class="editorial">

<div class="eyebrow">

<a href="${c?collection(c):'/#portfolio'}">
${esc(c?.title||'Portfolio')}
</a>

/ ${esc(c?.category||'URBAN PHOTOGRAPHY')}

</div>

<h1>${esc(p.title)}</h1>

${image(p)}

${bi(p.it,p.en)}

<p>Photography by Chiara Minutillo</p>

${pr?link(
print(pr),
'Scopri la stampa Fine Art',
'Discover the Fine Art Print'
):''}

${related.map(j=>`

<div class="collection">

<div class="eyebrow">VISUAL JOURNAL</div>

<h3>${esc(j.title)}</h3>

${link(
article(j),
'Leggi la storia dietro la fotografia',
'Read the story behind the photograph'
)}

</div>

`).join('')}

</section>`
   )
 );

}


// JOURNAL — EDITORIAL COMPONENTS

function journalFigure(data){

  if(!data.src)return '';

  const picture=`
    <img
      src="/${esc(data.src)}"
      alt="${esc(data.title||'Unspoken Stories')}"
      loading="lazy"
      decoding="async">
  `;

  return `
<figure class="journal-figure">

${data.href
  ?`<a class="journal-photo-link"
       href="${esc(data.href)}">
       ${picture}
     </a>`
  :picture}

<figcaption class="journal-caption">

${data.title
  ?`<p class="journal-photo-title">
      ${esc(data.title)}
    </p>`
  :''}

${data.it||data.en
  ?`<div class="journal-caption-text">
      ${bi(data.it||'',data.en||'')}
    </div>`
  :''}

<p class="image-credit">
${esc(data.copyright||'© Chiara Minutillo')}
</p>

</figcaption>

</figure>`;

}


function journalSection(s){

  switch(s.type){

    case 'heading':

      return `
<div class="journal-heading">
${bi(s.it,s.en,'h2')}
</div>`;

    case 'text':

      return `
<div class="journal-text">
${bi(s.it,s.en,'div')}
</div>`;

    case 'image':

      return journalFigure(s);

    case 'signature':

      return `
<div class="journal-signature">
${bi(s.it,s.en,'div')}
</div>`;

    default:

      return '';

  }

}


// JOURNAL PAGES

for(const j of journal){

  const p=photos.find(
    p=>p.src===j.src
  );

  const structured=
    Array.isArray(j.sections) &&
    j.sections.length>0;

  const meta=[
    j.date,
    j.category
  ].filter(Boolean).join(' · ');

  const cover=j.src
    ?journalFigure({
      src:j.src,
      title:j.coverTitle||'',
      copyright:j.coverCopyright||
        '© Chiara Minutillo',
      href:j.coverLink||
        (p?photo(p):'')
    })
    :'';

  const content=structured
    ?j.sections.map(journalSection).join('')
    :`<div class="journal-text">
        ${bi(j.it,j.en,'div')}
      </div>`;

  const relatedPhotos=photos.filter(p=>
    p.src===j.src ||
    (
      structured &&
      j.sections.some(s=>
        s.type==='image' &&
        s.src===p.src
      )
    )
  );

  write(
    article(j),
    page(
      j.title,
      (j.it||'').split('\n\n')[0],
      j.src,
      article(j),

      `<section class="editorial">

<div class="eyebrow">
VISUAL JOURNAL
</div>

<h1 class="journal-title">
${esc(j.title)}
</h1>

<p class="journal-meta">
${esc(meta)}
</p>

${cover}

${content}

${relatedPhotos.length?`

<div class="fineart-block">

${bi(
'Le fotografie di questa storia',
'The photographs behind this story',
'h2'
)}

<div class="grid">

${relatedPhotos.map(p=>`

<figure class="journal-figure">

<a href="${photo(p)}">

<img
  src="/${esc(p.src)}"
  alt="${esc(p.title)}"
  loading="lazy">

</a>

<p class="image-credit">
© Chiara Minutillo
</p>

<h3>${esc(p.title)}</h3>

${link(
photo(p),
'Esplora la fotografia',
'Explore the photograph'
)}

</figure>

`).join('')}

</div>

</div>

`:''}

<div class="fineart-block">

${link(
'/#journal',
'Torna al Visual Journal',
'Back to the Visual Journal'
)}

</div>

</section>`,

      'article'
    )
  );

}

// COLLECTION PAGES

for(const c of collections){

 const items=photos.filter(
   p=>(p.collection||'in-transit')===c.id
 );

 write(
   collection(c),
   page(
     c.title,
     c.it,
     items[0]?.src,
     collection(c),

     `<section>

<div class="eyebrow">

${esc(c.number)} /
${esc(c.category||'URBAN PHOTOGRAPHY')}

</div>

<h1>${esc(c.title)}</h1>

${bi(c.it,c.en)}

<div class="grid">

${items.map(p=>`

<figure>

<a href="${photo(p)}">

<img loading="lazy"
src="/${esc(p.src)}"
alt="${esc(p.title)}">

<h3>${esc(p.title)}</h3>

</a>

${bi(p.it,p.en)}

</figure>

`).join('')}

</div>

${items.length?'':bi(
'Nuove fotografie in arrivo.',
'New photographs coming soon.'
)}

</section>`
   )
 );

}

// FINE ART PRINTS

function price(f,l){

return f.price==null
  ?(
    fine.pricePending?.[l]||
    (
      l==='it'
      ?'Prezzo da definire'
      :'Price to be announced'
    )
  )
  :new Intl.NumberFormat(
    l==='it'?'it-IT':'en-GB',
    {
      style:'currency',
      currency:printConfig.currency||'EUR'
    }
  ).format(f.price);

}

if(enabled) for(const p of prints){

 const ready=orders&&p.available===true;

 write(
   print(p),
   page(
     p.title+' — Fine Art Print',
     p.it,
     p.src,
     print(p),

     `<section class="editorial"
style="max-width:1000px">

<div class="eyebrow">
<a href="/#prints">FINE ART PRINTS</a>
</div>

<h1>${esc(p.title)}</h1>

<p class="fineart-subtitle">
Photography by Chiara Minutillo
</p>

<div class="print-frame">
${image(p)}
</div>

${bi(p.it,p.en)}

${bi(
ready?'Disponibile':'Disponibile prossimamente',
ready?'Available':'Coming soon'
)}

<div class="fineart-block">

${bi(
'Formati e materiali',
'Formats & Materials',
'h2'
)}

${bi(
'Formati indicativi, da confermare in base alle proporzioni originali.',
'Indicative sizes, subject to original proportions.'
)}

<div class="print-formats">

${printFormats.map(f=>`

<div class="print-format">

<h3>${esc(f.name)}</h3>

<p class="print-size">${esc(f.size)}</p>

${bi(f.it,f.en)}

${bi(price(f,'it'),price(f,'en'))}

</div>

`).join('')}

</div>

${bi(
fine.craftsmanship?.it,
fine.craftsmanship?.en
)}

</div>

<div class="fineart-block">

${bi(
'Edizioni e autenticità',
'Editions & Authenticity',
'h2'
)}

${bi(
fine.editionsText?.it,
fine.editionsText?.en
)}

</div>

<div class="fineart-block">

${bi(
'Disponibilità e richieste',
'Availability & Enquiries',
'h2'
)}

${ready?link(
'/?print='+encodeURIComponent(p.title)+'#print-request',
'Richiedi informazioni',
'Request Information'
):bi(
'Quest’opera non è ancora disponibile per l’acquisto.',
'This artwork is not yet available for purchase.'
)}

</div>

<p>

${link(
photo(p),
'Esplora la fotografia nel portfolio',
'Explore the photograph in the portfolio'
)}

</p>

<p>

${link(
'/#prints',
'Torna alla collezione Fine Art',
'Back to the Fine Art Collection'
)}

</p>

${bi(
fine.signature?.it,
fine.signature?.en
)}

</section>`
   )
 );

}

// HOMEPAGE NAVIGATION

const data=JSON.stringify({

photos:photos.map(p=>({
src:p.src,
url:photo(p)
})),

journal:journal.map(j=>({
title:j.title,
url:article(j)
})),

prints:enabled
?prints.map(p=>({
src:p.src,
url:print(p)
}))
:[]

}).replace(/</g,'\\u003c');

const navigation=`<script>

(()=>{

const data=${data};

function add(node,url,it,en){


if(
  !url ||
  node.querySelector(
    '.individual-link, .journal-permalink'
  )
)return;

const a=document.createElement('a');

a.className='individual-link';
a.href=url;

a.textContent=
document.documentElement.lang==='en'?en:it;

node.append(a);

}

function connect(){

document.querySelectorAll('#gallery figure').forEach(f=>{

const src=f.querySelector('img')?.getAttribute('src');

add(
f,
data.photos.find(p=>p.src===src)?.url,
'Esplora fotografia',
'Explore photograph'
);

});

document.querySelectorAll('#journalEntries article').forEach(f=>{

const title=f.querySelector('h3')?.textContent;

add(
f,
data.journal.find(j=>j.title===title)?.url,
'Apri articolo',
'Open article'
);

});

document.querySelectorAll('#printEntries figure').forEach(f=>{

const src=f.querySelector('img')?.getAttribute('src');

add(
f,
data.prints.find(p=>p.src===src)?.url,
'Scopri la stampa Fine Art',
'Discover the Fine Art Print'
);

});

document.querySelectorAll('#collections-menu a').forEach(a=>{

const href=a.getAttribute('href');

if(href?.startsWith('#')){
a.href='/collection/'+href.slice(1)+'/';
}

});

}

const observer=new MutationObserver(connect);

[
'gallery',
'journalEntries',
'printEntries',
'collections-menu'
].forEach(id=>{

const e=document.getElementById(id);

if(e)observer.observe(e,{
childList:true,
subtree:true
});

});

connect();

})();

</script>`;

home=home.replace(
  '</body>',
  ()=>navigation+'\n</body>'
);

fs.writeFileSync(
  path.join(out,'index.html'),
  home
);

// SITEMAP

fs.writeFileSync(
  path.join(out,'sitemap.xml'),

  '<?xml version="1.0" encoding="UTF-8"?>\n'+

  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+

  urls.map(u=>
    '<url><loc>'+esc(u)+'</loc></url>'
  ).join('\n')+

  '</urlset>'
);

// ROBOTS

fs.writeFileSync(
  path.join(out,'robots.txt'),

  'User-agent: *\nAllow: /\nSitemap: '+
  domain+
  '/sitemap.xml\n'
);

fs.writeFileSync(
  path.join(out,'.nojekyll'),
  ''
);

console.log('Generated '+urls.length+' pages.');

console.log(
  'Fine Art Prints: '+
  (enabled?'enabled':'disabled')
);

console.log(
  'Print orders: '+
  (orders?'enabled':'disabled')
);
