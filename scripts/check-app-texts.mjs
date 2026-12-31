// Textos de la aplicación (iha-app.js): cada texto en español tiene traducción y cada norma o fuente citada existe.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const app = readFileSync("iha-app.js", "utf8");
const cadena = '"(?:[^"\\\\]|\\\\.)*"';

// 1. Textos «es: "…"» y «es: ["…", "…"]».
const textos = new Set();
for (const m of app.matchAll(new RegExp(`\\bes:\\s*(${cadena}|\\[)`, "g"))) {
  if (m[1] !== "[") {
    textos.add(JSON.parse(m[1]));
    continue;
  }
  let i = m.index + m[0].length;
  for (let nivel = 1; nivel && i < app.length; ) {
    if (app[i] === '"') {
      const c = app.slice(i).match(new RegExp("^" + cadena))[0];
      textos.add(JSON.parse(c));
      i += c.length;
      continue;
    }
    if (app[i] === "[") nivel++;
    if (app[i] === "]") nivel--;
    i++;
  }
}
assert.ok(textos.size > 900, "Se leen los textos de la aplicación: " + textos.size);

// Nombres propios y palabras que se escriben igual; la finalidad del consentimiento se guarda siempre en español.
const IGUALES = {
  todas: ["IHA Soluciones Legales", "Medellín", "Bogotá", "Santa Marta", "Cali", "PLAN ANFITRIÓN EN REGLA", "Express", "EXPRESS", "Chat", "Avisos por WhatsApp sobre cambios en las normas de vivienda turística"],
  en: ["Cartagena", "IHA Soluciones Legales · Medellín, Colombia"],
  fr: ["Responsable"],
  pt: ["Ficha copiada.", "Resultado", "Tema", "Todos", "Documentos para reunir", "Idioma", "Consumidores", "Urgente: ", "Documentos", "Normas que seguimos", "Alertas por WhatsApp", "Consultas", "RNT vigente", "Plataforma", "Cartagena", "por finca", "Para:", "Plataformas", "Transporte", "Consumo", "Esta semana", "Enviar", "Menos de 100 USD"],
};
for (const lengua of ["en", "fr", "pt"]) {
  const caja = { window: {} };
  new Script(readFileSync(`tr-${lengua}.js`, "utf8")).runInNewContext(caja);
  const dic = caja.window.IHA_LEGAL_TR[lengua];
  const sinTraducir = [...textos].filter((t) => /[a-záéíóúñ]{3}/i.test(t) && !(t in dic) && !IGUALES.todas.includes(t) && !IGUALES[lengua].includes(t));
  assert.deepEqual(sinTraducir, [], `${lengua}: textos sin traducción en tr-${lengua}.js`);
}

// 2. Notas legales de la vía express: toda clave citada en «c», «p» o «pol» existe en exLaw.
const bloque = (inicio) => {
  let i = app.indexOf(inicio);
  assert.ok(i > 0, "Existe " + inicio);
  i = app.indexOf("{", i);
  let nivel = 0,
    j = i;
  do {
    if (app[j] === '"') j += app.slice(j).match(new RegExp("^" + cadena))[0].length - 1;
    else if (app[j] === "{") nivel++;
    else if (app[j] === "}") nivel--;
    j++;
  } while (nivel);
  return app.slice(i, j);
};
const claves = (texto, sangria) => [...texto.matchAll(new RegExp(`^ {${sangria}}"?([\\w-]+)"?: `, "gm"))].map((m) => m[1]);
const notas = new Set(claves(bloque("    exLaw: {"), 6));
const citadas = [bloque("    exLawMap: {"), ...[...app.matchAll(/law: (\{[^}]*\})/g)].map((m) => m[1])].flatMap((t) =>
  [...t.matchAll(/\b(?:c|p|pol): \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/"([\w-]+)"/g)].map((x) => x[1])),
);
assert.ok(citadas.length > 60, "Se leen las citas de la vía express");
assert.deepEqual([...new Set(citadas.filter((k) => !notas.has(k)))], [], "Notas legales citadas que no existen: saldría una viñeta vacía");

// 3. Fuentes: las que cita cada situación existen, y no quedan fuentes sin usar.
const fuentes = claves(bloque("  var t = {"), 4);
const usadas = new Set([...app.matchAll(/\bsrc: \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/"([\w]+)"/g)].map((x) => x[1])).filter((k) => !/^https?/.test(k)));
const resto = app.replace(bloque("  var t = {"), "");
assert.deepEqual([...usadas].filter((k) => !fuentes.includes(k) && /^[a-z]\w*$/i.test(k) && !k.includes(" ")), [], "Fuentes citadas que no existen");
assert.deepEqual(fuentes.filter((k) => !new RegExp(`"${k}"|\\bt\\.${k}\\b`).test(resto)), [], "Fuentes que ya nadie cita: bórrelas");
console.log(`Textos de la aplicación: ${textos.size} con traducción, ${notas.size} notas legales y ${fuentes.length} fuentes comprobadas.`);
