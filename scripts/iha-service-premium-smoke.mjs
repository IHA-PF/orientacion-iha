import assert from "node:assert/strict";
import { readdir, mkdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
const routeMap=JSON.parse(readFileSync("iha-routes.js","utf8").match(/var M=(\{[^\n]+\});/)[1]);
const archivedPaths=new Set(Object.values(routeMap.caso).flatMap(m=>Object.entries(m).filter(([key])=>/^t-/.test(key)||(/^o-/.test(key)&&key!=="o-arriendo")||["a-paquete","p-marketplace"].includes(key)).map(([,path])=>path)));
import { chromium } from "playwright";
const base="http://127.0.0.1:8765";
const dirs={es:"es/servicios",en:"en/services",fr:"fr/services",pt:"pt/servicos"};
const plans={es:"es/plan-anfitrion-en-regla",en:"en/host-compliance-plan",fr:"fr/abonnement-hote-en-regle",pt:"pt/plano-anfitriao-em-dia"};
const browser=await chromium.launch({headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:900}});
const screenshotNames={
 "es/servicios/analisis-de-su-caso":"service-analysis-desktop.png",
 "fr/services/verification-logement-en-regle":"service-housing-fr-desktop.png",
 "pt/plano-anfitriao-em-dia":"service-host-plan-pt-desktop.png"
};
await mkdir("test-artifacts",{recursive:true});
let count=0;
try{
 for(const [lang,dir] of Object.entries(dirs)){
  const items=(await readdir(dir,{withFileTypes:true})).filter(x=>x.isDirectory()).map(x=>dir+"/"+x.name).filter(path=>existsSync(path+"/index.html"));
  assert.equal(items.length,16,lang+" exactly 16 detailed offers (excluding annual plan)");
  items.push(plans[lang]);
  for(const path of items){
   const page=await ctx.newPage();
   const errors=[];page.on("pageerror",err=>errors.push(err.message));
   const res=await page.goto(base+"/"+path+"/",{waitUntil:"domcontentloaded",timeout:30000});
   assert.equal(res?.status(),200,path+" returned non-200");
   const archived=/(?:curso-|cours-|online-course-|plan-consulta-|forfait-questions-|question-plan-|plano-consulta-|modelos-para-|templates-for-|modeles-pour-|pack-empezar-|start-compliant-pack-|pack-demarrer-|pack-comecar-)/.test(path);
   if(archived){
    await page.locator("h1").waitFor({state:"visible",timeout:10000});
    assert.equal(await page.locator("h1").count(),1,path+" archive heading");
    assert.equal(await page.locator("a[href*='#servicios-']").count(),0,path+" no legacy purchase links");
    assert.ok(await page.locator("details").count()>=1,path+" old terms remain accessible");
    assert.equal(await page.locator(".langs a[hreflang]").count(),3,path+" archive language links");
    assert.deepEqual(errors,[],path+" browser exceptions");
    await page.close();
    count++;
    continue;
   }
   const hero=page.locator(".iha-service-hero");
   await hero.waitFor({state:"visible",timeout:10000});
   assert.equal(await page.locator("main.w h1").count(),1,path+" needs a single original h1");
   assert.equal(await hero.locator("a.iha-service-hero-action").count(),1,path+" first CTA missing");
   const cta=hero.locator("a.iha-service-hero-action"), original=page.locator(".iha-service-aside .cta a.go");
   assert.equal(await cta.getAttribute("href"),await original.getAttribute("href"),path+" original service link");
   if(await cta.evaluate(el=>el.classList.contains("iha-request-action"))){
    await page.locator("link#iha-brand-theme").waitFor({state:"attached"});
    await page.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector(".iha-request-emphasis")).minHeight)>=62);
    assert.ok(await cta.evaluate(el=>el.getBoundingClientRect().height>=61),path+" prominent request target");
    assert.equal(await cta.evaluate(el=>getComputedStyle(el).animationName),"iha-request-nudge",path+" finite animation");
    const labels={es:"Solicitar este servicio",en:"Request this service",fr:"Demander cette prestation",pt:"Solicitar este serviço"};
    const lang=path.split("/").filter(Boolean)[0];
    assert.ok((await cta.innerText()).includes(labels[lang]),path+" professional CTA label");
    assert.equal(await cta.evaluate(el=>getComputedStyle(el).animationIterationCount),"3");
    await page.emulateMedia({reducedMotion:"reduce"});
    assert.equal(await cta.evaluate(el=>getComputedStyle(el).animationName),"none",path+" reduced motion");
    await page.emulateMedia({reducedMotion:"no-preference"});
   }
   assert.equal(await page.locator(".iha-service-layout").count(),1,path+" structure missing");
   assert.equal(await page.locator(".iha-service-steps .iha-service-step").count(),3,path+" must show 3 process steps");
   assert.ok(await page.locator("main details.iha-service-question").count()>=2,path+" FAQ derived from existing terms");
   const sidebar=page.locator(".iha-service-aside");
   assert.equal(await sidebar.locator("section").count(),2,path+" must preserve pricing and contact sections");
   assert.ok((await sidebar.locator("section").first().innerText()).length>40,path+" price panel absent");
   assert.ok((await page.locator(".iha-service-details section").count())>=3,path+" included/excluded/terms incomplete");
   assert.equal(await page.locator(".langs a[hreflang]").count(),3,path+" language links missing");
   const dim=await page.evaluate(()=>({vw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth}));
   assert.ok(dim.sw<=dim.vw+10,path+" has horizontal overflow "+JSON.stringify(dim));
   const upcoming=/(?:curso-en-linea|online-course|cours-en-ligne|curso-on-line|auditoria-de-trans|audit-de-transition|zoning-plan-pot|auditoria-de-transicao)/.test(path);
   assert.equal(await hero.locator(".iha-service-state").count(),upcoming?1:0,path+" upcoming status wrong");
   await page.locator("body.iha-nav-ready").waitFor({state:"attached"});
   const related=await page.locator("main section.rel a[href]").evaluateAll(a=>a.map(x=>new URL(x.href).pathname));
   assert.ok(related.every(p=>!archivedPaths.has(p)),path+" no non-housing related links");
   assert.deepEqual(errors,[],path+" browser exceptions");
   if(screenshotNames[path])await page.screenshot({path:"test-artifacts/"+screenshotNames[path],fullPage:false});
   await page.close();
   count++;
  }
  // El índice del catálogo se fusionó con «Servicios y precios» (27/11/2026): una sola página de precios.
  const prices={es:"servicios-y-precios",en:"services-and-prices",fr:"services-et-prix",pt:"servicos-e-precos"}[lang];
  const catalog=await ctx.newPage();
  await catalog.goto(base+"/"+dir+"/#hosts",{waitUntil:"domcontentloaded"});
  await catalog.waitForURL(u=>u.pathname==="/"+lang+"/"+prices+"/"&&u.hash==="#hosts",{timeout:10000});
  assert.equal(await catalog.locator("[aria-labelledby='iha-offer-title'] article").count(),3,lang+" three doors");
  const photos=catalog.locator(".price-choices img");
  assert.deepEqual(await photos.evaluateAll(imgs=>imgs.map(img=>new URL(img.src).pathname)),["/assets/vivienda-huespedes.webp","/assets/vivienda-anfitriones.webp","/assets/vivienda-profesionales.webp"]);
  await photos.evaluateAll(async imgs=>{await Promise.all(imgs.map(img=>img.decode()));if(imgs.some(img=>img.naturalWidth<1000))throw new Error("Housing photo resolution");});
  const choices=catalog.locator("[data-price-choice]");
  assert.deepEqual(await choices.evaluateAll(x=>x.map(b=>b.dataset.priceChoice)),["0","2","1"]);
  for(const i of ["0","2","1"]){
   await catalog.locator('[data-price-choice="'+i+'"]').click();
   assert.equal(await catalog.locator('[data-price-panel]:visible').count(),1);
   assert.equal(await catalog.locator('[data-price-panel]:visible').getAttribute("data-price-panel"),i);
   assert.equal(new URL(catalog.url()).hash,({"0":"#guests","1":"#professionals","2":"#hosts"})[i]);
  }
  assert.equal(await catalog.locator("#price-1 .housing-professional-plan").count(),1);
  assert.equal(await catalog.locator('#price-1 a[href*="profile=professional"]').count(),1);
  assert.ok(await catalog.locator('#price-0 a[href*="fraud"]').count());
  await catalog.goto(base+"/"+lang+"/"+prices+"/#hosts");
  await catalog.locator("#price-2:visible").waitFor();
  assert.equal(await catalog.locator('[data-price-panel]:visible').getAttribute("data-price-panel"),"2");
  await catalog.goto(base+"/"+lang+"/"+prices+"/#professionals");
  await catalog.locator("#price-1:visible").waitFor();
  assert.equal(await catalog.locator('[data-price-panel]:visible').getAttribute("data-price-panel"),"1");
  if(lang==="es")await catalog.screenshot({path:"test-artifacts/service-catalog-es-desktop.png",fullPage:false});
  await catalog.close();
 }
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 for(const [lang,path] of Object.entries({es:"es/servicios/analisis-de-su-caso",en:"en/services/host-alerts",fr:"fr/services/reclamation-apres-votre-depart",pt:"pt/plano-anfitriao-em-dia"})){
  const page=await mobile.newPage();
  await page.goto(base+"/"+path+"/",{waitUntil:"domcontentloaded"});
  await page.locator(".iha-service-hero").waitFor({state:"visible"});
  const metrics=await page.evaluate(()=>({vw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth,columns:getComputedStyle(document.querySelector(".iha-service-layout")).gridTemplateColumns}));
  assert.ok(metrics.sw<=metrics.vw+10,lang+" mobile overflow "+JSON.stringify(metrics));
  assert.equal(await page.locator(".iha-service-steps .iha-service-step").count(),3);
  const cta=page.locator(".iha-request-emphasis");
  await cta.waitFor({state:"visible"});
  await page.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector(".iha-request-emphasis")).minHeight)>=62);
  const rect=await cta.boundingBox();
  assert.ok(rect.height>=61&&rect.width>=250,lang+" large mobile action");
  await page.emulateMedia({reducedMotion:"reduce"});
  assert.equal(await cta.evaluate(el=>getComputedStyle(el).animationName),"none");

  if(lang==="es")await page.screenshot({path:"test-artifacts/service-mobile-es.png",fullPage:false});
  await page.close();
 }
 await mobile.close();
 console.log("Premium service test passed: "+count+" individual pages, four services pages, four mobile samples.");
}finally{await ctx.close();await browser.close();}