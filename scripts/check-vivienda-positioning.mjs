import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const langs=["es","en","fr","pt"];
for(const l of langs){
 const s=read(l+"/index.html");
 assert.equal((s.match(/id="general-library"/g)||[]).length,1);
 assert.equal((s.match(/id="housing-rentals"/g)||[]).length,1);
 assert.match(s,/<section id="general-library">[\s\S]*?<details>/);
}
const n=JSON.parse(read("iha-navigation.js").match(/const MENUS=(\{[^\n]+\});/)[1]);
for(const l of langs){
 assert.equal(n[l].menus[0].groups.length,3);
 assert.ok(n[l].menus[0].groups[2].items[0][2].includes("profile=professional"));
 assert.ok(n[l].menus[2].groups[0].items.some(x=>x[2]==="/"+l+"/#general-library"));
 assert.ok(n[l].menus[0].groups.every(g=>g.items.every(i=>!/#(?:transporte|otros)$/.test(i[2]))));
}
const intake=read("iha-intake.js");
for(const f of ["intake-profile","intake-platform","intake-issue"])assert.ok(intake.includes(f));
assert.match(intake,/for \(const field of fields\)/);
assert.ok(!/\bfetch\s*\(|localStorage|sessionStorage/.test(intake));
console.log("Housing navigation, retained guide library and explicit-send intake: static checks passed");
