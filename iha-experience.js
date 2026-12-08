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
  "intro": "Identifique su necesidad jurídica y consulte el alcance, los honorarios y las condiciones de cada servicio.",
  "how": "Cómo funciona",
  "consumers": "Huéspedes y arrendatarios",
  "travel": "Huéspedes",
  "hosts": "Anfitriones y propietarios",
  "business": "Empresas",
  "conflicts": "Profesionales del alojamiento",
  "case": "Análisis jurídico de su caso",
  "proof": "Estructurar evidencia",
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
  "protect": "Protección jurídica para anfitriones",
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
  "intro": "Identify your legal needs and review the scope, fees and terms of each service.",
  "how": "How it works",
  "consumers": "Guests and tenants",
  "travel": "Guests",
  "hosts": "Hosts and property owners",
  "business": "Businesses",
  "conflicts": "Accommodation professionals",
  "case": "Legal case analysis",
  "proof": "Structure evidence",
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
  "protect": "Legal protection for hosts",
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
  "intro": "Identifiez votre besoin juridique et consultez le périmètre, les honoraires et les conditions de chaque prestation.",
  "how": "Notre méthode",
  "consumers": "Voyageurs et locataires",
  "travel": "Voyageurs",
  "hosts": "Hôtes et propriétaires",
  "business": "Entreprises",
  "conflicts": "Professionnels de l’hébergement",
  "case": "Analyse juridique de votre dossier",
  "proof": "Structurer les preuves",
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
  "protect": "Protection juridique des hôtes",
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
  "intro": "Identifique sua necessidade jurídica e consulte o escopo, os honorários e as condições de cada serviço.",
  "how": "Como funciona",
  "consumers": "Hóspedes e locatários",
  "travel": "Hóspedes",
  "hosts": "Anfitriões e proprietários",
  "business": "Empresas",
  "conflicts": "Profissionais de hospedagem",
  "case": "Análise jurídica do caso",
  "proof": "Estruturar provas",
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
  "protect": "Proteção jurídica para anfitriões",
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
  "stepsTitle": "De la controversia a la estrategia jurídica.",
  "steps": [
   [
    "01",
    "Describa su situación",
    "Cronología, partes involucradas y evidencia documental."
   ],
   [
    "02",
    "Consulte sus opciones jurídicas",
    "Marco normativo y vías de reclamación."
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
  "stepsTitle": "From dispute to legal strategy.",
  "steps": [
   [
    "01",
    "Describe your situation",
    "Timeline, parties involved and documentary evidence."
   ],
   [
    "02",
    "Explore your legal options",
    "Legal framework and available remedies."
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
  "stepsTitle": "Du litige à la stratégie juridique.",
  "steps": [
   [
    "01",
    "Décrivez votre situation",
    "Chronologie, parties concernées et preuves documentaires."
   ],
   [
    "02",
    "Consultez les voies de recours",
    "Cadre juridique et voies de recours."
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
  "stepsTitle": "Da controvérsia à estratégia jurídica.",
  "steps": [
   [
    "01",
    "Descreva sua situação",
    "Cronologia, partes envolvidas e provas documentais."
   ],
   [
    "02",
    "Consulte suas opções jurídicas",
    "Marco normativo e vias de reclamação."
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
   "Incumplimiento de las condiciones de alojamiento",
   "Evalúe las irregularidades de su reserva, identifique posibles vulneraciones de sus derechos y estructure la evidencia documental."
  ],
  [
   "Controversias económicas y contractuales",
   "Analice cobros indebidos, depósitos no restituidos y posibles incumplimientos contractuales para definir una estrategia de reclamación."
  ],
  [
   "Gestión jurídica del alojamiento digital",
   "Identifique sus obligaciones normativas, anticipe riesgos jurídicos y fortalezca la seguridad legal de su actividad de alojamiento en Colombia."
  ]
 ],
 "fr": [
  "Que faire selon votre cas",
  [
   "Non-respect des conditions d’hébergement",
   "Évaluez les irrégularités de votre réservation, identifiez les atteintes potentielles à vos droits et structurez vos preuves documentaires."
  ],
  [
   "Litiges financiers et contractuels",
   "Analysez les frais indus, les cautions non restituées et les manquements contractuels potentiels afin de définir une stratégie de réclamation."
  ],
  [
   "Gestion juridique de l’hébergement numérique",
   "Identifiez vos obligations réglementaires, anticipez les risques juridiques et renforcez la sécurité juridique de votre activité d’hébergement en Colombie."
  ]
 ],
 "en": [
  "What to do in your case",
  [
   "Breach of accommodation terms",
   "Assess booking irregularities, identify potential violations of your rights and organise documentary evidence."
  ],
  [
   "Financial and contractual disputes",
   "Assess improper charges, unreturned deposits and potential contractual breaches to define a claims strategy."
  ],
  [
   "Legal management of digital accommodation",
   "Identify regulatory obligations, anticipate legal risks and strengthen the legal security of your accommodation business in Colombia."
  ]
 ],
 "pt": [
  "O que fazer no seu caso",
  [
   "Descumprimento das condições de hospedagem",
   "Avalie irregularidades na reserva, identifique possíveis violações de seus direitos e estruture as provas documentais."
  ],
  [
   "Controvérsias financeiras e contratuais",
   "Analise cobranças indevidas, cauções não restituídas e possíveis descumprimentos contratuais para definir uma estratégia de reclamação."
  ],
  [
   "Gestão jurídica da hospedagem digital",
   "Identifique suas obrigações normativas, antecipe riscos jurídicos e fortaleça a segurança jurídica de sua atividade de hospedagem na Colômbia."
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
   // The approved visual reference is rebuilt as real HTML and SVG, not a flattened screenshot.
   const holoText={
    es:{brand:"IHA LEGAL 360",title:"Inteligencia jurídica de la vivienda",line:"Cumplimiento · Pruebas · Cronología · Conflictos · Decisión",cta:"Explorar la plataforma",heads:["Análisis inteligente","Mapa del caso","Cronología del caso","Gestión de pruebas","Estrategia y escenarios"],items:["Documentos","Hechos","Contradicciones","Vínculos e influencias"],titles:["Trazabilidad de hechos y pruebas","Evolución de la información","Reconstrucción cronológica del caso","Estrategias de resolución"],modules:["Origen, estructura y fiabilidad","Transformación, propagación y versiones","Tiempo, secuencia y coherencia","Adaptación, cooperación y gestión de conflictos"],demo:"Visualización conceptual · tecnologías avanzadas en desarrollo",scenario:"Escenario"},
    fr:{brand:"IHA LEGAL 360",title:"L’intelligence juridique du logement",line:"Conformité · Preuves · Chronologie · Litiges · Décision",cta:"Explorer la plateforme",heads:["Analyse intelligente","Cartographie du dossier","Chronologie du dossier","Gestion des preuves","Stratégie & scénarios"],items:["Documents","Faits","Contradictions","Liens & influences"],titles:["Traçabilité des faits & preuves","Évolution des informations","Reconstitution chronologique","Stratégies de résolution"],modules:["Origine, structure et fiabilité","Transformation, propagation et versions","Temps, séquence et cohérence","Adaptation, coopération et gestion des conflits"],demo:"Visualisation conceptuelle · technologies avancées en développement",scenario:"Scénario"},
    en:{brand:"IHA LEGAL 360",title:"Legal intelligence for housing",line:"Compliance · Evidence · Timeline · Disputes · Decision",cta:"Explore the platform",heads:["Intelligent analysis","Case mapping","Case timeline","Evidence management","Strategy & scenarios"],items:["Documents","Facts","Contradictions","Links & influence"],titles:["Traceability of facts and evidence","Evolution of information","Case timeline reconstruction","Resolution strategies"],modules:["Origin, structure and reliability","Transformation, propagation and versions","Time, sequence and consistency","Adaptation, cooperation and conflict management"],demo:"Concept visualization · advanced technologies in development",scenario:"Scenario"},
    pt:{brand:"IHA LEGAL 360",title:"Inteligência jurídica da moradia",line:"Conformidade · Provas · Cronologia · Conflitos · Decisão",cta:"Explorar a plataforma",heads:["Análise inteligente","Mapa do caso","Cronologia do caso","Gestão de provas","Estratégia e cenários"],items:["Documentos","Fatos","Contradições","Vínculos e influências"],titles:["Rastreabilidade de fatos e provas","Evolução das informações","Reconstrução cronológica do caso","Estratégias de resolução"],modules:["Origem, estrutura e confiabilidade","Transformação, propagação e versões","Tempo, sequência e coerência","Adaptação, cooperação e gestão de conflitos"],demo:"Visualização conceitual · tecnologias avançadas em desenvolvimento",scenario:"Cenário"}
   }[lang]||null;
   const ht=holoText||{brand:"IHA LEGAL 360",title:labels[0],line:sector.lead,cta:sector.go,heads:t.features.concat(t.stepsTitle),items:t.details,modules:t.details,demo:t.alert,scenario:"Scenario"};
   const scene=make("section","holo-scene");scene.setAttribute("aria-label",ht.brand);
   const space=make("div","holo-space");space.setAttribute("aria-hidden","true");scene.append(space);
   const central=make("div","holo-center");
   const originalHeading=heading.textContent;
   heading.textContent=ht.title;
   const preserved=make("h2","holo-original-heading",originalHeading);
   heading.replaceWith(preserved);
   const explore=make("a","holo-explore",ht.cta+"  →");explore.href="#holo-orientation";
   explore.addEventListener("click",event=>{const target=document.getElementById("holo-orientation");if(target){event.preventDefault();target.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});target.querySelector("input")?.focus({preventScroll:true})}});
   central.append(make("p","holo-brand",ht.brand),heading,make("p","holo-line",ht.line),make("span","holo-divider"),explore);
   scene.append(central);
   const svg=(markup)=>{const el=document.createElementNS("http://www.w3.org/2000/svg","svg");el.setAttribute("viewBox","0 0 260 115");el.setAttribute("aria-hidden","true");el.setAttribute("class","holo-chart");el.innerHTML=markup;return el};
   const cardIcons=["layers","network","clock","folder","strategy"];
   const icons={
    layers:'<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
    network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7m8-7 4 7M8 18h8"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 5v7l5 3"/>',
    folder:'<path d="M3 7V4h7l2 3h9v13H3V7Zm0 4h18"/>',
    strategy:'<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="m8 11 8-5m-8 7 8 5"/>'
   };
   const iconSvg=name=>{const el=document.createElementNS("http://www.w3.org/2000/svg","svg");el.setAttribute("viewBox","0 0 24 24");el.setAttribute("aria-hidden","true");el.setAttribute("class","holo-icon");el.innerHTML=icons[name]||icons.layers;return el};
   const panels=[
     [svcBase+d.analysis+"/","holo-analysis"],
     ["#como-funciona","holo-network"],
     ["#como-funciona","holo-time"],
     [base+d.evidence+"/","holo-evidence"],
     [base+d.prepare+"/","holo-strategy"]
   ];
   const cards=panels.map(([url,cls],i)=>{const a=make("a","holo-window "+cls);a.href=url;
    if(url==="#como-funciona")a.addEventListener("click",ev=>{const el=document.getElementById("como-funciona");if(el){ev.preventDefault();el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}});
    const title=make("div","holo-window-title");title.append(iconSvg(cardIcons[i]),make("strong","",ht.heads[i]));a.append(title);scene.append(a);return a});
   const list=make("ul","holo-checks");ht.items.forEach(x=>list.append(make("li","",x)));cards[0].append(list);
   let bars="";for(let i=0;i<66;i++){let h=8+((i*37+i*i*3)%47);bars+='<rect x="'+(i*3.85+2)+'" y="'+(66-h)+'" width="2" height="'+h+'" rx="1" fill="#59dfff" opacity="'+(.33+(i%5)*.13)+'"/>'}
   cards[0].append(svg('<g transform="translate(0 25)">'+bars+'</g>'));
   const points=[[23,77],[53,33],[84,62],[105,18],[128,68],[149,38],[171,89],[206,25],[231,76],[71,99],[197,59]];
   let graph="";const edges=[[0,1],[0,2],[0,9],[1,2],[1,3],[2,3],[2,4],[2,9],[3,5],[4,5],[4,6],[4,9],[5,7],[5,10],[6,8],[6,10],[7,8],[7,10],[8,10]];
   edges.forEach(([i,j])=>graph+='<path d="M'+points[i].join(' ')+'L'+points[j].join(' ')+'" stroke="#76d7ff" stroke-opacity=".52"/>');
   points.forEach(([x,y],i)=>graph+='<circle cx="'+x+'" cy="'+y+'" r="'+(i===4?15:7)+'" fill="'+(i===4?'#ae73ff':'#4fd9ff')+'" opacity=".19"/><circle cx="'+x+'" cy="'+y+'" r="'+(i===4?6:3)+'" fill="'+(i===4?'#e3c9ff':'#a0f3ff')+'"/>');
   cards[1].append(svg(graph));
   let timeline='<path d="M14 84H246" stroke="#65b9ed" stroke-width="2"/>';
   const years=[2015,2018,2021,2024,2026];
   years.forEach((year,i)=>{let x=24+i*53;timeline+='<g><rect x="'+(x-17)+'" y="'+(26-i*3)+'" width="35" height="'+(41+i*3)+'" rx="3" fill="#78bdeb" fill-opacity=".16" stroke="#8cddff" stroke-opacity=".55"/><path d="M'+(x-10)+' 39h20m-20 7h16m-16 7h18" stroke="#b4dffa" stroke-opacity=".45"/><circle cx="'+x+'" cy="84" r="'+(i===3?7:4)+'" fill="'+(i===3?'#e5b5ff':'#8dcaff')+'"/><text x="'+x+'" y="106" text-anchor="middle" fill="#d3e7ff" font-size="10">'+year+'</text></g>'});
   const yearLabels=make("div","holo-years");
   years.forEach(year=>yearLabels.append(make("span","",String(year))));
   cards[2].append(svg(timeline),yearLabels);
   cards[3].append(svg('<g fill="#5cace0" fill-opacity=".16" stroke="#7bd4ff" stroke-opacity=".65"><rect x="5" y="15" width="57" height="78" rx="5"/><rect x="69" y="15" width="57" height="78" rx="5"/><rect x="133" y="15" width="57" height="78" rx="5"/><rect x="197" y="15" width="57" height="78" rx="5"/></g><g stroke="#b1e9ff" fill="none"><path d="M16 28h35m-35 9h35m-35 9h29m-29 9h34m-34 9h23m-23 9h29"/><circle cx="98" cy="54" r="17"/><path d="m94 44 13 10-13 10Z" fill="#9fe5ff"/><path d="M140 55h6l4-13 6 27 6-34 7 39 6-23 5 4h4"/><path d="M208 65V46a17 17 0 0 1 34 0v18m-29 10V47a12 12 0 0 1 24 0v22m-19 10V48a7 7 0 0 1 14 0v23m-9 11V49a2 2 0 0 1 4 0v27" stroke-width="1.6"/></g>'));
   const strategy=make("div","holo-scenario-list");
   ["A","B","C"].forEach((letter,i)=>{
     const line=make("div","holo-scenario");
     line.append(make("i",""),make("span","",ht.scenario+" "+letter),make("small","",[78,56,32][i]+"%"));
     strategy.append(line);
   });
   cards[4].append(strategy);
   const research=make("div","holo-research");(ht.titles||["Trazabilidad de hechos y pruebas","Evolución de la información","Reconstrucción cronológica del caso","Estrategias de resolución"]).forEach((title,i)=>{const item=make("div","holo-research-item");const label=make("div","");label.append(make("strong","",title),make("small","",ht.modules[i]));item.append(iconSvg(["network","layers","clock","strategy"][i]),label);research.append(item)});
   scene.append(research,make("p","holo-demo",ht.demo));
   const orientation=make("div","holo-orientation");orientation.id="holo-orientation";orientation.append(copy,panel);
   hero.replaceChildren(scene,orientation);hero.classList.add("home-masthead","holo-reference-layout");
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
 const profiles=block(profileTitle);profiles.id="holo-use-cases";profiles.classList.add("profile-banners");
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
 const trust=block("IHA GROUP S.A.S.");trust.id="holo-about";trust.append(make("p","","NIT 900.365.039-8 · Medellín, Colombia"),make("p","store-copy",t.alert),link("contacto@ihasolucioneslegales.com.co","mailto:contacto@ihasolucioneslegales.com.co"));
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
;(function(){var s=document.createElement("script");s.src="/iha-brand-system.js?v=20261208-feedback";s.defer=true;document.head.appendChild(s)})();
