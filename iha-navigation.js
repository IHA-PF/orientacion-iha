/* IHA lightweight Guesty-inspired navigation (original IHA design). */
(()=>{"use strict";
if(window.__ihaNavigationActive)return;
window.__ihaNavigationActive=true;
const languageFromPath=()=>{const m=location.pathname.match(/^\/(es|en|fr|pt)(?:\/|$)/);return m?.[1]||document.documentElement.lang.slice(0,2).toLowerCase().replace("br","pt")||"es"};
const messages={
 es:{nav:"Navegación principal",problem:"Resolución de conflictos",hosts:"Anfitriones",prices:"Servicios y honorarios",how:"Nuestro método",language:"Idioma",access:"Acceder",start:"Solicitar asesoría",menu:"Menú",accessHead:"Acceso privado IHA",accessNote:"El portal privado está en preparación y el acceso será por invitación.",request:"Solicitar invitación",emergency:"Emergencias · 123",home:"Inicio",homeLabel:"Volver al inicio de IHA Soluciones Legales",wa:"WhatsApp",waLabel:"Contactar a IHA por WhatsApp",waText:"Buenos días, IHA. Deseo formular una consulta:",hours:"Horario de atención: lunes a viernes, de 8:00 a. m. a 6:00 p. m. (hora de Colombia). WhatsApp: "},
 en:{nav:"Main navigation",problem:"Dispute resolution",hosts:"Hosts",prices:"Services and fees",how:"Our method",language:"Language",access:"Log in",start:"Request advice",menu:"Menu",accessHead:"IHA private access",accessNote:"The private portal is being prepared. Access will be by invitation.",request:"Request an invitation",emergency:"Emergencies · 123",home:"Home",homeLabel:"Back to the IHA Soluciones Legales home page",wa:"WhatsApp",waLabel:"Contact IHA on WhatsApp",waText:"Good morning, IHA. I would like to make an enquiry:",hours:"Opening hours: Monday to Friday, 8:00 a.m. to 6:00 p.m. (Colombia time). WhatsApp: "},
 fr:{nav:"Navigation principale",problem:"Règlement des litiges",hosts:"Hôtes",prices:"Services et honoraires",how:"Notre méthode",language:"Langue",access:"Connexion",start:"Demander conseil",menu:"Menu",accessHead:"Accès privé IHA",accessNote:"Le portail privé est en préparation. L’accès se fera sur invitation.",request:"Demander une invitation",emergency:"Urgences · 123",home:"Accueil",homeLabel:"Revenir à l’accueil d’IHA Soluciones Legales",wa:"WhatsApp",waLabel:"Contacter IHA par WhatsApp",waText:"Bonjour, je souhaite adresser une demande à IHA :",hours:"Horaires : du lundi au vendredi, de 8 h à 18 h (heure de Colombie). WhatsApp : "},
 pt:{nav:"Navegação principal",problem:"Solução de conflitos",hosts:"Anfitriões",prices:"Serviços e honorários",how:"Nosso método",language:"Idioma",access:"Acessar",start:"Solicitar assessoria",menu:"Menu",accessHead:"Acesso privado IHA",accessNote:"O portal privado está em preparação e terá acesso por convite.",request:"Solicitar convite",emergency:"Emergências · 123",home:"Início",homeLabel:"Voltar ao início da IHA Soluciones Legales",wa:"WhatsApp",waLabel:"Contatar a IHA pelo WhatsApp",waText:"Bom dia, IHA. Gostaria de fazer uma consulta:",hours:"Horário de atendimento: segunda a sexta, das 8h às 18h (horário da Colômbia). WhatsApp: "}
};
// Cabecera organizada como la de Guesty (27/11/2026): tres menús con grupos y una línea de descripción
// por entrada (Soluciones, Servicios, Recursos), dos enlaces directos (Precios, Cómo trabajamos)
// y, a la derecha, idioma, acceso y la acción principal. Cada entrada lleva a su servicio, sin duplicados.
const prepSlug={es:"prepare-su-caso",en:"prepare-your-case",fr:"preparez-votre-dossier",pt:"prepare-o-seu-caso"};
const languageLabel={es:"Español",en:"English",fr:"Français",pt:"Português"};
const MENUS={"es":{"menus":[{"label":"Orientación gratuita","groups":[{"title":"Huéspedes y arrendatarios","items":[["Reservas y alojamiento","Cancelaciones, sobreventa y falta de conformidad","/?lang=es#alojamiento"],["Arrendamiento mensual","Depósitos, contratos y desalojos","/es/#housing-rentals"]]},{"title":"Anfitriones y propietarios","items":[["Evaluar mi vivienda","Sin costo: RNT, reglamento de la copropiedad y SIRE","/?lang=es#anfitrion"],["Suspensión de la cuenta de alojamiento","Plataformas de alojamiento: cuenta, anuncios o pagos","/?lang=es#plataforma"]]},{"title":"Profesionales del alojamiento","items":[["Evaluación profesional","Gestión de alojamientos y cumplimiento; propuesta por escrito","/es/prepare-su-caso/?situation=hebergement&profile=professional"]]}],"footer":["Orientación sobre vivienda y plataformas","/es/"]},{"label":"Servicios y honorarios","groups":[{"title":"Huéspedes y arrendatarios","items":[["Consultar los servicios","Protección contractual y reclamaciones","/es/servicios-y-precios/#guests"]]},{"title":"Anfitriones y propietarios","items":[["Consultar los servicios","Cumplimiento normativo y defensa","/es/servicios-y-precios/#hosts"]]},{"title":"Profesionales del alojamiento","items":[["Consultar los servicios","Gestión jurídica y prevención","/es/servicios-y-precios/#professionals"]]}],"footer":["Consultar a una abogada","/es/servicios/pregunta-escrita-a-una-abogada/"],"catalog":["Consultar todos los servicios y honorarios","/es/servicios-y-precios/"]},{"label":"Recursos","groups":[{"title":"Herramientas gratuitas","items":[["Cálculo de plazos legales","Vencimientos para reclamar","/?lang=es#plazos"],["Simulación tributaria de 2027","INCAT, IVA, renta y FONTUR de su vivienda","/?lang=es#simulador-2027"],["Carta de reclamación","Complete los datos y obtenga el texto","/?lang=es#carta-de-reclamo"]]},{"title":"Guías","items":[["Guía jurídica","Marco jurídico, plazos y vías de reclamación","/es/"],["Guía de pruebas","Recopilación y conservación de pruebas","/es/guia-de-pruebas/"],["Preguntas frecuentes","Honorarios, plazos, idiomas y alcance","/es/preguntas-frecuentes/"]]},{"title":"Actualidad normativa","items":[["Novedades de la vivienda turística","Decreto del RNT, POT y otros cambios","/es/novedades-vivienda-turistica/"],["Normativa por municipio","Requisitos según la ubicación","/orientador/"]]}]}],"links":[["Nuestro método","/?lang=es#como-trabajamos","how"]]},"en":{"menus":[{"label":"Free guidance","groups":[{"title":"Guests and tenants","items":[["Bookings and stays","Cancellations, overbooking and non-conformity","/?lang=en#alojamiento"],["Monthly tenancies","Deposits, agreements and evictions","/en/#housing-rentals"]]},{"title":"Hosts and property owners","items":[["Assess my property","Free of charge: RNT, building rules and SIRE","/?lang=en#anfitrion"],["Suspension of the accommodation account","Accommodation platforms: accounts, listings or payouts","/?lang=en#plataforma"]]},{"title":"Accommodation professionals","items":[["Professional assessment","Accommodation management and compliance; written proposal","/en/prepare-your-case/?situation=hebergement&profile=professional"]]}],"footer":["Housing and platform guidance","/en/"]},{"label":"Services and fees","groups":[{"title":"Guests and tenants","items":[["View the services","Contractual protection and claims","/en/services-and-prices/#guests"]]},{"title":"Hosts and property owners","items":[["View the services","Compliance and legal defence","/en/services-and-prices/#hosts"]]},{"title":"Accommodation professionals","items":[["View the services","Legal management and prevention","/en/services-and-prices/#professionals"]]}],"footer":["Consult a lawyer","/en/services/written-question-to-a-lawyer/"],"catalog":["View all services and fees","/en/services-and-prices/"]},{"label":"Resources","groups":[{"title":"Free tools","items":[["Calculation of legal deadlines","Deadlines for claiming","/?lang=en#plazos"],["2027 tax simulation","INCAT, VAT, income tax and FONTUR for your property","/?lang=en#simulador-2027"],["Letter of claim","Complete the details and obtain the text","/?lang=en#carta-de-reclamo"]]},{"title":"Guides","items":[["Legal guide","Legal framework, deadlines and claims procedures","/en/"],["Evidence guide","Collection and preservation of evidence","/en/evidence-guide/"],["Frequently asked questions","Fees, timing, languages and scope","/en/faq/"]]},{"title":"Regulatory updates","items":[["Short-term rental updates","RNT decree, zoning and other changes","/en/short-term-rental-updates/"],["Rules by municipality","Requirements by location","/orientador/"]]}]}],"links":[["Our method","/?lang=en#como-trabajamos","how"]]},"fr":{"menus":[{"label":"Orientation gratuite","groups":[{"title":"Voyageurs et locataires","items":[["Réservations et hébergement","Annulations, surréservation et non-conformité","/?lang=fr#alojamiento"],["Location mensuelle","Dépôts de garantie, contrats et expulsions","/fr/#housing-rentals"]]},{"title":"Hôtes et propriétaires","items":[["Évaluer mon logement","Gratuit : RNT, règlement de copropriété et SIRE","/?lang=fr#anfitrion"],["Suspension du compte d’hébergement","Plateformes d’hébergement : compte, annonces ou paiements","/?lang=fr#plataforma"]]},{"title":"Professionnels de l’hébergement","items":[["Évaluation professionnelle","Gestion des logements et conformité ; proposition écrite","/fr/preparez-votre-dossier/?situation=hebergement&profile=professional"]]}],"footer":["Orientation logement et plateformes","/fr/"]},{"label":"Services et honoraires","groups":[{"title":"Voyageurs et locataires","items":[["Consulter les services","Protection contractuelle et réclamations","/fr/services-et-prix/#guests"]]},{"title":"Hôtes et propriétaires","items":[["Consulter les services","Conformité et défense juridique","/fr/services-et-prix/#hosts"]]},{"title":"Professionnels de l’hébergement","items":[["Consulter les services","Gestion juridique et prévention","/fr/services-et-prix/#professionals"]]}],"footer":["Consulter une avocate","/fr/services/question-ecrite-a-une-avocate/"],"catalog":["Consulter tous les services et honoraires","/fr/services-et-prix/"]},{"label":"Ressources","groups":[{"title":"Outils gratuits","items":[["Calcul des délais légaux","Échéances pour réclamer","/?lang=fr#plazos"],["Simulation fiscale 2027","INCAT, TVA, impôt et FONTUR de votre logement","/?lang=fr#simulador-2027"],["Lettre de réclamation","Complétez les données et obtenez le texte","/?lang=fr#carta-de-reclamo"]]},{"title":"Guides","items":[["Guide juridique","Cadre juridique, délais et voies de recours","/fr/"],["Guide des preuves","Collecte et conservation des preuves","/fr/guide-des-preuves/"],["Questions fréquentes","Honoraires, délais, langues et périmètre","/fr/questions-frequentes/"]]},{"title":"Actualité réglementaire","items":[["Actualités location touristique","Décret RNT, POT et autres changements","/fr/actualites-location-touristique/"],["Réglementation par municipalité","Exigences selon la localisation","/orientador/"]]}]}],"links":[["Notre méthode","/?lang=fr#como-trabajamos","how"]]},"pt":{"menus":[{"label":"Orientação gratuita","groups":[{"title":"Hóspedes e locatários","items":[["Reservas e hospedagem","Cancelamentos, overbooking e desconformidade","/?lang=pt#alojamiento"],["Locação mensal","Cauções, contratos e despejos","/pt/#housing-rentals"]]},{"title":"Anfitriões e proprietários","items":[["Avaliar meu imóvel","Sem custo: RNT, regulamento do condomínio e SIRE","/?lang=pt#anfitrion"],["Suspensão da conta de hospedagem","Plataformas de hospedagem: conta, anúncios ou pagamentos","/?lang=pt#plataforma"]]},{"title":"Profissionais de hospedagem","items":[["Avaliação profissional","Gestão de hospedagens e conformidade; proposta por escrito","/pt/prepare-o-seu-caso/?situation=hebergement&profile=professional"]]}],"footer":["Orientação sobre moradia e plataformas","/pt/"]},{"label":"Serviços e honorários","groups":[{"title":"Hóspedes e locatários","items":[["Consultar os serviços","Proteção contratual e reclamações","/pt/servicos-e-precos/#guests"]]},{"title":"Anfitriões e proprietários","items":[["Consultar os serviços","Conformidade e defesa jurídica","/pt/servicos-e-precos/#hosts"]]},{"title":"Profissionais de hospedagem","items":[["Consultar os serviços","Gestão jurídica e prevenção","/pt/servicos-e-precos/#professionals"]]}],"footer":["Consultar uma advogada","/pt/servicos/pergunta-escrita-a-uma-advogada/"],"catalog":["Consultar todos os serviços e honorários","/pt/servicos-e-precos/"]},{"label":"Recursos","groups":[{"title":"Ferramentas gratuitas","items":[["Cálculo de prazos legais","Vencimentos para reclamar","/?lang=pt#plazos"],["Simulação tributária de 2027","INCAT, IVA, renda e FONTUR do seu imóvel","/?lang=pt#simulador-2027"],["Carta de reclamação","Preencha os dados e obtenha o texto","/?lang=pt#carta-de-reclamo"]]},{"title":"Guias","items":[["Guia jurídico","Marco jurídico, prazos e vias de reclamação","/pt/"],["Guia de provas","Coleta e preservação de provas","/pt/guia-de-provas/"],["Perguntas frequentes","Honorários, prazos, idiomas e escopo","/pt/perguntas-frequentes/"]]},{"title":"Atualidade normativa","items":[["Novidades da moradia turística","Decreto do RNT, POT e outras mudanças","/pt/novidades-moradia-turistica/"],["Normas por município","Requisitos conforme a localização","/orientador/"]]}]}],"links":[["Nosso método","/?lang=pt#como-trabajamos","how"]]}};
function create(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el}
function lnk(text,href,cls){const e=create("a",cls,text);e.href=href;return e}
const HOUSING_SCOPE={"es":["Suspensión de la cuenta de alojamiento","Plataformas de alojamiento: cuenta, anuncios o pagos","Suspensión de cuentas de alojamiento y retención de pagos","IHA se especializa en vivienda y alojamiento digital. También recibimos casos sobre otras plataformas digitales, como redes sociales, compras, transporte, viajes o pagos: contáctenos por WhatsApp y un asesor le atenderá.","Archivo informativo · Si su caso se refiere a una plataforma digital, contáctenos por WhatsApp y un asesor le atenderá."],"en":["Suspension of the accommodation account","Accommodation platforms: accounts, listings or payouts","Suspension of accommodation accounts and withheld payouts","IHA specialises in digital housing and accommodation. We also receive cases concerning other digital platforms, such as social media, shopping, transport, travel or payments: contact us on WhatsApp and an adviser will assist you.","Information archive · If your case concerns a digital platform, contact us on WhatsApp and an adviser will assist you."],"fr":["Suspension du compte d’hébergement","Plateformes d’hébergement : compte, annonces ou paiements","Suspension de comptes d’hébergement et retenue de paiements","IHA est spécialisée dans le logement et l’hébergement numériques. Nous recevons également des dossiers relatifs à d’autres plateformes numériques, comme les réseaux sociaux, les achats, les transports, les voyages ou les paiements : contactez-nous par WhatsApp et un conseiller vous répondra.","Archive informative · Si votre dossier concerne une plateforme numérique, contactez-nous par WhatsApp et un conseiller vous répondra."],"pt":["Suspensão da conta de hospedagem","Plataformas de hospedagem: conta, anúncios ou pagamentos","Suspensão de contas de hospedagem e retenção de pagamentos","A IHA é especializada em moradia e hospedagem digital. Também recebemos casos sobre outras plataformas digitais, como redes sociais, compras, transporte, viagens ou pagamentos: entre em contato pelo WhatsApp e um consultor o atenderá.","Arquivo informativo · Se o seu caso se refere a uma plataforma digital, entre em contato pelo WhatsApp e um consultor o atenderá."]};
const ARCHIVE_PATHS=["/es/bus-intermunicipal-tiquete-servicio-o-equipaje/","/es/app-de-transporte-o-taxi-cobro-trato-o-incidente/","/es/accidente-de-transito-soat/","/es/me-estafaron-por-transferencia-bre-b-llaves-o-transferencia-inmediata/","/es/equipaje-perdido-demorado-o-danado/","/es/internet-celular-o-tv/","/es/vehiculo-nuevo-con-fallas/","/es/publicidad-enganosa-o-precio-distinto-al-anunciado/","/es/compra-en-linea-que-no-llego-o-llego-tarde/","/es/compre-en-una-plataforma-y-el-vendedor-desaparecio/","/es/parqueadero-dano-o-robo-del-vehiculo/","/es/banco-credito-o-seguro/","/es/no-me-dejan-cancelar-un-contrato-o-suscripcion/","/es/quiero-devolver-una-compra-en-linea-retracto/","/es/mi-vuelo-se-retraso/","/es/vuelo-cancelado-o-no-me-dejaron-abordar-sobreventa/","/es/un-asistente-de-ia-me-informo-mal-o-me-nego-algo/","/es/concierto-o-evento-cancelado-o-aplazado/","/es/cobranza-abusiva-o-reporte-en-centrales-de-riesgo/","/es/la-agencia-o-el-paquete-turistico-no-cumplio/","/es/agua-luz-o-gas-factura-o-servicio/","/es/vivienda-nueva-con-defectos/","/es/cobro-no-reconocido-o-fraude-con-mi-tarjeta-o-cuenta/","/es/restaurante-propina-u-otros-cobros/","/es/mis-datos-personales-o-mensajes-no-autorizados/","/es/salud-eps-o-medicina-prepagada/","/es/quiero-devolver-o-cambiar-un-tiquete-aereo/","/es/producto-defectuoso-garantia/","/en/road-accident-soat-insurance/","/en/i-can-t-cancel-a-contract-or-subscription/","/en/i-was-scammed-through-a-transfer-bre-b-keys-or-instant-transfer/","/en/i-want-to-return-an-online-purchase/","/en/new-home-with-defects/","/en/ride-app-or-taxi-fare-treatment-or-incident/","/en/concert-or-event-cancelled-or-postponed/","/en/car-park-damage-or-theft/","/en/flight-cancelled-or-denied-boarding-overbooking/","/en/faulty-product-warranty/","/en/my-personal-data-or-unwanted-marketing/","/en/internet-mobile-or-tv/","/en/i-bought-on-a-marketplace-and-the-seller-disappeared/","/en/the-travel-agency-or-package-didn-t-deliver/","/en/new-vehicle-with-defects/","/en/health-eps-or-private-health-plan/","/en/water-power-or-gas-bill-or-service/","/en/restaurant-tip-or-other-charges/","/en/an-ai-assistant-misinformed-me-or-turned-me-down/","/en/intercity-bus-ticket-service-or-luggage/","/en/abusive-debt-collection-or-credit-bureau-report/","/en/lost-delayed-or-damaged-baggage/","/en/unrecognised-charge-or-card-account-fraud/","/en/misleading-ads-or-a-different-price/","/en/online-order-not-delivered-or-late/","/en/i-want-to-return-or-change-a-plane-ticket/","/en/my-flight-was-delayed/","/en/bank-loan-or-insurance/","/fr/un-assistant-ia-m-a-mal-informe-ou-m-a-refuse-quelque-chose/","/fr/vol-annule-ou-refus-d-embarquement-surreservation/","/fr/impossible-de-resilier-un-contrat-ou-un-abonnement/","/fr/eau-electricite-ou-gaz-facture-ou-service/","/fr/banque-credit-ou-assurance/","/fr/logement-neuf-avec-defauts/","/fr/je-veux-rendre-ou-changer-un-billet-d-avion/","/fr/accident-de-la-route-assurance-soat/","/fr/achat-en-ligne-non-livre-ou-en-retard/","/fr/je-veux-retourner-un-achat-en-ligne-retractation/","/fr/prelevement-non-reconnu-ou-fraude-sur-ma-carte-ou-mon-compte/","/fr/produit-defectueux-garantie/","/fr/restaurant-pourboire-ou-autres-frais/","/fr/mon-vol-a-ete-retarde/","/fr/internet-mobile-ou-television/","/fr/recouvrement-abusif-ou-fichage-bancaire/","/fr/j-ai-achete-sur-une-plateforme-et-le-vendeur-a-disparu/","/fr/publicite-trompeuse-ou-prix-different/","/fr/mes-donnees-personnelles-ou-messages-non-autorises/","/fr/l-agence-ou-le-voyage-organise-n-a-pas-tenu-ses-engagements/","/fr/sante-eps-ou-assurance-sante-privee/","/fr/vtc-ou-taxi-tarif-comportement-ou-incident/","/fr/bagage-perdu-retarde-ou-endommage/","/fr/concert-ou-evenement-annule-ou-reporte/","/fr/bus-interurbain-billet-service-ou-bagages/","/fr/on-m-a-escroque-par-virement-bre-b-cles-ou-virement-instantane/","/fr/vehicule-neuf-defectueux/","/fr/parking-dommage-ou-vol-du-vehicule/","/pt/agua-luz-ou-gas-conta-ou-servico/","/pt/saude-eps-ou-plano-de-saude-privado/","/pt/nao-me-deixam-cancelar-um-contrato-ou-assinatura/","/pt/um-assistente-de-ia-me-informou-mal-ou-me-negou-algo/","/pt/quero-devolver-ou-trocar-uma-passagem-aerea/","/pt/quero-devolver-uma-compra-on-line-direito-de-arrependimento/","/pt/internet-celular-ou-tv/","/pt/estacionamento-dano-ou-roubo-do-veiculo/","/pt/cobranca-nao-reconhecida-ou-fraude-no-meu-cartao-ou-conta/","/pt/fui-vitima-de-golpe-por-transferencia-bre-b-chaves-ou-transferencia-imed/","/pt/show-ou-evento-cancelado-ou-adiado/","/pt/produto-com-defeito-garantia/","/pt/publicidade-enganosa-ou-preco-diferente-do-anunciado/","/pt/comprei-numa-plataforma-e-o-vendedor-sumiu/","/pt/acidente-de-transito-soat/","/pt/app-de-transporte-ou-taxi-cobranca-tratamento-ou-incidente/","/pt/a-agencia-ou-o-pacote-turistico-nao-cumpriu/","/pt/cobranca-abusiva-ou-registro-em-biros-de-credito/","/pt/onibus-intermunicipal-passagem-servico-ou-bagagem/","/pt/compra-on-line-que-nao-chegou-ou-chegou-atrasada/","/pt/imovel-novo-com-defeitos/","/pt/restaurante-gorjeta-ou-outras-cobrancas/","/pt/meu-voo-atrasou/","/pt/meus-dados-pessoais-ou-mensagens-nao-autorizadas/","/pt/voo-cancelado-ou-embarque-negado-overbooking/","/pt/banco-credito-ou-seguro/","/pt/bagagem-perdida-atrasada-ou-danificada/","/pt/veiculo-novo-com-defeitos/"];
const caseArchive=ARCHIVE_PATHS.includes(location.pathname.replace(/\/?$/,"/"));
function enforceHousingScope(){
 const lang=languageFromPath(),words=HOUSING_SCOPE[lang]||HOUSING_SCOPE.es,main=document.querySelector("main.w");
 if(!main)return;
 // Related links are navigation, not legal citations. Remove archived non-housing topics from the commercial pathway.
 if(!caseArchive){
   for(const section of main.querySelectorAll("section.rel")){
     for(const a of section.querySelectorAll("a[href]")){
       const url=new URL(a.href,location.href);
       if(url.origin===location.origin&&ARCHIVE_PATHS.includes(url.pathname.replace(/\/?$/,"/")))a.closest("li")?.remove();
     }
     if(!section.querySelector("li a[href]"))section.hidden=true;
   }
 }
 if(caseArchive){
   document.body.classList.add("iha-reference-only");
   if(!document.querySelector(".iha-scope-notice")){const note=create("p","iha-scope-notice",words[4]);const heading=document.querySelector("#iha-global-hero h1,main h1");if(heading)heading.after(note);else main.prepend(note);}
   for(const a of main.querySelectorAll("a[href]")){
     const u=new URL(a.href,location.href);
     if(u.origin===location.origin&&(/\/(?:prepare[^/]*|servicios-y-precios|services-and-prices|services-et-prix|servicos-e-precos|servicios|services|servicos)\//.test(u.pathname)||/^#(?:orientar-|servicios)/.test(u.hash))){
       const parent=a.closest(".cta,.iha-global-final,.iha-global-actions,section");
       if(parent&&parent!==main)parent.hidden=true;else a.hidden=true;
     }
   }
 }else if(main.querySelector("#iha-intake")||main.querySelector(".iha-prices")||/\/(servicios|services|servicos)\//.test(location.pathname)){
   if(!main.querySelector(".iha-scope-notice")){const note=create("p","iha-scope-notice",words[3]);main.querySelector("h1")?.after(note);}
 }
}

// Canonical alternate links identify translations on the public domain.
 // Resolve those routes on the current host so private previews stay private.
function alternateRoute(link){
 const url=new URL(link.href);
 return url.hostname==="ihasolucioneslegales.com.co" ? url.pathname+url.search+url.hash : url.href;
}
function fillNav(nav,code){
 const data=MENUS[code]||MENUS.es;
 nav.querySelectorAll(":scope > .iha-nav-menu, :scope > .iha-nav-link").forEach(n=>n.remove());
 const anchor=nav.firstChild;
 const here=location.pathname+location.search+location.hash;
 data.menus.forEach((m,i)=>{
  const d=create("details","iha-nav-dropdown iha-nav-menu");
  const sum=create("summary","iha-nav-trigger",m.label);
  const chev=create("span","iha-nav-chevron");chev.setAttribute("aria-hidden","true");sum.append(chev);
  const panel=create("div","iha-nav-panel iha-nav-mega");panel.style.setProperty("--cols",String(m.groups.length));
  if(m.catalog){const catalog=lnk(m.catalog[0]+" →",m.catalog[1],"iha-nav-entry iha-nav-foot-link");catalog.style.gridColumn="1/-1";panel.append(catalog)}
  m.groups.forEach(g=>{const col=create("div","iha-nav-col");col.append(create("p","iha-nav-col-title",g.title));
   g.items.forEach(([title,desc,url])=>{const a=create("a","iha-nav-entry iha-nav-item");a.href=url;a.append(create("span","iha-nav-item-title",title));if(desc)a.append(create("span","iha-nav-item-desc",desc));if(url===location.pathname||url===here)a.setAttribute("aria-current","page");col.append(a)});
   panel.append(col)});
  if(m.footer){const f=create("div","iha-nav-mega-foot");f.append(lnk(m.footer[0]+" →",m.footer[1],"iha-nav-entry iha-nav-foot-link"));panel.append(f)}
  d.append(sum,panel);nav.insertBefore(d,anchor);
 });
 data.links.forEach(([title,url,kind])=>{const a=lnk(title,url,"iha-nav-link"+(kind==="price"?" iha-nav-price":""));if(url===location.pathname||url===here)a.setAttribute("aria-current","page");nav.insertBefore(a,anchor)});
}
function init(){
 const header=document.querySelector("body > header");
 if(!header || header.dataset.ihaNavInstalled)return;
 const inner=header.querySelector(":scope > .bar-in, :scope > .hb, :scope > .head, :scope > .wrap, :scope > .in")||header.firstElementChild;
 const brand=inner?.querySelector(":scope > .brand");
 if(!brand)return;
 const lang=messages[languageFromPath()]?languageFromPath():"es",t=messages[lang];
 const nav=create("nav","iha-nav-groups iha-nav-flat iha-nav-organised");
 nav.setAttribute("aria-label",t.nav);
 fillNav(nav,lang);
 const right=create("div","iha-nav-right");
 const oldTools=inner.querySelector(":scope > .tools");
 const oldLang=oldTools?.querySelector("#lm");
 if(oldLang){
   oldLang.classList.add("iha-nav-existing-language");
   right.append(oldLang);
   const codeLabel=oldLang.querySelector("#lcur");
   if(codeLabel){
     const titleCase=()=>{
       const raw=codeLabel.textContent.trim();
       const label=raw?raw.slice(0,1).toUpperCase()+raw.slice(1).toLowerCase():raw;
       if(label!==raw)codeLabel.textContent=label;
     };
     new MutationObserver(titleCase).observe(codeLabel,{childList:true,characterData:true,subtree:true});
     titleCase();
   }
 }else{
   const languages=create("details","iha-nav-dropdown iha-nav-language");
   const sum=create("summary","iha-nav-trigger",lang[0].toUpperCase()+lang.slice(1));
   sum.append(create("span","iha-nav-chevron"));
   const panel=create("div","iha-nav-panel");
   const present=document.querySelectorAll('nav.langs a[hreflang],.langs a[hreflang]');
   const targets={};
   for(const a of document.querySelectorAll('link[rel="alternate"][hreflang]'))targets[a.hreflang.slice(0,2).toLowerCase()]=alternateRoute(a);
   for(const a of present){const langCode=a.getAttribute("hreflang")?.slice(0,2).toLowerCase();if(langCode)targets[langCode]=a.href}
   for(const code of ["es","en","fr","pt"]){
     const url=code===lang?location.href:(targets[code]||"/?lang="+code+"#inicio");
     const a=lnk(languageLabel[code],url,"iha-nav-entry");
     a.lang=code;
     if(code===lang)a.setAttribute("aria-current","page");
     panel.append(a);
   }
   languages.append(sum,panel);right.append(languages);
 }
 // Buscador de todo el sitio: se carga la primera vez que se abre.
 const lupa=create("button","iha-nav-buscar");lupa.type="button";
 // En el teléfono la barra no tiene sitio: el buscador es la primera línea del menú.
 const lupaMovil=create("button","iha-nav-buscar-movil");lupaMovil.type="button";
 const nombrar=()=>{const l=languageFromPath(),n=({es:"Buscar",en:"Search",fr:"Rechercher",pt:"Buscar"})[l]||"Buscar";lupa.setAttribute("aria-label",n);lupaMovil.replaceChildren(create("span","iha-nav-lupa"),document.createTextNode(n))};
 nombrar();lupa.title="Ctrl + K";
 const dibujoLupa=create("span","iha-nav-lupa");dibujoLupa.setAttribute("aria-hidden","true");lupa.append(dibujoLupa);
 let cargando=null;
 const abrirBuscador=()=>{
  cargando||=new Promise((listo,fallo)=>{const s=create("script");s.src="/iha-busca-todo.js";s.onload=listo;s.onerror=()=>{cargando=null;fallo()};document.head.append(s)});
  cargando.then(()=>window.IHA_BUSCA_TODO.abrir(languageFromPath())).catch(()=>{location.href="/"+languageFromPath()+"/"});
 };
 lupa.addEventListener("click",abrirBuscador);lupaMovil.addEventListener("click",abrirBuscador);nav.prepend(lupaMovil);
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="k"){e.preventDefault();abrirBuscador()}});
 new MutationObserver(nombrar).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 right.prepend(lupa);
 const access=create("details","iha-nav-dropdown iha-nav-access");
 const accessTrigger=create("summary","iha-nav-trigger iha-nav-login",t.access);
 const accessPanel=create("div","iha-nav-panel iha-nav-access-panel");
 const aTitle=create("strong","iha-nav-access-title",t.accessHead);
 const aNote=create("p","iha-nav-access-note",t.accessNote);
 const aRequest=lnk(t.request,"mailto:contacto@ihasolucioneslegales.com.co?subject="+encodeURIComponent("IHA LEGAL 360 - "+t.request),"iha-nav-entry iha-nav-request");
 accessPanel.append(aTitle,aNote,aRequest);
 access.append(accessTrigger,accessPanel);right.append(access);
 const mobileAccess=access.cloneNode(true);mobileAccess.classList.add("iha-mobile-access");nav.append(mobileAccess);
 // Idiomas dentro del menú del teléfono (la barra no tiene sitio para el selector y el nombre a la vez).
 const mLangs=create("div","iha-mobile-langs");
 const fillMLangs=code=>{
   mLangs.replaceChildren(create("span","iha-mobile-langs-label",(messages[code]||messages.es).language));
   const alt={};for(const a of document.querySelectorAll('link[rel="alternate"][hreflang]'))alt[a.hreflang.slice(0,2).toLowerCase()]=alternateRoute(a);
   for(const c of ["es","en","fr","pt"]){
     const url=location.pathname==="/"?"/?lang="+c+location.hash:(alt[c]||"/?lang="+c);
     const a=lnk(languageLabel[c],url,"iha-nav-entry");a.lang=c;if(c===code)a.setAttribute("aria-current","true");mLangs.append(a);
   }
 };
 fillMLangs(lang);nav.append(mLangs);
 window.addEventListener("hashchange",()=>fillMLangs(languageFromPath()));
 const start=lnk(t.start,"/"+lang+"/"+prepSlug[lang]+"/","iha-nav-start");
 right.append(start);
 const menuBtn=create("button","iha-nav-mobile-button");
 menuBtn.type="button";menuBtn.setAttribute("aria-label",t.menu);menuBtn.setAttribute("aria-expanded","false");
 const bars=create("span","iha-nav-mobile-bars");bars.setAttribute("aria-hidden","true");menuBtn.append(bars);
 const menuId="iha-menu-"+lang;nav.id=menuId;menuBtn.setAttribute("aria-controls",menuId);
 // Preserve the emergency button's existing click handler by moving it into the menu.
 const sos=oldTools?.querySelector("#sosbtn");
 if(sos){const holder=create("div","iha-nav-urgent");const label=create("span",null,t.emergency);holder.append(label,sos);nav.querySelector(".iha-nav-menu .iha-nav-mega")?.append(holder)}
 // Keep original application navigation mounted so its state handlers still run,
 // but substitute our link-based navigation for user interaction.
 const oldNav=inner.querySelector(":scope > nav:not(.iha-nav-groups)");
 if(oldNav){oldNav.classList.add("iha-nav-original");oldNav.setAttribute("aria-hidden","true");oldNav.querySelectorAll("button,a").forEach(el=>el.tabIndex=-1)}
 const oldCTA=Array.from(inner.children).filter(el=>el.matches("a.go,a.btn,a.access")&&!el.classList.contains("iha-nav-start"));
 oldCTA.forEach(el=>{el.classList.add("iha-nav-original-cta");el.tabIndex=-1;el.setAttribute("aria-hidden","true")});
 if(oldTools){oldTools.classList.add("iha-nav-original-tools");oldTools.querySelectorAll("a,button").forEach(el=>{el.tabIndex=-1;el.setAttribute("aria-hidden","true")})}
 // Preserve visual order: logo, dropdowns + pricing, language/login/start, mobile menu.
 inner.append(nav,right,menuBtn);
 inner.classList.add("iha-nav-layout");
 const closeAll=except=>header.querySelectorAll(".iha-nav-dropdown[open]").forEach(d=>{if(d!==except)d.open=false});
 header.addEventListener("toggle",e=>{const d=e.target;if(d.matches&&d.matches(".iha-nav-dropdown")&&d.open)closeAll(d)},true);
 document.addEventListener("click",e=>{if(!header.contains(e.target))closeAll()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){const active=header.querySelector("details[open] > summary");if(active)active.focus();else if(inner.classList.contains("iha-nav-mobile-open"))menuBtn.focus();closeAll();if(inner.classList.contains("iha-nav-mobile-open"))menuBtn.focus();inner.classList.remove("iha-nav-mobile-open");menuBtn.setAttribute("aria-expanded","false")}});
 menuBtn.addEventListener("click",()=>{const open=inner.classList.toggle("iha-nav-mobile-open");menuBtn.setAttribute("aria-expanded",String(open));if(!open)closeAll()});
 nav.addEventListener("click",e=>{if(e.target.closest("a")){inner.classList.remove("iha-nav-mobile-open");menuBtn.setAttribute("aria-expanded","false");closeAll()}});
 right.addEventListener("click",e=>{if(e.target.closest("a"))closeAll()});
 // On the cinematic home the original navigation opens below Solutions.
 // Keep its native controls, including intake, emergency guidance and language choice.
 const sceneLabels={
   es:["Inicio","Soluciones","Tecnología","Nosotros","Buscar orientación","Actualidad normativa","Área de clientes","Inteligencia jurídica de la vivienda"],
   en:["Home","Solutions","Technology","About","Search guidance","Regulatory updates","Client area","Legal intelligence for housing"],
   fr:["Accueil","Solutions","Technologie","À propos","Rechercher une orientation","Actualité réglementaire","Espace client","Intelligence juridique du logement"],
   pt:["Início","Soluções","Tecnologia","Sobre","Pesquisar orientação","Atualidade normativa","Área do cliente","Inteligência jurídica da moradia"]
 };
 const sceneMenu=create("nav","holo-navigation");
 const sceneTools=create("div","holo-utilities");
 const wordmark=create("span","holo-wordmark");
 wordmark.append(create("strong","","IHA LEGAL 360"),create("small",""));
 wordmark.setAttribute("aria-hidden","true");

 const sceneStart=start.cloneNode(true);
 sceneStart.className="holo-nav-intake";
 // 13/12/2026: the homepage uses the same header as every other page; the cinematic menu is no longer inserted.
 const closeSolutions=()=>{
   inner.classList.remove("holo-solutions-open");
   sceneMenu.querySelector("button")?.setAttribute("aria-expanded","false");
 };
 function syncSceneMenu(code){
   const w=sceneLabels[code]||sceneLabels.es;
   wordmark.lastChild.textContent=w[7];
   sceneMenu.replaceChildren(); sceneTools.replaceChildren();
   sceneMenu.setAttribute("aria-label",(messages[code]||messages.es).nav);
   const startPage=lnk(w[0],"/?lang="+code,"holo-nav-current");
   startPage.setAttribute("aria-current","page");
   const solutions=create("button","holo-nav-solutions",w[1]);
   solutions.type="button"; solutions.setAttribute("aria-controls",menuId);
   solutions.setAttribute("aria-expanded","false");
   solutions.addEventListener("click",()=>{
     const opened=inner.classList.toggle("holo-solutions-open");
     solutions.setAttribute("aria-expanded",String(opened));
     if(!opened)closeAll();
   });
   sceneMenu.append(startPage,solutions);
   const sectionLink=(title,id)=>{
     const a=lnk(title,"#"+id,"");
     a.addEventListener("click",e=>{
       const target=document.getElementById(id);
       if(!target)return;
       e.preventDefault();closeSolutions();
       target.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
       if(!target.hasAttribute("tabindex")&&!target.matches("input"))target.tabIndex=-1;
       target.focus({preventScroll:true});
     });return a;
   };
   sceneMenu.append(sectionLink(w[2],"como-funciona"),sectionLink(w[3],"holo-about"));
   const symbols=['<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6"/>','<path d="M4 18c3-3 2-5 3-9a5 5 0 0 1 10 0c1 4 0 6 3 9H4Zm6 3a2.5 2.5 0 0 0 4 0"/>'];
   [sectionLink(w[4],"holo-orientation"),sectionLink(w[5],"lo-nuevo")].forEach((a,i)=>{
     a.setAttribute("aria-label",a.textContent);a.title=a.textContent;
     a.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">'+symbols[i]+'</svg>';
     sceneTools.append(a);
   });
   sceneStart.href="/"+code+"/"+prepSlug[code]+"/";
   sceneStart.textContent=(messages[code]||messages.es).start;
   accessTrigger.dataset.sceneLabel=w[6];
   closeSolutions();
 }
 syncSceneMenu(lang);
 document.addEventListener("click",event=>{if(!sceneMenu.contains(event.target)&&!nav.contains(event.target))closeSolutions()});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&inner.classList.contains("holo-solutions-open")){closeSolutions();sceneMenu.querySelector("button").focus()}});
 nav.addEventListener("click",event=>{if(event.target.closest("a"))closeSolutions()});
 window.addEventListener("hashchange",closeSolutions);
 // The public app switches languages without a full page reload. Keep this nav localized.
 const syncLanguage=()=>{
   const code=languageFromPath(),nt=messages[code]||messages.es;
   const keep=nav.querySelector(".iha-nav-urgent");fillNav(nav,code);if(keep)nav.querySelector(".iha-nav-menu .iha-nav-mega")?.append(keep);
   nav.setAttribute("aria-label",nt.nav);
   start.textContent=nt.start;start.href="/"+code+"/"+prepSlug[code]+"/";
   for(const d of [access,mobileAccess]){
     d.querySelector("summary").textContent=nt.access;
     d.querySelector(".iha-nav-access-title").textContent=nt.accessHead;
     d.querySelector(".iha-nav-access-note").textContent=nt.accessNote;
     const req=d.querySelector(".iha-nav-request");req.textContent=nt.request;req.href="mailto:contacto@ihasolucioneslegales.com.co?subject="+encodeURIComponent("IHA LEGAL 360 - "+nt.request);
   }
   menuBtn.setAttribute("aria-label",nt.menu);
   home.href="/?lang="+code;homeText.textContent=nt.home;home.setAttribute("aria-label",nt.homeLabel);
   wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent(nt.waText);wa.setAttribute("aria-label",nt.waLabel);
   fillHours(nt);
   fillMLangs(code);
   syncSceneMenu(code);
   const urgent=nav.querySelector(".iha-nav-urgent span");if(urgent)urgent.textContent=nt.emergency;
 };
 const langWatcher=new MutationObserver(()=>syncLanguage());
 langWatcher.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

 // Botón «Inicio» (27/11/2026): visible fuera de la portada para volver al menú principal.
 const home=lnk("", "/?lang="+lang,"iha-nav-home");
 const homeIcon=document.createElementNS("http://www.w3.org/2000/svg","svg");homeIcon.setAttribute("viewBox","0 0 24 24");homeIcon.setAttribute("aria-hidden","true");
 homeIcon.innerHTML='<path d="M3 11.2 12 4l9 7.2M5.5 9.5V20h4.8v-5.6h3.4V20h4.8V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
 const homeText=create("span","iha-nav-home-text",t.home);home.append(homeIcon,homeText);home.setAttribute("aria-label",t.homeLabel);
 brand.after(home);
 const syncHome=()=>{const atHome=location.pathname==="/"&&(!location.hash||location.hash==="#"||location.hash==="#inicio");home.hidden=atHome;inner.classList.toggle("iha-nav-has-home",!atHome)};
 syncHome();window.addEventListener("hashchange",syncHome);
 // Botón de WhatsApp siempre visible, salvo en el formulario de envío (ya tiene su propio botón).
 const WA="573143141956";
 const isIntake=Object.values(prepSlug).some(slug=>location.pathname.includes("/"+slug+"/"))||location.hash==="#prepare-su-caso";
 const wa=lnk("", "https://wa.me/"+WA+"?text="+encodeURIComponent(t.waText),"iha-wa");
 wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label",t.waLabel);
 const waIcon=document.createElementNS("http://www.w3.org/2000/svg","svg");waIcon.setAttribute("viewBox","0 0 24 24");waIcon.setAttribute("aria-hidden","true");
 waIcon.innerHTML='<path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.1 8.3c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.4.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.7-.1l1.6.7c.3.1.4.3.4.6v.4c0 .4-.2.7-.5.9-.6.4-1.4.5-2.1.3a8.2 8.2 0 0 1-5.3-5.2c-.3-.8-.1-1.6.3-2.3Z" fill="currentColor"/>';
 const waText=create("span","iha-wa-text",t.wa);wa.append(waIcon,waText);
 const syncWa=()=>{const hide=isIntake||location.hash==="#prepare-su-caso";wa.hidden=hide;document.body.classList.toggle("iha-wa-on",!hide)};
 if(!document.querySelector("a.iha-wa")){document.body.append(wa);syncWa();window.addEventListener("hashchange",syncWa)}
 // Horario de atención en el pie de página, junto al correo de contacto.
 const footer=document.querySelector("body > footer")||document.querySelector("footer");
 const hours=create("p","iha-hours");
 const fillHours=tt=>{hours.replaceChildren(document.createTextNode(tt.hours));const w=lnk("+57 314 314 1956","https://wa.me/"+WA);w.rel="noopener";w.target="_blank";hours.append(w)};
 fillHours(t);
 if(footer&&!footer.querySelector(".iha-hours")){
   const mail=footer.querySelector('a[href^="mailto:contacto@"],#foot-mail');
   const row=mail?.closest("p");
   if(row)row.after(hours);else (footer.querySelector(".w,.in,.wrap")||footer).append(hours);
 }
 header.dataset.ihaNavInstalled="true";
 document.body.classList.add("iha-nav-ready");
 enforceHousingScope();
 if(caseArchive){const observer=new MutationObserver(enforceHousingScope);observer.observe(document.body,{childList:true,subtree:true});}
}
// Encabezado de las páginas interiores: la misma casa de la portada, quieta, con la parte del tema encendida.
// Se dibuja cuando la página ya se puede leer, como mucho a los 1,5 s aunque el equipo esté ocupado; sin JavaScript queda la banda azul.
function casa(){
 const orientador=document.querySelector(".wrap>#app"),banda=()=>document.querySelector(".iha-global-hero,.iha-service-hero,.wrap>#app>.hero");
 if(!orientador&&!banda())return;
 const poner=()=>{
  const b=banda();if(!b||b.querySelector(".sis-casa"))return;
  const lienzo=create("canvas","sis-casa");lienzo.setAttribute("aria-hidden","true");b.prepend(lienzo);
  window.IHA_CASA.montar(lienzo,{fija:true,centro:window.IHA_CASA.enBanda}).elegir(document.body.dataset.casa||"");
 };
 const dibujo=create("script");dibujo.src="/iha-casa.js";
 dibujo.onload=()=>{if(!window.IHA_CASA)return;poner();if(orientador)new MutationObserver(poner).observe(orientador,{childList:true})};
 document.head.append(dibujo);
}
// Último paso de cada página: hasta aquí el contenido espera oculto para no saltar de un aspecto a otro.
function arrancar(){try{init()}finally{document.documentElement.setAttribute("data-iha-lista","")}window.requestIdleCallback?requestIdleCallback(casa,{timeout:1500}):setTimeout(casa)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",arrancar,{once:true});else arrancar();
})();