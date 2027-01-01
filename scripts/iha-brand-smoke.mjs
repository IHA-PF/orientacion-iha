import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser=await chromium.launch({headless:true});
const spaceBackground="rgb(5, 10, 31)";
const pages=[
 ["/","homepage",".iha-nav-start"],
 ["/es/","language landing",".iha-nav-start"],
 ["/es/prepare-su-caso/","legal intake",".iha-nav-start"],
 ["/en/prepare-your-case/","legal intake en",".iha-nav-start"],
 ["/orientador/","location guide","#app>.hero .btn"]
];
const error=[];
try{
 for(const width of [390,1440]){
  for(const [path,label,cta] of pages){
    const page=await browser.newPage({viewport:{width,height:900}});
    page.on("pageerror",e=>error.push(path+" JS: "+e.message));
    const res=await page.goto("http://127.0.0.1:8765"+path,{waitUntil:"domcontentloaded"});
    assert.equal(res?.status(),200,path+" HTTP 200");
    await page.locator("#iha-brand-theme").waitFor({state:"attached",timeout:12000});
    await page.locator("header .brand img.iha-brand-symbol").waitFor({state:"attached",timeout:12000});
    await page.waitForFunction(()=>Boolean(document.querySelector("#iha-brand-theme")?.sheet),null,{timeout:12000});
    const state=await page.evaluate(()=>{
      const color=x=>getComputedStyle(x).backgroundColor;
      const mark=document.querySelector("header .brand img.iha-brand-symbol");
      const style=document.getElementById("iha-brand-theme");
      return {markSrc:mark?.getAttribute("src"),markLoaded:!!mark?.complete&&mark.naturalWidth>0,
        text:getComputedStyle(document.body).color,bg:color(document.body),stylesheet:style?.href,
        iconHref:document.querySelector("link[rel=icon]")?.href || ""};
    });
    assert.ok(state.markSrc?.split("?")[0].endsWith("assets/iha-mark.svg"),path+" approved mark must be in header");
    assert.equal(state.markLoaded,true,path+" logo must load");
    assert.equal(state.bg,spaceBackground,path+" uses the approved space background");
    assert.ok(state.text!=="rgba(0, 0, 0, 0)",path+" body text must be visible");
    if(path==="/"){
      // Homepage uses the site-wide header; its primary action is the situation form, with readable contrast.
      assert.equal(await page.locator(".holo-wordmark:visible, .holo-scene").count(),0,path+" no cinematic header or concept scene");
      const submit=page.locator(".ihx-hero .ihx-form button");
      await submit.waitFor({state:"visible",timeout:12000});
      const colors=await submit.evaluate(node=>{const css=getComputedStyle(node);return [css.color,css.backgroundColor]});
      assert.notEqual(colors[0],colors[1],path+" primary action text contrasts with its background");
    }
    const action=page.locator(cta).first();
    await action.waitFor({state:"visible",timeout:12000});
    const style=await action.evaluate(node=>{const css=getComputedStyle(node);return {background:css.backgroundImage,backgroundColor:css.backgroundColor,border:css.borderColor,radius:css.borderRadius,color:css.color}});
    // La acción principal se lee bien sobre su fondo (WCAG AA).
    const claridad=c=>{const [r,g,b]=c.match(/[\d.]+/g).map(Number).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
    const fondo=/rgba\(.*, (?:0|0?\.\d+)\)/.test(style.backgroundColor)?state.bg:style.backgroundColor,luces=[claridad(style.color),claridad(fondo)].sort((x,y)=>y-x);
    assert.ok((luces[0]+.05)/(luces[1]+.05)>=4.5,path+" primary action contrast: "+JSON.stringify(style));
    assert.notEqual(style.color,"rgba(0, 0, 0, 0)",path+" action text remains visible");
    const dims=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    if(dims.scroll>dims.viewport+10){const offenders=await page.evaluate(()=>[...document.querySelectorAll("body *")].map(el=>{const r=el.getBoundingClientRect();return {tag:el.tagName,classes:el.className?.toString().slice(0,75),right:Math.round(r.right),left:Math.round(r.left),width:Math.round(r.width),text:el.textContent?.trim().slice(0,35)}}).filter(o=>o.right>innerWidth+8&&o.width>0).sort((a,b)=>b.right-a.right).slice(0,12));console.log("Overflow diagnostic",path,width,JSON.stringify(offenders));}
    assert.ok(dims.scroll<=dims.viewport+10,path+" layout must not overflow: "+JSON.stringify(dims));
    console.log("Brand palette",path,width,"OK");
    await page.close();
  }
 }

 // Regresión (captura real de un cliente): en tema oscuro del navegador, la portada sigue clara y legible.
 // Los servicios ya no tienen copia dentro de la aplicación: #servicios lleva a la página única.
 for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900},colorScheme:"dark"});
   page.on("pageerror",e=>error.push("dark home "+e.message));
   const res=await page.goto("http://127.0.0.1:8765/?lang=es",{waitUntil:"domcontentloaded"});
   assert.equal(res?.status(),200,"home should respond 200");
   await page.locator("body.iha-nav-ready").waitFor({state:"attached",timeout:15000});
   const state=await page.evaluate(()=>({background:getComputedStyle(document.body).backgroundColor,
     logoLoaded:document.querySelector("header img.iha-brand-symbol")?.naturalWidth>0,
     overflowing:document.documentElement.scrollWidth>document.documentElement.clientWidth+10}));
   assert.equal(state.background,spaceBackground,"browser preference must not replace the approved space theme");
   assert.equal(state.logoLoaded,true,"IHA symbol must load");
   assert.equal(state.overflowing,false,"home must fit viewport");
   await page.goto("http://127.0.0.1:8765/?lang=es#servicios");
   await page.waitForURL(u=>u.pathname==="/es/servicios-y-precios/",{timeout:8000});
   console.log("Dark-mode home regression",width,"OK");
   await page.close();
 }

 assert.equal(error.length,0,error.join("; "));
}finally{await browser.close();}