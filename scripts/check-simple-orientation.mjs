import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { Script } from "node:vm";

const read = path => readFileSync(path,"utf8");
const home = read("index.html");
const app = read("iha-app.js");
const css = read("iha-app.css");

// Portada (31/12/2026): el texto en español ya viene en la página; iha-app.js la vuelve interactiva y traduce con tr-xx.js.
assert.ok(home.includes('href="iha-app.css'),"Homepage links its own stylesheet");
assert.match(home, /<script src="iha-app\.js[^"]*" defer><\/script>/, "The app is an external, cacheable script");
assert.ok(home.length<60000,"The homepage document stays light: "+home.length+" bytes");
assert.match(home, /<main id="app"><section class="os-simple-home ihx-shell">/, "The Spanish homepage is readable without JavaScript");
assert.equal((home.match(/<article class="ihx-profile"/g)||[]).length,3,"Three profiles in the static homepage");
for(const href of ["#alojamiento","#anfitrion","/es/prepare-su-caso/?situation=hebergement&amp;profile=professional"])assert.ok(home.includes('class="ihx-button" href="'+href+'"'),"Profile action "+href);
assert.equal((home.match(/class="os-spotlight"/g)||[]).length,0,"Old technical banner removed");
assert.ok(app.includes('"#orientar-" + cs.id'),"Search leads to the matching orientation");
assert.ok(app.includes("O = campo.value.trim()"),"Search keeps the entered phrase");
assert.ok(home.includes('data-nav="guide"'), "Guide remains in top nav");
assert.match(home, /<a[^>]*id="iha-offer-nav"[^>]*href="\/es\/servicios-y-precios\/"/, "Pricing menu links to the single services page");
assert.ok(home.includes('href="#como-trabajamos"'),"How we work is reachable from the homepage");
assert.ok(home.includes('<script src="/iha-routes.js'),"In-app copies redirect to their single static page");
assert.ok(home.includes('data-t="navZona"')&&home.includes('data-t="navExpress"'),"Secondary orientation links localized");
assert.ok(!css.includes("14px/1.2 inherit"),"Valid font declarations");
assert.match(css, /@media \(max-width: ?700px\)/,"Mobile layout defined");
assert.ok(!(home+app).includes('os-technology-tab')&&!(home+app).includes('os-ai-agents-tab'),"Internal concept tabs removed from the homepage");
new Script(app,{filename:"iha-app.js"});
for(const l of ["en","fr","pt"]){
  // Cada texto visible en español tiene su traducción: las claves deben existir en la aplicación.
  const sandbox={window:{}};new Script(read("tr-"+l+".js")).runInNewContext(sandbox);
  const dic=sandbox.window.IHA_LEGAL_TR[l];assert.ok(Object.keys(dic).length>1000,l+" dictionary loaded");
  const huerfanas=Object.keys(dic).filter(k=>!app.includes(JSON.stringify(k).slice(1,-1))&&!app.includes(k.replace(/'/g,"\\'")));
  assert.deepEqual(huerfanas.slice(0,5),[],l+": translations whose Spanish text no longer exists in iha-app.js");
}

const scripts = [...home.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
const csp = home.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
assert.ok(csp,"Strict Content Security Policy is required");
const scriptSource = csp.match(/script-src ([^;]+);/)?.[1];
assert.ok(scriptSource,"CSP must include a script-src directive");
assert.ok(!scriptSource.includes("'unsafe-inline'"),"Inline scripts must use SHA-256 hashes, not unsafe-inline");
let executableScripts=0;
for(const [,attrs,body] of scripts){
  if(attrs.includes("src="))continue;
  const digest=createHash("sha256").update(body,"utf8").digest("base64");
  assert.ok(scriptSource.includes("'sha256-"+digest+"'"),"CSP hash missing or stale for inline script");
  if(attrs.includes("application/ld+json")){JSON.parse(body);continue;}
  if(body.trim()){new Script(body,{filename:"index.html:inline-script"});executableScripts++;}
}
assert.ok(executableScripts>=2,"Homepage JavaScript syntax validated");

// Arquitectura simple (27/11/2026): páginas fusionadas → página de renvío sin indexar.
const moved={"legal-360":"#como-trabajamos","digital-justice-os":"#como-trabajamos","ai-agents":"#como-trabajamos"};
const servicesSlug={es:["servicios","servicios-y-precios"],en:["services","services-and-prices"],fr:["services","services-et-prix"],pt:["servicos","servicos-e-precos"]};
for(const lang of ["es","en","fr","pt"]){
  for(const [dir,hash] of Object.entries(moved)){
    if(lang==="es"&&dir==="ai-agents")continue;
    const stub=read(lang+"/"+dir+"/index.html");
    assert.ok(stub.includes('content="noindex')&&stub.includes("url=/?lang="+lang+hash),lang+"/"+dir+" redirects to how we work");
  }
  const [old,now]=servicesSlug[lang];
  assert.ok(read(lang+"/"+old+"/index.html").includes("url=/"+lang+"/"+now+"/"),lang+" catalogue index redirects to the single services page");
  const hub=read(lang+"/index.html");
  assert.ok(!/href="[^"]*(legal-360|digital-justice-os)\//.test(hub),lang+" hub no longer links merged pages");
}
assert.ok(read("ai-agents/index.html").includes("url=/?lang=es#como-trabajamos"),"Agents page redirects");
assert.ok(read("zona-prueba/index.html").includes("url=/orientador/"),"Test page redirects to the area guide");
assert.ok(existsSync("orientador/index.html"),"Geographic guidance kept");
const routes=read("iha-routes.js");
assert.ok(routes.includes('"caso":')&&routes.includes('"servicio":'),"Route map generated");
console.log("IHA simplified orientation: static checks and inline JavaScript parsing passed.");
