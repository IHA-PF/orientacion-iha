// Cuestionarios de la orientación y rótulos de los mensajes, en datos: cuestionarios-v1.json.
// El portal IHA 360 lleva una copia (lib/site-orientation.json) para leer en español los mensajes que llegan del sitio,
// sea cual sea la lengua en que escribió el visitante.
//   node scripts/cuestionarios.mjs            → vuelve a escribirlo (hágalo si cambia una pregunta, una opción o un tema)
//   node scripts/cuestionarios.mjs --revisar  → solo comprueba que esté al día
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { Script } from "node:vm";

const app = readFileSync("iha-app.js", "utf8");
const corte = app.indexOf('  var Z = document.getElementById("app");');
if (corte < 0) throw new Error("Cambió el comienzo de la parte visual de iha-app.js: ajuste el corte.");
const caja = {
  window: {},
  localStorage: { getItem: () => null, setItem: () => {} },
  navigator: { language: "es" },
  location: { hash: "", search: "" },
  URLSearchParams,
  URL,
  salida: null,
};
new Script(app.slice(0, corte).replace(/^[\s\S]*?\(\(\) => \{/, "salida = (() => {") + "\n  return { textos: a, campos: A, flujos: v, situaciones: c, colores: h };\n})();").runInNewContext(caja);
const { textos, campos, flujos, situaciones, colores } = caja.salida;

const LENGUAS = ["es", "en", "fr", "pt"];
const diccionario = Object.fromEntries(
  LENGUAS.slice(1).map((l) => {
    const d = { window: {} };
    new Script(readFileSync(`tr-${l}.js`, "utf8")).runInNewContext(d);
    return [l, d.window.IHA_LEGAL_TR[l]];
  }),
);
/** Un texto de la aplicación en las cuatro lenguas, sin repetir. */
const cuatro = (t) => LENGUAS.map((l) => (l === "es" ? t : (diccionario[l][t] ?? t)));
const rotulos = (...claves) => [...new Set(claves.flatMap((k) => cuatro(textos[k].es)))];
const deCampo = (id) => rotulos(...new Set(Object.values(campos).flatMap((c) => c.f.filter((f) => f[0] === id).map((f) => f[1]))));

// Formulario «Prepare su caso»: rótulos del documento y de iha-intake.js.
const PREPARE = { es: "prepare-su-caso", en: "prepare-your-case", fr: "preparez-votre-dossier", pt: "prepare-o-seu-caso" };
const formulario = readFileSync("iha-intake.js", "utf8");
const constante = (nombre) => {
  const m = formulario.match(new RegExp(`const ${nombre}\\s*=\\s*(\\{.*\\});?\\s*$`, "m"));
  if (!m) throw new Error("No se encuentra " + nombre + " en iha-intake.js");
  return JSON.parse(m[1]);
};
const alojamiento = constante("housing");
const relato = constante("factsLabels");
const etiqueta = (id) => [...new Set(LENGUAS.map((l) => readFileSync(`${l}/${PREPARE[l]}/index.html`, "utf8").match(new RegExp(`<label for="intake-${id}">([^<]+)</label>`))[1].replaceAll("&#39;", "'")))];
const deAlojamiento = (i) => [...new Set(LENGUAS.map((l) => alojamiento[l].labels[i]))];

const conTema = situaciones.filter((s) => s.d.length || s.p.length || s.r.length);
// Servicios que puede sugerir la ficha: los publicados, los planes de las reglas de resultado y la vía gratuita.
const reglas = app.slice(app.indexOf("  var v = {"), app.indexOf("  var h = {"));
const gratis = app.match(/var ja = \{\s*n: \{ es: ("(?:[^"\\]|\\.)*") \}/);
if (!gratis) throw new Error("No se encuentra la vía gratuita (ja) en iha-app.js.");
const servicios = [
  ...new Set([
    JSON.parse(gratis[1]),
    ...textos.offers.map((o) => o.n.es),
    ...[...reglas.matchAll(/\bn: \{ es: ("(?:[^"\\]|\\.)*") \}/g)].map((m) => JSON.parse(m[1])),
  ]),
];

const datos = {
  version: 1,
  flujos: Object.fromEntries(
    Object.entries(flujos).map(([id, f]) => [
      id,
      {
        tema: f.topic.es,
        preguntas: Object.fromEntries(
          f.qs.map((q) => {
            const opciones = typeof q.opts === "function" ? null : q.opts;
            return [q.id, { q: q.q.es, o: opciones ? Object.fromEntries(opciones.map((o) => [String(o.v), o.l.es])) : "situaciones" }];
          }),
        ),
      },
    ]),
  ),
  situaciones: Object.fromEntries(conTema.map((s) => [s.id, s.t.es])),
  colores: Object.fromEntries(["green", "orange", "red"].map((k) => [k, colores[k].es])),
  ficha: {
    folio: rotulos("folio"),
    origen: rotulos("waOrigin"),
    tema: rotulos("waProfile"),
    resultado: rotulos("waRes"),
    servicio: rotulos("waSvc"),
    adicionales: rotulos("moreMsg"),
    nombre: deCampo("name"),
    ciudad: deCampo("city"),
    barrio: deCampo("barrio"),
    contraparte: [...deCampo("co"), ...deCampo("plat")],
    cuenta: deCampo("acct"),
    inmueble: deCampo("units"),
    fecha: deCampo("date"),
    relato: deCampo("story"),
    pruebas: rotulos(...new Set(Object.values(campos).map((c) => c.evh))),
  },
  pruebas: [...new Set(Object.values(campos).map((c) => c.ev))].flatMap((k) => textos[k].es.map(cuatro)),
  servicios: servicios.map(cuatro),
  express: { que: rotulos("exMsgWhat"), fecha: rotulos("exMsgDate"), limite: rotulos("exMsgDl") },
  solicitud: {
    asunto: [...new Set(Object.values(JSON.parse(formulario.match(/const subjectLabel = (\{[^}]*\})/)[1].replace(/(\w+):\s/g, '"$1": '))))],
    motivo: etiqueta("need"),
    perfil: deAlojamiento(0),
    plataforma: deAlojamiento(1),
    situacion: deAlojamiento(2),
    relato: [...new Set([...etiqueta("facts"), ...LENGUAS.flatMap((l) => Object.values(relato[l]))])],
    resultado: etiqueta("goal"),
    fecha: etiqueta("date"),
  },
};
const salida = JSON.stringify(datos, null, 1) + "\n";
const nombre = "cuestionarios-v1.json";
if (process.argv.includes("--revisar")) {
  if (!existsSync(nombre) || readFileSync(nombre, "utf8") !== salida) {
    console.error(`${nombre} no está al día: ejecute «node scripts/cuestionarios.mjs» y copie el archivo al portal.`);
    process.exit(1);
  }
} else writeFileSync(nombre, salida);
console.log(`Cuestionarios: ${Object.values(datos.flujos).reduce((n, f) => n + Object.keys(f.preguntas).length, 0)} preguntas y ${conTema.length} situaciones.`);
