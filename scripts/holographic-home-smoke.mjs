import assert from "node:assert/strict";
import {chromium} from "playwright";

const origin = process.env.IHA_PREVIEW_ORIGIN || "http://127.0.0.1:8765";
const languages = [
  ["es", "Inteligencia jurídica de la vivienda", "servicios-y-precios"],
  ["en", "Legal intelligence for housing", "services-and-prices"],
  ["fr", "L’intelligence juridique du logement", "services-et-prix"],
  ["pt", "Inteligência jurídica da moradia", "servicos-e-precos"]
];
const browser = await chromium.launch();
try {
  for (const width of [390, 1440]) {
    for (const [lang, title, catalog] of languages) {
      const page = await browser.newPage({viewport:{width, height:900}, reducedMotion:"reduce"});
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      const home = origin + "/?lang=" + lang;
      await page.goto(home);
      await page.getByRole("heading", {name:title, exact:true}).waitFor();
      await page.locator("body.iha-nav-ready").waitFor();
      const sound = page.locator(".iha-sound-switch");
      await sound.waitFor({state:"attached"});
      await sound.click();
      assert.equal(await sound.getAttribute("aria-pressed"), "false");
      if (width === 1440) {
        await page.emulateMedia({reducedMotion:"no-preference"});
        // The browser paints the reveal without removing content from the DOM.
        await page.locator(".holo-center h1").scrollIntoViewIfNeeded();
        await page.waitForFunction(() => CSS.highlights.get("iha-typing-pending")?.size > 0);
        assert.equal(await page.locator(".holo-center h1").textContent(),title);
        const glass = page.locator(".holo-evidence");
        await glass.hover();
        await page.waitForFunction(() => document.querySelector(".holo-evidence.iha-optical-hover"));
        await page.mouse.move(...await glass.evaluate(el => {
          const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];
        }));
        await page.locator(".iha-cursor-glint").waitFor({state:"visible"});
        await page.mouse.down();
        await page.locator(".iha-contact-ring").waitFor({state:"attached"});
        await page.mouse.move(1,1);
        await page.mouse.up();
        await page.emulateMedia({reducedMotion:"reduce"});
        await page.waitForFunction(() => !CSS.highlights.has("iha-typing-pending"));
      }
      const panels = page.locator(".holo-window");
      assert.equal(await panels.count(), 5);
      for (const link of await panels.all()) {
        const href = await link.getAttribute("href");
        if (href.startsWith("#")) assert.equal(await page.locator(href).count(), 1);
        else assert.ok((await page.request.get(origin + href)).ok(), href);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      if (width === 1440) {
        const solutions = page.locator(".holo-nav-solutions");
        await solutions.click();
        await page.locator(".iha-nav-organised .iha-nav-menu summary").first().click();
        await page.locator(".iha-nav-organised details[open] a.iha-nav-item").first().waitFor();
        await page.keyboard.press("Escape");
        assert.equal(await solutions.getAttribute("aria-expanded"), "false");
        await page.locator('.holo-utilities a[href="#os-situation"]').click();
        assert.ok(await page.locator("#os-situation").evaluate(e => e === document.activeElement));
      } else {
        const menu = page.locator(".iha-nav-mobile-button");
        await menu.click();
        await page.locator(".iha-mobile-langs").waitFor();
        assert.equal(await page.locator(".iha-mobile-langs a").count(), 4);
        await menu.click();
      }
      await page.locator(".holo-explore").click();
      assert.ok(await page.locator(".home-option input").first().evaluate(e => e === document.activeElement));
      for (const [role, suffix] of [["guest","#alojamiento"], ["host","#anfitrion"], ["professional","/" + lang + "/" + catalog + "/#professionals"]]) {
        await page.locator('.home-option:has(input[value="' + role + '"])').click();
        await page.locator(".home-picker button[type=submit]").click();
        await page.waitForURL(url => url.href.endsWith(suffix));
        if (role === "professional") await page.locator("#price-1").waitFor();
        else await page.locator(".holo-scene").waitFor({state:"detached"});
        await page.goto(home);
        await page.locator(".holo-scene").waitFor();
      }
      await page.goto(origin + "/" + lang + "/" + catalog + "/");
      await page.locator("body.iha-nav-ready").waitFor();
      assert.equal(await page.locator(".iha-sound-switch").getAttribute("aria-pressed"), "false");
      await page.locator(".iha-sound-switch").click();
      assert.equal(await page.locator(".iha-sound-switch").getAttribute("aria-pressed"), "true");
      assert.ok(await page.evaluate(() => getComputedStyle(document.body).backgroundImage.includes("housing-observatory")));
      const translations = await page.locator(".iha-mobile-langs a").evaluateAll(links => links.map(link => link.href));
      assert.equal(translations.length, 4);
      assert.ok(translations.every(href => new URL(href).origin === origin), "Language switch stays on the preview host");
      assert.deepEqual(errors, []);
      console.log(lang, width, "passed");
      await page.close();
    }
  }
} finally {
  await browser.close();
}
