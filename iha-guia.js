/* Buscador de la guía (/es/, /en/, /fr/, /pt/). Usa iha-buscar.js y el índice iha-guia-<lengua>.js.
   El índice (unos 16 KB comprimidos) se pide la primera vez que alguien entra en el campo de búsqueda.
   Sin este archivo la página sigue completa: las listas de fichas están escritas en el documento. */
(() => {
  "use strict";
  const lengua = (document.documentElement.lang || "es").slice(0, 2);
  const forma = document.getElementById("guia-form");
  const campo = document.getElementById("guia-q");
  const estado = document.getElementById("guia-estado");
  const salida = document.getElementById("guia-resultados");
  const motor = window.IHA_BUSCAR;
  if (!forma || !campo || !estado || !salida || !motor) return;
  const T = {
    es: { una: "1 ficha", varias: "{n} fichas", nada: "No se han encontrado fichas para esos términos.", ayuda: "Exponga su caso: una abogada le responderá en 2 días hábiles, sin costo.", caso: "Preparar mi caso", opciones: "Consultar mis opciones", asesor: "Otro asunto: contactar a un asesor" },
    en: { una: "1 guide", varias: "{n} guides", nada: "No guides were found for those terms.", ayuda: "Set out your case: a lawyer will reply within 2 business days, free of charge.", caso: "Prepare my case", opciones: "View my options", asesor: "Another matter: contact an adviser" },
    fr: { una: "1 fiche", varias: "{n} fiches", nada: "Aucune fiche ne correspond à ces termes.", ayuda: "Exposez votre cas : une avocate vous répondra sous 2 jours ouvrables, sans frais.", caso: "Préparer mon dossier", opciones: "Consulter mes options", asesor: "Autre sujet : contacter un conseiller" },
    pt: { una: "1 ficha", varias: "{n} fichas", nada: "Nenhuma ficha corresponde a esses termos.", ayuda: "Exponha seu caso: uma advogada responderá em 2 dias úteis, sem custo.", caso: "Preparar meu caso", opciones: "Consultar minhas opções", asesor: "Outro assunto: contatar um consultor" },
  }[lengua];
  const asesor = document.querySelector("#other-platforms a")?.getAttribute("href");
  const preparar = document.querySelector('#herramientas a[href*="prepar"]')?.getAttribute("href") || "#herramientas";
  let indice = null;
  let pedido = null;
  const cargar = () =>
    (pedido ||= new Promise((listo, fallo) => {
      const s = document.createElement("script");
      s.src = "/iha-guia-" + lengua + ".js";
      s.onload = () => {
        indice = window.IHA_GUIA.map(([destino, titulo, resumen, grupo, a, b]) => ({ destino, titulo, resumen, grupo, a: new Set(a.split(" ")), b: new Set(b.split(" ")) }));
        listo();
      };
      s.onerror = () => {
        pedido = null;
        fallo();
      };
      document.head.append(s);
    }));
  const crear = (etiqueta, clase, texto) => {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  };
  const enlace = (clase, destino, texto) => {
    const e = crear("a", clase, texto);
    e.href = destino;
    return e;
  };
  function buscar(texto) {
    const grupos = motor.pregunta(texto, lengua);
    if (!grupos.length) return null;
    const filas = indice
      .map((f) => [motor.puntuar(grupos, f.a, f.b), f])
      .filter((x) => x[0] >= Math.min(3, grupos.length))
      .sort((x, y) => y[0] - x[0]);
    return filas.filter((x) => x[0] >= filas[0][0] * 0.5).slice(0, 6).map((x) => x[1]);
  }
  let espera = 0;
  let avisado = false;
  async function mostrar() {
    if (!indice) {
      try {
        await cargar();
      } catch {
        return;
      }
    }
    const texto = campo.value.trim();
    const hallados = texto.length >= 3 ? buscar(texto) : null;
    salida.replaceChildren();
    salida.hidden = !hallados;
    if (!hallados) {
      estado.textContent = "";
      return;
    }
    if (hallados.length) {
      estado.textContent = hallados.length === 1 ? T.una : T.varias.replace("{n}", String(hallados.length));
      const lista = crear("ul");
      hallados.forEach((f) => {
        const li = crear("li");
        const a = enlace("", f.destino);
        a.append(crear("b", "", f.titulo), crear("span", "", f.resumen), crear("small", "", f.grupo));
        li.append(a);
        lista.append(li);
      });
      salida.append(lista);
    } else {
      estado.textContent = T.nada;
      const caja = crear("div", "iha-buscador-nada");
      const botones = crear("p", "iha-buscador-botones");
      botones.append(enlace("go", preparar, T.caso), enlace("go", "/?lang=" + lengua + "#consumidor", T.opciones));
      caja.append(crear("p", "", T.ayuda), botones);
      if (asesor) {
        const otro = crear("p", "iha-buscador-otro");
        otro.append(enlace("", asesor, T.asesor));
        caja.append(otro);
      }
      salida.append(caja);
      // Solo se cuenta que no hubo resultado; nunca lo que la persona escribió (política de datos).
      if (!avisado && texto.length >= 5) {
        avisado = true;
        try {
          window.goatcounter?.count?.({ path: "guia-sin-resultado", title: "guia-sin-resultado", event: true });
        } catch {}
      }
    }
  }
  campo.addEventListener("focus", () => cargar().catch(() => {}));
  campo.addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(mostrar, 160);
  });
  forma.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    clearTimeout(espera);
    await mostrar();
    salida.querySelector("a")?.focus();
  });
  // La portada puede traer la búsqueda en la parte de la dirección que no se envía al servidor: /es/#buscar=…
  const desdeDireccion = () => {
    const m = location.hash.match(/^#buscar=(.{1,240})$/);
    if (!m) return;
    try {
      campo.value = decodeURIComponent(m[1]).slice(0, 160);
    } catch {
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    mostrar();
    campo.focus();
  };
  desdeDireccion();
  window.addEventListener("hashchange", desdeDireccion);
})();
