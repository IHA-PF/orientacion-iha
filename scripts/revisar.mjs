// Revisión completa del sitio con una sola orden:
//   node scripts/revisar.mjs                  → controles del contenido y pruebas en el navegador (hace falta «playwright»)
//   node scripts/revisar.mjs --sin-navegador  → solo los controles del contenido (unos segundos, sin instalar nada)
import { spawn, spawnSync } from "node:child_process";

const CONTENIDO = [
  ["python3", "scripts/audit-public-pages.py", "enlaces, recursos y mapa del sitio"],
  ["node", "scripts/check-simple-orientation.mjs", "portada, idiomas y seguridad de los scripts"],
  ["node", "scripts/check-vivienda-positioning.mjs", "alcance: solo vivienda y alojamiento"],
  ["node", "scripts/check-app-texts.mjs", "traducciones, normas y fuentes de la aplicación"],
  ["node", "scripts/indice-guia.mjs", "índice del buscador de la guía", "--revisar"],
  ["node", "scripts/cuestionarios.mjs", "cuestionarios que lee el portal", "--revisar"],
  ["node", "scripts/iha-brand-coverage.mjs", "marca y estadísticas en todas las páginas"],
];
const NAVEGADOR = [
  ["node", "scripts/portada-estatica.mjs", "portada escrita en index.html", "--revisar"],
  ["node", "scripts/fichas-smoke.mjs", "cuestionarios, fichas de resultado y lectura"],
  ["node", "scripts/guia-smoke.mjs", "buscador de la guía y de la portada"],
  ["node", "scripts/browser-smoke.mjs", "precios y solicitud de servicio"],
  ["node", "scripts/home-first-screen.mjs", "primera pantalla de la portada"],
  ["node", "scripts/premium-smoke.mjs", "páginas de la guía y servicios"],
  ["node", "scripts/iha-service-premium-smoke.mjs", "páginas de cada servicio"],
  ["node", "scripts/platform-catalog-smoke.mjs", "catálogo"],
  ["node", "scripts/iha-brand-smoke.mjs", "marca"],
  ["node", "scripts/iha-navigation-smoke.mjs", "menú"],
  ["node", "scripts/cabecera-anchos.mjs", "cabecera en todos los anchos y lenguas"],
  ["node", "scripts/vivienda-intake-smoke.mjs", "preparación del caso"],
  ["node", "scripts/housing-express-smoke.mjs", "vía express"],
];
const soloContenido = process.argv.includes("--sin-navegador");
const fallos = [];
const pasar = ([programa, archivo, que, ...mas]) => {
  const inicio = Date.now();
  const r = spawnSync(programa, [archivo, ...mas], { encoding: "utf8", timeout: 480000 });
  const bien = r.status === 0;
  console.log(`${bien ? "bien " : "FALLA"}  ${que} (${archivo}, ${((Date.now() - inicio) / 1000).toFixed(1)} s)`);
  if (!bien) {
    fallos.push(archivo);
    console.log((r.stdout + r.stderr).trim().split("\n").slice(-25).join("\n"));
  }
};
CONTENIDO.forEach(pasar);
if (!soloContenido) {
  const responde = () => fetch("http://127.0.0.1:8765/index.html").then((r) => r.ok, () => false);
  let servidor = null;
  if (!(await responde())) {
    servidor = spawn("python3", ["-m", "http.server", "8765", "--bind", "127.0.0.1"], { stdio: "ignore" });
    for (let i = 0; i < 50 && !(await responde()); i++) await new Promise((r) => setTimeout(r, 200));
  }
  NAVEGADOR.forEach(pasar);
  servidor?.kill();
}
console.log(fallos.length ? `\n${fallos.length} control(es) con fallos: ${fallos.join(", ")}` : "\nTodo correcto.");
process.exit(fallos.length ? 1 : 0);
