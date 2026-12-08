import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";

const browser=await chromium.launch();
await mkdir("test-artifacts",{recursive:true});
try{
 for(const width of [390,820,1100,1440,1887]){
  const page=await browser.newPage({viewport:{width,height:width===1887?628:900},reducedMotion:"reduce"});
  await page.goto("http://127.0.0.1:8765/?lang=es");
  await page.locator("body.iha-nav-ready .home-picker").waitFor();
  const box=selector=>page.locator(selector).first().boundingBox();
  const title=await box(".holo-center h1"),panel=await box(".home-picker"),lead=await box(".home-copy .os-premium-lead");
  assert.ok(title&&panel&&lead,"hero heading, orientation and explanation must remain visible");
  assert.equal(await page.locator(".holo-research-item").count(),4,"four public technology capabilities");
  assert.equal(await page.locator(".profile-banner").count(),0,"duplicate service cards must not return");
  assert.equal(await page.locator(".holo-scenario small").filter({hasText:/%/}).count(),0,"no unvalidated outcome percentages");
  assert.equal(await page.locator(".legal360-unified").count(),1);
  assert.equal(await page.locator(".iha-card-photo").count(),3);
  const photos=page.locator(".editorial-services .iha-card-photo");
  assert.deepEqual(await photos.evaluateAll(imgs=>imgs.map(img=>new URL(img.src).pathname)),["/assets/vivienda-huespedes.webp","/assets/vivienda-anfitriones.webp","/assets/vivienda-profesionales.webp"]);
  await photos.evaluateAll(async imgs=>{for(const img of imgs)img.loading="eager";await Promise.all(imgs.map(img=>img.decode()));if(imgs.some(img=>img.naturalWidth<1000))throw new Error("Housing photo resolution");});
  console.log("First screen",width,JSON.stringify({title,panel,lead}));
  if(width===1887){
   const header=await box(".iha-nav-layout"), content=await box(".os-premium-inner"), footer=await box("footer > .foot-in");
   const catalogue=await box("#iha-experience > .store-wrap");
   assert.ok(Math.abs(footer.x-catalogue.x)<1&&Math.abs(footer.width-catalogue.width)<1,"footer and editorial content share the standard grid");
   assert.ok(header.x>=0&&header.x+header.width<=width+1,"full-bleed cinematic header stays within viewport");
   assert.ok(title.x>=content.x-1&&title.x+title.width<=content.x+content.width+1,"cinematic title stays within content grid");
   assert.ok(panel.x>=content.x-1&&panel.x+panel.width<=content.x+content.width+1,"orientation panel stays within content grid");
   await page.screenshot({path:"test-artifacts/home-reference-width.png"});
   const preview=await page.screenshot({type:"jpeg",quality:53});
   console.log("HOME_REVIEW="+preview.toString("base64"));
  }
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"horizontal overflow");
  // Each profile has its own entry; written legal consultation remains a separate link.
  await page.locator(".home-option").nth(1).click();await page.locator(".home-picker button[type=submit]").click();
  await page.waitForFunction(()=>location.hash==="#anfitrion"&&document.querySelector("#app .opt"));
  await page.goto("http://127.0.0.1:8765/?lang=es");await page.locator("body.iha-nav-ready .home-picker").waitFor();
  await page.locator(".home-option").nth(2).click();
  await page.locator(".home-picker button[type=submit]").click();
  await page.waitForURL("**/es/servicios-y-precios/#professionals");
  await page.locator("#profesionales:visible").waitFor();
  await page.goto("http://127.0.0.1:8765/?lang=es");await page.locator("body.iha-nav-ready .home-picker").waitFor();
  await page.locator(".home-picker-platform").click();
  await page.waitForURL("**/es/servicios/pregunta-escrita-a-una-abogada/");
  await page.close();
 }
}finally{await browser.close()}
