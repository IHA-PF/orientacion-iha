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
  const housing = {"es":{"labels":["Perfil del solicitante","Plataforma de alojamiento","Situación específica","Seleccione una opción","Otra plataforma","Sin plataforma o por determinar","Otra situación","Huésped o arrendatario","Anfitrión o propietario","Profesional del alojamiento","Por determinar"],"issues":[["Cancelación de la reserva","Alojamiento no conforme","Desalojo o seguridad","Reembolso o depósito","Fraude relacionado con alojamiento","Arrendamiento o contrato"],["Suspensión de la cuenta o del anuncio","Retención de pagos","Daños o conflicto con un huésped","RNT, POT o copropiedad","Sanción o requerimiento"],["Gestión de varios alojamientos","Cumplimiento normativo","Conflicto con una plataforma","Prevención y evaluación de riesgos"],["Solicitud de orientación"]]},"en":{"labels":["Applicant profile","Accommodation platform","Specific situation","Select an option","Other platform","No platform or to be determined","Other situation","Guest or tenant","Host or property owner","Accommodation professional","To be determined"],"issues":[["Booking cancellation","Accommodation not as advertised","Eviction or safety","Refund or deposit","Accommodation-related fraud","Tenancy or agreement"],["Suspension of the account or listing","Withheld payouts","Damage or dispute with a guest","RNT, zoning or building rules","Sanction or official notice"],["Managing multiple properties","Regulatory compliance","Dispute with a platform","Prevention and risk assessment"],["Request for guidance"]]},"fr":{"labels":["Profil du demandeur","Plateforme d’hébergement","Situation précise","Sélectionnez une option","Autre plateforme","Sans plateforme ou à déterminer","Autre situation","Voyageur ou locataire","Hôte ou propriétaire","Professionnel de l’hébergement","À déterminer"],"issues":[["Annulation de la réservation","Hébergement non conforme","Expulsion ou sécurité","Remboursement ou dépôt de garantie","Fraude liée à l’hébergement","Bail ou contrat"],["Suspension du compte ou de l’annonce","Retenue de paiements","Dommages ou litige avec un voyageur","RNT, POT ou copropriété","Sanction ou mise en demeure"],["Gestion de plusieurs logements","Conformité réglementaire","Litige avec une plateforme","Prévention et évaluation des risques"],["Demande d’orientation"]]},"pt":{"labels":["Perfil do solicitante","Plataforma de hospedagem","Situação específica","Selecione uma opção","Outra plataforma","Sem plataforma ou a definir","Outra situação","Hóspede ou locatário","Anfitrião ou proprietário","Profissional de hospedagem","A definir"],"issues":[["Cancelamento da reserva","Hospedagem em desconformidade","Despejo ou segurança","Reembolso ou caução","Fraude relacionada à hospedagem","Locação ou contrato"],["Suspensão da conta ou do anúncio","Retenção de pagamentos","Danos ou conflito com um hóspede","RNT, POT ou condomínio","Sanção ou notificação"],["Gestão de vários imóveis","Conformidade regulatória","Conflito com uma plataforma","Prevenção e avaliação de riscos"],["Solicitação de orientação"]]}};
  const h = housing[lang] || housing.es;
  const [profileLabel, platformLabel, issueLabel, choose, otherPlatform, noPlatform, otherIssue, ...profiles] = h.labels;
  const scopeCopy={"es":"IHA se especializa en vivienda y alojamiento digital. También recibimos casos sobre otras plataformas digitales, como redes sociales, compras, transporte, viajes o pagos: contáctenos por WhatsApp y un asesor le atenderá.","en":"IHA specialises in digital housing and accommodation. We also receive cases concerning other digital platforms, such as social media, shopping, transport, travel or payments: contact us on WhatsApp and an adviser will assist you.","fr":"IHA est spécialisée dans le logement et l’hébergement numériques. Nous recevons également des dossiers relatifs à d’autres plateformes numériques, comme les réseaux sociaux, les achats, les transports, les voyages ou les paiements : contactez-nous par WhatsApp et un conseiller vous répondra.","pt":"A IHA é especializada em moradia e hospedagem digital. Também recebemos casos sobre outras plataformas digitais, como redes sociais, compras, transporte, viagens ou pagamentos: entre em contato pelo WhatsApp e um consultor o atenderá."};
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
