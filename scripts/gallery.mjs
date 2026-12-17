// Run with Playwright available and Chromium installed. Generates straight RGB PNG
// from the actual app. Do not quantize or relight the rendered captures.
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, mkdir } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const base='/skills/joker-poker-ui/assets/';
const type={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.ttf':'font/ttf','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async (req,res)=>{
 try{
  const relative=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const p=resolve(root,'.'+relative+(relative.endsWith('/')?'index.html':''));
  if(!p.startsWith(root+sep))throw Error('outside root');
  res.setHeader('Content-Type',type[extname(p)]??'application/octet-stream');
  res.end(await readFile(p));
 }catch{res.statusCode=404;res.end('Not found');}
});
await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok);});
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const cases=[
 ['chess','layout-lab/?scene=chess','#rail-metrics .metric','docs/layouts/chess.png'],
 ['property','layout-lab/?scene=property','#rail-metrics .metric','docs/layouts/property.png'],
 ['studio','layout-lab/?scene=studio','.studio-art img','docs/layouts/studio.png'],
 ['signal','reference/','#hand .card','docs/preview.png'],
 ['color','palette-lab/','#results .tile','docs/palette/catalogue.png'],
 ['minefield','minefield/','#board [role=gridcell]','docs/minefield/play.png'],
];
const shapes=[['desktop',1440,900],['short',1280,720],['landscape',844,390],['portrait',390,844]];
const url=path=>'http://127.0.0.1:'+server.address().port+base+path;
const write=process.argv.includes('--write');
async function capture(page,path,clip){
 if(!write)return;
 await mkdir(dirname(join(root,path)),{recursive:true});
 await page.screenshot({path:join(root,path),type:'png',animations:'disabled',...(clip?{clip}:{})});
}
const errors=[];
try{
 for(const [id,path,ready,file] of cases){
  for(const [shape,width,height] of shapes){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
   page.on('pageerror',err=>errors.push(id+': '+err.message));
   await page.goto(url(path));
   await page.locator(ready).first().waitFor({state:'visible'});
   if(id!=='minefield')await page.locator('html[data-palette]').waitFor({state:'attached'});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
   const snapshot=()=>page.evaluate(()=>{
    const box=selector=>{const b=document.querySelector(selector).getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(x=>Math.round(x*10)/10);};
    const r=box('.spine'), v=document.documentElement;
    return {r,scene:box('.shell'),stage:box('#stage'),hud:box('[data-persistent-hud],[data-run-hud]'),w:v.clientWidth,h:v.clientHeight,scroll:v.scrollWidth};
   });
   const before=await snapshot();
   assert.equal(before.scroll,before.w,id+' '+shape+' horizontal overflow');
   if(shape!=='portrait'){
    assert(Math.abs(before.r[1])<=1&&Math.abs(before.r[3]-before.scene[3])<=1,id+' '+shape+' rail gap');
    assert(before.r[0]>8&&before.w-before.r[0]-before.r[2]>8,id+' '+shape+' lateral inset');
   } else assert(before.r[1]>=before.stage[1]+before.stage[3]-1,id+' portrait stage order');
   if(shape==='desktop') await capture(page,file);
   if(shape==='portrait'&&id==='property')await capture(page,'docs/layouts/property-mobile.png');
   if(shape==='portrait'&&id==='signal')await capture(page,'docs/preview-mobile.png');
   if(shape==='landscape'&&id==='minefield')await capture(page,'docs/minefield/landscape.png');
   await page.evaluate(()=>{window.__galleryHud=document.querySelector('[data-persistent-hud],[data-run-hud]');});
   if(id==='chess'){await page.getByRole('button',{name:'Next move'}).click();await page.getByRole('button',{name:'Reset board'}).click();}
   if(id==='property'){await page.getByRole('button',{name:'Roll & advance'}).click();await page.getByRole('button',{name:'Acquire lot'}).click();await page.getByRole('button',{name:'Ledger',exact:true}).click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');}
   if(id==='studio'){await page.getByRole('button',{name:'Next project'}).click();await page.getByRole('heading',{name:'Salt Meridian'}).waitFor();await page.getByRole('button',{name:'Explore the project'}).click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');}
   if(id==='signal'){await page.locator('#hand .card').first().click();await page.getByRole('button',{name:'Transmit',exact:true}).click();await page.getByRole('button',{name:'Reset hand'}).click();}
   if(id==='color'){await page.getByRole('button',{name:'Next',exact:true}).click();await page.locator('#results .tile').first().click();await page.getByRole('button',{name:'Clear filters'}).click();}
   if(id==='minefield'){
    if(shape==='desktop'){
     await page.getByRole('button',{name:'Field briefing'}).click();
     assert.deepEqual((await snapshot()).hud,before.hud,'Briefing moved resting HUD');
     await capture(page,'docs/minefield/briefing.png');
     await page.getByRole('button',{name:'Field briefing'}).click();
    }
    await page.locator(ready).nth(40).click();assert(+await page.locator('#clear-count').textContent()>0);
    await page.getByRole('button',{name:'Field briefing'}).click();
    if(shape!=='portrait')assert.deepEqual((await snapshot()).hud,before.hud,'Minefield briefing moved the HUD');
   }
   assert(await page.evaluate(()=>window.__galleryHud===document.querySelector('[data-persistent-hud],[data-run-hud]')),id+' HUD remounted');
   console.log(id,shape,'passed');
   await page.close();
  }
 }
 assert.deepEqual(errors,[]);
 if(write){
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
  await page.goto(url('layout-lab/?scene=studio'));
  await page.locator('.studio-art img').waitFor({state:'visible'});
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('#theme-picker optgroup').first().waitFor({state:'attached'});
  // Use an actual grouped Pink palette from the lab picker.
  const rose=await page.locator('#theme-picker optgroup').evaluateAll(groups=>groups.find(g=>g.label.toLowerCase().includes('pink'))?.firstElementChild?.value??'');
  assert(rose,'Missing Pink palette sample');await page.locator('#theme-picker').selectOption(rose);
  await capture(page,'docs/palette/studio-rose.png');
  const corner=await page.locator('.rail-hud .lower').boundingBox();
  if(corner)await capture(page,'docs/palette/corner-native.png',{x:Math.floor(corner.x),y:Math.floor(corner.y),width:Math.floor(corner.width),height:Math.floor(corner.height)+7});
  await page.setViewportSize({width:1280,height:640});await page.goto(url('minefield/'));await page.locator('#board [role=gridcell]').first().waitFor({state:'visible'});await page.evaluate(()=>document.fonts.ready);
  await capture(page,'docs/social-preview.png');await page.close();
  if(corner)execFileSync('magick',[join(root,'docs/palette/corner-native.png'),'-sample','300%','PNG24:'+join(root,'docs/palette/corners-3x.png')]);
 }
}finally{await browser.close();await new Promise(ok=>server.close(ok));}
