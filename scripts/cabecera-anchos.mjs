// La cabecera cabe en todos los anchos y en las cuatro lenguas: ningún botón se sale de la pantalla ni pisa a otro.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.IHA_BASE || "http://127.0.0.1:8765";
const PAGINAS = [
  "index.html?lang=es", "index.html?lang=en", "index.html?lang=fr", "index.html?lang=pt",
  "es/servicios-y-precios/", "en/services-and-prices/", "fr/services-et-prix/", "pt/servicos-e-precos/",
];
const navegador = await chromium.launch({ headless: true });
const fallos = [];
try {
  const p = await (await navegador.newContext({ reducedMotion: "reduce" })).newPage();
  for (const pagina of PAGINAS) {
    await p.setViewportSize({ width: 1360, height: 800 });
    await p.goto(`${base}/${pagina}`);
    await p.locator("header .iha-nav-start").first().waitFor({ state: "attached" });
    for (let ancho = 320; ancho <= 1400; ancho += 20) {
      await p.setViewportSize({ width: ancho, height: 800 });
      await p.waitForTimeout(30);
      const mal = await p.evaluate(() => {
        const pantalla = document.documentElement.clientWidth;
        const nombre = (e) => (e.innerText || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 30);
        const caja = (e) => e.getBoundingClientRect();
        const botones = [...document.querySelector("header").querySelectorAll("a,button,summary")].filter((e) => {
          const c = caja(e);
          const plegado = e.closest("details:not([open])");
          return c.width > 0 && c.height > 0 && c.top < 120 && getComputedStyle(e).visibility !== "hidden" && (!plegado || e.matches("summary"));
        });
        const avisos = botones.filter((e) => caja(e).right > pantalla + 0.5 || caja(e).left < -0.5).map((e) => `«${nombre(e)}» se sale`);
        botones.forEach((a, i) =>
          botones.slice(i + 1).forEach((b) => {
            if (a.contains(b) || b.contains(a)) return;
            const x = caja(a), y = caja(b);
            if (x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1) avisos.push(`«${nombre(a)}» pisa «${nombre(b)}»`);
          }),
        );
        return avisos;
      });
      if (mal.length) fallos.push(`${pagina} a ${ancho} px: ${mal.join("; ")}`);
    }
  }
} finally {
  await navegador.close();
}
assert.deepEqual(fallos, []);
console.log(`Cabecera: ${PAGINAS.length} páginas, de 320 a 1400 px.`);
