// Recorre los cuestionarios hasta la ficha de resultado y las demás vistas de la aplicación.
// Comprueba que el texto se lee (contraste), que no hay viñetas vacías, que nada se sale de la pantalla y que el mensaje para IHA está completo.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.IHA_BASE || "http://127.0.0.1:8765";
const navegador = await chromium.launch({ headless: true });
// Los 23 temas de vivienda y alojamiento salen del mapa de fichas; los demás llevan a un asesor.
const mapa = JSON.parse(readFileSync("iha-routes.js", "utf8").match(/var M=(.+);/)[1]).caso.es;
const casos = Object.keys(mapa).filter((id) => !mapa[id].includes("otras-plataformas"));
assert.equal(casos.length, 23, "temas de vivienda y alojamiento");
const cuestionarios = JSON.parse(readFileSync("cuestionarios-v1.json", "utf8"));
const muestra = ["a-cancelacion", "a-cobros", "h-pot", "h-ph", "p-cuenta", "r-desalojo"];
const vistas = ["", "consumidor", "alojamiento", "anfitrion", "plataforma", "express", "express-a-cancelacion", "express-h-huesped", "novedades", "como-trabajamos", "anfitrion-en-regla", "semaforo-legal", "carta-de-reclamo", "terminos", "privacidad"];

// Se ejecuta en la página: contraste de cada texto contra el color de fondo real que tiene detrás.
const revisar = () => {
  const numeros = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const mezcla = (arriba, abajo) => {
    const a = arriba[3] ?? 1;
    return [0, 1, 2].map((i) => arriba[i] * a + abajo[i] * (1 - a));
  };
  const luz = (c) => {
    const [r, g, b] = c.slice(0, 3).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const fondo = (e) => {
    const capas = [];
    for (let n = e; n; n = n.parentElement) {
      const c = numeros(getComputedStyle(n).backgroundColor);
      if (c.length && (c[3] ?? 1) > 0) {
        capas.push(c);
        if ((c[3] ?? 1) === 1) break;
      }
    }
    return capas.reverse().reduce((abajo, c) => mezcla(c, abajo), [6, 16, 29]);
  };
  const zona = document.querySelector("#app");
  const ilegibles = new Set();
  const w = document.createTreeWalker(zona, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const e = w.currentNode.parentElement;
    if (!w.currentNode.textContent.trim() || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || e.closest("svg,option,[aria-hidden=true]")) continue;
    const s = getComputedStyle(e);
    const f = fondo(e);
    const t = mezcla(numeros(s.color), f);
    const [a, b] = [luz(t), luz(f)].sort((x, y) => y - x);
    const grande = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700);
    const razon = (a + 0.05) / (b + 0.05);
    if (razon < (grande ? 3 : 4.5)) ilegibles.add(`${razon.toFixed(2)} «${w.currentNode.textContent.trim().slice(0, 40)}»`);
  }
  const vacios = [...zona.querySelectorAll("li,p,h1,h2,h3,dt,dd,label,button,a")].filter((e) => e.checkVisibility() && !e.textContent.trim() && !e.querySelector("img,svg,input,select,textarea") && !e.getAttribute("aria-label") && !e.hasAttribute("aria-live")).map((e) => e.outerHTML.slice(0, 80));
  return { ilegibles: [...ilegibles], vacios, ancho: document.documentElement.scrollWidth - innerWidth, raros: /undefined|\[object|\{[a-z]\}/.exec(zona.innerText)?.[0] };
};
const limpia = (r, donde) => {
  assert.deepEqual(r.ilegibles, [], donde + ": texto que no se lee");
  assert.deepEqual(r.vacios, [], donde + ": elementos vacíos");
  assert.ok(r.ancho <= 1, donde + ": se sale de la pantalla " + r.ancho + " px");
  assert.equal(r.raros, undefined, donde + ": texto sin completar");
};

try {
  for (const [lengua, ancho] of [["es", 390], ["es", 1280], ["en", 1280], ["fr", 390], ["pt", 1280]]) {
    const contexto = await navegador.newContext({ viewport: { width: ancho, height: 900 }, locale: "es-CO", reducedMotion: "reduce" });
    await contexto.route(/goatcounter|supabase/, (r) => r.abort());
    const p = await contexto.newPage();
    const errores = [];
    p.on("pageerror", (e) => errores.push(e.message));
    await p.goto(`${base}/?lang=${lengua}`);
    const ir = async (ruta) => {
      await p.goto("about:blank");
      await p.goto(`${base}/?lang=${lengua}#${ruta}`);
      await p.locator("#app :is(h1,h2)").first().waitFor({ state: "visible" });
    };
    for (const v of vistas) {
      await ir(v);
      await p.evaluate(() => document.querySelectorAll("#app details").forEach((d) => (d.open = true)));
      limpia(await p.evaluate(revisar), `${lengua} ${ancho} #${v}`);
    }
    const temas = lengua === "es" ? casos : muestra;
    for (const id of temas) {
      await ir("orientar-" + id);
      // Primera respuesta de cada pregunta, hasta que aparece la ficha.
      for (let i = 0; i < 200 && !(await p.locator("#app .cta-bar").count()); i++) {
        await p.evaluate(() => [...document.querySelectorAll("#app .opt")].find((o) => o.checkVisibility())?.click());
        await p.waitForTimeout(30);
      }
      const donde = `${lengua} ${ancho} ficha ${id}`;
      await p.locator("#app .cta-bar").waitFor({ state: "attached", timeout: 4000 });
      await p.evaluate(() => document.querySelectorAll("#app details").forEach((d) => (d.open = true)));
      limpia(await p.evaluate(revisar), donde);
      const folio = (await p.locator("#app .folio").innerText()).match(/IHA-\d{6}-\w+/)?.[0];
      assert.ok(folio, donde + ": folio");
      const mensaje = new URL(await p.locator("#send a.wa").getAttribute("href")).searchParams.get("text");
      assert.ok(mensaje.includes(folio) && mensaje.split("\n• ").length >= 3, donde + ": mensaje con folio y respuestas");
      assert.ok(!/undefined|\[object|\{[a-z]\}/.test(mensaje), donde + ": mensaje sin huecos");
      // La última línea lleva las respuestas en clave para el portal: solo opciones de la lista.
      const [marca, lengua1, flujo, color, claves] = mensaje.trim().split("\n").at(-1).split("|");
      assert.deepEqual([marca, lengua1, ["red", "orange", "green"].includes(color)], ["IHA-FICHA-V1", lengua, true], donde + ": línea para el portal");
      for (const [pregunta, respuesta] of claves.split(",").map((x) => x.split("="))) {
        const opciones = cuestionarios.flujos[flujo].preguntas[pregunta]?.o;
        assert.ok(opciones === "situaciones" ? respuesta in cuestionarios.situaciones : respuesta in opciones, `${donde}: ${pregunta}=${respuesta} está en cuestionarios-v1.json`);
      }
      assert.equal(await p.locator("#send a.wa").getAttribute("aria-disabled"), "true", donde + ": nada se envía sin autorización");
    }
    assert.deepEqual(errores, [], lengua + ": errores en la página");
    console.log(`${lengua} ${ancho} px: ${vistas.length} vistas y ${temas.length} fichas correctas`);
    await contexto.close();
  }
} finally {
  await navegador.close();
}
