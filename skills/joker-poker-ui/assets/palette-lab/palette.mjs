import { applyTheme, fetchPalettes, roles, weights } from "../design-system/theme.mjs";
const $=(s)=>document.querySelector(s);
const node=(t,s)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;return e;};
let selected=null,page=0;
const perPage=18;
const buttons=new Map();
const data=await fetchPalettes().catch(()=>[]);
const index=new Map(data.map(x=>[x.id,x]));
for(const group of [...new Set(data.map(x=>x.family))].sort())$("#family").add(new Option(group,group));
function choose(p,update=true){
  if(!p)return;
  buttons.get(selected?.id)?.setAttribute("aria-pressed","false");selected=p;
  buttons.get(p.id)?.setAttribute("aria-pressed","true");
  document.documentElement.dataset.palette=p.id;
  applyTheme(document.documentElement,p.colors);
  $("#source").href=p.source;
  $("#mode-label").textContent=p.family;
  $("#hero-swatches").style.gridTemplateRows=weights.map(n=>n+"fr").join(" ");
  $("#hero-swatches").replaceChildren(...p.colors.map(c=>{const chip=node("span");chip.className="band";chip.style.setProperty("--c",c);return chip;}));
  $("#current").textContent=`${p.family} · ${p.colors.join(" / ")}`;
  $("#try").href="../layout-lab/?palette="+p.id;
  $("#selected-swatches").replaceChildren(...p.colors.map((c,i)=>{
    const li=node("li");li.className="swatch";
    const bar=node("i");bar.setAttribute("aria-hidden","true");
    bar.style.setProperty("--c",c);bar.style.setProperty("--w",`${weights[i]*2.4}%`);
    li.append(bar,node("span",`${roles[i]} · ${weights[i]}% · ${c}`));return li;
  }));
  if(update){const url=new URL(location.href);url.searchParams.set("palette",p.id);history.replaceState(null,"",url);}
}
function list(){
 const family=$("#family").value, search=$("#filter").value.trim().toLowerCase().replace(/^#/,"");
 const found=data.filter(p=>(!family||family===p.family)&&(!search||p.family.includes(search)||p.colors.some(c=>c.slice(1).toLowerCase().includes(search))));
 buttons.clear();
 $("#matches").textContent=data.length?`${found.length} of ${data.length} Color Hunt palettes`:"The catalogue could not load. Start the repository’s local HTTP server.";

 const totalPages=Math.max(1,Math.ceil(found.length/perPage));
 page=Math.max(0,Math.min(page,totalPages-1));
 $("#page-info").textContent=found.length?`Page ${page+1} of ${totalPages}`:"No pages";
 $("#prev").disabled=page<=0;$("#next").disabled=page>=totalPages-1;
 $("#results").replaceChildren(...found.slice(page*perPage,(page+1)*perPage).map(p=>{
  const b=node("button");b.type="button";b.className="tile jp-mask";b.setAttribute("aria-label",`${p.family}: ${p.colors.join(", ")}`);
  b.setAttribute("aria-pressed",String(selected?.id===p.id));buttons.set(p.id,b);
  const chips=node("span");chips.className="bands";chips.style.gridTemplateRows=weights.map(n=>n+"fr").join(" ");
  chips.setAttribute("aria-hidden","true");
  for(const c of p.colors){const chip=node("span");chip.className="band";chip.style.setProperty("--c",c);chips.append(chip);}
  b.append(chips,node("small",`${p.family} · ${p.colors[0]}`));b.addEventListener("click",()=>choose(p));return b;
 }));
 if(data.length&&!found.length)$("#results").replaceChildren(node("p","No matches. Try a shorter hex fragment or a different family."));
}
choose(index.get(new URL(location.href).searchParams.get("palette"))??index.get("16115e3730aaff653fffc85c")??data[0],false);
list();
const filter=()=>{page=0;list();};
$("#filter").addEventListener("input",filter);
$("#family").addEventListener("change",filter);
$("#clear").addEventListener("click",()=>{$("#filter").value="";$("#family").value="";filter();});
$("#prev").addEventListener("click",()=>{page--;list();if($("#prev").disabled)$("#next").focus();});
$("#next").addEventListener("click",()=>{page++;list();if($("#next").disabled)$("#prev").focus();});
