import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { contrast, mix, on, themeFrom, weights } from "../skills/joker-poker-ui/assets/design-system/theme.mjs";
const p=JSON.parse(readFileSync(new URL("../skills/joker-poker-ui/assets/design-system/color-hunt.json",import.meta.url)));
test("239 unique, ordered Color Hunt palettes retain permalinks and swatch weights",()=>{
 assert.equal(p.palettes.length,239);
 assert.equal(new Set(p.palettes.map(x=>x.family)).size,11);
 assert.equal(new Set(p.palettes.map(x=>x.id)).size,p.palettes.length);
 assert.deepEqual(p.swatchWeights,weights);
 for(const r of p.palettes){
  assert.match(r.id,/^[a-f0-9]{24}$/);
  assert.deepEqual(r.colors,r.id.match(/.{6}/g).map(x=>"#"+x.toUpperCase()));
  assert.equal(r.source,`https://colorhunt.co/palette/${r.id}`);
 }
});
test("every palette's authored type and action pairs meet 4.5:1",()=>{
 for(const r of p.palettes){
  const t=themeFrom(r.colors);
  for(const bg of ["bg","field","slab","ledge","well","well2"]){
   for(const ink of ["ink","soft","tone","warm","cool"]){
    assert.ok(contrast(t[ink],t[bg])>=4.5,`${r.id}: ${ink}/${bg}`);
   }
  }
  assert.ok(contrast(t.signal,t["on-signal"])>=4.5,r.id);
  assert.ok(contrast(t["signal-hover"],t["signal-hover-ink"])>=4.5,r.id);
 }
});
test("test extremes, invalid inputs and editable color roles",()=>{
 assert.equal(contrast("#000000","#ffffff"),21);
 assert.equal(mix("#000000","#ffffff",.5),"#808080");
 assert.equal(on("#ffffff"),"#000000");
 assert.notEqual(themeFrom(p.palettes[0].colors).field,themeFrom(p.palettes[75].colors).field);
 assert.throws(()=>themeFrom(["#ffffff"]),TypeError);
});

test("changing the smallest swatch does not change supporting roles or card paint",()=>{
 const original=themeFrom(["#e65747","#f5c46b","#faeb95","#90dcca"]);
 const changed=themeFrom(["#e65747","#f5c46b","#faeb95","#37164e"]);
 for(const key of ["bg","field","slab","ledge","well","tone","cool","warm","card-paper","card-selected","selection-border"])assert.equal(original[key],changed[key],key);
 assert.notEqual(original.signal,changed.signal);
 for(const r of p.palettes){const t=themeFrom(r.colors);assert.ok(contrast(t["card-ink"],t["card-paper"])>=4.5);assert.ok(contrast(t["card-ink"],t["card-selected"])>=4.5);}
});
