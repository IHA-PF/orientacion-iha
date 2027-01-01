/* Semantic enhancement for the 17 IHA service offers (ES/EN/FR/PT).
   Source text, legal terms, prices, URLs and existing CTA are preserved. */
(function () {
 "use strict";
 const copy={
  es:{eyebrow:"IHA · SERVICIOS JURÍDICOS", planned:"En preparación · consulte la disponibilidad",
      steps:[["Exposición del caso","Indique su situación y el resultado que desea obtener."],
             ["Confirmación de las condiciones","Recibe por escrito el alcance, los honorarios, el plazo y las exclusiones."],
             ["Prestación del servicio","Una vez formalizada la contratación, se realiza la prestación descrita en esta ficha."]]},
  en:{eyebrow:"IHA · LEGAL SERVICES",planned:"In preparation · check availability",
      steps:[["Statement of the case","Set out your circumstances and the outcome sought."],
             ["Confirmation of terms","You receive the scope, fees, timing and exclusions in writing."],
             ["Provision of the service","Once engagement is formalised, the service described on this page is provided."]]},
  fr:{eyebrow:"IHA · SERVICES JURIDIQUES",planned:"En préparation · vérifier la disponibilité",
      steps:[["Exposé du dossier","Indiquez votre situation et le résultat recherché."],
             ["Confirmation des conditions","Vous recevez par écrit le périmètre, les honoraires, le délai et les exclusions."],
             ["Réalisation de la prestation","Une fois le contrat conclu, la prestation décrite dans cette fiche est réalisée."]]},
  pt:{eyebrow:"IHA · SERVIÇOS JURÍDICOS",planned:"Em preparação · consulte a disponibilidade",
      steps:[["Exposição do caso","Informe sua situação e o resultado desejado."],
             ["Confirmação das condições","Você recebe por escrito o escopo, os honorários, o prazo e as exclusões."],
             ["Prestação do serviço","Uma vez formalizada a contratação, é realizado o serviço descrito nesta página."]]}
 };
 function node(tag, cls, text){
   const el=document.createElement(tag);
   if(cls)el.className=cls;
   if(text!==undefined)el.textContent=text;
   return el;
 }
 function enhance(){
   const main=document.querySelector("main.w");
   if(!main||main.dataset.ihaServicePremium==="ready")return;
   const heading=main.querySelector(":scope > h1");
   const lead=main.querySelector(":scope > .lead");
   const sections=Array.from(main.querySelectorAll(":scope > section"));
   const price=sections.find(section=>/^(honorarios|fees|honoraires|honorários)\b/i.test(section.querySelector("h2")?.textContent?.trim()||""));
   const cta=sections.find(section=>section.classList.contains("cta"));
   if(!heading||!lead||!price||!cta||sections.length<5)return;
   const lang=(document.documentElement.lang||"es").slice(0,2).toLowerCase();
   const l=copy[lang]||copy.es;
   const link=cta.querySelector("a.go");
   if(!link)return;
   main.dataset.ihaServicePremium="ready";
   document.body.classList.add("iha-service-premium");
   if(location.pathname.includes("plan-anfitrion")||location.pathname.includes("compliance-plan")||location.pathname.includes("abonnement-hote")||location.pathname.includes("plano-anfitriao"))document.body.classList.add("iha-service-plan");
   const planned=/(?:curso-en-linea|online-course|cours-en-ligne|curso-on-line)/i.test(location.pathname);
   const editorial={"es":{"request":"Solicitar este servicio","price":"Honorarios","scope":"Alcance de la prestación","exclusions":"Exclusiones del servicio","timing":"Plazo de prestación"},"en":{"request":"Request this service","price":"Fees","scope":"Scope of service","exclusions":"Service exclusions","timing":"Service delivery timeframe"},"fr":{"request":"Demander cette prestation","price":"Honoraires","scope":"Périmètre de la prestation","exclusions":"Exclusions de la prestation","timing":"Délai de réalisation"},"pt":{"request":"Solicitar este serviço","price":"Honorários","scope":"Escopo da prestação","exclusions":"Exclusões do serviço","timing":"Prazo de prestação"}}[lang]||{"request":"Solicitar este servicio","price":"Honorarios","scope":"Alcance de la prestación","exclusions":"Exclusiones del servicio","timing":"Plazo de prestación"};
   // Keep planned/paused offers' original action and all existing price and service terms.
   if(!planned){
     link.textContent=editorial.request;
     const paragraph=cta.querySelector("p");
     // Apply the professional wording only to the existing generic request paragraph, never to specific waitlist/payment conditions.
     if(paragraph&&/^(Seleccione el servicio|Select the service|Sélectionnez la prestation|Selecione o serviço)/.test(paragraph.textContent.trim()))paragraph.textContent=({"es":"Describa su situación y prepare la solicitud para enviarla por WhatsApp o correo electrónico. Antes de contratar, le confirmaremos por escrito el alcance de la prestación y las modalidades de pago. No adjunte documentos en esta primera solicitud.","en":"Describe your situation and prepare your request for submission via WhatsApp or email. Before engagement, we will confirm the scope of service and payment arrangements in writing. Do not attach documents to this initial request.","fr":"Décrivez votre situation et préparez votre demande pour la transmettre par WhatsApp ou courrier électronique. Avant tout engagement, nous vous confirmerons par écrit le périmètre de la prestation et les modalités de paiement. Ne joignez pas de documents à cette première demande.","pt":"Descreva sua situação e prepare sua solicitação para envio por WhatsApp ou e-mail. Antes da contratação, confirmaremos por escrito o escopo da prestação e as condições de pagamento. Não anexe documentos a esta primeira solicitação."})[lang]||({"es":"Describa su situación y prepare la solicitud para enviarla por WhatsApp o correo electrónico. Antes de contratar, le confirmaremos por escrito el alcance de la prestación y las modalidades de pago. No adjunte documentos en esta primera solicitud.","en":"Describe your situation and prepare your request for submission via WhatsApp or email. Before engagement, we will confirm the scope of service and payment arrangements in writing. Do not attach documents to this initial request.","fr":"Décrivez votre situation et préparez votre demande pour la transmettre par WhatsApp ou courrier électronique. Avant tout engagement, nous vous confirmerons par écrit le périmètre de la prestation et les modalités de paiement. Ne joignez pas de documents à cette première demande.","pt":"Descreva sua situação e prepare sua solicitação para envio por WhatsApp ou e-mail. Antes da contratação, confirmaremos por escrito o escopo da prestação e as condições de pagamento. Não anexe documentos a esta primeira solicitação."}).es;
   }
   const hero=node("div","iha-service-hero");
   hero.setAttribute("aria-label",heading.textContent.trim());
   const intro=node("div","iha-service-hero-copy");
   intro.append(node("span","iha-service-eyebrow",l.eyebrow));
   if(planned)intro.append(node("span","iha-service-state",l.planned));
   const crumb=main.querySelector(":scope > .crumb");
   if(crumb)intro.prepend(crumb);
   intro.append(heading,lead);
   const primary=link.cloneNode(true);
   primary.className="iha-service-hero-action";
   // Keep the exact service destination and localized label. Never animate a waiting-list offer.
   if(!planned){
     primary.classList.add("iha-request-action","iha-request-emphasis");
     link.classList.add("iha-request-action");
     for(const action of [primary,link]){
       const arrow=node("span","iha-request-arrow","→");arrow.setAttribute("aria-hidden","true");
       action.append(arrow);
     }
   }
   intro.append(primary);
   const artwork=node("div","iha-service-hero-art");
   artwork.setAttribute("aria-hidden","true");
   const mark=node("div","iha-service-art-inner");
   // El recuadro muestra el precio del servicio, en la forma en que lo escribe cada idioma ($689.500, COP 689,500, 689 500 COP).
   const amountText=(price.querySelector("p")?.textContent||"").trim(),amount=amountText.match(/\$\s?[\d.,]+|COP\s?\d+(?:[.,]\d+)*|\d+(?:\s\d{3})+(?=\s?COP)/);
   const priceWord=editorial.price;
   if(amount){mark.append(node("span","iha-service-art-text",priceWord),node("span","iha-service-art-mark iha-service-art-price",/^\$/.test(amount[0])?amount[0].replace(/\s/g,""):amount[0].replace(/\s/g,"\u00a0")),node("span","iha-service-art-text",amountText.slice(amountText.indexOf(amount[0])+amount[0].length).replace(/^[\s,]+/,"").match(/^(?:\([^)]*\)|[^.;(])*/)[0].trim()))}
   else mark.append(node("span","iha-service-art-mark","IHA"),node("span","iha-service-art-text","Soluciones Legales"));
   artwork.append(mark);hero.append(intro,artwork);
   const layout=node("div","iha-service-layout");
   const details=node("div","iha-service-details");
   const sidebar=node("aside","iha-service-aside");
   sidebar.setAttribute("aria-label",(price.querySelector("h2")?.textContent||"")+" / "+link.textContent);
   const steps=node("div","iha-service-steps");
   const allowedSteps=l.steps;
   allowedSteps.forEach(([name,desc],i)=>{
     const block=node("div","iha-service-step");
     block.append(node("span","iha-service-step-index",String(i+1).padStart(2,"0")),node("strong","",name),node("p","",desc));
     steps.append(block);
   });
   details.append(steps);
   const before=sections[0];
   main.insertBefore(hero,before);
   main.insertBefore(layout,before);
   for(const s of sections){
     if(s===price||s===cta)sidebar.append(s);
     else{
       const t=(s.querySelector("h2")?.textContent||"").trim().toLowerCase();
       if(/^(incluye|includes|comprend|inclui|alcance|scope|périmètre|escopo)/i.test(t))s.classList.add("iha-service-scope");
       if(/^(no incluye|not included|ne comprend pas|não inclui|exclusiones|exclusions|exclusões)/i.test(t))s.classList.add("iha-service-exclusions");
       details.append(s);
     }
   }
   layout.append(details,sidebar);
   // FAQ answers are taken from the exact current page's contractual text.
   // No new prices, guarantees or services are asserted.
   const faqLabels={
    es:["Preguntas frecuentes","¿Cómo se solicita el servicio?","¿Qué exclusiones se aplican?","¿Qué condiciones se confirman antes de iniciar?"],
    en:["Frequently asked questions","How is the service requested?","Which exclusions apply?","Which terms are confirmed before work begins?"],
    fr:["Questions fréquentes","Comment demander cette prestation ?","Quelles exclusions s’appliquent ?","Quelles conditions sont confirmées avant de commencer ?"],
    pt:["Perguntas frequentes","Como solicitar este serviço?","Quais exclusões se aplicam?","Quais condições são confirmadas antes do início?"]
   }[lang]||["Preguntas frecuentes","¿Cómo se solicita el servicio?","¿Qué exclusiones se aplican?","¿Qué condiciones se confirman antes de iniciar?"];
   const faq=node("section","iha-service-faq");
   faq.append(node("h2","",faqLabels[0]));
   const addQuestion=(question,answer)=>{
     if(!answer)return;
     const d=node("details","iha-service-question");
     d.append(node("summary","",question),node("p","",answer.trim()));
     faq.append(d);
   };
   addQuestion(faqLabels[1],cta.querySelector("p")?.textContent);
   const exclusions=details.querySelector(".iha-service-exclusions");
   addQuestion(faqLabels[2],exclusions?.querySelector("ul")?.textContent?.replace(/\s+/g," "));
   const terms=sections.find(el=>/^(condiciones|terms|conditions|condições)/i.test(el.querySelector("h2")?.textContent||""));
   const termsCopy=terms?.querySelector("li:nth-child(2)")?.textContent;
   if(termsCopy)addQuestion(faqLabels[3],termsCopy);
   details.append(faq);
   // Rename headings only after semantic classification and FAQ extraction.
   price.querySelector("h2").textContent=editorial.price;
   for(const el of details.querySelectorAll(".iha-service-scope > h2"))el.textContent=editorial.scope;
   for(const el of details.querySelectorAll(".iha-service-exclusions > h2"))el.textContent=editorial.exclusions;
   for(const el of details.querySelectorAll("section > h2"))if(/^(plazo|timing|delivery time|délai|prazo)$/i.test(el.textContent.trim()))el.textContent=editorial.timing;

 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",enhance,{once:true});
 else enhance();
})();