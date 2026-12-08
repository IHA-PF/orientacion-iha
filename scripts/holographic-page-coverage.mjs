import assert from "node:assert/strict";
import {readdir,readFile} from "node:fs/promises";
import path from "node:path";
import {chromium} from "playwright";

async function pages(dir) {
  const urls=[];
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    if (entry.name.startsWith(".") || ["node_modules","test-artifacts"].includes(entry.name)) continue;
    const file=path.join(dir,entry.name);
    if (entry.isDirectory()) urls.push(...await pages(file));
    else if(file.endsWith(".html")){
      const html=await readFile(file,"utf8");
      if (/<body\b/i.test(html) && !/<meta\b[^>]*http-equiv=["']refresh["']/i.test(html))
        urls.push("/"+file.replace(/index\.html$/,""));
    }
  }
  return urls;
}
const urls=await pages(".");
const browser=await chromium.launch();
const failed=[];
let next=0;
try {
  await Promise.all(Array.from({length:4},async()=>{
    const page=await browser.newPage();
    await page.route(/^https:\/\//,route=>route.abort());
    while(next<urls.length) {
      const url=urls[next++];
      try {
        const response=await page.goto("http://127.0.0.1:8765"+url,{waitUntil:"domcontentloaded"});
        assert.equal(response.status(),200);
        await page.waitForFunction(()=>document.documentElement.hasAttribute("data-iha-feedback")
          && CSS.highlights.has("iha-typing-pending")
          && document.querySelector(".iha-code-stream[aria-hidden=true]")?.childElementCount===8
          && document.querySelector(".iha-sound-switch")
          && document.querySelector('link[href*="optical-input"]')?.sheet,null,{timeout:8000});
        const fonts=await page.evaluate(async()=>{
          const [body,title]=await Promise.all([
            document.fonts.load('16px "Chakra Petch"', "Proteção"),
            document.fonts.load('600 20px "Orbitron"', "Hébergement")
          ]);
          const heading=document.querySelector("h1");
          return body.length>0 && title.length>0 && getComputedStyle(document.body).fontFamily.includes("Chakra Petch")
            && (!heading || getComputedStyle(heading).fontFamily.includes("Orbitron"));
        });
        assert.ok(fonts,"Shared typefaces must load and apply");
      } catch(error) {failed.push(url+" "+error.message.split("\n")[0]);}
    }
    await page.close();
  }));
} finally {await browser.close();}
console.log(`${urls.length-failed.length}/${urls.length} content pages initialized the shared effects.`);
assert.deepEqual(failed,[]);
