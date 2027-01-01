import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const langs=["es","en","fr","pt"];
for(const l of langs){
 const s=read(l+"/index.html");
 assert.ok(!s.includes("general-library"));
 assert.equal((s.match(/id="housing-rentals"/g)||[]).length,1);
 assert.match(s,/<section id="other-platforms">/);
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
console.log("Housing navigation, adviser contact for other platforms and explicit-send intake: static checks passed");

const catalogues={es:"servicios-y-precios",en:"services-and-prices",fr:"services-et-prix",pt:"servicos-e-precos"};
for(const [lang,path] of Object.entries(catalogues)){
 const s=read(lang+"/"+path+"/index.html");
 const guest=s.match(/<section id="price-0"[^>]*>([\s\S]*?)<\/section>/)[1];
 const pro=s.match(/<section id="price-1"[^>]*>([\s\S]*?)<\/section>/)[1];
 assert.match(guest,/<summary>[^<]*(?:1\.280\.000|1,280,000|1\s280\s000)[^<]*<\/summary>/,lang+" fraud price preserved");
 assert.match(guest,/profile=guest/);
 assert.match(pro,/728[.,\s]000/);
 assert.match(pro,/profile=professional/);
 assert.ok(!/<summary>[^<]*<p>/.test(guest));
}
console.log("Sector catalogue prices, profile links and professional plans verified");

assert.match(read("index.html"),/<script src="\/iha-navigation\.js[^"]*" defer>/);

const publicHome=read("index.html")+read("iha-app.js")+read("tr-en.js");
assert.ok(!publicHome.includes("Cuéntenos qué pasó. Le mostramos sus opciones en Colombia."));
assert.ok(publicHome.includes("O cuéntelo con sus palabras")&&publicHome.includes("Or tell us in your own words"));
// Solo vivienda: los cuestionarios y la carta no ofrecen temas de otros sectores; llevan al asesor.
assert.ok(!/(Ofrezco en ella: anfitrión o vendedor|Trabajo en ella: conductor o repartidor)/.test(publicHome));
assert.match(publicHome,/"a-cancelacion", "a-sobreventa", "a-desalojo", "a-anuncio", "a-cobros"\]/);
console.log("Professional orientation wording and restricted housing shortcuts verified");

assert.match(publicHome,/a\.exTypes = a\.exTypes\.filter\(\(\w+\) => \["app", "hotel", "arriendo", "anf"\]\.includes\(\w+\.k\)\)/);
const expressSlugs={es:"via-express-cancelaciones-y-urgencias",en:"express-cancellations-and-emergencies",fr:"voie-express-annulations-et-urgences",pt:"via-expressa-cancelamentos-e-urgencias"};
for(const [lang,slug] of Object.entries(expressSlugs))assert.ok(!/href="[^"]*#express-(?:t-|o-entrega|p-marketplace|o-evento|o-fraude|o-transferencia)/.test(read(lang+"/"+slug+"/index.html")),lang+" express scope");

const routeMap=JSON.parse(read("iha-routes.js").match(/var M=(\{[^\n]+\});/)[1]);
const guideKeys=["a-cancelacion","a-anuncio","a-desalojo","a-cobros","a-dano","a-sobreventa","p-cuenta","p-pagos","p-anuncio","r-desalojo","o-arriendo","r-inmobiliaria"];
const headings={es:"Marco jurídico aplicable",en:"Applicable legal framework",fr:"Cadre juridique applicable",pt:"Marco jurídico aplicável"};
for(const lang of langs)for(const key of guideKeys){const s=read(routeMap.caso[lang][key].slice(1)+"index.html");assert.ok(s.includes("<h2>"+headings[lang]+"</h2>"),lang+" "+key+" professional heading");const rel=s.match(/<section class="rel">[\s\S]*?<\/section>/)?.[0]||"";for(const [other,path] of Object.entries(routeMap.caso[lang]))if(/^t-/.test(other)||(/^o-/.test(other)&&other!=="o-arriendo")||["a-paquete","p-marketplace"].includes(other))assert.ok(!rel.includes('href="../'+path.slice(4)+'"'),lang+" "+key+" outside commercial scope");}
console.log("48 priority housing guide headings and related links checked");

for(const lang of langs){const cat=read(lang+"/"+catalogues[lang]+"/index.html"),after=read(routeMap.servicio[lang].viaje.slice(1)+"index.html");for(const html of [cat,after])assert.ok(!/(alojamiento, vuelo, agencia o compra|accommodation, flight, agency or purchase|hébergement, vol, agence ou achat|hospedagem, voo, agência ou compra)/.test(html),lang+" current accommodation-only scope");}

const paises={es:" en Colombia",en:" in Colombia",fr:" en Colombie",pt:" na Colômbia"};
const additionalGuideKeys=["r-larga","a-quiero-cancelar","h-comprar","h-registros","h-pot","h-lista","h-rnt","h-impuestos","h-finca","h-huesped","h-ph"];
for(const lang of langs){
 const hub=read(lang+"/index.html"),archive=hub.indexOf('<section id="other-platforms">');
 assert.ok(archive>0);
 for(const key of [...guideKeys,...additionalGuideKeys]){
  const path=routeMap.caso[lang][key],s=read(path.slice(1)+"index.html");
  const title=s.match(/<h1>([^<]+)<\/h1>/)?.[1];
  // El título de la pestaña es el de la ficha; si cabe, añade el país para que se entienda en un buscador.
  assert.ok(title&&["",paises[lang]].some(pais=>s.includes("<title>"+title+pais+" | IHA</title>")),lang+" "+key+" page title");
  assert.ok(hub.slice(0,archive).includes('href="'+path.slice(4)+'">'+title+'</a>'),lang+" "+key+" matching guide index");
  assert.ok(s.includes("<h2>"+headings[lang]+"</h2>"),lang+" "+key+" legal framework");
 }
 for(const key of ["a-paquete","p-marketplace"]){
  const href='href="'+routeMap.caso[lang][key].slice(4)+'"';
  assert.ok(!hub.slice(0,archive).includes(href)&&hub.slice(archive).includes(href),lang+" other platforms go to an adviser");
 }
 const ev=read(routeMap.pruebas[lang].slice(1)+"index.html");
 assert.ok(!ev.includes("evidence-reference"),lang+" evidence guide covers housing only");
}
console.log("92 housing guide titles synchronized; no guidance on other sectors");

const finalNav=JSON.parse(read("iha-navigation.js").match(/const MENUS=(\{[^\n]+\});/)[1]);
for(const lang of langs){
 const menu=finalNav[lang].menus[1],catalogue="/"+lang+"/"+catalogues[lang]+"/";
 assert.deepEqual(menu.groups.map(g=>g.items.map(i=>i[2])),["guests","hosts","professionals"].map(id=>[catalogue+"#"+id]),lang+" canonical service destinations");
 const cat=read(catalogue.slice(1)+"index.html");
 for(const key of ["viaje","fraude"]){const path=routeMap.servicio[lang][key],title=read(path.slice(1)+"index.html").match(/<h1>([^<]+)<\/h1>/)?.[1];assert.ok(title,lang+" service title retained");const relative="../"+path.slice(4);assert.ok(cat.includes('href="'+relative+'"')||cat.includes('href="'+path+'"'),lang+" service accessible from canonical catalogue");}
}
