// Vuelve a escribir en index.html la portada en español que dibuja iha-app.js, para que la página se lea antes de que cargue la aplicación.
//   node scripts/portada-estatica.mjs            → la escribe (hágalo después de cambiar la portada)
//   node scripts/portada-estatica.mjs --revisar  → solo comprueba que esté al día
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname } from "node:path";
import { chromium } from "playwright";

const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const servidor = createServer((q, r) => {
  const ruta = new URL(q.url, "http://x").pathname;
  try {
    const cuerpo = readFileSync("." + (ruta.endsWith("/") ? ruta + "index.html" : ruta));
    r.writeHead(200, { "content-type": TIPOS[extname(ruta)] || (ruta.endsWith("/") ? "text/html" : "application/octet-stream") });
    r.end(cuerpo);
  } catch {
    r.writeHead(404).end();
  }
}).listen(0, "127.0.0.1");
await new Promise((listo) => servidor.on("listening", listo));
const navegador = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ["--no-sandbox", "--no-proxy-server"] } : {});
let salida;
try {
  const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce", locale: "es-CO", timezoneId: "America/Bogota" });
  // Fuera de enero a marzo no aparece el aviso del RNT: la página guardada vale todo el año.
  await pagina.clock.install({ time: new Date("2027-06-15T10:00:00-05:00") });
  await pagina.goto(`http://127.0.0.1:${servidor.address().port}/?lang=es`);
  await pagina.locator(".pn-fichas button").first().waitFor();
  const rutas = JSON.parse(readFileSync("iha-routes.js", "utf8").match(/var M=(\{[^\n]+\});/)[1]).caso.es;
  salida = await pagina.evaluate((caso) => {
    const casa = document.getElementById("app").cloneNode(true);
    casa.querySelectorAll(".pn-punto").forEach((x) => x.removeAttribute("style"));
    casa.querySelector(".pn-linea").replaceChildren();
    casa.querySelector("#pn-dia").removeAttribute("value");
    casa.querySelector("#pn-dia").removeAttribute("max");
    casa.querySelector("#pn-noche").removeAttribute("style");
    casa.querySelector(".pn-lienzo").removeAttribute("width");
    casa.querySelector(".pn-lienzo").removeAttribute("height");
    // Antes de que cargue la aplicación, cada problema es un enlace a su ficha.
    const ids = ["a-cancelacion", "a-cobros", "a-anuncio", "h-huesped", "h-ph", "h-pot", "h-impuestos"];
    casa.querySelectorAll(".pn-fichas button").forEach((b, i) => {
      const a = document.createElement("a");
      a.href = caso[ids[i]];
      a.textContent = b.textContent;
      b.replaceWith(a);
    });
    return casa.innerHTML;
  }, rutas);
} finally {
  await navegador.close();
  servidor.close();
}
const pagina = readFileSync("index.html", "utf8");
const nueva = pagina.replace(/(<main id="app">)[\s\S]*?(<\/main>)/, (_, a, b) => a + salida + b);
if (process.argv.includes("--revisar")) {
  if (nueva !== pagina) {
    console.error("La portada escrita en index.html no está al día: ejecute «node scripts/portada-estatica.mjs».");
    process.exit(1);
  }
} else writeFileSync("index.html", nueva);
console.log("Portada en español:", (salida.length / 1024).toFixed(1), "KB");
