// Índice de búsqueda de la guía: lee las fichas que enlaza /es/, /en/, /fr/ y /pt/ y escribe iha-guia-<lengua>.js.
//   node scripts/indice-guia.mjs            → vuelve a escribir los cuatro índices (hágalo después de cambiar una ficha)
//   node scripts/indice-guia.mjs --revisar  → solo comprueba que estén al día (lo usa la revisión automática)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { Script } from "node:vm";

const leer = (ruta) => readFileSync(ruta, "utf8");
const caja = { window: {} };
new Script(leer("iha-buscar.js")).runInNewContext(caja);
const { raices } = caja.window.IHA_BUSCAR;
const sinEtiquetas = (html) =>
  html
    .replace(/<(script|style|nav)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
const revisar = process.argv.includes("--revisar");
let fallos = 0;

for (const lengua of ["es", "en", "fr", "pt"]) {
  const portada = leer(`${lengua}/index.html`);
  const principal = portada.slice(portada.indexOf("<main"), portada.indexOf("</main>"));
  const filas = [];
  const vistas = new Set();
  for (const id of ["huespedes", "anfitriones", "housing-rentals", "plataformas", "herramientas", "servicios"]) {
    const seccion = principal.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))?.[0];
    if (!seccion) throw new Error(`${lengua}: falta la sección ${id}`);
    const grupo = sinEtiquetas(seccion.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)[1]);
    // Los enlaces de las listas y, en servicios, también los del párrafo (precios y plan).
    const enlaces = [...seccion.matchAll(/<li><a href="([^"]+)">([\s\S]*?)<\/a>(?:<p>([\s\S]*?)<\/p>)?<\/li>/g)];
    if (id === "servicios") enlaces.unshift(...seccion.slice(0, seccion.indexOf("<ul")).matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g));
    for (const [, destino, titulo, descripcion] of enlaces) {
      if (vistas.has(destino)) continue;
      vistas.add(destino);
      let resumen = descripcion ? sinEtiquetas(descripcion) : "";
      let cuerpo = "";
      const archivo = `${lengua}/${destino}index.html`;
      if (/^[a-z]/.test(destino)) {
        if (!existsSync(archivo)) throw new Error(`${lengua}: no existe ${archivo}`);
        const ficha = leer(archivo);
        const texto = ficha.slice(ficha.indexOf("<main"), ficha.indexOf("</main>")).replace(/<section class="rel">[\s\S]*?<\/section>/, " ");
        // La descripción de la ficha dice qué contiene; la entradilla es la misma en casi todas.
        resumen ||= sinEtiquetas(ficha.match(/<meta name="description" content="([^"]*)"/)?.[1] || texto.match(/<p class="lead">([\s\S]*?)<\/p>/)?.[1] || "");
        cuerpo = sinEtiquetas(texto) + " " + sinEtiquetas(ficha.match(/<title>([\s\S]*?)<\/title>/)[1]) + " " + destino.replace(/[-/]/g, " ");
      }
      const nombre = sinEtiquetas(titulo);
      const enTitulo = raices(nombre + " " + destino.replace(/[-/]/g, " "));
      const enTexto = raices(resumen + " " + cuerpo).filter((r) => !enTitulo.includes(r));
      filas.push([destino, nombre, resumen, grupo, enTitulo.join(" "), enTexto.join(" ")]);
    }
  }
  const salida =
    "/* Generado por scripts/indice-guia.mjs a partir de las fichas: no se edita a mano. [dirección, título, resumen, grupo, raíces del título, raíces del texto] */\nwindow.IHA_GUIA = [\n" +
    filas.map((f) => JSON.stringify(f)).join(",\n") +
    "\n];\n";
  const nombre = `iha-guia-${lengua}.js`;
  if (revisar) {
    if (!existsSync(nombre) || leer(nombre) !== salida) {
      fallos++;
      console.error(`${nombre} no está al día: ejecute «node scripts/indice-guia.mjs».`);
    }
  } else writeFileSync(nombre, salida);
  console.log(`${lengua}: ${filas.length} fichas, ${(salida.length / 1024).toFixed(1)} KB`);
}
process.exit(fallos ? 1 : 0);
