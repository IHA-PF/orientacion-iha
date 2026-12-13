/* IHA homepage (13/12/2026): four blocks, one primary action, formal register.
   1. Hero: the situation form (the core app's own search form is moved here, with its listeners).
   2. Three profiles: three frequent problems, the entry fee and one button each.
   3. How it works, merged with the trust facts.
   4. One closing call to the same form. Contact and languages stay in the footer. */
(()=>{"use strict";
const copy={
 es:{
  eyebrow:"IHA Soluciones Legales · Medellín, Colombia",
  title:"Orientación jurídica especializada en vivienda y alojamiento digital",
  lead:"Asistimos a huéspedes, arrendatarios, anfitriones y profesionales del alojamiento en Colombia. La orientación inicial es gratuita y los honorarios se publican antes de cualquier contratación.",
  ask:"Exponga su situación",
  placeholder:"Por ejemplo: reserva cancelada sin reembolso",
  go:"Consultar opciones jurídicas",
  note:"Orientación inicial gratuita, sin registro previo.",
  profilesTitle:"Atención según su perfil",
  profiles:[
   {name:"Huéspedes y arrendatarios",text:"Reservas, reembolsos y depósitos en alojamientos contratados por plataformas digitales.",
    issues:[["Cancelación de una reserva","me-cancelaron-la-reserva"],["Alojamiento no conforme con el anuncio","el-alojamiento-no-era-el-anunciado"],["Cobros indebidos y restitución de depósitos","cobros-de-mas-o-deposito-no-devuelto"]],
    price:"Orientación gratuita · consulta escrita desde $62.800",action:"Iniciar la orientación"},
   {name:"Anfitriones y propietarios",text:"Cumplimiento normativo, registros y defensa de su actividad de alquiler por días.",
    issues:[["Alquiler turístico sin RNT vigente","alquilo-por-dias-sin-rnt-o-con-el-rnt-vencido"],["Restricciones de propiedad horizontal y sanciones","el-edificio-no-permite-el-alquiler-por-dias-o-me-multaron"],["Registro de huéspedes (TRA) y reporte de extranjeros (SIRE)","registro-de-huespedes-tra-y-reporte-de-extranjeros-sire"]],
    price:"Revisión en línea gratuita · planes desde $28.000 al mes",action:"Revisar mi vivienda sin costo"},
   {name:"Profesionales del alojamiento",text:"Operadores, administradores e inmobiliarias que gestionan varios alojamientos.",
    issues:[["Suspensión de cuentas en plataformas de alojamiento","me-suspendieron-o-bloquearon-la-cuenta"],["Retención de pagos por plataformas de alojamiento","la-plataforma-me-retiene-los-pagos"],["Retirada de anuncios de alojamiento","me-retiraron-un-anuncio"]],
    price:"Plan por vivienda desde $728.000 al año",action:"Solicitar una evaluación profesional"}
  ],
  howTitle:"Cómo funciona",
  steps:[["Exposición de los hechos","Indique lo ocurrido, las partes involucradas y los documentos de que dispone."],["Análisis de sus opciones","Le señalamos el marco normativo aplicable y las vías de reclamación disponibles en Colombia."],["Elección del siguiente paso","Actúe por su cuenta con la guía o solicite la revisión de una abogada, con honorarios conocidos de antemano."]],
  trustTitle:"Nuestros compromisos",
  trust:["Honorarios publicados, IVA incluido.","Atención en español, inglés, francés y portugués.","Servicio jurídico independiente: IHA no está afiliada a Airbnb, Booking.com, Vrbo ni Expedia."],
  disclaimer:"Orientación de carácter informativo. Cada caso exige el examen de los hechos, las pruebas y las normas aplicables.",
  closing:"Su situación merece una respuesta clara y fundamentada."
 },
 en:{
  eyebrow:"IHA Soluciones Legales · Medellín, Colombia",
  title:"Specialist legal guidance on housing and digital accommodation",
  lead:"We assist guests, tenants, hosts and accommodation professionals in Colombia. Initial guidance is free of charge, and our fees are published before any engagement.",
  ask:"Set out your situation",
  placeholder:"For example: booking cancelled, no refund",
  go:"Explore legal options",
  note:"Initial guidance free of charge, no registration required.",
  profilesTitle:"Assistance according to your profile",
  profiles:[
   {name:"Guests and tenants",text:"Bookings, refunds and deposits for accommodation arranged through digital platforms.",
    issues:[["Booking cancellation","my-booking-was-cancelled"],["Accommodation not as advertised","the-place-wasn-t-as-advertised"],["Improper charges and deposit refunds","extra-charges-or-deposit-not-returned"]],
    price:"Free guidance · written consultation from COP 62,800",action:"Begin the guidance"},
   {name:"Hosts and property owners",text:"Regulatory compliance, registrations and the defence of your short-term rental activity.",
    issues:[["Tourist rentals without a valid RNT","short-term-renting-without-a-valid-rnt"],["Condominium restrictions and penalties","my-building-bans-short-term-rentals-or-fined-me"],["Guest registration (TRA) and foreign guest reporting (SIRE)","guest-records-tra-and-foreign-guest-reporting-sire"]],
    price:"Free online review · plans from COP 28,000 per month",action:"Review my property free of charge"},
   {name:"Accommodation professionals",text:"Operators, property managers and agencies managing several properties.",
    issues:[["Account suspension on accommodation platforms","my-account-was-suspended-or-blocked"],["Payouts withheld by accommodation platforms","the-platform-is-withholding-my-payouts"],["Removal of accommodation listings","my-listing-was-removed"]],
    price:"Per-property plan from COP 728,000 per year",action:"Request a professional assessment"}
  ],
  howTitle:"How it works",
  steps:[["Statement of the facts","Describe what occurred, the parties involved and the documents available to you."],["Analysis of your options","We identify the applicable legal framework and the remedies available in Colombia."],["Choice of the next step","Proceed on your own with the guide, or request a review by a lawyer, with fees known in advance."]],
  trustTitle:"Our commitments",
  trust:["Published fees, VAT included.","Service in Spanish, English, French and Portuguese.","Independent legal service: IHA is not affiliated with Airbnb, Booking.com, Vrbo or Expedia."],
  disclaimer:"General information only. Each case requires an examination of the facts, the evidence and the applicable law.",
  closing:"Your situation deserves a clear and well-founded answer."
 },
 fr:{
  eyebrow:"IHA Soluciones Legales · Medellín, Colombie",
  title:"Orientation juridique spécialisée en logement et hébergement numériques",
  lead:"Nous accompagnons les voyageurs, locataires, hôtes et professionnels de l’hébergement en Colombie. L’orientation initiale est gratuite et nos honoraires sont publiés avant tout engagement.",
  ask:"Exposez votre situation",
  placeholder:"Par exemple : réservation annulée, non remboursée",
  go:"Consulter les options juridiques",
  note:"Orientation initiale gratuite, sans inscription préalable.",
  profilesTitle:"Un accompagnement adapté à votre profil",
  profiles:[
   {name:"Voyageurs et locataires",text:"Réservations, remboursements et cautions pour les hébergements réservés sur des plateformes numériques.",
    issues:[["Annulation d’une réservation","ma-reservation-a-ete-annulee"],["Hébergement non conforme à l’annonce","le-logement-n-etait-pas-conforme-a-l-annonce"],["Frais indus et restitution des cautions","frais-en-trop-ou-caution-non-rendue"]],
    price:"Orientation gratuite · consultation écrite à partir de 62 800 COP",action:"Commencer l’orientation"},
   {name:"Hôtes et propriétaires",text:"Conformité réglementaire, enregistrements et défense de votre activité de location courte durée.",
    issues:[["Location touristique sans RNT valide","location-courte-duree-sans-rnt-valide"],["Restrictions de copropriété et sanctions","mon-immeuble-interdit-la-location-courte-duree-ou-m-a-inflige-une-amende"],["Registre des voyageurs (TRA) et déclaration des étrangers (SIRE)","registre-des-voyageurs-tra-et-declaration-des-etrangers-sire"]],
    price:"Vérification en ligne gratuite · formules à partir de 28 000 COP par mois",action:"Vérifier mon logement gratuitement"},
   {name:"Professionnels de l’hébergement",text:"Opérateurs, gestionnaires et agences administrant plusieurs logements.",
    issues:[["Suspension de comptes sur les plateformes d’hébergement","mon-compte-a-ete-suspendu-ou-bloque"],["Paiements retenus par les plateformes d’hébergement","la-plateforme-bloque-mes-paiements"],["Retrait d’annonces d’hébergement","mon-annonce-a-ete-retiree"]],
    price:"Formule par logement à partir de 728 000 COP par an",action:"Demander une évaluation professionnelle"}
  ],
  howTitle:"Notre méthode",
  steps:[["Exposé des faits","Indiquez ce qui s’est produit, les parties concernées et les documents dont vous disposez."],["Analyse de vos options","Nous identifions le cadre juridique applicable et les voies de recours ouvertes en Colombie."],["Choix de la suite à donner","Agissez par vous-même à l’aide du guide ou sollicitez l’examen d’une avocate, à honoraires connus d’avance."]],
  trustTitle:"Nos engagements",
  trust:["Honoraires publiés, TVA comprise.","Accueil en espagnol, anglais, français et portugais.","Service juridique indépendant : IHA n’est affiliée ni à Airbnb, ni à Booking.com, ni à Vrbo, ni à Expedia."],
  disclaimer:"Information à caractère général. Chaque dossier exige l’examen des faits, des preuves et du droit applicable.",
  closing:"Votre situation mérite une réponse claire et fondée."
 },
 pt:{
  eyebrow:"IHA Soluciones Legales · Medellín, Colômbia",
  title:"Orientação jurídica especializada em moradia e hospedagem digital",
  lead:"Atendemos hóspedes, locatários, anfitriões e profissionais de hospedagem na Colômbia. A orientação inicial é gratuita e os honorários são publicados antes de qualquer contratação.",
  ask:"Exponha sua situação",
  placeholder:"Por exemplo: reserva cancelada sem reembolso",
  go:"Consultar opções jurídicas",
  note:"Orientação inicial gratuita, sem cadastro prévio.",
  profilesTitle:"Atendimento conforme o seu perfil",
  profiles:[
   {name:"Hóspedes e locatários",text:"Reservas, reembolsos e cauções em hospedagens contratadas por plataformas digitais.",
    issues:[["Cancelamento de reserva","cancelaram-a-minha-reserva"],["Hospedagem em desconformidade com o anúncio","a-hospedagem-nao-era-a-anunciada"],["Cobranças indevidas e restituição de cauções","cobrancas-a-mais-ou-caucao-nao-devolvida"]],
    price:"Orientação gratuita · consulta escrita a partir de $62.800 COP",action:"Iniciar a orientação"},
   {name:"Anfitriões e proprietários",text:"Conformidade normativa, registros e defesa da sua atividade de aluguel por temporada.",
    issues:[["Aluguel turístico sem RNT vigente","aluguel-por-temporada-sem-rnt-vigente"],["Restrições condominiais e sanções","o-predio-nao-permite-aluguel-por-temporada-ou-me-multou"],["Registro de hóspedes (TRA) e comunicação de estrangeiros (SIRE)","registro-de-hospedes-tra-e-relatorio-de-estrangeiros-sire"]],
    price:"Verificação on-line gratuita · planos a partir de $28.000 COP por mês",action:"Verificar meu imóvel gratuitamente"},
   {name:"Profissionais de hospedagem",text:"Operadores, administradores e imobiliárias que gerenciam vários imóveis.",
    issues:[["Suspensão de contas em plataformas de hospedagem","minha-conta-foi-suspensa-ou-bloqueada"],["Retenção de pagamentos por plataformas de hospedagem","a-plataforma-esta-retendo-meus-pagamentos"],["Remoção de anúncios de hospedagem","meu-anuncio-foi-removido"]],
    price:"Plano por imóvel a partir de $728.000 COP por ano",action:"Solicitar avaliação profissional"}
  ],
  howTitle:"Como funciona",
  steps:[["Exposição dos fatos","Informe o ocorrido, as partes envolvidas e os documentos de que dispõe."],["Análise das suas opções","Indicamos o marco normativo aplicável e as vias de reclamação disponíveis na Colômbia."],["Escolha do próximo passo","Prossiga por conta própria com o guia ou solicite a análise de uma advogada, com honorários conhecidos previamente."]],
  trustTitle:"Nossos compromissos",
  trust:["Honorários publicados, IVA incluído.","Atendimento em espanhol, inglês, francês e português.","Serviço jurídico independente: a IHA não é afiliada ao Airbnb, Booking.com, Vrbo ou Expedia."],
  disclaimer:"Informação de caráter geral. Cada caso exige o exame dos fatos, das provas e das normas aplicáveis.",
  closing:"Sua situação merece uma resposta clara e fundamentada."
 }
};
const catalogSlug={es:"servicios-y-precios",en:"services-and-prices",fr:"services-et-prix",pt:"servicos-e-precos"};
const prepareSlug={es:"prepare-su-caso",en:"prepare-your-case",fr:"preparez-votre-dossier",pt:"prepare-o-seu-caso"};
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const link=(cls,txt,href)=>{const a=make("a",cls,txt);a.href=href;return a};
function goToForm(event){
 const target=document.getElementById("holo-orientation");
 if(!target)return;
 event?.preventDefault();
 target.scrollIntoView({block:"start",behavior:reduced()?"instant":"smooth"});
 target.querySelector("input")?.focus({preventScroll:true});
}
function render(){
 const app=document.getElementById("app");
 const home=app?.querySelector(".os-simple-home");
 if(!home||document.getElementById("iha-experience"))return;
 const lang=(document.documentElement.lang||"es").slice(0,2);
 const c=copy[lang]||copy.es, code=copy[lang]?lang:"es", base="/"+code+"/";
 const catalog=base+catalogSlug[code]+"/";
 // The core app's form keeps its search, its matches list and its listeners.
 const heading=home.querySelector("h1")||make("h1");
 const form=home.querySelector(".os-simple-form"), found=home.querySelector(".os-matches");
 heading.id="view-title";heading.className="ihx-title";heading.textContent=c.title;

 const root=make("div","ihx-home");root.id="iha-experience";

 // 1. Hero
 const hero=make("section","ihx-hero");hero.id="holo-orientation";hero.setAttribute("aria-labelledby","view-title");
 const heroCopy=make("div","ihx-hero-copy");
 heroCopy.append(make("p","ihx-eyebrow",c.eyebrow),heading,make("p","ihx-lead",c.lead));
 if(form){
  form.classList.add("ihx-form");
  const label=form.querySelector("label"),input=form.querySelector("input"),submit=form.querySelector("button");
  if(label)label.textContent=c.ask;
  if(input)input.placeholder=c.placeholder;
  if(submit)submit.textContent=c.go;
  heroCopy.append(form);
  if(found)heroCopy.append(found);
  heroCopy.append(make("p","ihx-note",c.note));
 }
 hero.append(heroCopy);

 // 2. Profiles
 const profiles=make("section","ihx-profiles");profiles.id="perfiles";profiles.setAttribute("aria-labelledby","ihx-profiles-title");
 const profilesTitle=make("h2","ihx-h2",c.profilesTitle);profilesTitle.id="ihx-profiles-title";
 const grid=make("div","ihx-profile-grid");
 const photos=["vivienda-huespedes","vivienda-anfitriones","vivienda-profesionales"];
 const actions=["#alojamiento","#anfitrion",base+prepareSlug[code]+"/?situation=hebergement&profile=professional"];
 const priceAnchors=["#guests","#hosts","#professionals"];
 c.profiles.forEach((p,i)=>{
  const card=make("article","ihx-profile");
  const img=make("img","ihx-profile-photo");img.src="/assets/"+photos[i]+".webp";img.alt="";img.width=1200;img.height=650;img.loading="lazy";img.decoding="async";
  const title=make("h3","",p.name);title.id="ihx-profile-"+i;card.setAttribute("aria-labelledby",title.id);
  const list=make("ul","ihx-issues");
  p.issues.forEach(([text,slug])=>{const li=make("li");li.append(link("",text,base+slug+"/"));list.append(li)});
  const price=link("ihx-price",p.price,catalog+priceAnchors[i]);
  const action=link("ihx-button",p.action,actions[i]);
  const body=make("div","ihx-profile-body");
  body.append(title,make("p","ihx-profile-text",p.text),list,price,action);
  card.append(img,body);grid.append(card);
 });
 profiles.append(profilesTitle,grid);

 // 3. How it works + commitments
 const method=make("section","ihx-method");method.id="como-funciona";method.setAttribute("aria-labelledby","ihx-how-title");
 const howTitle=make("h2","ihx-h2",c.howTitle);howTitle.id="ihx-how-title";
 const steps=make("ol","ihx-steps");
 c.steps.forEach(([title,text])=>{const li=make("li","ihx-step");li.append(make("h3","",title),make("p","",text));steps.append(li)});
 const trust=make("div","ihx-trust");trust.id="holo-about";
 const trustTitle=make("h3","",c.trustTitle);
 const trustList=make("ul","ihx-trust-list");c.trust.forEach(t=>trustList.append(make("li","",t)));
 trust.append(trustTitle,trustList,make("p","ihx-disclaimer",c.disclaimer));
 method.append(howTitle,steps,trust);

 // 4. Closing: the same primary action, once.
 const closing=make("section","ihx-closing");closing.setAttribute("aria-labelledby","ihx-closing-title");
 const closingTitle=make("h2","ihx-h2",c.closing);closingTitle.id="ihx-closing-title";
 const again=link("ihx-button ihx-button-primary",c.go,"#holo-orientation");again.addEventListener("click",goToForm);
 closing.append(closingTitle,again);

 root.append(hero,profiles,method,closing);
 home.className="os-simple-home ihx-shell";
 home.removeAttribute("aria-labelledby");
 home.replaceChildren(root);
}
const app=document.getElementById("app");if(!app)return;new MutationObserver(render).observe(app,{childList:true});render();
})();

/* IHA translucent header scroll controller: one shared behavior per page. */
(()=>{"use strict";
 const target="body > header.bar";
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


/* IHA global brand deployment for the dynamic main homepage. */
;(function(){var s=document.createElement("script");s.src="/iha-brand-system.js?v=20261213-sobre";s.defer=true;document.head.appendChild(s)})();
