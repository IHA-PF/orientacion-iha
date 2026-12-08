import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const langs=["es","en","fr","pt"];
for(const l of langs){
 const s=read(l+"/index.html");
 assert.equal((s.match(/id="general-library"/g)||[]).length,1);
 assert.equal((s.match(/id="housing-rentals"/g)||[]).length,1);
 assert.match(s,/<section id="general-library">[\s\S]*?<details>/);
}
const n=JSON.parse(read("iha-navigation.js").match(/const MENUS=(\{[^\n]+\});/)[1]);
for(const l of langs){
 assert.equal(n[l].menus[0].groups.length,3);
 assert.ok(n[l].menus[0].groups[2].items[0][2].includes("profile=professional"));
 assert.ok(n[l].menus[2].groups.every(g=>g.items.every(x=>!x[2].includes("#general-library"))));
 assert.ok(n[l].menus[0].groups.every(g=>g.items.every(i=>!/#(?:transporte|otros)$/.test(i[2]))));
}
const intake=read("iha-intake.js");
for(const f of ["intake-profile","intake-platform","intake-issue"])assert.ok(intake.includes(f));
assert.match(intake,/for \(const field of fields\)/);
assert.ok(!/\bfetch\s*\(|localStorage|sessionStorage/.test(intake));
console.log("Housing navigation, retained guide library and explicit-send intake: static checks passed");

const catalogues={es:"servicios-y-precios",en:"services-and-prices",fr:"services-et-prix",pt:"servicos-e-precos"};
for(const [lang,path] of Object.entries(catalogues)){
 const s=read(lang+"/"+path+"/index.html");
 const archive=read(lang+"/"+path+"/condiciones.html");
 assert.equal((s.match(/class="core-offer card"/g)||[]).length,4,lang+" four core offers");
 for(const id of ["diagnostico","controversias","proteccion","profesionales"])assert.ok(s.includes('id="'+id+'"'));
 assert.match(s,/62[.,\s]800/);
 assert.match(s,/280[.,\s]000/);
 assert.match(s,/92[.,\s]800/);
 assert.match(s,/profile=professional/);
 assert.match(archive,/1[.,\s]280[.,\s]000/);
 assert.match(archive,/728[.,\s]000/);
 assert.ok(s.includes('href="condiciones.html"'));
 assert.ok(!s.includes('iha-offer-catalog"><summary>'));
}
console.log("Sector catalogue prices, profile links and professional plans verified");

assert.ok(read("index.html").includes("iha-navigation.js?v=20261207-glass-scene"));

const publicHome=read("index.html");
assert.ok(!publicHome.includes("Cuéntenos qué pasó. Le mostramos sus opciones en Colombia."));
assert.ok(publicHome.includes('"question":"Descripción de la situación"'));
assert.ok(publicHome.includes('"question":"Description of the situation"')||publicHome.includes('"question":"Description of your situation"'));
assert.ok(!publicHome.includes('[["Reservas","alojamiento"],["Viajes","transporte"],["Compras","otros"],["Otras apps","plataforma"]]'));
console.log("Professional orientation wording and restricted housing shortcuts verified");

assert.ok(publicHome.includes('a.exTypes=a.exTypes.filter(e=>["app","hotel","arriendo","anf"].includes(e.k))'));
const expressSlugs={es:"via-express-cancelaciones-y-urgencias",en:"express-cancellations-and-emergencies",fr:"voie-express-annulations-et-urgences",pt:"via-expressa-cancelamentos-e-urgencias"};
for(const [lang,slug] of Object.entries(expressSlugs))assert.ok(!/href="[^"]*#express-(?:t-|o-entrega|p-marketplace|o-evento|o-fraude|o-transferencia)/.test(read(lang+"/"+slug+"/index.html")),lang+" express scope");

const routeMap=JSON.parse(read("iha-routes.js").match(/var M=(\{[^\n]+\});/)[1]);
const guideKeys=["a-cancelacion","a-anuncio","a-desalojo","a-cobros","a-dano","a-sobreventa","p-cuenta","p-pagos","p-anuncio","r-desalojo","o-arriendo","r-inmobiliaria"];
const headings={es:"Marco jurídico aplicable",en:"Applicable legal framework",fr:"Cadre juridique applicable",pt:"Marco jurídico aplicável"};
for(const lang of langs)for(const key of guideKeys){const s=read(routeMap.caso[lang][key].slice(1)+"index.html");assert.ok(s.includes("<h2>"+headings[lang]+"</h2>"),lang+" "+key+" professional heading");const rel=s.match(/<section class="rel">[\s\S]*?<\/section>/)?.[0]||"";for(const [other,path] of Object.entries(routeMap.caso[lang]))if(/^t-/.test(other)||(/^o-/.test(other)&&other!=="o-arriendo")||["a-paquete","p-marketplace"].includes(other))assert.ok(!rel.includes('href="../'+path.slice(4)+'"'),lang+" "+key+" outside commercial scope");}
console.log("48 priority housing guide headings and related links checked");

for(const lang of langs){const cat=read(lang+"/"+catalogues[lang]+"/index.html"),after=read(routeMap.servicio[lang].viaje.slice(1)+"index.html");for(const html of [cat,after])assert.ok(!/(alojamiento, vuelo, agencia o compra|accommodation, flight, agency or purchase|hébergement, vol, agence ou achat|hospedagem, voo, agência ou compra)/.test(html),lang+" current accommodation-only scope");}

const additionalGuideKeys=["r-larga","a-quiero-cancelar","h-comprar","h-registros","h-pot","h-lista","h-rnt","h-impuestos","h-finca","h-huesped","h-ph"];
for(const lang of langs){
 const hub=read(lang+"/index.html"),archive=hub.indexOf('<section id="general-library">');
 assert.ok(archive>0);
 for(const key of [...guideKeys,...additionalGuideKeys]){
  const path=routeMap.caso[lang][key],s=read(path.slice(1)+"index.html");
  const title=s.match(/<h1>([^<]+)<\/h1>/)?.[1];
  assert.ok(title&&s.includes("<title>"+title+" | IHA</title>"),lang+" "+key+" page title");
  assert.ok(hub.slice(0,archive).includes('href="'+path.slice(4)+'">'+title+'</a>'),lang+" "+key+" matching guide index");
  assert.ok(s.includes("<h2>"+headings[lang]+"</h2>"),lang+" "+key+" legal framework");
 }
 for(const key of ["a-paquete","p-marketplace"]){
  const href='href="'+routeMap.caso[lang][key].slice(4)+'"';
  assert.ok(!hub.slice(0,archive).includes(href)&&hub.slice(archive).includes(href),lang+" archival topics");
 }
 const ev=read(routeMap.pruebas[lang].slice(1)+"index.html");
 const reference=ev.match(/<details class="evidence-reference">[\s\S]*?<\/details>/)?.[0]||"";
 assert.equal((reference.match(/<h3>/g)||[]).length,4,lang+" archived evidence sections");
 assert.ok(!/<details class="evidence-reference"[^>]*open/.test(ev));
}
console.log("92 housing guide titles synchronized; four evidence guides retain archival information");

const finalNav=JSON.parse(read("iha-navigation.js").match(/const MENUS=(\{[^\n]+\});/)[1]);
for(const lang of langs){
 const menu=finalNav[lang].menus[1],catalogue="/"+lang+"/"+catalogues[lang]+"/";
 assert.deepEqual(menu.groups.map(g=>g.items.map(i=>i[2])),["guests","hosts","professionals"].map(id=>[catalogue+"#"+id]),lang+" canonical service destinations");
 const cat=read(catalogue.slice(1)+"condiciones.html");
 for(const key of ["viaje","fraude"]){const path=routeMap.servicio[lang][key],title=read(path.slice(1)+"index.html").match(/<h1>([^<]+)<\/h1>/)?.[1];assert.ok(title,lang+" service title retained");const relative="../"+path.slice(4);assert.ok(cat.includes('href="'+relative+'"')||cat.includes('href="'+path+'"'),lang+" service accessible from canonical catalogue");}
}
