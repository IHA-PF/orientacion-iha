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
 const cssUrl=path("iha-guesty-theme.css?v=20261213-home");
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
 const glint = document.createElement("div");
 glint.className = "iha-cursor-glint";
 glint.setAttribute("aria-hidden","true");
 let frame = 0, pointerX = 0, pointerY = 0;
 let active;
 function paintGlint() {
   frame = 0;
   if (!active?.isConnected || reduced.matches) return;
   const rect = active.getBoundingClientRect();
   if (!glint.isConnected) document.body.append(glint);
   const radius = 74;
   glint.style.transform = `translate(${pointerX-radius}px,${pointerY-radius}px)`;
   const cuts = [rect.top-pointerY+radius,pointerX+radius-rect.right,pointerY+radius-rect.bottom,rect.left-pointerX+radius];
   glint.style.clipPath = "inset("+cuts.map(v=>Math.max(0,v)+"px").join(" ")+")";
   glint.hidden = false;
 }
 document.addEventListener("pointermove",event=>{
   if (!active || reduced.matches || event.pointerType==="touch") return;
   pointerX=event.clientX; pointerY=event.clientY;
   if (!frame) frame=requestAnimationFrame(paintGlint);
 },{passive:true});
 function pulse(x,y) {
   if (reduced.matches || matchMedia("(forced-colors:active)").matches) return;
   const ring=document.createElement("div");
   ring.className="iha-contact-ring";ring.setAttribute("aria-hidden","true");
   ring.style.left=x+"px";ring.style.top=y+"px";
   document.body.append(ring);
   ring.animate([{transform:"translate(-50%,-50%) scale(.2)",opacity:.9},{transform:"translate(-50%,-50%) scale(1)",opacity:0}],{duration:360,easing:"ease-out"}).finished.finally(()=>ring.remove());
 }
 function clear() {
   if (active) active.classList.remove("iha-optical-hover");
   active = null; glint.hidden=true; cancelAnimationFrame(frame);frame=0;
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
 document.addEventListener("scroll",()=>{glint.hidden=true;},{capture:true,passive:true});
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
   if (event.type==="click") {
     const rect=target.getBoundingClientRect();
     pulse(rect.left+rect.width/2, rect.top+rect.height/2);
   } else pulse(event.clientX,event.clientY);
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

// Reveal complete, laid-out text using paint-only ranges. Links, selection,
// translations and screen readers continue to use the original text nodes.
(() => {
 if (!window.Highlight || !window.CSS?.highlights || !window.IntersectionObserver) return;
 const motion = matchMedia("(prefers-reduced-motion: reduce)");
 const excluded = 'script,style,noscript,template,svg,textarea,input,select,[contenteditable]:not([contenteditable=false]),[aria-hidden=true],[aria-live],[role=status],[role=alert]';
 const name = "iha-typing-pending";
 const pending = new Highlight();
 const active = new Map();
 const alphabet = "01ΣΔλΞ∴⌁≋キヨネラソ";
 const stream = document.createElement("div");
 stream.className="iha-code-stream"; stream.setAttribute("aria-hidden","true");
 for(let i=0;i<8;i++){
   const column=document.createElement("span");
   // Drawn by CSS from an attribute: decorative glyphs never become page text.
   column.dataset.g=Array.from({length:26},(_,j)=>alphabet[(i*7+j*j+3*j)%alphabet.length]).join("");
   column.style.setProperty("--track",(i<4 ? 1+i*2.8 : 99-(i-4)*2.8)+"%");
   column.style.setProperty("--delay",(i%4)*-.62+"s");
   stream.append(column);
 }
 function cursor(){
   const el=document.createElement("span");
   el.className="iha-decoder";el.setAttribute("aria-hidden","true");
   document.body.append(el);
   return el;
 }
 const groups = new Map();
 let frame = 0;
 let sequence = 0;
 let segmenter;
 function language() {
   segmenter = window.Intl?.Segmenter ? new Intl.Segmenter(document.documentElement.lang || undefined, {granularity:"grapheme"}) : null;
 }
 language();
 const visible = new IntersectionObserver(entries => {
   for (const entry of entries) {
     if (!entry.isIntersecting) continue;
     const host = entry.target;
     const items = groups.get(host);
     if (!items) continue;
     const start = performance.now() + (sequence++ % 5) * 42;
     for (const node of items) {
       if (!node.isConnected || !node.length) continue;
       const range = document.createRange();
       range.selectNodeContents(node);
       const offsets = segmenter ? Array.from(segmenter.segment(node.data),part=>part.index) :
         Array.from(node.data).reduce((indices,ch)=>{indices.push(indices[indices.length-1]+ch.length);return indices;},[0]).slice(0,-1);
       const old = active.get(node);
       if (old) {pending.delete(old.range);old.cursor?.remove();}
       const decoder=host.closest("h1,h2,.holo-window-title") && offsets.length>3 ? cursor() : null;
       active.set(node,{range,offsets,start,cursor:decoder,lastStep:-1,duration:Math.min(1350,Math.max(200,offsets.length*25))});
       pending.add(range);
     }
     groups.delete(host); visible.unobserve(host);
   }
   if (!frame && active.size) frame=requestAnimationFrame(tick);
 });
 function tick(now) {
   frame=0;
   for (const [node,item] of active) {
     const index=Math.floor(Math.max(0,now-item.start)/item.duration*item.offsets.length);
     if (!node.isConnected || index>=item.offsets.length) {
       pending.delete(item.range);item.cursor?.remove(); active.delete(node);
     } else if(index!==item.lastStep){
       item.lastStep=index;
       item.range.setStart(node,Math.min(node.length,item.offsets[index]));
       if(item.cursor){
         const letter=item.range.cloneRange();
         letter.setEnd(node,Math.min(node.length,item.offsets[index+1]??node.length));
         const rect=letter.getBoundingClientRect();
         item.cursor.style.transform=`translate(${rect.left}px,${rect.top}px)`;
         item.cursor.style.fontSize=Math.min(36,rect.height*.8)+"px";
         item.cursor.textContent=alphabet[(index*7)%alphabet.length];
       }
     }
   }
   if (active.size) frame=requestAnimationFrame(tick);
 }
 function queue(node) {
   const host=node.parentElement;
   if (!node.data.trim() || !host || host.closest(excluded)) return;
   if (!groups.has(host)) {groups.set(host,new Set());visible.observe(host);}
   groups.get(host).add(node);
 }
 function scan(root) {
   if (root.nodeType===Node.TEXT_NODE) {queue(root);return;}
   if (root.nodeType!==Node.ELEMENT_NODE || root.closest(excluded)) return;
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   while(walker.nextNode())queue(walker.currentNode);
 }
 const changes=new MutationObserver(records=>{
   let removed=false;
   for(const record of records){
     if(record.target.parentElement?.closest("[aria-hidden=true]") || record.target.nodeType===1 && record.target.closest("[aria-hidden=true]"))continue;
     if(record.type==="characterData")scan(record.target);
     else {record.addedNodes.forEach(scan);removed ||= record.removedNodes.length>0;}
   }
   if(removed)for(const host of groups.keys())if(!host.isConnected){visible.unobserve(host);groups.delete(host);}
 });
 function configure(){
   changes.disconnect();visible.disconnect();groups.clear();
   for(const item of active.values())item.cursor?.remove();
   active.clear();pending.clear();stream.remove();
   cancelAnimationFrame(frame);frame=0;
   CSS.highlights.delete(name);
   if(motion.matches)return;
   document.body.append(stream);CSS.highlights.set(name,pending);scan(document.body);
   changes.observe(document.body,{childList:true,subtree:true,characterData:true});
 }
 motion.addEventListener("change",configure);
 new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",configure,{once:true});else configure();
})();
