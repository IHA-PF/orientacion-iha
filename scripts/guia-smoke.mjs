// Buscador de la guía y de la portada: encuentra la ficha adecuada, ofrece salida si no hay y nunca envía lo escrito.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.IHA_BASE || "http://127.0.0.1:8765";
const BUSQUEDAS = {
  es: [["no me devuelven la fianza", "cobros-de-mas-o-deposito-no-devuelto/"], ["multa del edificio", "el-edificio-no-permite-el-alquiler-por-dias-o-me-multaron/"], ["el huésped no se va", "un-huesped-no-se-quiere-ir-o-incumple-las-reglas-puedo-llamar-a-la-polic/"], ["me bloquearon la cuenta de Airbnb", "me-suspendieron-o-bloquearon-la-cuenta/"], ["RNT vencido", "alquilo-por-dias-sin-rnt-o-con-el-rnt-vencido/"]],
  en: [["deposit not returned", "extra-charges-or-deposit-not-returned/"], ["guest won’t leave", "a-guest-won-t-leave-or-breaks-the-rules-can-i-call-the-police/"], ["taxes", "short-term-rental-taxes/"]],
  fr: [["on ne me rend pas la caution", "frais-en-trop-ou-caution-non-rendue/"], ["impôts", "impots-location-touristique/"], ["serrure changée", "mon-proprietaire-veut-me-faire-partir-a-change-la-serrure-ou-coupe-les-s/"]],
  pt: [["não devolvem a caução", "cobrancas-a-mais-ou-caucao-nao-devolvida/"], ["impostos", "impostos-moradia-turistica/"], ["trocou a fechadura", "o-locador-quer-me-tirar-trocou-a-fechadura-ou-cortou-os-servicos/"]],
};
const navegador = await chromium.launch({ headless: true });
try {
  for (const [lengua, casos] of Object.entries(BUSQUEDAS)) {
    const contexto = await navegador.newContext({ viewport: { width: lengua === "es" ? 390 : 1280, height: 900 }, reducedMotion: "reduce" });
    const p = await contexto.newPage();
    const errores = [];
    const pedidos = [];
    p.on("pageerror", (e) => errores.push(e.message));
    p.on("request", (r) => pedidos.push(r.url()));
    await p.goto(`${base}/${lengua}/`);
    await p.locator("#guia-q").waitFor({ state: "visible" });
    assert.equal(await p.evaluate(() => Boolean(window.IHA_GUIA)), false, lengua + ": el índice no se descarga hasta que alguien busca");
    for (const [texto, destino] of casos) {
      await p.locator("#guia-q").fill(texto);
      await p.locator("#guia-q").press("Enter");
      await p.locator("#guia-resultados li a").first().waitFor({ state: "visible" });
      assert.equal(await p.locator("#guia-resultados li a").first().getAttribute("href"), destino, `${lengua}: «${texto}»`);
    }
    await p.locator("#guia-q").fill("xilófono");
    await p.locator("#guia-q").press("Enter");
    await p.locator(".iha-buscador-nada").waitFor({ state: "visible" });
    assert.equal(await p.locator(".iha-buscador-nada a").count(), 3, lengua + ": sin resultado hay tres salidas");
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), lengua + ": cabe en la pantalla");
    // Los enlaces de la página existen aunque no haya JavaScript.
    assert.ok((await p.locator("main .iha-temas li a").count()) === 23, lengua + ": 23 fichas por tema");
    // La portada pasa la búsqueda a la guía por la parte de la dirección que no sale del navegador.
    await p.goto(`${base}/?lang=${lengua}`);
    await p.locator("#os-situation").fill(casos[0][0]);
    await p.locator(".ihx-form button[type=submit]").click();
    await p.locator(".os-matches a").first().waitFor({ state: "visible" });
    assert.ok((await p.locator(".os-matches li a").count()) >= 1, `${lengua}: la portada encuentra «${casos[0][0]}»`);
    await p.locator(`.os-matches a[href^="/${lengua}/#buscar="]`).click();
    await p.locator("#guia-resultados li a").first().waitFor({ state: "visible" });
    assert.equal(await p.locator("#guia-q").inputValue(), casos[0][0]);
    assert.deepEqual(pedidos.filter((u) => casos.some(([t]) => decodeURIComponent(u).includes(t))), [], lengua + ": lo escrito no sale en ninguna petición");
    assert.deepEqual(errores, [], lengua + ": errores en la página");
    console.log(`${lengua}: ${casos.length} búsquedas correctas`);
    await contexto.close();
  }
} finally {
  await navegador.close();
}
