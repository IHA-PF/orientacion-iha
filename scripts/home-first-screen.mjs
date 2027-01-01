import assert from "node:assert/strict";
import {access, mkdir} from "node:fs/promises";
import {chromium} from "playwright";

// Portada de enero de 2027: la casa que responde, los plazos, tres perfiles, herramientas, método y cierre.
const CASA=[["Cancelación de una reserva","a-cancelacion"],["Retención del depósito","a-cobros"],["Alojamiento no conforme","a-anuncio"],["Permanencia indebida del huésped","h-huesped"],["Sanción de la copropiedad","h-ph"],["Uso del suelo permitido","h-pot"],["Obligaciones tributarias 2027","h-impuestos"]];
const browser=await chromium.launch();
await mkdir("test-artifacts",{recursive:true});
try{
 for(const width of [390,820,1100,1440,1887]){
  const page=await browser.newPage({viewport:{width,height:width===1887?628:900},reducedMotion:"reduce"});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:8765/?lang=es");
  await page.locator("body.iha-nav-ready .ihx-hero .ihx-form").waitFor();
  const box=selector=>page.locator(selector).first().boundingBox();
  const title=await box(".ihx-hero h1"),form=await box(".ihx-hero .ihx-form"),lead=await box(".ihx-hero .ihx-lead"),header=await box("body > header");
  assert.ok(title&&form&&lead,"hero heading, explanation and form must be visible");
  assert.equal(await page.locator("h1").count(),1,"one headline");
  assert.equal((await page.locator(".ihx-hero .ihx-form label").textContent()).trim(),"O describa su situación","form label");
  // En el teléfono la primera pantalla enseña el título, la casa y los primeros problemas; en pantallas anchas, también el formulario completo.
  const submit=await box(".ihx-hero .ihx-form button"),primera=await box(".pn-fichas li:first-child button"),alto=page.viewportSize().height;
  assert.ok(title.y>=header.y+header.height-1,"hero starts below the header");
  assert.ok(primera.y+primera.height<=alto,"the first problem can be opened without scrolling");
  if(width>700)assert.ok(submit.y+submit.height<=alto,"the form is complete on the first screen");
  // La casa: siete problemas, cada uno con su ficha; el elegido se marca y la vuelta devuelve el foco.
  await page.locator(".pn-escena.viva").waitFor();
  assert.deepEqual((await page.locator(".pn-fichas button").allTextContents()).map(t=>t.trim()),CASA.map(x=>x[0]),"seven problems");
  for(const [texto,id] of width===1440?CASA:CASA.slice(0,1)){
   const boton=page.locator(".pn-fichas button",{hasText:texto});
   await boton.click();
   const panel=page.locator(".pn-respuesta:visible");
   assert.equal((await panel.locator("h2").textContent()).trim(),texto,"answer title");
   assert.equal(await boton.getAttribute("aria-pressed"),"true","chosen problem is marked");
   assert.equal(await panel.locator(".pn-pasos li").count(),3,texto+": three steps for today");
   assert.ok(await panel.locator(".pn-plazo").count()>=1,texto+": deadline or warning");
   assert.equal(await panel.locator(".pn-primario").getAttribute("href"),"#orientar-"+id);
   assert.equal(await panel.locator(".pn-secundario").getAttribute("href"),"#caso-"+id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),texto+": horizontal overflow");
   await panel.locator(".pn-volver").click();
   assert.ok(await page.evaluate(t=>document.activeElement?.textContent.trim()===t,texto),"focus returns to the chosen problem");
  }
  // Plazos: las fechas salen de las reglas de las fichas y se pueden guardar en el calendario.
  await page.selectOption("#pn-tipo","3");await page.fill("#pn-dia",await page.evaluate(()=>document.querySelector("#pn-dia").max));
  assert.equal(await page.locator(".pn-linea li").count(),2,"guest who stays: one deadline after the day itself");
  const descarga=page.waitForEvent("download");await page.locator(".pn-plazos .pn-secundario").click();
  assert.equal((await descarga).suggestedFilename(),"plazos-iha.ics");
  await page.evaluate(()=>scrollTo(0,0));
  // No concept panels, glyph text or duplicated profile pickers.
  assert.equal(await page.locator(".holo-scene, .holo-window, .home-picker, .profile-banner, .editorial-choice").count(),0,"former hero and duplicate pickers are gone");
  assert.ok(!(await page.evaluate(()=>/λヨ|ネΔ|ΞΞ/.test(document.body.innerText))),"decorative glyphs are not page text");
  // Three profiles: three problems each, one fee line, one button.
  const profiles=page.locator(".ihx-profile");
  assert.equal(await profiles.count(),3,"three profiles");
  for(const profile of await profiles.all()){
   const issues=profile.locator(".ihx-issues a");
   assert.equal(await issues.count(),3,"three frequent problems");
   for(const href of await issues.evaluateAll(a=>a.map(x=>new URL(x.href).pathname)))await access("."+href+"index.html");
   assert.equal(await profile.locator(".ihx-price").count(),1,"one fee line");
   assert.equal(await profile.locator(".ihx-button").count(),1,"one button");
  }
  const photos=page.locator(".ihx-profile-photo");
  assert.deepEqual(await photos.evaluateAll(imgs=>imgs.map(img=>new URL(img.src).pathname)),["/assets/vivienda-huespedes.webp","/assets/vivienda-anfitriones.webp","/assets/vivienda-profesionales.webp"]);
  await photos.evaluateAll(async imgs=>{for(const img of imgs)img.loading="eager";await Promise.all(imgs.map(img=>img.decode()));if(imgs.some(img=>!/vivienda-/.test(img.currentSrc)||img.naturalWidth<200))throw new Error("Housing photo resolution");});
  // Una sola acción cálida por bloque: el formulario, el simulador y el cierre.
  assert.deepEqual((await page.locator("#app .pn-primario:visible, #app .ihx-form button:visible").allTextContents()).map(t=>t.trim()),["Consultar","Realizar la simulación completa","Exponer mi caso"],"primary actions");
  assert.equal(await page.locator("#como-funciona .ihx-step").count(),3,"three steps");
  assert.equal(await page.locator("#holo-about .ihx-trust-list li").count(),3,"three commitments");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"horizontal overflow");
  console.log("First screen",width,JSON.stringify({title,form,submit}));
  if(width===1887){
   const content=await box("#iha-experience"), nav=await box(".iha-nav-layout");
   assert.ok(nav.x>=0&&nav.x+nav.width<=width+1,"header stays within viewport");
   assert.ok(title.x>=content.x-1&&title.x+title.width<=content.x+content.width+1,"title stays within the content grid");
   await page.screenshot({path:"test-artifacts/home-reference-width.png"});
   const preview=await page.screenshot({type:"jpeg",quality:53});
   console.log("HOME_REVIEW="+preview.toString("base64"));
  }
  // Search: the app's own matching runs from the hero form.
  await page.fill("#os-situation","Me cancelaron la reserva");
  await page.locator(".ihx-form button").click();
  await page.locator(".os-matches a").first().waitFor();
  assert.ok(await page.locator(".os-matches a[href^='#orientar-']").count()>=1,"search proposes matching guides");
  // Profile buttons.
  await page.locator(".ihx-profile").nth(1).locator(".ihx-button").click();
  await page.waitForFunction(()=>location.hash==="#anfitrion"&&document.querySelector("#app .opt"));
  await page.goto("http://127.0.0.1:8765/?lang=es");await page.locator("body.iha-nav-ready .ihx-hero").waitFor();
  await page.locator(".ihx-profile").nth(2).locator(".ihx-button").click();
  await page.waitForURL(u=>u.pathname==="/es/prepare-su-caso/"&&u.searchParams.get("profile")==="professional");
  await page.goto("http://127.0.0.1:8765/?lang=es");await page.locator("body.iha-nav-ready .ihx-hero").waitFor();
  await page.locator(".ihx-profile").nth(0).locator(".ihx-price").click();
  await page.waitForURL("**/es/servicios-y-precios/#guests");
  await page.locator("#price-0:visible").waitFor();
  // The closing call returns to the form.
  await page.goto("http://127.0.0.1:8765/?lang=es");await page.locator("body.iha-nav-ready .ihx-hero").waitFor();
  await page.locator(".ihx-closing .ihx-button").click();
  await page.waitForFunction(()=>document.activeElement?.id==="os-situation");
  assert.deepEqual(errors,[]);
  await page.close();
 }
 // The four languages render their own copy and links.
 for(const [lang,label,first] of [["en","Or describe your situation","/en/my-booking-was-cancelled/"],["fr","Ou décrivez votre situation","/fr/ma-reservation-a-ete-annulee/"],["pt","Ou descreva sua situação","/pt/cancelaram-a-minha-reserva/"]]){
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"reduce"});
  await page.goto("http://127.0.0.1:8765/?lang="+lang);
  await page.locator("body.iha-nav-ready .ihx-hero .ihx-form").waitFor();
  assert.equal((await page.locator(".ihx-form label").textContent()).trim(),label,lang+" form label");
  assert.equal(await page.locator(".ihx-issues a").first().getAttribute("href"),first,lang+" first guide");
  await page.close();
 }
 // Aviso del RNT: solo de enero a marzo, una vez y con los días que quedan.
 for(const lang of ["es","en","fr","pt"])for(const [day,shown] of [["2027-01-01",/\b89\b/],["2027-03-31",/31/],["2027-04-01",null]]){
  const context=await browser.newContext({viewport:{width:1280,height:900},timezoneId:"America/Bogota",reducedMotion:"reduce"}),page=await context.newPage();
  await page.clock.install({time:new Date(day+"T09:00:00-05:00")});
  await page.goto("http://127.0.0.1:8765/?lang="+lang);await page.locator(".ihx-hero .ihx-form").waitFor();
  const notes=await page.locator(".ihx-date").allTextContents();
  assert.equal(notes.length,shown?1:0,lang+" "+day+": avisos del RNT");
  if(shown){assert.match(notes[0],shown,lang+" "+day);assert.ok(notes[0].split("RNT").length===2&&!notes[0].includes(".."),lang+" "+day+": el aviso se repite: "+notes[0]);}
  await context.close();
 }
}finally{await browser.close()}
