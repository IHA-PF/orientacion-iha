import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
// Cabecera organizada como Guesty (27/11/2026): tres menús con grupos, dos enlaces directos, acceso y acción principal.
const browser=await chromium.launch({headless:true});
const targets=[
 ["/?lang=es","es"],
 ["/?lang=en","en"],
 ["/?lang=fr","fr"],
 ["/?lang=pt","pt"]
];
const expected={
 es:["/es/servicios-y-precios/","/?lang=es#como-trabajamos","/es/prepare-su-caso/"],
 en:["/en/services-and-prices/","/?lang=en#como-trabajamos","/en/prepare-your-case/"],
 fr:["/fr/services-et-prix/","/?lang=fr#como-trabajamos","/fr/preparez-votre-dossier/"],
 pt:["/pt/servicos-e-precos/","/?lang=pt#como-trabajamos","/pt/prepare-o-seu-caso/"]
};
await mkdir("test-artifacts",{recursive:true});
try{
 for(const width of [390,820,1100,1440]){
  for(const [url,lang] of targets){
   const page=await browser.newPage({viewport:{width,height:950},colorScheme:"dark"});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const response=await page.goto("http://127.0.0.1:8765"+url,{waitUntil:"domcontentloaded"});
   assert.equal(response?.status(),200,url+" HTTP status");
   await page.locator("body.iha-nav-ready > header").waitFor({state:"visible",timeout:13000});
   const finalLang=(await page.locator("html").getAttribute("lang")).slice(0,2);
   const want=expected[finalLang]||expected.es;
   assert.equal(await page.locator("header .iha-nav-layout").count(),1,url+" one layout");
   const menus=page.locator("header .iha-nav-organised > details.iha-nav-menu");
   assert.equal(await menus.count(),3,url+" three organised menus");
   const links=page.locator("header .iha-nav-organised > a.iha-nav-link");
   assert.equal(await links.count(),1,url+" direct method link");
   assert.deepEqual(await links.evaluateAll(a=>a.map(x=>x.getAttribute("href"))),want.slice(1,2),url+" link targets");
   assert.equal(await page.locator("header .iha-nav-start").getAttribute("href"),want[2],url+" main action sends the case");
   // Cada entrada de menú tiene título y destino propio; ninguna se repite.
   const items=await page.locator("header .iha-nav-organised a.iha-nav-item").evaluateAll(a=>a.map(x=>x.getAttribute("href")));
   assert.equal(items.length,13,url+" only necessary menu entries");
   const catalogueLinks=await menus.nth(1).locator("a.iha-nav-item").evaluateAll(a=>a.map(x=>x.getAttribute("href")));
   assert.deepEqual(catalogueLinks,["guests","hosts","professionals"].map(id=>want[0]+"#"+id),url+" one canonical catalogue entry per audience");
   assert.equal(await page.locator(".holo-navigation > a, .holo-navigation > button").count(),4,url+" simplified main navigation");
   assert.ok(items.every(href=>!/#(?:transporte|otros|consumidor|general-library)$/.test(href)),url+" commercial scope");
   assert.equal(await menus.nth(1).locator('a[href="'+want[0]+'"]').count(),1);
   for (const column of await menus.nth(1).locator(".iha-nav-col").all()) {
    const paths=await column.locator("a").evaluateAll(links=>links.map(link=>link.pathname));
    assert.equal(new Set(paths).size,paths.length,url+" unique offers in each group");
   }
   const state=await page.evaluate(()=>{
    const header=document.querySelector("body > header"),g=header.querySelector(".iha-nav-groups"),n=header.querySelector(".iha-nav-right");
    const boxes=[header.querySelector(".brand"),g,n].map(x=>{const r=x.getBoundingClientRect();return {x:r.x,w:r.width}});
    return {boxes,menuDisplay:getComputedStyle(header.querySelector(".iha-nav-mobile-button")).display,navDisplay:getComputedStyle(g).display,
      viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth};
   });
   assert.ok(state.scroll<=state.viewport+12,url+" horizontal overflow "+JSON.stringify(state));
   if(width>1279){
    const holographic=page.locator("header .holo-navigation");
    await holographic.waitFor({state:"visible"});
    assert.equal(state.menuDisplay,"none",url+" desktop menu button should hide");
    const positions=await page.evaluate(()=>["header .brand","header .holo-navigation","header .iha-nav-right"].map(sel=>document.querySelector(sel).getBoundingClientRect().x));
    assert.ok(positions[0]<positions[1]&&positions[1]<positions[2],url+" order brand, holographic navigation, actions");
    const solution=holographic.locator(".holo-nav-solutions");
    await solution.click();
    assert.equal(await solution.getAttribute("aria-expanded"),"true",url+" Solutions opens");
    await menus.nth(1).locator("summary").click();
    await menus.nth(1).locator(".iha-nav-item").first().waitFor({state:"visible"});
    await menus.nth(0).locator("summary").click();
    await page.waitForFunction(()=>!document.querySelectorAll("header .iha-nav-organised > details.iha-nav-menu")[1].open,null,{timeout:3000});
    if(width===1440&&url==="/?lang=es")await page.screenshot({path:"test-artifacts/iha-navigation-desktop.png",fullPage:false});
    await page.keyboard.press("Escape");
    assert.equal(await solution.getAttribute("aria-expanded"),"false",url+" Escape closes Solutions");
   }else{
    assert.equal(state.navDisplay,"none",url+" mobile navigation closed by default");
    const menu=page.locator("header .iha-nav-mobile-button");
    await menu.click();
    assert.equal(await menu.getAttribute("aria-expanded"),"true");
    await menus.first().locator("summary").click();
    await menus.first().locator(".iha-nav-item").first().waitFor({state:"visible"});
    assert.equal(await page.locator("header .iha-nav-organised .iha-mobile-access").count(),1,url+" portal access in mobile nav");
    if(width===390&&url==="/?lang=es")await page.screenshot({path:"test-artifacts/iha-navigation-mobile.png",fullPage:false});
    await page.keyboard.press("Escape");
    assert.equal(await menu.getAttribute("aria-expanded"),"false",url+" Escape closes the menu");
   }
   assert.equal(errors.length,0,url+" browser errors: "+JSON.stringify(errors));
   console.log("Navigation",url,width,"OK");
   await page.close();
  }
 }
}finally{await browser.close();}
