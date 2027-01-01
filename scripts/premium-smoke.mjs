import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const browser=await chromium.launch({headless:true});
const cases=[
 ["/es/prepare-su-caso/","es",true],
 ["/en/prepare-your-case/","en",true],
 ["/fr/preparez-votre-dossier/","fr",true],
 ["/pt/prepare-o-seu-caso/","pt",true],
 ["/es/me-cancelaron-la-reserva/","es",true],
 ["/es/servicios/analisis-de-su-caso/","es",true],
 ["/es/servicios-y-precios/","es",true]
];
try{
 await mkdir("test-artifacts",{recursive:true});
 for(const [path,lang,legacy] of cases){
  for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900},locale:lang==="pt"?"pt-BR":lang});
   const errors=[]; page.on("pageerror",e=>errors.push(e.message));
   const res=await page.goto("http://127.0.0.1:8765"+path,{waitUntil:"domcontentloaded",timeout:30000});
   assert.equal(res?.status(),200,path+" must load");
   assert.equal(await page.locator("h1").count(),1,path+" must keep exactly one h1");
   if(path.includes("/servicios/analisis-de-su-caso/")){
    await page.locator(".iha-service-hero").waitFor({state:"visible",timeout:9000});
    assert.equal(await page.locator(".iha-service-aside section").count(),2,path+" must retain price and contact sections");
    assert.ok(await page.locator("main details.iha-service-question").count()>=2,path+" service FAQ");
   }else if(legacy){
    await page.locator(".iha-global-hero").waitFor({state:"visible",timeout:9000});
    // Arquitectura simple (27/11/2026): sin franja ni tarjetas genéricas repetidas en cada página.
    assert.equal(await page.locator(".iha-global-feature-card, .iha-global-trust").count(),0,path+" no generic repeated blocks");
    assert.equal(await page.locator(".iha-global-actions a").count(),2,path+" two clear actions");
    assert.equal(await page.locator(".iha-global-visual").count(),0,path+" hero uses text and actions");
    // Encabezado de 2027: una banda de lado a lado con la casa dibujada.
    await page.locator(".iha-global-hero canvas.sis-casa").waitFor({state:"attached",timeout:9000});
    assert.ok(await page.locator(".iha-global-hero").evaluate(n=>n.getBoundingClientRect().width>=document.documentElement.clientWidth-1),path+" full-width hero band");
   }
   assert.equal(errors.length,0,path+" browser errors "+JSON.stringify(errors));
   const dims=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.body.scrollWidth}));
   assert.ok(dims.scroll<=dims.w+8,path+" viewport overflow "+JSON.stringify(dims));
   if(path==="/es/prepare-su-caso/")await page.screenshot({path:"test-artifacts/prepare-su-caso-"+width+".png",fullPage:true});
   console.log(path,width,"OK");
   await page.close();
  }
 }
 // LEGAL 360 y Digital Justice OS se fusionaron en «Cómo trabajamos» (27/11/2026): sin páginas propias que probar.
 // Prevent reintroducing the damaged consultation asset on the homepage.
 for(const [lang,width] of [["es",1440],["fr",390],["en",820],["pt",1440]]){
   const page=await browser.newPage({viewport:{width,height:900}});
   await page.goto("http://127.0.0.1:8765/?lang="+lang,{waitUntil:"domcontentloaded"});
   // Homepage in four blocks (13/12/2026): the three profile photographs replace the former diagram.
   const profiles=page.locator("#iha-experience .ihx-profiles");
   await profiles.waitFor({state:"visible"});
   const photos=profiles.locator("img.ihx-profile-photo");
   assert.equal(await photos.count(),3);
   await photos.evaluateAll(images=>{for(const image of images)image.loading="eager";return Promise.all(images.map(image=>image.decode()))});
   assert.equal(await page.locator(".home-preview, .legal360-diagram").count(),0);
   if(lang==="es")await page.screenshot({path:"test-artifacts/legal360-home-preview-fixed.png",fullPage:false});
   await page.close();
 }
 // Header and hero spacing on the homepage and an interior page.
 for(const [path,headerSel,heroSel] of [
   ["/?lang=es","header.bar",".ihx-hero"],
   ["/es/prepare-su-caso/","body > header",".iha-global-hero"]
 ]){
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const pageErrors=[];page.on("pageerror",e=>pageErrors.push(e.message));
  const response=await page.goto("http://127.0.0.1:8765"+path,{waitUntil:"domcontentloaded"});
  assert.equal(response?.status(),200,path+" should load");
  await page.locator(heroSel).waitFor({state:"visible",timeout:10000});
  await page.waitForFunction(()=>document.body.dataset.ihaGlassBound==="true",{timeout:8000});
  // Initial render may transition from the default header to the glass state.
  // Wait until the CSS transition has finished before checking opacity.
  await page.waitForFunction(selector=>{
    const el=document.querySelector(selector);if(!el)return false;
    const bg=getComputedStyle(el).backgroundColor;
    const m=bg.match(/rgba?\(([^)]+)\)/);
    if(!m)return false;
    const alpha=m[1].split(",")[3];
    return alpha!==undefined&&Number(alpha)<=0.5;
  },headerSel,{timeout:3500});
  const style=await page.locator(headerSel).evaluate(el=>({
   pos:getComputedStyle(el).position,
   filter:getComputedStyle(el).backdropFilter||getComputedStyle(el).webkitBackdropFilter,
   background:getComputedStyle(el).backgroundColor,
   gradient:getComputedStyle(el).backgroundImage,
   headerHeight:el.getBoundingClientRect().height
  }));
  assert.equal(style.pos,"fixed",path+" header must overlay the hero");
  assert.notEqual(style.filter,"none",path+" header must have glass blur");
  // A blurred dark opaque header is not a transparent header. Check actual alpha.
  const alpha=c=>{const m=c.match(/rgba?\(([^)]+)\)/);return m?(m[1].split(",")[3]===undefined?1:Number(m[1].split(",")[3])):1};
  assert.ok(alpha(style.background)<=0.5,path+" initial navbar must show underlying content (alpha <= 0.50): "+JSON.stringify(style));
  assert.ok(style.headerHeight>40,path+" must have a substantial nav");
  const hero=await page.locator(heroSel).boundingBox();
  if(path.includes("?lang=es")){
    const photo=await page.locator(".ihx-profile-photo").first().evaluate(el=>{el.loading="eager";return el.decode().then(()=>el.naturalWidth>0)});
    assert.ok(photo,path+" homepage photo loads");
    // El dibujo pasa por debajo del vidrio de la cabecera; el título empieza después de ella.
    const titulo=await page.locator(".ihx-hero h1").boundingBox();
    assert.ok(hero&&hero.y<=1&&titulo.y>=style.headerHeight,path+" hero under the glass, title below the header");
  }else{
    const bounds=await page.evaluate(()=>{
      const edges=selector=>{
        const {left,right}=document.querySelector(selector).getBoundingClientRect();
        return [Math.round(left),Math.round(right)];
      };
      return [edges(".iha-nav-layout"),edges(".iha-global-hero-copy"),edges("main.w"),edges("footer > .w")];
    });
    assert.ok(bounds.every(([left,right])=>left===bounds[0][0]&&right===bounds[0][1]),path+" common grid");
    const titulo=await page.locator(".iha-global-hero h1").boundingBox();
    assert.ok(hero&&titulo.y>=style.headerHeight,path+" interior title starts below the header");
  }
  await page.evaluate(()=>window.scrollTo(0,550));
  await page.waitForFunction(()=>document.body.classList.contains("iha-glass-scrolled"),{timeout:3000});
  // Even after scrolling, the reference header remains frosted rather than opaque.
  await page.waitForFunction(selector=>{
    const el=document.querySelector(selector);if(!el)return false;
    const c=getComputedStyle(el).backgroundColor;
    const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return false;
    const alpha=m[1].split(",")[3];
    return alpha!==undefined&&Number(alpha)>=0.20&&Number(alpha)<=0.50;
  },headerSel,{timeout:3500});
  const scrollColor=await page.locator(headerSel).evaluate(el=>getComputedStyle(el).backgroundColor);
  if(path.includes("?lang=es"))await page.screenshot({path:"test-artifacts/iha-frosted-header-scrolled.png",fullPage:false});
  assert.ok(alpha(scrollColor)>=0.20&&alpha(scrollColor)<=0.50,path+" scrolled navbar must preserve approved transparent glass (0.20–0.50): "+scrollColor);
   assert.notEqual(await page.locator(headerSel).evaluate(el=>getComputedStyle(el).backdropFilter),"none",path+" scrolled glass must retain backdrop blur");
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForFunction(()=>!document.body.classList.contains("iha-glass-scrolled"),{timeout:3000});
  assert.equal(pageErrors.length,0,path+" must not have browser exceptions "+pageErrors.join(";"));
  if(path.includes("legal-360"))await page.screenshot({path:"test-artifacts/legal360-transparent-header.png",fullPage:false});
  console.log("Transparent header",path,"OK");
  await page.close();
 }
}finally{await browser.close();}
