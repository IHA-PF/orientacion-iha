(()=>{"use strict";
const directory={
 "es": {
  "catalog": "servicios",
  "price": "servicios-y-precios",
  "evidence": "guia-de-pruebas",
  "analysis": "analisis-de-su-caso",
  "host": "plan-anfitrion-en-regla",
  "prepare": "prepare-su-caso",
  "services": "Servicios jurídicos",
  "intro": "Elija su caso. Cada ficha dice qué recibe, cuánto cuesta y qué no incluye.",
  "how": "Cómo funciona",
  "consumers": "Huéspedes y arrendatarios",
  "travel": "Huéspedes",
  "hosts": "Anfitriones y propietarios",
  "business": "Empresas",
  "conflicts": "Profesionales del alojamiento",
  "case": "Análisis de su caso",
  "proof": "Preparar pruebas",
  "free": "Orientación gratuita",
  "personal": "Acompañamiento personalizado",
  "quote": "Solicitar cotización",
  "single": "Servicios puntuales",
  "pro": "Soluciones profesionales",
  "explore": "Ver servicios",
  "compare": "Comparar opciones",
  "faq": "Preguntas frecuentes",
  "freeQ": "¿Qué puedo hacer gratis?",
  "scopeQ": "¿Cómo sé qué incluye?",
  "scope": "Antes de contratar, solicite el alcance, el precio y las condiciones por escrito.",
  "view": "Ver ficha",
  "final": "Consulte las vías de actuación disponibles",
  "problem": "Problemas con plataformas",
  "protect": "Plan para anfitriones",
  "catalogue": "¿Qué necesita?",
  "about": "Conozca IHA"
 },
 "en": {
  "catalog": "services",
  "price": "services-and-prices",
  "evidence": "evidence-guide",
  "analysis": "case-analysis",
  "host": "host-compliance-plan",
  "prepare": "prepare-your-case",
  "services": "Legal services",
  "intro": "Pick your case. Each page says what you get, what it costs and what it doesn’t cover.",
  "how": "How it works",
  "consumers": "Guests and tenants",
  "travel": "Guests",
  "hosts": "Hosts and property owners",
  "business": "Businesses",
  "conflicts": "Accommodation professionals",
  "case": "Case analysis",
  "proof": "Prepare evidence",
  "free": "Free guidance",
  "personal": "Personalised support",
  "quote": "Request a quote",
  "single": "One-off services",
  "pro": "Professional solutions",
  "explore": "Explore services",
  "compare": "Compare options",
  "faq": "Frequently asked questions",
  "freeQ": "What can I do for free?",
  "scopeQ": "How do I know what’s included?",
  "scope": "Before engaging a service, ask for the scope, price and terms in writing.",
  "view": "View service",
  "final": "Explore the available legal options",
  "problem": "Platform problems",
  "protect": "Host plan",
  "catalogue": "What do you need?",
  "about": "About IHA"
 },
 "fr": {
  "catalog": "services",
  "price": "services-et-prix",
  "evidence": "guide-des-preuves",
  "analysis": "analyse-de-votre-dossier",
  "host": "abonnement-hote-en-regle",
  "prepare": "preparez-votre-dossier",
  "services": "Services juridiques",
  "intro": "Choisissez votre cas. Chaque fiche indique ce que vous recevez, le prix et ce qui n’est pas inclus.",
  "how": "Notre méthode",
  "consumers": "Voyageurs et locataires",
  "travel": "Voyageurs",
  "hosts": "Hôtes et propriétaires",
  "business": "Entreprises",
  "conflicts": "Professionnels de l’hébergement",
  "case": "Analyse de votre dossier",
  "proof": "Préparer les preuves",
  "free": "Orientation gratuite",
  "personal": "Accompagnement personnalisé",
  "quote": "Demander un devis",
  "single": "Prestations ponctuelles",
  "pro": "Solutions professionnelles",
  "explore": "Explorer les services",
  "compare": "Comparer les options",
  "faq": "Questions fréquentes",
  "freeQ": "Que puis-je faire gratuitement ?",
  "scopeQ": "Comment savoir ce qui est inclus ?",
  "scope": "Avant de vous engager, demandez le périmètre, le prix et les conditions par écrit.",
  "view": "Voir la fiche",
  "final": "Consultez les voies de recours disponibles",
  "problem": "Problèmes avec une plateforme",
  "protect": "Abonnement hôte",
  "catalogue": "De quoi avez-vous besoin ?",
  "about": "Découvrir IHA"
 },
 "pt": {
  "catalog": "servicos",
  "price": "servicos-e-precos",
  "evidence": "guia-de-provas",
  "analysis": "analise-do-seu-caso",
  "host": "plano-anfitriao-em-dia",
  "prepare": "prepare-o-seu-caso",
  "services": "Serviços jurídicos",
  "intro": "Escolha seu caso. Cada ficha diz o que você recebe, quanto custa e o que não inclui.",
  "how": "Como funciona",
  "consumers": "Hóspedes e locatários",
  "travel": "Hóspedes",
  "hosts": "Anfitriões e proprietários",
  "business": "Empresas",
  "conflicts": "Profissionais de hospedagem",
  "case": "Análise do caso",
  "proof": "Preparar provas",
  "free": "Orientação gratuita",
  "personal": "Acompanhamento personalizado",
  "quote": "Solicitar orçamento",
  "single": "Serviços pontuais",
  "pro": "Soluções profissionais",
  "explore": "Explorar serviços",
  "compare": "Comparar opções",
  "faq": "Perguntas frequentes",
  "freeQ": "O que posso fazer gratuitamente?",
  "scopeQ": "Como sei o que está incluído?",
  "scope": "Antes de contratar, solicite o escopo, o preço e as condições por escrito.",
  "view": "Ver serviço",
  "final": "Consulte as vias de atuação disponíveis",
  "problem": "Problemas com plataformas",
  "protect": "Plano para anfitriões",
  "catalogue": "Do que você precisa?",
  "about": "Conheça a IHA"
 }
};


const tr={
 "es": {
  "eyebrow": "Dos caminos, una misma protección.",
  "title": "Claridad jurídica para plataformas digitales.",
  "description": "Para anfitriones y usuarios de plataformas. Conozca sus obligaciones, prevenga riesgos y resuelva conflictos.",
  "features": [
   "Normas",
   "Prevención",
   "Conflictos",
   "Orientación clara"
  ],
  "details": [
   "Requisitos según su actividad",
   "Documente antes de escalar",
   "Opciones y seguimiento",
   "Vías disponibles en Colombia"
  ],
  "heads": [
   "Anfitriones: ponga su vivienda en regla",
   "Profesionales del alojamiento",
   "Huéspedes y arrendatarios: protección jurídica"
  ],
  "copy": [
   "Registros, obligaciones y buenas prácticas para alquilar por días.",
   "Evaluación jurídica de su actividad, cumplimiento y conflictos con plataformas de alojamiento.",
   "Cancelaciones, cobros, reembolsos o publicidad engañosa: vea qué puede hacer."
  ],
  "tags": [
   "Requisitos y documentos",
   "Prevención de conflictos",
   "Opciones para reclamar"
  ],
  "cta": [
   "Servicios para anfitriones",
   "Ver opciones profesionales",
   "Servicios para huéspedes y arrendatarios"
  ],
  "stepsTitle": "Del problema al siguiente paso.",
  "steps": [
   [
    "01",
    "Describa su situación",
    "Fechas, partes y documentos."
   ],
   [
    "02",
    "Consulte sus opciones jurídicas",
    "Qué dice la ley y dónde reclamar."
   ],
   [
    "03",
    "Defina los próximos pasos",
    "Use la guía o pida que una abogada revise su caso."
   ]
  ],
  "alert": "Orientación informativa. Cada caso exige revisar hechos, pruebas y normas. La automatización avanzada está en desarrollo.",
  "final": "Su situación merece una respuesta clara.",
  "button": "Consultar opciones jurídicas"
 },
 "en": {
  "eyebrow": "Two paths, one standard of protection.",
  "title": "Legal clarity for digital platforms.",
  "description": "For hosts and platform users. Know your obligations, prevent risks and resolve disputes.",
  "features": [
   "Regulation",
   "Prevention",
   "Disputes",
   "Clear guidance"
  ],
  "details": [
   "Requirements for your activity",
   "Document early",
   "Options and follow-up",
   "Channels in Colombia"
  ],
  "heads": [
   "Hosts: get your rental compliant",
   "Accommodation professionals",
   "Guests and tenants: legal protection"
  ],
  "copy": [
   "Registration, obligations and good practice for short-term rentals.",
   "Legal assessment of your operations, compliance and disputes with accommodation platforms.",
   "Cancellations, charges, refunds or misleading ads: see what you can do."
  ],
  "tags": [
   "Requirements and records",
   "Dispute prevention",
   "Ways to complain"
  ],
  "cta": [
   "Host services",
   "See professional options",
   "Guest and tenant services"
  ],
  "stepsTitle": "From problem to next step.",
  "steps": [
   [
    "01",
    "Describe your situation",
    "Dates, parties and documents."
   ],
   [
    "02",
    "Explore your legal options",
    "What the law says and where to complain."
   ],
   [
    "03",
    "Identify the next steps",
    "Use the guide or ask a lawyer to review your case."
   ]
  ],
  "alert": "General information only. Each case needs a review of the facts, evidence and law. Advanced automation is in development.",
  "final": "Your situation deserves a clear answer.",
  "button": "Explore legal options"
 },
 "fr": {
  "eyebrow": "Deux parcours, une même protection.",
  "title": "La clarté juridique pour les plateformes numériques.",
  "description": "Pour les hôtes et les utilisateurs de plateformes. Connaissez vos obligations, prévenez les risques et réglez les litiges.",
  "features": [
   "Réglementation",
   "Prévention",
   "Litiges",
   "Orientation claire"
  ],
  "details": [
   "Exigences selon votre activité",
   "Documentez tôt",
   "Options et suivi",
   "Voies possibles en Colombie"
  ],
  "heads": [
   "Hôtes : mettez votre logement en règle",
   "Professionnels de l’hébergement",
   "Voyageurs et locataires : protection juridique"
  ],
  "copy": [
   "Enregistrements, obligations et bonnes pratiques pour la location courte durée.",
   "Évaluation juridique de votre activité, conformité et litiges avec les plateformes d’hébergement.",
   "Annulations, frais, remboursements ou publicité trompeuse : voyez ce que vous pouvez faire."
  ],
  "tags": [
   "Exigences et documents",
   "Prévention des litiges",
   "Voies de réclamation"
  ],
  "cta": [
   "Services aux hôtes",
   "Voir les options professionnelles",
   "Services aux voyageurs et locataires"
  ],
  "stepsTitle": "Du problème à la prochaine étape.",
  "steps": [
   [
    "01",
    "Décrivez votre situation",
    "Dates, parties et documents."
   ],
   [
    "02",
    "Consultez les voies de recours",
    "Ce que dit la loi et où réclamer."
   ],
   [
    "03",
    "Définissez les prochaines étapes",
    "Utilisez le guide ou demandez l’avis d’une avocate."
   ]
  ],
  "alert": "Information générale uniquement. Chaque dossier exige l’examen des faits, des preuves et du droit. L’automatisation avancée est en développement.",
  "final": "Votre situation mérite une réponse claire.",
  "button": "Consulter les options juridiques"
 },
 "pt": {
  "eyebrow": "Dois caminhos, uma mesma proteção.",
  "title": "Clareza jurídica para plataformas digitais.",
  "description": "Para anfitriões e usuários de plataformas. Conheça suas obrigações, previna riscos e resolva conflitos.",
  "features": [
   "Normas",
   "Prevenção",
   "Conflitos",
   "Orientação clara"
  ],
  "details": [
   "Requisitos por atividade",
   "Documente cedo",
   "Opções e acompanhamento",
   "Canais na Colômbia"
  ],
  "heads": [
   "Anfitriões: regularize seu imóvel",
   "Profissionais de hospedagem",
   "Hóspedes e locatários: proteção jurídica"
  ],
  "copy": [
   "Registros, obrigações e boas práticas para aluguel por temporada.",
   "Avaliação jurídica da atividade, conformidade e conflitos com plataformas de hospedagem.",
   "Cancelamentos, cobranças, reembolsos ou publicidade enganosa: veja o que fazer."
  ],
  "tags": [
   "Requisitos e documentos",
   "Prevenção de conflitos",
   "Opções de reclamação"
  ],
  "cta": [
   "Serviços para anfitriões",
   "Ver opções profissionais",
   "Serviços para hóspedes e locatários"
  ],
  "stepsTitle": "Do problema ao próximo passo.",
  "steps": [
   [
    "01",
    "Descreva sua situação",
    "Datas, partes e documentos."
   ],
   [
    "02",
    "Consulte suas opções jurídicas",
    "O que diz a lei e onde reclamar."
   ],
   [
    "03",
    "Defina os próximos passos",
    "Use o guia ou peça a análise de uma advogada."
   ]
  ],
  "alert": "Informação geral. Cada caso exige análise dos fatos, provas e leis. A automação avançada está em desenvolvimento.",
  "final": "Sua situação merece uma resposta clara.",
  "button": "Consultar opções jurídicas"
 }
};
const homeCopy={
 "es": [
  "Sus derechos en el entorno digital de la vivienda.",
  "Orientación jurídica en Colombia para huéspedes, arrendatarios, anfitriones y profesionales que utilizan plataformas digitales de alojamiento.",
  "Más recursos",
  "¿Qué necesita?",
  "Una compra",
  "Una reserva",
  "Soy anfitrión",
  "Consultar opciones jurídicas",
  "Guía jurídica",
  "Pruebas",
  "Servicios y precios",
  "Precios"
 ],
 "fr": [
  "Vos droits dans le monde numérique du logement.",
  "Orientation juridique en Colombie pour voyageurs, locataires, hôtes et professionnels utilisant les plateformes numériques d’hébergement.",
  "Autres ressources",
  "De quoi avez-vous besoin ?",
  "Un achat",
  "Une réservation",
  "Je suis hôte",
  "Consulter les options juridiques",
  "Guide juridique",
  "Preuves",
  "Services et prix",
  "Tarifs"
 ],
 "en": [
  "Your rights in the digital housing world.",
  "Legal guidance in Colombia for guests, tenants, hosts and professionals using digital accommodation platforms.",
  "More resources",
  "What do you need?",
  "A purchase",
  "A booking",
  "I'm a host",
  "Explore legal options",
  "Legal guide",
  "Evidence",
  "Services and prices",
  "Pricing"
 ],
 "pt": [
  "Seus direitos no mundo digital da moradia.",
  "Orientação jurídica na Colômbia para hóspedes, locatários, anfitriões e profissionais que utilizam plataformas digitais de hospedagem.",
  "Mais recursos",
  "Do que você precisa?",
  "Uma compra",
  "Uma reserva",
  "Sou anfitrião",
  "Consultar opções jurídicas",
  "Guia jurídico",
  "Provas",
  "Serviços e preços",
  "Preços"
 ]
};
const profileCopy={
 "es": [
  "Orientación jurídica según su situación",
  [
   "Le cancelaron la reserva o el lugar no era como en el anuncio",
   "Guarde la confirmación, los mensajes y las fotos del lugar. Prueban lo que le ofrecieron."
  ],
  [
   "Le cobraron de más o no le devolvieron el depósito del alojamiento",
   "Guarde la reserva, el contrato, los mensajes y los comprobantes de pago."
  ],
  [
   "Alquila su vivienda por días",
   "Vea qué registros, documentos y obligaciones le aplican en Colombia."
  ]
 ],
 "fr": [
  "Que faire selon votre cas",
  [
   "Réservation annulée ou logement différent de l’annonce",
   "Gardez la confirmation, les messages et les photos du logement. Ils prouvent ce qui vous a été proposé."
  ],
  [
   "Frais excessifs ou caution du logement non rendue",
   "Conservez la réservation, le contrat, les messages et les justificatifs de paiement."
  ],
  [
   "Vous louez un logement à la nuitée",
   "Voyez quels enregistrements, documents et obligations s’appliquent à vous en Colombie."
  ]
 ],
 "en": [
  "What to do in your case",
  [
   "Your booking was cancelled or the place didn’t match the listing",
   "Keep the confirmation, messages and photos of the place. They prove what you were offered."
  ],
  [
   "You were overcharged or your accommodation deposit was not returned",
   "Keep the booking, agreement, messages and payment receipts."
  ],
  [
   "You rent out a property short-term",
   "See which registrations, records and obligations apply to you in Colombia."
  ]
 ],
 "pt": [
  "O que fazer no seu caso",
  [
   "Reserva cancelada ou hospedagem diferente do anúncio",
   "Guarde a confirmação, as mensagens e as fotos do lugar. Elas provam o que foi oferecido."
  ],
  [
   "Cobrança indevida ou caução da hospedagem não devolvida",
   "Guarde a reserva, o contrato, as mensagens e os comprovantes de pagamento."
  ],
  [
   "Você aluga seu imóvel por temporada",
   "Veja quais registros, documentos e obrigações se aplicam a você na Colômbia."
  ]
 ]
};
const legal360Intro={
 es:{
  title:["Su caso, sus pruebas y sus plazos en","un solo lugar"],
  action:"Ver cómo funciona",
  diagram:["Cómo funciona IHA LEGAL 360","Hechos y pruebas","Documentos del alojamiento","Organización y seguimiento","Solicitud de revisión","Orientación para el solicitante","Examina el expediente a solicitud del interesado"],
  summary:"Consumidores y anfitriones pueden organizar sus documentos y pedir a una abogada que revise su caso.",
  roles:[
   ["Consumidor","Describe lo ocurrido, reúne sus pruebas y sigue el avance de su reclamo."],
   ["Anfitrión","Organiza los documentos de su alojamiento y consulta sus obligaciones."],
   ["Abogada","Revisa el caso de quien solicita ayuda, identifica los plazos y explica el próximo paso."]
  ]
 },
 en:{
  title:["Your case, evidence and deadlines in","one place"],
  action:"See how it works",
  diagram:["How IHA LEGAL 360 works","Facts and evidence","Rental documents","Organisation and tracking","Review request","Guidance for the requester","Reviews the file when asked"],
  summary:"Consumers and hosts can organise their documents and ask a lawyer to review their case.",
  roles:[
   ["Consumer","Describes what happened, gathers evidence and follows their claim."],
   ["Host","Organises their rental documents and checks their obligations."],
   ["Lawyer","Reviews the case for the person seeking help, identifies deadlines and explains the next step."]
  ]
 },
 fr:{
  title:["Votre dossier, vos preuves et vos délais","au même endroit"],
  action:"Voir comment ça marche",
  diagram:["Fonctionnement d’IHA LEGAL 360","Faits et justificatifs","Documents du logement","Organisation et suivi","Demande d’examen","Orientation au demandeur","Examine le dossier sur demande"],
  summary:"Consommateurs et hôtes peuvent réunir leurs documents et demander à une avocate d’examiner leur dossier.",
  roles:[
   ["Consommateur","Décrit ce qui s'est passé, rassemble ses preuves et suit sa réclamation."],
   ["Hôte","Organise les documents de son hébergement et consulte ses obligations."],
   ["Avocate","Examine le dossier de la personne qui la sollicite, identifie les délais et explique la prochaine étape."]
  ]
 },
 pt:{
  title:["Seu caso, suas provas e seus prazos em","um só lugar"],
  action:"Ver como funciona",
  diagram:["Como funciona o IHA LEGAL 360","Fatos e comprovantes","Documentos da hospedagem","Organização e acompanhamento","Pedido de análise","Orientação ao solicitante","Analisa o processo quando solicitada"],
  summary:"Consumidores e anfitriões podem organizar seus documentos e pedir que uma advogada analise seu caso.",
  roles:[
   ["Consumidor","Descreve o que aconteceu, reúne as provas e acompanha a reclamação."],
   ["Anfitrião","Organiza os documentos da hospedagem e consulta suas obrigações."],
   ["Advogada","Analisa o caso de quem solicita ajuda, identifica os prazos e explica o próximo passo."]
  ]
 }
};


const sectorHome={"es":{"eyebrow":"Vivienda y alojamiento digital · Colombia","lead":"Protección jurídica para huéspedes, arrendatarios, anfitriones y profesionales del alojamiento. Resuelva conflictos con plataformas, proteja sus reservas y mantenga su actividad en regla.","choose":"¿Cuál es su perfil?","names":["Huésped o arrendatario","Anfitrión o propietario","Profesional del alojamiento"],"subs":["Reservas, reembolsos y depósitos","Registros, obligaciones y defensa","Gestión de varios alojamientos"],"go":"Consultar opciones jurídicas","lawyer":"Consulta escrita a una abogada · $62.800 COP","platforms":"Conflictos relacionados con plataformas de alojamiento","independent":"Servicio jurídico independiente. IHA no está afiliada a estas plataformas.","proof":"Orientación gratuita · Honorarios transparentes · Atención en cuatro idiomas","final":"Encuentre la orientación adecuada para su alojamiento."},"en":{"eyebrow":"Digital housing and accommodation · Colombia","lead":"Legal protection for guests, tenants, hosts and accommodation professionals. Address platform disputes, protect your bookings and keep your rental business compliant.","choose":"Which profile fits you?","names":["Guest or tenant","Host or property owner","Accommodation professional"],"subs":["Bookings, refunds and deposits","Registrations, obligations and defence","Managing multiple properties"],"go":"Explore legal options","lawyer":"Written legal consultation · COP 62,800","platforms":"Disputes involving accommodation platforms","independent":"Independent legal service. IHA is not affiliated with these platforms.","proof":"Free guidance · Transparent fees · Support in four languages","final":"Find the right guidance for your accommodation."},"fr":{"eyebrow":"Logement et hébergement numériques · Colombie","lead":"Protection juridique des voyageurs, locataires, hôtes et professionnels de l’hébergement. Réglez vos litiges avec les plateformes, protégez vos réservations et mettez votre activité en règle.","choose":"Quel est votre profil ?","names":["Voyageur ou locataire","Hôte ou propriétaire","Professionnel de l’hébergement"],"subs":["Réservations, remboursements et cautions","Registres, obligations et défense","Gestion de plusieurs logements"],"go":"Consulter les options juridiques","lawyer":"Consultation juridique écrite · 62 800 COP","platforms":"Litiges liés aux plateformes d’hébergement","independent":"Service juridique indépendant. IHA n’est pas affiliée à ces plateformes.","proof":"Orientation gratuite · Tarifs transparents · Assistance en quatre langues","final":"Trouvez l’orientation adaptée à votre hébergement."},"pt":{"eyebrow":"Moradia e hospedagem digital · Colômbia","lead":"Proteção jurídica para hóspedes, locatários, anfitriões e profissionais de hospedagem. Resolva conflitos com plataformas, proteja suas reservas e mantenha sua atividade em dia.","choose":"Qual é o seu perfil?","names":["Hóspede ou locatário","Anfitrião ou proprietário","Profissional de hospedagem"],"subs":["Reservas, reembolsos e cauções","Registros, obrigações e defesa","Gestão de vários imóveis"],"go":"Consultar opções jurídicas","lawyer":"Consulta jurídica escrita · $62.800 COP","platforms":"Conflitos relacionados a plataformas de hospedagem","independent":"Serviço jurídico independente. A IHA não é afiliada a essas plataformas.","proof":"Orientação gratuita · Honorários transparentes · Atendimento em quatro idiomas","final":"Encontre a orientação adequada para sua hospedagem."}};
function render(){
 const app=document.getElementById("app");
 if(!app?.querySelector(".os-simple-home")||document.getElementById("iha-experience"))return;
 const lang=document.documentElement.lang.slice(0,2);
 const d=directory[lang]||directory.es, t=tr[lang]||tr.es, sector=sectorHome[lang]||sectorHome.es;
 const base="/"+lang+"/",svcBase=base+d.catalog+"/",catalog=base+({es:"servicios-y-precios",en:"services-and-prices",fr:"services-et-prix",pt:"servicos-e-precos"}[lang]||"servicios-y-precios")+"/";
 const section=document.createElement("div");
 section.className="iha-store";section.id="iha-experience";
 const wrap=document.createElement("div");wrap.className="store-wrap";section.append(wrap);
 const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
 const link=(title,url)=>{const a=make("a","store-link",title);a.href=url;return a};
 const block=title=>{const el=make("section","store-section");el.append(make("h2","",title));wrap.append(el);return el};
 const grid=parent=>{const g=make("div","store-grid");parent.append(g);return g};
 const card=(parent,title,copy,action,url)=>{const el=make("article","store-card");el.append(make("h3","",title));if(copy)el.append(make("p","",copy));if(action)el.append(link(action,url));parent.append(el)};
 const hero=app.querySelector(".os-premium-intro");
 if(hero){
   const labels=homeCopy[lang]||homeCopy.es;
   const heading=hero.querySelector("h1"),lead=hero.querySelector(".os-premium-lead");
   heading.textContent=labels[0];lead.textContent=sector.lead;
   const copy=make("div","home-copy");
   copy.append(make("p","housing-eyebrow",sector.eyebrow),heading,lead,make("p","housing-trustline",sector.proof));
   const resources=make("div","home-resources"),links=make("div","home-shortcuts");
   resources.append(make("p","",labels[2]),links);
   [base,base+d.evidence+"/",catalog].forEach((url,i)=>links.append(link(labels[i+8],url)));
   copy.append(resources);
   const panel=make("form","home-picker"),fieldset=make("fieldset","");
   const legend=make("legend","",sector.choose),options=make("div","home-options");
   const destinations=["guest","host","professional"];
   const lawyerPage={"es": "/es/servicios/pregunta-escrita-a-una-abogada/", "en": "/en/services/written-question-to-a-lawyer/", "fr": "/fr/services/question-ecrite-a-une-avocate/", "pt": "/pt/servicos/pergunta-escrita-a-uma-advogada/"}[lang]||"/es/servicios/pregunta-escrita-a-una-abogada/";
   const pickerGo=["#alojamiento","#anfitrion",catalog+"#professionals"];
   const offerNames=sector.names, pickerSubs=sector.subs;
   destinations.forEach((topic,i)=>{
     const option=make("label","home-option"),radio=make("input","");
     radio.type="radio";radio.name="need";radio.value=topic;radio.required=true;
     const icon=i===1?make("img",""):make("span","home-document-icon",i===0?"≡":"§");
     if(i===1){icon.src="/assets/iha-stay.jpg";icon.alt="";icon.width=58;icon.height=58}
     icon.setAttribute("aria-hidden","true");
     const sub=make("small","home-option-sub",pickerSubs[i]);
     option.append(radio,icon,make("span","",offerNames[i]),sub);options.append(option);
   });
   fieldset.append(legend,options);
   const submit=make("button","",sector.go);submit.type="submit";
   const platformLink=make("a","home-picker-platform",sector.lawyer);platformLink.href=lawyerPage;
   panel.append(make("p","home-picker-brand","IHA GROUP S.A.S. · Colombia"),fieldset,submit,platformLink);
   panel.addEventListener("submit",event=>{event.preventDefault();const selected=panel.querySelector("input:checked");if(!selected)return;
     const target=pickerGo[destinations.indexOf(selected.value)];
     if(target.charAt(0)==="#"){if(location.hash===target)window.dispatchEvent(new HashChangeEvent("hashchange"));else location.hash=target;}else location.assign(target)});
   hero.replaceChildren(copy,panel);hero.classList.add("home-masthead");
 }
 const needs=block(d.catalogue), shortcuts=make("nav","store-links");needs.append(shortcuts);
 [[d.consumers,catalog+"#guests"],[d.hosts,catalog+"#hosts"],[d.conflicts,catalog+"#professionals"],[d.protect,base+d.host+"/"]].forEach(([label,url])=>shortcuts.append(link(label,url)));
 const steps=grid(block(d.how));t.steps.forEach(([,title,copy])=>card(steps,title,copy));
 const services=block(d.services),tabs=make("div","store-tabs");tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label",d.services);services.append(tabs);
 services.classList.add("editorial-services");wrap.prepend(services);
 const intro=legal360Intro[lang]||legal360Intro.es;
 const [introLead,introEmphasis]=intro.title;
 const legalIntro=make("section","legal360-intro legal360-unified");
 legalIntro.id="como-funciona";
 legalIntro.setAttribute("aria-labelledby","legal360-intro-title");
 const introCopy=make("div","legal360-intro-copy");
 const introHeading=make("h2","legal360-intro-title",introLead+" ");
 introHeading.id="legal360-intro-title";
 introHeading.append(make("em","",introEmphasis),".");
 const introLink=make("a","legal360-intro-cta",intro.action);
 introLink.href="#como-trabajamos";
 introCopy.append(make("p","legal360-intro-label","IHA LEGAL 360"),introHeading,make("p","legal360-intro-summary",intro.summary),introLink);
 const [diagramLabel,evidence,rentalDocs,tracking,review,reply,counselTask]=intro.diagram;
 const diagram=make("figure","legal360-diagram");
 diagram.setAttribute("aria-label",diagramLabel);
 const svgPath=(viewBox,path,cls)=>{
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
   svg.setAttribute("viewBox",viewBox);
   svg.setAttribute("aria-hidden","true");
   if(cls)svg.setAttribute("class",cls);
   const line=document.createElementNS(svg.namespaceURI,"path");
   line.setAttribute("d",path);
   svg.append(line);
   return svg;
 };
 const diagramNode=(name,detail,art,kind="")=>{
   const node=make("div","legal360-node "+kind);
   const icon=make("img","legal360-node-art");
   icon.src="/assets/legal360-"+art+".svg";
   icon.alt="";
   icon.width=140;
   icon.height=94;
   const content=make("div","legal360-node-content");
   content.append(make("strong","",name),make("span","",detail));
   node.append(icon,content);
   return node;
 };
 const sources=make("div","legal360-sources");
 sources.append(
   diagramNode(intro.roles[0][0],evidence,"proof"),
   diagramNode(intro.roles[1][0],rentalDocs,"house")
 );
 const inputs=svgPath("0 0 400 31","M98 1v10q0 4 4 4h62q4 0 4 4v10m-4-4 4 4 4-4 M302 1v10q0 4-4 4h-62q-4 0-4 4v10m-4-4 4 4 4-4","legal360-inputs");
 inputs.setAttribute("preserveAspectRatio","none");
 const hub=diagramNode("IHA LEGAL 360",tracking,"folder","legal360-hub");
 const exchange=make("div","legal360-exchange");
 const arrows=svgPath("0 0 34 32","M11 3v25m-4-4 4 4 4-4 M23 28V3m-4 4 4-4 4 4","legal360-exchange-arrows");
 exchange.append(make("span","legal360-request-label",review),arrows,make("span","legal360-response-label",reply));
 const lawyer=diagramNode(intro.roles[2][0],counselTask,"law","legal360-lawyer");
 diagram.append(sources,inputs,hub,exchange,lawyer);
 const roles=make("ul","legal360-roles");
 intro.roles.forEach(([name,description])=>{
   const role=make("li","legal360-role");
   role.append(make("h3","",name),make("p","",description));
   roles.append(role);
 });
 legalIntro.append(introCopy,diagram,roles);
 wrap.prepend(legalIntro);
 const cardPhoto=asset=>{
   const image=make("img","iha-card-photo");
   image.src="/assets/"+asset+".webp";
   image.alt="";
   image.width=1000;
   image.height=500;
   image.loading="lazy";
   image.decoding="async";
   return image;
 };
 const servicePhotos=["vivienda-huespedes","vivienda-anfitriones","vivienda-profesionales"];
 const casePhotos=["cas-reservation","cas-paiement","cas-location"];
 const buttons=[],panels=[];
 const select=i=>{buttons.forEach((b,j)=>{b.setAttribute("aria-selected",String(i===j));b.tabIndex=i===j?0:-1;panels[j].hidden=i!==j})};
 [d.consumers,d.hosts,d.conflicts].forEach((name,i)=>{
   const source=[2,0,1][i];
   const tab=make("button","editorial-tab");tab.append(make("span","editorial-caption",name),make("span","editorial-description",t.tags[source]));tab.type="button";tab.id="family-tab-"+i;tab.setAttribute("role","tab");
   const panel=make("div","store-panel");panel.id="family-panel-"+i;panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby",tab.id);tab.setAttribute("aria-controls",panel.id);
   const copy=make("div");copy.append(make("h3","",t.heads[source]),make("p","store-copy",t.copy[source]));
   const tile=make("div","editorial-choice");tile.setAttribute("role","presentation");
   const startLabel=t.cta[source];
   const start=link(startLabel,catalog+"#"+["guests","hosts","professionals"][i]);start.classList.add("editorial-orientation");start.setAttribute("aria-label",startLabel+" · "+name);
   tile.append(cardPhoto(servicePhotos[i]),tab,start);tabs.append(tile);
   panel.append(copy);services.append(panel);buttons.push(tab);panels.push(panel);
   tab.addEventListener("click",()=>{select(i);if(matchMedia("(max-width:700px)").matches)panel.scrollIntoView({block:"center"})});tab.addEventListener("keydown",e=>{const next={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key];if(next!==undefined){e.preventDefault();select(next);buttons[next].focus()}});
 });select(0);
 const platformStrip=make("section","housing-platform-strip");
 platformStrip.append(make("h2","",sector.platforms));
 const names=make("div","housing-platform-names");["Airbnb","Booking.com","Vrbo","Expedia"].forEach(name=>names.append(make("span","",name)));
 platformStrip.append(names,make("p","",sector.independent));
 services.after(platformStrip);
 platformStrip.after(legalIntro);
 const [profileTitle,...stories]=profileCopy[lang]||profileCopy.es;
 const profiles=block(profileTitle);profiles.classList.add("profile-banners");
 const stack=make("div","profile-stack");profiles.append(stack);
 [[d.travel,d.proof,base+d.evidence+"/"],[d.consumers,d.case,svcBase+d.analysis+"/"],[d.hosts,d.protect,base+d.host+"/"]].forEach(([audience,action,url],i)=>{
   const banner=make("article","profile-banner");
   const title=make("div","profile-title");title.append(make("h3","",stories[i][0]),make("span","profile-label",audience));
   const detail=make("div","profile-detail");detail.append(make("p","",stories[i][1]),link(action,url));
   banner.append(cardPhoto(casePhotos[i]),title,detail);stack.append(banner);
 });
 // «Lo nuevo» (27/11/2026): las dos novedades más recientes, con su fecha y su estado, y el enlace a la página completa.
 const news={
  es:{t:"Lo nuevo para anfitriones",n:"Lo que se sabe al 13 de noviembre de 2026. Lo que sigue en proyecto todavía no es norma vigente.",url:"/es/novedades-vivienda-turistica/",more:"Ver todas las novedades",items:[["Borrador","Decreto del Registro Nacional de Turismo","Un RNT por cada vivienda, con su número visible en cada anuncio. Las plataformas retirarían los anuncios sin RNT vigente."],["En discusión","Nuevo POT de Medellín","Restringiría las zonas donde se permite la vivienda turística, también en barrios residenciales."]]},
  en:{t:"What’s new for hosts",n:"What is known as of 13 November 2026. Drafts are not law yet.",url:"/en/short-term-rental-updates/",more:"See all updates",items:[["Draft","National Tourism Registry decree","One RNT per home, with its number shown in every listing. Platforms would remove listings without a valid RNT."],["Under discussion","Medellín’s new zoning plan (POT)","It would restrict where short-term rentals are allowed, including residential neighbourhoods."]]},
  fr:{t:"Du nouveau pour les hôtes",n:"Ce que l’on sait au 13 novembre 2026. Un projet n’est pas encore en vigueur.",url:"/fr/actualites-location-touristique/",more:"Voir toutes les actualités",items:[["Projet","Décret sur le Registre national du tourisme","Un RNT par logement, avec son numéro visible dans chaque annonce. Les plateformes retireraient les annonces sans RNT valide."],["En discussion","Nouveau POT de Medellín","Il limiterait les zones où la location touristique est permise, y compris dans les quartiers résidentiels."]]},
  pt:{t:"Novidades para anfitriões",n:"O que se sabe em 13 de novembro de 2026. O que ainda é projeto não é norma vigente.",url:"/pt/novidades-moradia-turistica/",more:"Ver todas as novidades",items:[["Projeto","Decreto do Registro Nacional de Turismo","Um RNT por imóvel, com o número visível em cada anúncio. As plataformas retirariam os anúncios sem RNT vigente."],["Em discussão","Novo POT de Medellín","Restringiria as zonas onde o aluguel por temporada é permitido, inclusive em bairros residenciais."]]}
 }[lang]||null;
 if(news){
  const box=block(news.t);box.classList.add("store-news");box.id="lo-nuevo";
  box.append(make("p","store-news-note",news.n));
  const list=grid(box);
  news.items.forEach(([status,title,copy])=>{const el=make("article","store-card store-news-card");el.append(make("p","store-news-status",status),make("h3","",title),make("p","",copy));list.append(el)});
  box.append(link(news.more,news.url));
 }
 const trust=block("IHA GROUP S.A.S.");trust.append(make("p","","NIT 900.365.039-8 · Medellín, Colombia"),make("p","store-copy",t.alert),link("contacto@ihasolucioneslegales.com.co","mailto:contacto@ihasolucioneslegales.com.co"));
 const close=block(sector.final);close.classList.add("store-closing");close.append(link(t.button,base+d.prepare+"/"));
 app.append(section);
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
;(function(){var s=document.createElement("script");s.src="/iha-brand-system.js?v=20261207-final-editorial";s.defer=true;document.head.appendChild(s)})();
