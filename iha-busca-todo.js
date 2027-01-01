/* Buscador de todo el sitio: fichas de la guía, herramientas y servicios, desde cualquier página (botón de la cabecera o Ctrl+K).
   Lo carga iha-navigation.js la primera vez que alguien lo abre. Usa iha-buscar.js y el índice iha-guia-<lengua>.js.
   Todo ocurre en el navegador: lo que la persona escribe no se envía ni se guarda. */
window.IHA_BUSCA_TODO = (() => {
  "use strict";
  const T = {
    es: {
      titulo: "Buscar en IHA", pista: "Describa su consulta: «no me devuelven el depósito»", cerrar: "Cerrar", frecuentes: "Accesos frecuentes", nada: "No se han encontrado fichas para esos términos.", contar: "Exponer mi caso a una abogada",
      ayuda: "Flechas para moverse, Intro para abrir",
      atajos: [
        ["#plazos", "Cálculo de plazos legales", "Vencimientos para reclamar, con los festivos de Colombia", "plazo plazos fecha vence calendario reclamar demanda dias"],
        ["#simulador-2027", "Simulación tributaria de 2027", "INCAT del 16 %, IVA, renta y FONTUR según sus datos", "impuesto incat iva renta fontur tarifa 2027 precio noche anfitrion dian"],
        ["#semaforo-legal", "Autoevaluación de cumplimiento", "Seis preguntas sobre los requisitos del alojamiento por días", "semaforo autoevaluacion cumplimiento regla rnt pot vivienda turistica anfitrion permitido"],
        ["#carta-de-reclamo", "Carta de reclamación", "Seleccione su situación, complete los datos y obtenga el texto", "carta reclamo queja pqr modelo escribir"],
        ["/orientador/", "Normativa por municipio", "Requisitos de cada municipio y autoridades competentes", "zona reglas orientador municipio medellin envigado sabaneta bogota cartagena mapa"],
        ["#express", "Atención prioritaria", "Para cancelaciones y situaciones urgentes", "urgente urgencia hoy cancelacion via express rapido"],
        ["/es/servicios-y-precios/", "Servicios y honorarios", "Honorarios publicados, IVA incluido", "precio precios honorarios tarifa servicio abogada cuanto cuesta"],
        ["/es/prepare-su-caso/", "Remitir mi caso", "Respuesta de una abogada en 2 días hábiles", "caso enviar contacto hablar abogada whatsapp correo"],
      ],
    },
    en: {
      titulo: "Search IHA", pista: "Describe your enquiry: “my deposit was not returned”", cerrar: "Close", frecuentes: "Frequent links", nada: "No guides were found for those terms.", contar: "Set out my case to a lawyer",
      ayuda: "Arrow keys to move, Enter to open",
      atajos: [
        ["#plazos", "Calculation of legal deadlines", "Deadlines for claiming, with Colombian public holidays", "deadline deadlines date expire calendar claim days"],
        ["#simulador-2027", "2027 tax simulation", "16% INCAT, VAT, income tax and FONTUR based on your figures", "tax incat vat income fontur rate 2027 price night host dian"],
        ["#semaforo-legal", "Compliance self-assessment", "Six questions on the requirements for short-term accommodation", "traffic light compliance self-assessment rnt pot host allowed property"],
        ["#carta-de-reclamo", "Letter of claim", "Select your situation, complete the details and obtain the text", "letter complaint claim template write"],
        ["/orientador/?lang=en", "Rules by municipality", "Requirements of each municipality and competent authorities", "area zone municipality medellin bogota cartagena map"],
        ["#express", "Priority assistance", "For cancellations and urgent situations", "urgent emergency today cancellation express"],
        ["/en/services-and-prices/", "Services and fees", "Published fees, VAT included", "price prices fees cost service lawyer how much"],
        ["/en/prepare-your-case/", "Submit my case", "Reply from a lawyer within 2 business days", "case send contact talk lawyer whatsapp email"],
      ],
    },
    fr: {
      titulo: "Rechercher dans IHA", pista: "Décrivez votre demande : « dépôt de garantie non restitué »", cerrar: "Fermer", frecuentes: "Accès fréquents", nada: "Aucune fiche ne correspond à ces termes.", contar: "Exposer mon cas à une avocate",
      ayuda: "Flèches pour se déplacer, Entrée pour ouvrir",
      atajos: [
        ["#plazos", "Calcul des délais légaux", "Échéances pour réclamer, avec les jours fériés de Colombie", "delai delais date expire calendrier reclamer jours"],
        ["#simulador-2027", "Simulation fiscale 2027", "INCAT de 16 %, TVA, impôt sur le revenu et FONTUR selon vos données", "impot incat tva revenu fontur tarif 2027 prix nuit hote dian"],
        ["#semaforo-legal", "Auto-évaluation de conformité", "Six questions sur les exigences de l’hébergement à la journée", "feu autoevaluation conformite regle rnt pot hote autorise logement"],
        ["#carta-de-reclamo", "Lettre de réclamation", "Sélectionnez votre situation, complétez les données et obtenez le texte", "lettre reclamation modele ecrire plainte"],
        ["/orientador/?lang=fr", "Réglementation par municipalité", "Exigences de chaque municipalité et autorités compétentes", "zone commune municipalité medellin bogota cartagena carte"],
        ["#express", "Assistance prioritaire", "Pour les annulations et les situations urgentes", "urgent urgence aujourd annulation express"],
        ["/fr/services-et-prix/", "Services et honoraires", "Honoraires publiés, TVA comprise", "prix tarif honoraires cout service avocate combien"],
        ["/fr/preparez-votre-dossier/", "Transmettre mon dossier", "Réponse d’une avocate sous 2 jours ouvrables", "dossier envoyer contact parler avocate whatsapp courriel"],
      ],
    },
    pt: {
      titulo: "Buscar na IHA", pista: "Descreva sua consulta: «não devolveram a caução»", cerrar: "Fechar", frecuentes: "Acessos frequentes", nada: "Nenhuma ficha corresponde a esses termos.", contar: "Expor meu caso a uma advogada",
      ayuda: "Setas para mover, Enter para abrir",
      atajos: [
        ["#plazos", "Cálculo de prazos legais", "Vencimentos para reclamar, com os feriados da Colômbia", "prazo prazos data vence calendario reclamar dias"],
        ["#simulador-2027", "Simulação tributária de 2027", "INCAT de 16 %, IVA, renda e FONTUR conforme seus dados", "imposto incat iva renda fontur tarifa 2027 preco noite anfitriao dian"],
        ["#semaforo-legal", "Autoavaliação de conformidade", "Seis perguntas sobre os requisitos da hospedagem por dias", "semaforo autoavaliacao conformidade regra rnt pot anfitriao permitido imovel"],
        ["#carta-de-reclamo", "Carta de reclamação", "Selecione sua situação, preencha os dados e obtenha o texto", "carta reclamacao queixa modelo escrever"],
        ["/orientador/?lang=pt", "Normas por município", "Requisitos de cada município e autoridades competentes", "zona municipio medellin bogota cartagena mapa"],
        ["#express", "Atendimento prioritário", "Para cancelamentos e situações urgentes", "urgente urgencia hoje cancelamento expressa"],
        ["/pt/servicos-e-precos/", "Serviços e honorários", "Honorários publicados, IVA incluído", "preco precos honorarios servico advogada quanto custa"],
        ["/pt/prepare-o-seu-caso/", "Enviar meu caso", "Resposta de uma advogada em 2 dias úteis", "caso enviar contato falar advogada whatsapp email"],
      ],
    },
  };
  const crear = (etiqueta, clase, texto) => {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  };
  const guion = (ruta) =>
    new Promise((listo, fallo) => {
      const s = document.createElement("script");
      s.src = ruta;
      s.onload = listo;
      s.onerror = fallo;
      document.head.append(s);
    });
  const indices = {};
  async function indice(lengua) {
    if (!window.IHA_BUSCAR) await guion("/iha-buscar.js");
    if (!indices[lengua]) {
      await guion("/iha-guia-" + lengua + ".js");
      indices[lengua] = window.IHA_GUIA.map(([destino, titulo, resumen, grupo, a, b]) => ({
        destino: /^[a-z]/.test(destino) ? "/" + lengua + "/" + destino : destino.startsWith("../") ? "/" + destino.slice(3) : destino,
        titulo, resumen, grupo, a: new Set(a.split(" ")), b: new Set(b.split(" ")),
      }));
    }
    return indices[lengua];
  }
  let caja, campo, lista, estado, lengua, elegido = -1;
  const filas = () => [...lista.querySelectorAll("a")];
  const marcar = (n) => {
    const todas = filas();
    elegido = todas.length ? (n + todas.length) % todas.length : -1;
    todas.forEach((a, i) => a.classList.toggle("on", i === elegido));
    if (elegido >= 0) {
      todas[elegido].scrollIntoView({ block: "nearest" });
      campo.setAttribute("aria-activedescendant", todas[elegido].id);
    } else campo.removeAttribute("aria-activedescendant");
  };
  const ruta = (destino) => (destino.startsWith("#") ? "/?lang=" + lengua + destino : destino);
  function pintar(entradas, titulo) {
    lista.replaceChildren();
    estado.textContent = titulo;
    entradas.forEach(([destino, nombre, texto, grupo], i) => {
      const a = crear("a");
      a.href = ruta(destino);
      a.id = "bt-" + i;
      a.setAttribute("role", "option");
      a.append(crear("strong", "", nombre), crear("span", "", texto));
      if (grupo) a.append(crear("small", "", grupo));
      a.addEventListener("click", () => caja.close());
      a.addEventListener("pointermove", () => elegido !== i && marcar(i));
      lista.append(a);
    });
    marcar(entradas.length ? 0 : -1);
  }
  let turno = 0;
  async function buscar() {
    const t = T[lengua], texto = campo.value.trim(), mio = ++turno;
    if (texto.length < 3) return pintar(t.atajos.map(([d, n, r]) => [d, n, r]), t.frecuentes);
    let fichas = [];
    try {
      fichas = await indice(lengua);
    } catch {}
    if (mio !== turno || !window.IHA_BUSCAR) return;
    const motor = window.IHA_BUSCAR, grupos = motor.pregunta(texto, lengua);
    const puntos = (a, b) => motor.puntuar(grupos, a, b);
    const atajos = t.atajos.map(([d, n, r, claves]) => [puntos(new Set(motor.raices(n + " " + claves)), new Set()), [d, n, r]]);
    const todas = atajos.concat(fichas.map((f) => [puntos(f.a, f.b), [f.destino, f.titulo, f.resumen, f.grupo]])).filter((x) => grupos.length && x[0] >= Math.min(3, grupos.length));
    todas.sort((x, y) => y[0] - x[0]);
    const vistos = new Set(), salida = [];
    for (const [p, fila] of todas) {
      if (p < todas[0][0] * 0.5 || salida.length === 7 || vistos.has(fila[0])) continue;
      vistos.add(fila[0]);
      salida.push(fila);
    }
    if (salida.length) pintar(salida, "");
    else pintar([t.atajos[7].slice(0, 3)], t.nada);
  }
  function armar() {
    caja = crear("dialog", "bt-caja");
    const marco = crear("div", "bt-marco"), cabeza = crear("div", "bt-cabeza"), cerrar = crear("button", "bt-cerrar");
    campo = crear("input");
    Object.assign(campo, { type: "search", maxLength: 160, autocomplete: "off", spellcheck: false });
    campo.setAttribute("enterkeyhint", "go");
    campo.setAttribute("role", "combobox");
    campo.setAttribute("aria-expanded", "true");
    campo.setAttribute("aria-controls", "bt-lista");
    cerrar.type = "button";
    cerrar.addEventListener("click", () => caja.close());
    estado = crear("p", "bt-estado");
    estado.setAttribute("role", "status");
    lista = crear("div", "bt-lista");
    lista.id = "bt-lista";
    lista.setAttribute("role", "listbox");
    cabeza.append(campo, cerrar);
    marco.append(cabeza, estado, lista, crear("p", "bt-ayuda"));
    caja.append(marco);
    let espera = 0;
    campo.addEventListener("input", () => {
      clearTimeout(espera);
      espera = setTimeout(buscar, 120);
    });
    campo.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        marcar(elegido + (e.key === "ArrowDown" ? 1 : -1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const a = filas()[elegido];
        if (a) a.click();
      }
    });
    caja.addEventListener("click", (e) => e.target === caja && caja.close());
    document.body.append(caja);
  }
  function abrir(lang) {
    lengua = T[lang] ? lang : "es";
    if (!caja) armar();
    const t = T[lengua];
    caja.setAttribute("aria-label", t.titulo);
    campo.setAttribute("aria-label", t.titulo);
    campo.placeholder = t.pista;
    lista.setAttribute("aria-label", t.titulo);
    caja.querySelector(".bt-cerrar").textContent = t.cerrar;
    caja.querySelector(".bt-ayuda").textContent = t.ayuda;
    campo.value = "";
    if (!caja.open) caja.showModal();
    buscar();
    campo.focus();
  }
  return { abrir };
})();
