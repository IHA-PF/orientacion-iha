import assert from "node:assert/strict";
import {access, mkdir} from "node:fs/promises";
import {chromium} from "playwright";

const base="http://127.0.0.1:8765";
const languages=[["es","servicios","servicios-y-precios","analisis-de-su-caso"],["en","services","services-and-prices","case-analysis"],["fr","services","services-et-prix","analyse-de-votre-dossier"],["pt","servicos","servicos-e-precos","analise-do-seu-caso"]];
const browser=await chromium.launch();
await mkdir("test-artifacts",{recursive:true});
try {
 for(const [lang,catalog,price,analysis] of languages){
  const page=await browser.newPage({viewport:{width:1440,height:950},reducedMotion:"reduce"});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  for(const width of [390,820,1100,1440,1500]){
   await page.setViewportSize({width,height:950});
   // Arquitectura simple: el índice del catálogo, LEGAL 360 y Digital Justice OS son páginas de renvío.
   const urls=[["home","/?lang="+lang],["service","/"+lang+"/"+catalog+"/"+analysis+"/"],["pricing","/"+lang+"/"+price+"/"]];
   for(const [type,url] of urls){
    const response=await page.goto(base+url,{waitUntil:"domcontentloaded"});
    assert.equal(response.status(),200,url);
    await page.locator("body.iha-nav-ready").waitFor({state:"attached"});
    assert.equal(await page.locator("h1").count(),1,url+" headline");
    if(type==="home"){
     assert.equal(await page.locator(".profile-banner").count(),0,url+" no duplicate service cards");
     const cards=page.locator(".editorial-choice");
     await cards.first().waitFor({state:"visible"});
     assert.equal(await cards.count(),3,url+" three audience cards");
     for(const card of await cards.all()){
       assert.equal(await card.locator(".iha-card-photo").count(),1,url+" audience card photo");
       await access("."+new URL(await card.locator("a").getAttribute("href"),base).pathname+"index.html");
     }
     const tabs=page.locator("#iha-experience [role=tab]");
     await tabs.first().waitFor({state:"visible"});
     assert.equal(await tabs.count(),3);
     assert.equal(await tabs.locator(".service-visual").count(),0);
     assert.ok((await tabs.locator(".editorial-description").allTextContents()).every(text=>text.trim()));
     const accent=await page.locator(".legal360-intro-title em").evaluate(node=>getComputedStyle(node).color);
     assert.ok(accent&&accent!=="rgba(0, 0, 0, 0)",url+" visible emphasis");
     const orientation=page.locator(".editorial-choice .editorial-orientation");
     assert.equal(await orientation.count(),3);
     assert.equal(new Set(await orientation.allTextContents()).size,3);
     const destinations=(await orientation.evaluateAll(links=>links.map(link=>link.href))).map(href=>new URL(href));
     assert.deepEqual(destinations.map(url=>[url.pathname,url.hash]),[
       ["/"+lang+"/"+price+"/","#guests"],["/"+lang+"/"+price+"/","#hosts"],["/"+lang+"/"+price+"/","#professionals"]
     ]);
     assert.equal(await page.locator(".housing-platform-names span").count(),4);
     assert.equal(await page.locator(".housing-platform-strip").count(),1);
     const visuals=page.locator(".editorial-services .store-tabs");
     await visuals.scrollIntoViewIfNeeded();
     const bounds=await page.evaluate(()=>{
       const edges=selector=>{
         const {left,right}=document.querySelector(selector).getBoundingClientRect();
         return [Math.round(left),Math.round(right)];
       };
       return [edges(".iha-nav-layout"),edges(".os-premium-inner"),edges("#iha-experience > .store-wrap"),edges("footer > .foot-in")];
     });
     assert.deepEqual(bounds[2],bounds[3],url+" shared editorial and footer grid");
     assert.ok(bounds.every(([left,right])=>left>=-1&&right<=width+1&&right>left),url+" all sections within viewport "+JSON.stringify(bounds));
     const tops=await visuals.locator(".editorial-choice").evaluateAll(items=>items.map(item=>Math.round(item.getBoundingClientRect().top)));
     assert.equal(tops[0]===tops[2],width>760);
     if(lang==="es"&&width===1440){
       await visuals.screenshot({path:"test-artifacts/editorial-services-desktop.png"});
       const preview=await visuals.screenshot({type:"jpeg",quality:50});
       console.log("SERVICE_PREVIEW="+preview.toString("base64"));
     }
     if(lang==="es"&&width===390)await visuals.screenshot({path:"test-artifacts/editorial-services-mobile.png"});
     await tabs.first().focus();await page.keyboard.press("ArrowRight");
     assert.equal(await tabs.nth(1).getAttribute("aria-selected"),"true");
     assert.equal(await page.locator("#iha-experience [role=tabpanel]:visible").count(),1);
     // Los bloques internos (módulos LEGAL 360, estado de Digital Justice OS) ya no están en la portada.
     assert.equal(await page.locator("#iha-experience a[href*='#module-'], #iha-experience a[href*='digital-justice-os']").count(),0);
     await page.evaluate(()=>{document.activeElement.blur();scrollTo({top:0,behavior:"instant"})});
    }else if(type==="catalog"){
     assert.equal(await page.locator(".store-family").count(),4);
     const links=await page.locator(".store-family a").evaluateAll(a=>a.map(n=>new URL(n.href).pathname));
     assert.equal(new Set(links).size,13);
     for(const path of links)await access("."+path+"index.html");
    }else if(type==="service"){
     assert.ok(await page.locator("main details").count()>=1,url+" service FAQ");
    }else if(type==="pricing"){
     assert.equal(await page.locator(".core-offer").count(),4,url+" four core offers");
     for(const id of ["diagnostico","controversias","proteccion","profesionales"])assert.equal(await page.locator("#"+id).count(),1,url+" anchor "+id);
     assert.equal(await page.locator('a[href="condiciones.html"]').count(),1,url+" separate detailed terms");
     assert.equal(await page.locator("#compare, .l360-promo, [aria-labelledby='iha-stack-title']").count(),0,url+" no duplicate blocks");
    }else if(type==="legal-360-removed"){
     assert.equal(await page.locator("[id^=module-]").count(),6);
     const motion=page.locator(".legal360-motion");
     await motion.waitFor({state:"visible"});
     const track=motion.locator("[data-motion-track]"), step=motion.locator("[data-motion-step]");
     assert.equal(await track.locator("option").count(),5);
     if([390,1440].includes(width)){
       for(const [index,count] of [4,6,4,6,4].entries()){
         await track.selectOption({index});
         assert.equal(await step.locator("option").count(),count);
         await step.selectOption({index:count-1});
         assert.ok((await motion.locator("[data-motion-title]").textContent()).trim());
         assert.equal(await motion.locator(".motion-scene svg path[d]").count(),3);
         assert.ok(await motion.locator("[data-motion-next]").isDisabled());
       }
       await motion.locator("[data-motion-prev]").click();
       assert.equal(await step.inputValue(),"2");
       await motion.locator("[data-motion-replay]").click();
       assert.equal(await motion.locator(".motion-scene").evaluate(scene=>scene.getAnimations({subtree:true}).length),0);
     }
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),url+" overflow at "+width);
    if(lang==="es"&&[390,1440].includes(width))await page.screenshot({path:"test-artifacts/"+type+"-"+width+".png"});
   }
  }
  for(const moved of [lang==="es"?"/ai-agents/":"/"+lang+"/ai-agents/","/"+lang+"/legal-360/","/"+lang+"/digital-justice-os/"]){
    await page.goto(base+moved);
    await page.waitForURL(u=>u.pathname==="/"&&u.hash==="#como-trabajamos",{timeout:8000});
  }
  await page.goto(base+"/"+lang+"/"+catalog+"/#hosts");
  await page.waitForURL(u=>u.pathname==="/"+lang+"/"+price+"/",{timeout:8000});
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
