/* IHA original unified page experience. Enhances static pages without altering legal text or form actions. */
(()=>{"use strict";
const ready=fn=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fn,{once:true}):fn();
ready(()=>{
 const body=document.body,main=document.querySelector("main.w"),bar=document.querySelector("header .hb");
 if(!body||!main||!bar||body.classList.contains("iha-site-surface")||document.getElementById("iha-global-hero"))return;
 const lang=(document.documentElement.lang||"es").toLowerCase().slice(0,2);
 const tr={
 es:{home:"Inicio",services:"Servicios y honorarios",legal:"Nuestro método",start:"Remitir mi caso",kicker:"IHA · SOLUCIONES LEGALES"},
 en:{home:"Home",services:"Services and fees",legal:"Our method",start:"Submit my case",kicker:"IHA · LEGAL SOLUTIONS"},
 fr:{home:"Accueil",services:"Services et honoraires",legal:"Notre méthode",start:"Transmettre mon dossier",kicker:"IHA · SOLUTIONS JURIDIQUES"},
 pt:{home:"Início",services:"Serviços e honorários",legal:"Nosso método",start:"Enviar meu caso",kicker:"IHA · SOLUÇÕES JURÍDICAS"}};
 const t=tr[lang]||tr.es;
 const pages={es:{services:"servicios-y-precios",prepare:"prepare-su-caso"},en:{services:"services-and-prices",prepare:"prepare-your-case"},fr:{services:"services-et-prix",prepare:"preparez-votre-dossier"},pt:{services:"servicos-e-precos",prepare:"prepare-o-seu-caso"}}[lang]||{services:"servicios-y-precios",prepare:"prepare-su-caso"};
 const hrefs={home:"/"+lang+"/",legal:"/?lang="+lang+"#como-trabajamos",services:"/"+lang+"/"+pages.services+"/",prepare:"/"+lang+"/"+pages.prepare+"/"};
  const crumb=main.querySelector(":scope > .crumb"),h1=main.querySelector(":scope > h1"),lead=main.querySelector(":scope > .lead");
 if(!h1)return;
 body.classList.add("iha-global-page");
 const nav=document.createElement("nav");nav.className="iha-global-nav";nav.setAttribute("aria-label","IHA");
 for(const [name,url] of [["home",hrefs.home],["services",hrefs.services],["legal",hrefs.legal]]){const a=document.createElement("a");a.href=url;a.textContent=t[name];nav.append(a)}
 bar.append(nav);
 const top=document.createElement("section");top.id="iha-global-hero";top.className="iha-global-hero";
 const left=document.createElement("div");left.className="iha-global-hero-copy";
 const eyebrow=document.createElement("p");eyebrow.className="iha-global-eyebrow";eyebrow.textContent=t.kicker;
 left.append(eyebrow);
 if(crumb)left.append(crumb);
 left.append(h1);if(lead)left.append(lead);
 const actions=document.createElement("div");actions.className="iha-global-actions";
 const action=document.createElement("a");action.className="iha-global-primary";action.href=hrefs.prepare;action.textContent=t.start;
 const tech=document.createElement("a");tech.className="iha-global-secondary";tech.href=hrefs.legal;tech.textContent=t.legal;
 if(main.querySelector("#compare")){
   action.href="#compare";action.textContent=main.querySelector("#compare h2").textContent;
 }
 // Ficha de un caso: el botón principal abre la orientación de ese caso; el secundario envía el caso a una abogada.
 const orient=main.querySelector('a.go[href*="#orientar-"]');
 if(orient){action.href=orient.getAttribute("href");action.textContent=orient.textContent.trim();
   const prefer=main.querySelector('a[href*="situation=litige&asunto="]');tech.href=prefer?prefer.getAttribute("href"):hrefs.prepare;tech.textContent=t.start;}
 if(main.querySelector("#iha-intake"))action.href="#iha-intake";
 actions.append(action,tech);
 // Portada de la guía: en lugar de los dos botones va el buscador.
 const buscador=main.querySelector(":scope > .iha-buscador");
 left.append(buscador||actions);
 top.append(left);main.before(top);
 if(/^\/(es\/servicios|en\/services|fr\/services|pt\/servicos)\/[^/]+\//.test(location.pathname)){
   const primary=main.querySelector(".cta a[href]");
   if(primary){action.href=primary.href;action.textContent=primary.textContent}
   const faqText={"es":["Preguntas frecuentes","¿Cómo se confirma el alcance?","Antes de contratar, solicite el alcance, los honorarios y las condiciones por escrito.","Servicios y honorarios","servicios-y-precios"],"en":["Frequently asked questions","How is the scope confirmed?","Before engaging a service, request the scope, fees and terms in writing.","Services and fees","services-and-prices"],"fr":["Questions fréquentes","Comment le périmètre est-il confirmé ?","Avant de souscrire une prestation, demandez par écrit le périmètre, les honoraires et les conditions.","Services et honoraires","services-et-prix"],"pt":["Perguntas frequentes","Como é confirmado o escopo?","Antes de contratar, solicite por escrito o escopo, os honorários e as condições.","Serviços e honorários","servicos-e-precos"]};
   const [title,question,answer,catalogue,slug]=faqText[document.documentElement.lang.slice(0,2)]||faqText.es;
   const faq=document.createElement("section"),heading=document.createElement("h2"),item=document.createElement("details"),summary=document.createElement("summary"),p=document.createElement("p");
   heading.textContent=title;summary.textContent=question;p.textContent=answer;item.append(summary,p);faq.append(heading,item);
   const scope=main.querySelector(":scope > section:nth-of-type(2) ul");
   if(scope){const detail=document.createElement("details"),label=document.createElement("summary");label.textContent=scope.parentElement.querySelector("h2").textContent;detail.append(label,scope.cloneNode(true));faq.append(detail)}
   main.append(faq);tech.href="/"+document.documentElement.lang.slice(0,2)+"/"+slug+"/";tech.textContent=catalogue;
 }
});
})();

/* IHA translucent header scroll controller: one shared behavior per page. */
(()=>{"use strict";
 const target="body.iha-global-page > header";
 function start(){
   const header=document.querySelector(target);
   if(!header||document.body.dataset.ihaGlassBound==="true")return;
   document.body.dataset.ihaGlassBound="true";
   const syncHeight=()=>{
     const h=header.getBoundingClientRect().height;
     if(h>0)document.documentElement.style.setProperty("--iha-glass-h",Math.ceil(h)+"px");
   };
   const syncScroll=()=>document.body.classList.toggle("iha-glass-scrolled",window.scrollY>24);
   syncHeight();syncScroll();
   window.addEventListener("resize",syncHeight,{passive:true});
   window.addEventListener("scroll",syncScroll,{passive:true});
   if(typeof ResizeObserver!=="undefined")new ResizeObserver(syncHeight).observe(header);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
 else start();
})();
