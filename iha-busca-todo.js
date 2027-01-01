/* Buscador de todo el sitio: fichas de la guía, herramientas y servicios, desde cualquier página (botón de la cabecera o Ctrl+K).
   Lo carga iha-navigation.js la primera vez que alguien lo abre. Usa iha-buscar.js y el índice iha-guia-<lengua>.js.
   Todo ocurre en el navegador: lo que la persona escribe no se envía ni se guarda. */
window.IHA_BUSCA_TODO = (() => {
  "use strict";
  const T = {
    es: {
      titulo: "Buscar en IHA", pista: "Escriba lo que le pasó: «no me devuelven el depósito»", cerrar: "Cerrar", frecuentes: "Lo más usado", nada: "No hay una ficha con esas palabras.", contar: "Contar mi caso a una abogada",
      ayuda: "Flechas para moverse, Intro para abrir",
      atajos: [
        ["#plazos", "Calcular mis plazos", "Hasta cuándo puede reclamar, con los festivos de Colombia", "plazo plazos fecha vence calendario reclamar demanda dias"],
        ["#simulador-2027", "Simulador de 2027 para anfitriones", "INCAT del 16 %, IVA, renta y FONTUR con sus números", "impuesto incat iva renta fontur tarifa 2027 precio noche anfitrion dian"],
        ["#semaforo-legal", "Semáforo de su vivienda", "Seis preguntas para saber si puede alquilar por días", "semaforo regla rnt pot vivienda turistica anfitrion permitido"],
        ["#carta-de-reclamo", "Escribir una carta de reclamo", "Elija su situación, complete los datos y copie la carta", "carta reclamo queja pqr modelo escribir"],
        ["/orientador/", "Reglas por zona", "Qué exige cada municipio y a quién acudir", "zona municipio medellin envigado sabaneta bogota cartagena mapa"],
        ["#express", "Vía express", "Para una cancelación o una urgencia de hoy", "urgente urgencia hoy cancelacion express rapido"],
        ["/es/servicios-y-precios/", "Servicios y precios", "Honorarios publicados, IVA incluido", "precio precios honorarios tarifa servicio abogada cuanto cuesta"],
        ["/es/prepare-su-caso/", "Enviar mi caso", "Una abogada responde en 2 días hábiles", "caso enviar contacto hablar abogada whatsapp correo"],
      ],
    },
    en: {
      titulo: "Search IHA", pista: "Type what happened: “they won’t return my deposit”", cerrar: "Close", frecuentes: "Most used", nada: "No guide matches those words.", contar: "Tell my case to a lawyer",
      ayuda: "Arrow keys to move, Enter to open",
      atajos: [
        ["#plazos", "Calculate my deadlines", "How long you have to claim, with Colombian public holidays", "deadline deadlines date expire calendar claim days"],
        ["#simulador-2027", "2027 simulator for hosts", "16% INCAT, VAT, income tax and FONTUR with your figures", "tax incat vat income fontur rate 2027 price night host dian"],
        ["#semaforo-legal", "Traffic light for your property", "Six questions to find out whether you can rent by the day", "traffic light compliance rnt pot host allowed property"],
        ["#carta-de-reclamo", "Write a complaint letter", "Choose your situation, fill in the details and copy the letter", "letter complaint claim template write"],
        ["/orientador/?lang=en", "Rules by area", "What each municipality requires and whom to contact", "area zone municipality medellin bogota cartagena map"],
        ["#express", "Express route", "For a cancellation or an emergency today", "urgent emergency today cancellation express"],
        ["/en/services-and-prices/", "Services and prices", "Published fees, VAT included", "price prices fees cost service lawyer how much"],
        ["/en/prepare-your-case/", "Send my case", "A lawyer replies within 2 business days", "case send contact talk lawyer whatsapp email"],
      ],
    },
    fr: {
      titulo: "Rechercher dans IHA", pista: "Écrivez ce qui s’est passé : « on ne me rend pas ma caution »", cerrar: "Fermer", frecuentes: "Les plus utilisés", nada: "Aucune fiche ne correspond à ces mots.", contar: "Exposer mon cas à une avocate",
      ayuda: "Flèches pour se déplacer, Entrée pour ouvrir",
      atajos: [
        ["#plazos", "Calculer mes délais", "Jusqu’à quand réclamer, avec les jours fériés de Colombie", "delai delais date expire calendrier reclamer jours"],
        ["#simulador-2027", "Simulateur 2027 pour les hôtes", "INCAT de 16 %, TVA, impôt sur le revenu et FONTUR avec vos chiffres", "impot incat tva revenu fontur tarif 2027 prix nuit hote dian"],
        ["#semaforo-legal", "Feu tricolore de votre logement", "Six questions pour savoir si vous pouvez louer à la journée", "feu regle rnt pot hote autorise logement"],
        ["#carta-de-reclamo", "Écrire une lettre de réclamation", "Choisissez votre situation, complétez et copiez la lettre", "lettre reclamation modele ecrire plainte"],
        ["/orientador/?lang=fr", "Règles par zone", "Ce que chaque commune exige et à qui s’adresser", "zone commune medellin bogota cartagena carte"],
        ["#express", "Voie express", "Pour une annulation ou une urgence du jour", "urgent urgence aujourd annulation express"],
        ["/fr/services-et-prix/", "Services et prix", "Honoraires publiés, TVA comprise", "prix tarif honoraires cout service avocate combien"],
        ["/fr/preparez-votre-dossier/", "Envoyer mon dossier", "Une avocate répond sous 2 jours ouvrables", "dossier envoyer contact parler avocate whatsapp courriel"],
      ],
    },
    pt: {
      titulo: "Buscar na IHA", pista: "Escreva o que aconteceu: «não devolvem minha caução»", cerrar: "Fechar", frecuentes: "Mais usados", nada: "Nenhuma ficha corresponde a essas palavras.", contar: "Contar meu caso a uma advogada",
      ayuda: "Setas para mover, Enter para abrir",
      atajos: [
        ["#plazos", "Calcular meus prazos", "Até quando reclamar, com os feriados da Colômbia", "prazo prazos data vence calendario reclamar dias"],
        ["#simulador-2027", "Simulador de 2027 para anfitriões", "INCAT de 16 %, IVA, renda e FONTUR com seus números", "imposto incat iva renda fontur tarifa 2027 preco noite anfitriao dian"],
        ["#semaforo-legal", "Semáforo do seu imóvel", "Seis perguntas para saber se pode alugar por dia", "semaforo regra rnt pot anfitriao permitido imovel"],
        ["#carta-de-reclamo", "Escrever uma carta de reclamação", "Escolha sua situação, preencha os dados e copie a carta", "carta reclamacao queixa modelo escrever"],
        ["/orientador/?lang=pt", "Regras por zona", "O que cada município exige e a quem recorrer", "zona municipio medellin bogota cartagena mapa"],
        ["#express", "Via expressa", "Para um cancelamento ou uma urgência de hoje", "urgente urgencia hoje cancelamento expressa"],
        ["/pt/servicos-e-precos/", "Serviços e preços", "Honorários publicados, IVA incluído", "preco precos honorarios servico advogada quanto custa"],
        ["/pt/prepare-o-seu-caso/", "Enviar meu caso", "Uma advogada responde em 2 dias úteis", "caso enviar contato falar advogada whatsapp email"],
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
