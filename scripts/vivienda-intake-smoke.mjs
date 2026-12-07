import assert from "node:assert/strict";
import {chromium} from "playwright";
import {mkdir} from "node:fs/promises";
const base="http://127.0.0.1:8765";
const languages=[["es","prepare-su-caso"],["en","prepare-your-case"],["fr","preparez-votre-dossier"],["pt","prepare-o-seu-caso"]];
await mkdir("test-artifacts",{recursive:true});
const browser=await chromium.launch();
try {
 for(const [lang,slug] of languages){
  for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900}});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"/"+lang+"/");
   await page.locator("#general-library details").waitFor({state:"visible"});
   assert.equal(await page.locator("#general-library details").getAttribute("open"),null);
   await page.locator("#general-library summary").click();
   assert.ok(await page.locator("#general-library details a").count()>5);
   assert.equal(await page.locator("#housing-rentals").count(),1);
   await page.goto(base+"/"+lang+"/"+slug+"/?situation=hebergement&profile=professional");
   await page.locator("#iha-intake").waitFor({state:"visible"});
   const titles={es:"Solicitud de evaluación jurídica",en:"Request a legal assessment",fr:"Demande d’évaluation juridique",pt:"Solicitação de avaliação jurídica"};
   assert.equal(await page.getByRole("heading",{level:1,name:titles[lang],exact:true}).count(),1,lang+" professional title");
   await page.getByRole("heading",{level:1,name:titles[lang],exact:true}).waitFor({state:"visible"});
   const labels={"es":"Descripción de la situación","en":"Description of your situation","fr":"Description de la situation","pt":"Descrição da situação"};
   assert.equal(await page.locator('label[for="intake-facts"]').innerText(),labels[lang]);
   const profile=page.locator("#intake-profile"),platform=page.locator("#intake-platform"),issue=page.locator("#intake-issue");
   assert.equal(await profile.inputValue(),"professional");
   assert.equal(await issue.locator("option").count(),6);
   await profile.selectOption("guest");
   assert.equal(await issue.locator("option").count(),8);
   assert.equal(await issue.inputValue(),"");
   await platform.selectOption("Airbnb");await issue.selectOption("0");
   await page.locator("#intake-facts").fill("TEST ONLY — fictitious booking");
   await page.locator("#intake-goal").fill("TEST ONLY — request");
   assert.equal(await page.locator("#iha-intake-draft").isVisible(),false);
   await page.locator("#iha-intake button[type=submit]").click();
   await page.locator("#iha-intake-draft").waitFor({state:"visible"});
   const preview=await page.locator("#intake-preview").textContent();
   assert.ok(preview.includes("Airbnb")&&preview.includes("TEST ONLY"));
   assert.ok(preview.split("\n").includes("IHA-INTAKE-V1|"+lang+"|guest|airbnb|booking-cancelled|hebergement"));
   assert.ok(!preview.split("\n").find(s=>s.startsWith("IHA-INTAKE-V1|")).includes("TEST ONLY"));
   assert.ok(preview.includes(await profile.locator("option:checked").textContent()));
   assert.ok(preview.includes(await issue.locator("option:checked").textContent()));
   assert.ok((await page.locator("#intake-whatsapp").getAttribute("href")).startsWith("https://wa.me/"));
   assert.ok((await page.locator("#intake-mail").getAttribute("href")).startsWith("mailto:"));
   await page.screenshot({path:"test-artifacts/vivienda-intake-"+lang+"-"+width+".png",fullPage:true});
   await profile.selectOption("host");
   assert.equal(await page.locator("#iha-intake-draft").isVisible(),false);
   assert.equal(await page.locator("#intake-whatsapp").getAttribute("href"),null);
   assert.equal(await page.locator("#intake-mail").getAttribute("href"),null);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);await page.close();
  }
 }
} finally {await browser.close()}
console.log("Housing intake: 8 language/viewport combinations");
