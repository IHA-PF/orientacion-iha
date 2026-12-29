(() => {
  const form = document.getElementById("iha-intake");
  if (!form) return;
  const need = document.getElementById("intake-need");
  const facts = document.getElementById("intake-facts");
  const goal = document.getElementById("intake-goal");
  const date = document.getElementById("intake-date");
  const draft = document.getElementById("iha-intake-draft");
  const preview = document.getElementById("intake-preview");
  const whatsapp = document.getElementById("intake-whatsapp");
  const mail = document.getElementById("intake-mail");
  const params = new URLSearchParams(location.search);
  const topic = params.get("situation");
  if (["litige", "hebergement", "consultation"].includes(topic)) need.value = topic;
  // Asunto que llega desde la ficha de un caso o de un servicio: se muestra y va en el mensaje.
  const subjectLabel = { es: "Asunto:", en: "Subject:", fr: "Objet :", pt: "Assunto:" }[document.documentElement.lang.slice(0, 2)] || "Asunto:";
  const asunto = (params.get("asunto") || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 120);
  if (asunto) {
    const line = document.createElement("p");
    line.className = "intake-topic";
    const label = document.createElement("strong");
    label.textContent = subjectLabel + " ";
    line.append(label, document.createTextNode(asunto));
    form.prepend(line);
    // Si el visitante llega con su caso o su servicio ya elegido, no se le vuelve a preguntar.
    if (need.value) { need.hidden = true; need.labels[0].hidden = true; }
  }
  const lang = document.documentElement.lang.slice(0, 2);
  // Housing-specific classification. All values stay in the page until the visitor chooses to send the draft.
  const housing = {"es":{"labels":["Perfil del solicitante","Plataforma de alojamiento","Motivo de la solicitud","Seleccione una opción","Otra plataforma","Sin plataforma / no lo sé","Otra situación","Huésped o arrendatario","Anfitrión o propietario","Profesional del alojamiento","No estoy seguro"],"issues":[["Reserva cancelada","Alojamiento no conforme","Expulsión o seguridad","Reembolso o depósito","Fraude relacionado con alojamiento","Arriendo o contrato"],["Cuenta o anuncio suspendido","Pagos retenidos","Daños o conflicto con huésped","RNT, POT o copropiedad","Sanción o requerimiento"],["Gestión de varios alojamientos","Cumplimiento normativo","Conflicto con plataforma","Prevención y evaluación de riesgos"],["Necesito orientación"]]},"en":{"labels":["Applicant profile","Accommodation platform","Reason for the request","Select an option","Other platform","No platform / not sure","Other issue","Guest or tenant","Host or property owner","Accommodation professional","Not sure"],"issues":[["Cancelled booking","Accommodation not as advertised","Eviction or safety","Refund or deposit","Accommodation-related fraud","Rental or agreement"],["Suspended account or listing","Withheld payouts","Damage or guest dispute","RNT, zoning or building rules","Sanction or official notice"],["Managing multiple properties","Regulatory compliance","Platform dispute","Prevention and risk assessment"],["I need guidance"]]},"fr":{"labels":["Profil du demandeur","Plateforme d’hébergement","Motif de la demande","Choisissez une option","Autre plateforme","Sans plateforme / je ne sais pas","Autre situation","Voyageur ou locataire","Hôte ou propriétaire","Professionnel de l’hébergement","Je ne sais pas"],"issues":[["Réservation annulée","Logement non conforme","Expulsion ou sécurité","Remboursement ou caution","Fraude liée au logement","Location ou contrat"],["Compte ou annonce suspendus","Paiements bloqués","Dommages ou litige avec un voyageur","RNT, POT ou copropriété","Sanction ou mise en demeure"],["Gestion de plusieurs logements","Conformité réglementaire","Litige avec une plateforme","Prévention et évaluation des risques"],["J’ai besoin d’une orientation"]]},"pt":{"labels":["Perfil do solicitante","Plataforma de hospedagem","Motivo da solicitação","Selecione uma opção","Outra plataforma","Sem plataforma / não sei","Outra situação","Hóspede ou locatário","Anfitrião ou proprietário","Profissional de hospedagem","Não tenho certeza"],"issues":[["Reserva cancelada","Hospedagem diferente do anúncio","Despejo ou segurança","Reembolso ou caução","Fraude relacionada à hospedagem","Aluguel ou contrato"],["Conta ou anúncio suspenso","Pagamentos retidos","Danos ou conflito com hóspede","RNT, POT ou condomínio","Sanção ou notificação"],["Gestão de vários imóveis","Conformidade regulatória","Conflito com plataforma","Prevenção e avaliação de riscos"],["Preciso de orientação"]]}};
  const h = housing[lang] || housing.es;
  const [profileLabel, platformLabel, issueLabel, choose, otherPlatform, noPlatform, otherIssue, ...profiles] = h.labels;
  const scopeCopy={"es":"IHA se especializa en vivienda y alojamiento digital. También recibimos casos sobre otras plataformas digitales, como redes sociales, compras, transporte, viajes o pagos: escríbanos por WhatsApp y un asesor le atenderá.","en":"IHA specialises in digital housing and accommodation. We also receive cases about other digital platforms, such as social media, shopping, transport, travel or payments: message us on WhatsApp and an adviser will assist you.","fr":"IHA est spécialisée dans le logement et l’hébergement numériques. Nous recevons aussi des dossiers sur d’autres plateformes numériques, comme les réseaux sociaux, les achats, les transports, les voyages ou les paiements : écrivez-nous sur WhatsApp et un conseiller vous répondra.","pt":"A IHA é especializada em moradia e hospedagem digital. Também recebemos casos sobre outras plataformas digitais, como redes sociais, compras, transporte, viagens ou pagamentos: escreva para nós no WhatsApp e um assessor vai atendê-lo."};
  const scopeNote=document.createElement("p");scopeNote.className="intake-scope";scopeNote.textContent=scopeCopy[lang]||scopeCopy.es;form.prepend(scopeNote);
  const fields = [];
  function addSelect(id, labelText, values) {
    const label = document.createElement("label"); label.htmlFor=id; label.textContent=labelText;
    const select = document.createElement("select"); select.id=id;
    for(const [value,text] of [["",choose],...values]) {
      const option=document.createElement("option"); option.value=value; option.textContent=text; select.append(option);
    }
    facts.labels[0].before(label,select); fields.push(select); return select;
  }
  const profile=addSelect("intake-profile",profileLabel,["guest","host","professional","unsure"].map((v,i)=>[v,profiles[i]]));
  const platform=addSelect("intake-platform",platformLabel,[...["Airbnb","Booking.com","Vrbo","Expedia","Finca Raíz","Metrocuadrado"].map(v=>[v,v]),["other",({es:"Otra plataforma de alojamiento",en:"Other accommodation platform",fr:"Autre plateforme d’hébergement",pt:"Outra plataforma de hospedagem"})[lang]||otherPlatform],["none",noPlatform]]);
  const issue=addSelect("intake-issue",issueLabel,[]);
  function refreshIssues() {
    issue.replaceChildren(new Option(choose,""));
    const index=["guest","host","professional","unsure"].indexOf(profile.value);
    if(index>=0)h.issues[index].forEach((v,i)=>issue.add(new Option(v,String(i))));
    issue.add(new Option(otherIssue,"other"));
  }
  const profileParam=params.get("profile");
  if(["guest","host","professional","unsure"].includes(profileParam))profile.value=profileParam;
  refreshIssues();
  profile.addEventListener("change",refreshIssues);
  const factsLabels={"es":{"default":"Descripción de la situación","consultation":"Consulta jurídica"},"en":{"default":"Description of your situation","consultation":"Legal enquiry"},"fr":{"default":"Description de la situation","consultation":"Consultation juridique"},"pt":{"default":"Descrição da situação","consultation":"Consulta jurídica"}};
  const syncFactsLabel=()=>{const labels=factsLabels[lang]||factsLabels.es;facts.labels[0].textContent=need.value==="consultation"?labels.consultation:labels.default;};
  need.addEventListener("change",syncFactsLabel);
  syncFactsLabel();

  form.addEventListener("input", () => {
    draft.hidden = true;
    whatsapp.removeAttribute("href");
    mail.removeAttribute("href");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    facts.value = facts.value.trim();
    goal.value = goal.value.trim();
    if (!form.reportValidity()) return;
    const subject = form.dataset.subject;
    const sections = [subject, ...(asunto ? [subjectLabel + " " + asunto] : []), need.labels[0].textContent + " " + need.selectedOptions[0].text];
    for (const field of fields) { if(field.value) sections.push(field.labels[0].textContent + " " + field.selectedOptions[0].text); }
    for (const field of [facts, goal, date]) {
      if (field.value.trim()) sections.push(field.labels[0].textContent + "\n" + field.value.trim());
    }
    // Versioned classification only; no personal data or free text in this marker.
    const platforms = {"Airbnb":"airbnb","Booking.com":"booking","Vrbo":"vrbo","Expedia":"expedia","Finca Raíz":"finca-raiz","Metrocuadrado":"metrocuadrado","other":"other","none":"none"};
    const codes = {guest:["booking-cancelled","not-as-advertised","eviction-safety","refund-deposit","housing-fraud","rental-contract"],host:["account-listing","withheld-payouts","guest-damage","compliance","sanction"],professional:["multi-property","compliance","platform-dispute","risk-assessment"],unsure:["guidance"]};
    const role = Object.hasOwn(codes,profile.value) ? profile.value : "unsure";
    const p = Object.hasOwn(platforms,platform.value) ? platforms[platform.value] : "none";
    const i = issue.value === "other" ? "other" : (issue.value === "" ? "unspecified" : (codes[role][Number(issue.value)] || "unspecified"));
    const n = ["litige","hebergement","consultation","incertain"].includes(need.value) ? need.value : "incertain";
    sections.push(["IHA-INTAKE-V1",["es","en","fr","pt"].includes(lang)?lang:"es",role,p,i,n].join("|"));
    const message = sections.join("\n\n");
    preview.textContent = message;
    whatsapp.href = "https://wa.me/573143141956?text=" + encodeURIComponent(message);
    mail.href = "mailto:contacto@ihasolucioneslegales.com.co?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(message.replace(/\n/g, "\r\n"));
    draft.hidden = false;
    document.getElementById("intake-draft-heading").focus();
  });
  form.hidden = false;
})();
