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
 const cssUrl=path("iha-guesty-theme.css?v=20261208-feedback");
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
   const scr=document.createElement("script");scr.src=path("iha-navigation.js?v=20261207-glass-scene");scr.defer=true;document.head.append(scr);
 }

})();
// Apply feedback through delegation so newly rendered guides and forms participate.
(() => {
 if (document.documentElement.hasAttribute("data-iha-feedback")) return;
 document.documentElement.setAttribute("data-iha-feedback", "");
 const controls = 'a[href],button,summary,input:not([type="hidden"]),select,textarea,label[for],label:has(input),[role="button"],[role="tab"]';
 const panels = '.holo-window,.holo-research-item,.editorial-choice,.profile-banner,.home-option,.opt,.door,.act,.blk,.card,.module,.step,.audience,.store-card,.iha-sub-card,.iha-photo-card,.iha-global-feature-card,.os-audience-card,.price-row,.iha-intake,.housing-platform-strip,main article,main details,main.w>section,[class$="-card"]';
 const targets = controls + "," + panels;
 const fine = matchMedia("(hover:hover) and (pointer:fine)");
 const reduced = matchMedia("(prefers-reduced-motion:reduce)");
 let active;
 function clear() {
   if (active) active.classList.remove("iha-optical-hover");
   active = null;
 }
 document.addEventListener("pointerover", event => {
   if (!fine.matches || reduced.matches || event.pointerType === "touch") return;
   const target = event.target.closest(targets);
   if (target === active) return;
   clear();
   if (target && !target.matches(":disabled")) {
     active = target;
     active.classList.add("iha-optical-hover");
   }
 });
 document.addEventListener("pointerout", event => { if (!event.relatedTarget) clear(); });
 window.addEventListener("blur", clear);
 reduced.addEventListener("change", clear);

 let audio;
 let muted = false;
 try { muted = localStorage.getItem("iha-sound-muted") === "1"; } catch {}
 function chime(x) {
   if (muted) return;
   const Audio = window.AudioContext || window.webkitAudioContext;
   if (!Audio) return;
   try {
     audio ||= new Audio();
     if (audio.state === "suspended") audio.resume().catch(() => {});
     const time = audio.currentTime;
     const oscillator = audio.createOscillator();
     const gain = audio.createGain();
     oscillator.frequency.setValueAtTime(610,time);
     oscillator.frequency.exponentialRampToValueAtTime(915,time + .09);
     gain.gain.setValueAtTime(.0001,time);
     gain.gain.exponentialRampToValueAtTime(.047,time + .012);
     gain.gain.exponentialRampToValueAtTime(.0001,time + .21);
     oscillator.connect(gain);
     const pan = audio.createStereoPanner?.();
     if (pan) {
       pan.pan.value = Math.max(-.8,Math.min(.8,x / innerWidth * 2 - 1));
       gain.connect(pan).connect(audio.destination);
     } else gain.connect(audio.destination);
     oscillator.start(time); oscillator.stop(time + .22);
     oscillator.onended = () => {oscillator.disconnect(); gain.disconnect(); pan?.disconnect();};
   } catch {}
 }
 // Pointer-down starts playback before a link navigates. Keyboard and assistive
 // technology activation produces a click with detail zero.
 function sound(event) {
   const target = event.target.closest(targets);
   if (!target || target.matches(':disabled,[aria-disabled="true"]') || target.closest(".iha-sound-switch")) return;
   chime(event.type === "click" ? innerWidth/2 : event.clientX);
 }
 document.addEventListener("pointerdown", e => { if(e.button === 0 && e.isPrimary) sound(e); }, {capture:true,passive:true});
 document.addEventListener("click", e => { if(e.detail === 0) sound(e); }, true);
 const toggle = document.createElement("button");
 toggle.type = "button"; toggle.className = "iha-sound-switch";
 const labels = {es:"Sonido espacial",en:"Spatial sound",fr:"Son spatial",pt:"Som espacial"};
 function label() {
   toggle.textContent = labels[document.documentElement.lang.slice(0,2)] || labels.es;
   toggle.setAttribute("aria-pressed",String(!muted));
 }
 toggle.addEventListener("click", () => {
   muted = !muted; label();
   try { localStorage.setItem("iha-sound-muted", muted ? "1" : "0"); } catch {}
   if (!muted) chime(innerWidth/2);
 });
 function mount() { (document.querySelector("footer") || document.body).append(toggle); label(); }
 if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",mount,{once:true}); else mount();
 new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
