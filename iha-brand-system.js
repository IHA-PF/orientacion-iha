/* IHA brand system: an original approved symbol + uniform Guesty-inspired palette.
   No third-party images, logo or code is used. */
(()=>{"use strict";
 if(window.__IHA_BRAND_SYSTEM_LOADED)return;
 window.__IHA_BRAND_SYSTEM_LOADED=true;
 // Keep the legal-tech visual identity consistent even when the browser prefers dark mode.
 // The older app's automatic dark palette caused near-black cards with black lettering.
 document.documentElement.dataset.theme="light";
 try{localStorage.setItem("iha-theme","light")}catch(_){}
 const current=document.currentScript;
 const base=current&&current.src?new URL(".",current.src):new URL("/",location.href);
 const path=(f)=>new URL(f,base).href;
 const cssUrl=path("iha-guesty-theme.css?v=20261213-sobre");
 const existing=document.getElementById("iha-brand-theme")||document.querySelector('link[href*="iha-guesty-theme.css"]');
 if(existing){existing.id="iha-brand-theme";if(existing.href!==cssUrl)existing.href=cssUrl;}
 else {const css=document.createElement("link");css.rel="stylesheet";css.id="iha-brand-theme";css.href=cssUrl;document.head.append(css);}
 if (!document.querySelector('link[href*="iha-store.css"]')) {
   const storeStyles=document.createElement("link");storeStyles.rel="stylesheet";storeStyles.href=path("iha-store.css");document.head.append(storeStyles);
 }
 function apply(){
   const logo=path("assets/iha-mark.svg?v=20261127-arc");
   const oldFavicon=document.querySelector("link[rel='icon']");
   if(oldFavicon){oldFavicon.href=logo;oldFavicon.type="image/svg+xml";}
   else{const icon=document.createElement("link");icon.rel="icon";icon.type="image/svg+xml";icon.href=logo;document.head.append(icon);}
   const brand=document.querySelector("header .brand");
   if(!brand)return;
   if(brand.querySelector(".iha-brand-symbol"))return;
   const existing=brand.querySelector("img");
   let el;
   if(existing){
     el=existing;el.src=logo;el.srcset="";el.removeAttribute("style");el.alt="";
     el.classList.remove("mono");el.classList.add("iha-brand-symbol");
     el.width=41;el.height=41;el.decoding="async";
   }else{
     el=document.createElement("img");el.src=logo;el.alt="";el.width=41;el.height=41;
     el.className="iha-brand-symbol";el.decoding="async";
     brand.prepend(el);
   }
   // Pages which formerly used a monogram alone still need visible IHA lettering.
   if(!/\bIHA\b/i.test(brand.textContent)){
     const text=document.createElement("span");
     text.className="iha-wordmark-text";text.textContent="IHA";
     el.insertAdjacentElement("afterend",text);
   }
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();

 // Load the new site-wide navigation on all legal guides, landing pages and tools.
 const navCss=path("iha-navigation.css?v=20261207-housing-only");
 const navStylesheet=document.querySelector('link[href*="iha-navigation.css"]');
 if(navStylesheet){if(navStylesheet.href!==navCss)navStylesheet.href=navCss;}
 else {
   const l=document.createElement("link");l.rel="stylesheet";l.href=navCss;document.head.append(l);
 }
 if(!document.querySelector('script[src*="iha-navigation.js"]')){
   const scr=document.createElement("script");scr.src=path("iha-navigation.js?v=20261229-contacto");scr.defer=true;document.head.append(scr);
 }

})();
// Hover state through delegation so newly rendered guides and forms participate.
// No sound, light trail, click rings or text animation: the site stays sober (13/12/2026).
(() => {
 if (document.documentElement.hasAttribute("data-iha-feedback")) return;
 document.documentElement.setAttribute("data-iha-feedback", "");
 const controls = 'a[href],button,summary,[role="button"],[role="tab"]';
 const fine = matchMedia("(hover:hover) and (pointer:fine)");
 let active;
 function clear() { if (active) active.classList.remove("iha-optical-hover"); active = null; }
 document.addEventListener("pointerover", event => {
   if (!fine.matches || event.pointerType === "touch") return;
   const target = event.target.closest(controls);
   if (target === active) return;
   clear();
   if (target && !target.matches(":disabled")) { active = target; active.classList.add("iha-optical-hover"); }
 });
 document.addEventListener("pointerout", event => { if (!event.relatedTarget) clear(); });
 window.addEventListener("blur", clear);
 try { localStorage.removeItem("iha-sound-muted"); localStorage.removeItem("iha-snd"); } catch {}
})();

// Measured actions (GoatCounter events, no cookies, no personal data): which calls to action
// lead somewhere. Only a short, generic name is sent, never form contents or e-mail addresses.
(() => {
 if (window.__IHA_EVENTS) return; window.__IHA_EVENTS = true;
 const lang = () => (document.documentElement.lang || "es").slice(0, 2);
 const slug = s => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
 const send = name => {
   const gc = window.goatcounter;
   if (!gc || typeof gc.count !== "function" || !name) return;
   try { gc.count({ path: "evento/" + name, title: name + " · " + lang() + " · " + location.pathname, event: true }); } catch {}
 };
 function nameFor(el) {
   if (el.dataset.ihaEvent) return el.dataset.ihaEvent;
   const href = el.getAttribute("href") || "";
   if (/wa\.me|whatsapp\.com/i.test(href)) return "whatsapp";
   if (href.startsWith("mailto:")) return "correo";
   if (href.startsWith("tel:")) return "telefono";
   if (el.id === "sosbtn") return "sos";
   if (el.matches("button[data-lang]")) return "idioma-" + el.dataset.lang;
   const profile = el.closest(".ihx-profile");
   if (profile) {
     const who = slug(profile.querySelector("h3")?.textContent);
     if (el.closest(".ihx-price") || /#(guests|hosts|professionals)$/.test(href)) return "inicio-precio-" + who;
     if (el.closest(".ihx-issues")) return "inicio-guia-" + (slug(href.split("/").filter(Boolean).pop()) || slug(el.textContent));
     return "inicio-perfil-" + who;
   }
   if (el.closest(".ihx-closing")) return "inicio-cierre";
   if (/prepare|preparez|prepare-o-seu-caso/.test(href)) return "preparar-caso";
   if (/servicios-y-precios|services-and-prices|services-et-prix|servicos-e-precos/.test(href)) return "precios";
   if (el.closest(".iha-nav-start") || el.matches(".iha-nav-start")) return "menu-empezar";
   if (el.closest(".price-row,.iha-service-details") && el.matches("a.btn,a.go,button.btn")) return "servicio-" + slug(el.textContent);
   return "";
 }
 document.addEventListener("click", event => {
   const el = event.target.closest && event.target.closest("a[href],button");
   if (el) send(nameFor(el));
 }, true);
 document.addEventListener("submit", event => {
   const form = event.target;
   if (form.matches?.(".os-simple-form")) send("consulta-enviada");
   else if (form.closest?.("[data-iha-intake],.iha-intake")) send("formulario-caso");
 }, true);
})();
