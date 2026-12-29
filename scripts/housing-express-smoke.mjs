import assert from "node:assert/strict";
import {chromium} from "playwright";
const base="http://127.0.0.1:8765";
const configs={
 es:["via-express-cancelaciones-y-urgencias","otras-plataformas-digitales","Plataformas de alojamiento","Anfitriones y propietarios"],
 en:["express-cancellations-and-emergencies","other-digital-platforms","Accommodation platforms","Hosts and property owners"],
 fr:["voie-express-annulations-et-urgences","autres-plateformes-numeriques","Plateformes d’hébergement","Hôtes et propriétaires"],
 pt:["via-expressa-cancelamentos-e-urgencias","outras-plataformas-digitais","Plataformas de hospedagem","Anfitriões e proprietários"]
};
const browser=await chromium.launch();
try{
 for(const [lang,[slug,archive,first,host]] of Object.entries(configs))for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(base+"/"+lang+"/"+slug+"/");
  const headings=await page.locator("main > section > h2").allTextContents();
  assert.ok(headings.includes(first)&&headings.includes(host),lang+" sector headings");
  assert.equal(await page.locator('main a[href*="#express-t-"],main a[href*="#express-o-entrega"],main a[href*="#express-p-marketplace"]').count(),0);
  await page.goto(base+"/?lang="+lang+"#express");
  await page.locator("#ex-h1").waitFor({state:"visible"});
  const options=page.locator(".exopts .opt");
  assert.equal(await options.count(),4,lang+" only housing categories");
  const labels=await options.locator(".opt-l").allTextContents();
  assert.ok(labels.includes(first)&&labels.includes(host),JSON.stringify(labels));
  await options.filter({hasText:first}).click();
  await page.locator("#ex-h2").waitFor({state:"visible"});
  await page.locator('[aria-labelledby="ex-h2"] .opt').first().click();
  await page.locator("#ex-res-h").waitFor({state:"visible"});
  await page.goto(base+"/?lang="+lang+"#express-t-retraso");
  await page.waitForURL("**/"+lang+"/"+archive+"/");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+12));
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close()}
console.log("Housing-only express: eight desktop/mobile language cases");
