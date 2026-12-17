import {applyTheme,fetchPalettes} from "./theme.mjs";
export async function initPicker(select, fallback, callback=()=>{}) {
  if(!select)return;
  const list=await fetchPalettes(), map=new Map(list.map(x=>[x.id,x]));
  const root=document.documentElement;
  const current=new URL(location.href);
  let chosen=map.has(current.searchParams.get("palette"));
  const initial=chosen?current.searchParams.get("palette"):map.has(fallback)?fallback:list[0]?.id;
  select.replaceChildren();
  for(const family of [...new Set(list.map(x=>x.family))].sort()){
    const group=document.createElement("optgroup");
    group.label=family[0].toUpperCase()+family.slice(1);
    list.filter(record=>record.family===family).forEach((record,i)=>{
      group.append(new Option(`${group.label} ${String(i+1).padStart(2,"0")} · ${record.colors[0]}`,record.id));
    });
    select.append(group);
  }
  function show(id,link){
    const p=map.get(id);if(!p)return;
    root.dataset.palette=p.id;applyTheme(root,p.colors);
    const src=document.querySelector("#palette-source");
    if(src){src.href=p.source;src.textContent="Source: Color Hunt";src.target="_blank";src.rel="noopener";}
    if(link){
      chosen=true;
      const u=new URL(location.href);u.searchParams.set("palette",id);history.replaceState(null,"",u);
    }
    for(const a of document.querySelectorAll("[data-scene-link]")){
      const url=new URL(a.href);if(chosen)url.searchParams.set("palette",id);else url.searchParams.delete("palette");a.href=url.href;
    }
    callback(p);
  }
  select.value=initial;
  select.addEventListener("change",()=>show(select.value,true));
  show(initial,false);
}
