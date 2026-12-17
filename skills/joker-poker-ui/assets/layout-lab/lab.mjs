/* Layout Lab: three deliberately bounded interface studies, not full games. */
const $=(s)=>document.querySelector(s);
const el=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;};
const swap=(s,...nodes)=>$(s).replaceChildren(...nodes);
const put=(s,t)=>{$(s).textContent=t;};
const query=new URL(location.href).searchParams.get("scene");
const id=["chess","property","studio"].includes(query)?query:"chess";
document.documentElement.dataset.scene=id;
$("#shell").dataset.side=id==="property"?"left":"right";
$(`[data-scene-link="${id}"]`).setAttribute("aria-current","page");
const state={ply:0,turn:1,square:0,credits:640,roll:0,held:new Set(),project:0};
const dialog=$("#detail");
let returnTo=null;
dialog.setAttribute("aria-labelledby","detail-title");
dialog.addEventListener("close",()=>{returnTo?.focus();returnTo=null;});
const open=(button,title,copy)=>{returnTo=button;put("#detail-title",title);put("#detail-body",copy);dialog.showModal();};
const artURL=(name)=>new URL(`./art/${name}`,import.meta.url).href;
const icons={
  next:"M4 4v16l14-8z", back:"M20 4v16L6 12z", help:"M5 4h14v16H5zm3 3v2h8V7zm0 4v2h8v-2zm0 4v2h5v-2z",
  roll:"M4 4h16v16H4zm3 3v3h3V7zm7 7v3h3v-3z",
  dock:"M2 16h20l-3 4H5zm9-13h2v11h-2zM6 7h4v6H6zm8-2h5v8h-5z",
  factory:"M3 8h4v6l5-4v4l6-4v4h3v7H3zm3 9v2h2v-2zm6 0v2h2v-2zm5 0v2h2v-2z",
  leaf:"M20 3v9l-6 6H8l-4 4-2-2 4-4v-5l6-6zM8 15l8-7-2-2-8 8z",
  market:"M3 5h18v5h-2v10H5V10H3zm4 7v5h4v-5zm7 0v5h3v-5z", atlas:"M3 6h6l3 2 3-2h6v12h-6l-3 2-3-2H3z"
};
function symbol(path,viewBox="0 0 24 24"){
  const s=document.createElementNS("http://www.w3.org/2000/svg","svg");
  const p=document.createElementNS(s.namespaceURI,"path");
  s.setAttribute("aria-hidden","true");s.setAttribute("viewBox",viewBox);
  p.setAttribute("d",path);p.setAttribute("fill","currentColor");p.setAttribute("fill-rule","evenodd");s.append(p);
  return s;
}
function btn(label,action,{icon,minor=false,disabled=false}={}){
  const b=el("button");b.type="button";b.className=minor?"btn minor":"btn";b.disabled=disabled;
  const content=el("span");content.className="btn-content";if(icon)content.append(symbol(icons[icon]));content.append(document.createTextNode(label));b.append(content);
  b._invoke=action;b.addEventListener("click",()=>b._invoke(b));return b;
}
function rail({cap,heroLabel,heroValue,heroMeta,thinLabel,thinValue,readoutLabel,readout,metrics,actions}){
  put("#rail-cap",cap);$("#hero-art").src=artURL("marks.svg")+"#"+id;
  for(const [key,val] of Object.entries({heroLabel,heroValue,heroMeta,thinLabel,thinValue,readoutLabel}))
    put("#"+key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),val);
  swap("#readout-content",readout);
  const actionHost=$("#rail-actions"), metricHost=$("#rail-metrics");
  const liveActions=actions.map((next,i)=>{
    const current=actionHost.children[i];
    if(!current){actionHost.append(next);return next;}
    current._invoke=next._invoke;
    current.disabled=next.disabled;
    return current;
  });
  metrics.forEach(([label,value,wide],i)=>{
    const current=metricHost.children[i];
    if(current){current.lastElementChild.textContent=value;return;}
    const m=el("div");m.className="metric face"+(wide?" wide":"");
    m.append(el("span",label),el("b",value));metricHost.append(m);
  });
  return liveActions;
}
function dual(a,b){const d=el("div");d.className="dual";d.append(el("span",a),el("span",b));return d;}
const desc={
  chess:["01 / BOARD STUDY","Opening Room","Study the next move. The board leads; clocks and move history stay at hand."],
  property:["02 / TABLETOP STUDY","Market Circuit","A fictional property loop. Roll in the center; track the active holdings in the spine."],
  studio:["03 / STUDIO SITE","Night Relay","Independent games about remote places, small crews and unlikely signals."]
};
for(const [s,i] of [["#eyebrow",0],["#heading",1],["#lead",2]])put(s,desc[id][i]);
document.title=desc[id][1]+" · Joker Poker UI";
const figures={
 k:"M23 3h4v6h6v4h-6v6l7-5 7 5-2 9-6 9H17l-6-9-2-9 7-5 7 5v-6h-6V9h6z",
 q:"M9 12h5l5 12 4-13h4l4 13 5-12h5l-5 22H14z M7 8h6v6H7zm15-3h6v6h-6zm15 3h6v6h-6z",
 b:"M26 6 35 19 32 25l-7-6-3 3 8 8 1 7H19l-5-11 3-7z",
 n:"M31 7 20 10l-8 9-5 10 6 4 12-6-4 10h17l2-15z M21 16h4v4h-4z",
 r:"M11 8h7v7h4V8h6v7h4V8h7v12l-6 6v11H17V26l-6-6z",
 p:"M25 10a7 7 0 0 1 5 12 10 10 0 0 1 4 13H16a10 10 0 0 1 4-13 7 7 0 0 1 5-12z"
};
const moves=[["e2","e4","1. e4"],["e7","e5","… e5"],["g1","f3","2. Nf3"],["b8","c6","… Nc6"],["f1","c4","3. Bc4"],["g8","f6","… Nf6"]];
const clock=[["03:00","03:00"],["02:59","03:00"],["02:59","02:58"],["02:57","02:58"],["02:57","02:56"],["02:55","02:56"],["02:55","02:54"]];
function piece(t){
  const s=symbol(figures[t.toLowerCase()]+" M15 38h20l4 8H11z","0 0 50 50");
  s.style.color=t===t.toUpperCase()?"#fff2cf":"#233a3d";
  const p=s.firstChild;p.setAttribute("stroke",t===t.toUpperCase()?"#67736a":"#adbead");p.setAttribute("stroke-width","1.35");
  return s;
}
function chess(focus){
  const ranks=["rnbqkbnr","pppppppp","","","","","PPPPPPPP","RNBQKBNR"], board={};
  ranks.forEach((r,y)=>[...r].forEach((t,x)=>board["abcdefgh"[x]+(8-y)]=t));
  moves.slice(0,state.ply).forEach(([from,to])=>{board[to]=board[from];delete board[from];});
  const grid=el("div");grid.className="board chess-board";
  grid.setAttribute("role","img");
  grid.setAttribute("aria-label",state.ply?`Chessboard after ${moves[state.ply-1][2]}`:"Chessboard in its opening position");
  grid.setAttribute("aria-hidden","false");
  for(let i=0;i<64;i++){
    const x=i%8,y=Math.floor(i/8),key="abcdefgh"[x]+(8-y);
    const s=el("div");s.className="sq"+((x+y)%2?" dark":"");
    if(moves[state.ply-1]?.includes(key))s.dataset.last="";
    if(board[key])s.append(piece(board[key]));
    if(y===7||x===0)s.append(el("small",y===7?"abcdefgh"[x]:(8-y)));
    grid.append(s);
  }
  swap("#canvas",grid);
  const prev=btn("Previous move",()=>{state.ply--;chess("prev");},{icon:"back",minor:true,disabled:!state.ply});
  const next=btn("Next move",()=>{state.ply++;chess("next");},{icon:"next",disabled:state.ply===moves.length});
  swap("#main-controls",prev,next);if(focus)(focus==="next"&&!next.disabled?next:!prev.disabled?prev:next).focus();
  const history=el("ol");
  for(const [i,m] of moves.slice(0,state.ply).slice(-3).entries()){
    const li=el("li",m[2]);if(i===Math.min(2,state.ply-1))li.setAttribute("aria-current","step");history.append(li);
  }
  const reset=btn("Reset board",()=>{state.ply=0;chess("next");},{icon:"back",minor:true});
  rail({cap:"Match desk",heroLabel:state.ply%2?"Black to move":"White to move",heroValue:clock[state.ply][state.ply%2],heroMeta:"Replay clock · not live",
    thinLabel:"Latest move",thinValue:moves[state.ply-1]?.[2]??"Start",readoutLabel:"Move history",
    readout:history.childElementCount?history:el("p","No moves yet. Step through the opening from the board."),
    metrics:[["White",clock[state.ply][0]],["Black",clock[state.ply][1]],["Move",`${state.ply} / 6`,true],["Mode","Study"],["Board","8×8"]],
    actions:[btn("Study notes",b=>open(b,"Study notes","Watch both sides develop their knights. This is a six-ply replay, not a live opponent."),{icon:"help"}),reset]});
  put("#result",state.ply?`Position ${state.ply} of 6 · ${moves[state.ply-1][2]}`:"Starting position · six replay steps");
}
const lots=["Gate","North Pier","Market","Depot","Foundry","Canal","Quarry","Archive","Park","Library","Garden","West Dock","Workshop","Tower","Junction","Station"];
const track=[[1,1],[1,2],[1,3],[1,4],[1,5],[2,5],[3,5],[4,5],[5,5],[5,4],[5,3],[5,2],[5,1],[4,1],[3,1],[2,1]];
function price(i){return 60+(i%4)*20;}
function property(focus){
  const board=el("div");board.className="board property-board";
  board.setAttribute("role","img");board.setAttribute("aria-label",`Market Circuit perimeter board. Current position: ${lots[state.square]}`);
  track.forEach(([r,c],i)=>{
    const tile=el("div");tile.className="parcel"+(state.square===i?" cur":"");
    tile.style.gridArea=`${r}/${c}`;tile.style.setProperty("--district",["#e4c491","#ad9dc8","#9fbbbe","#adc799"][i%4]);
    tile.append(symbol(icons[["dock","leaf","market","factory"][i%4]]),el("span",lots[i]),el("strong",i?`$${price(i)}`:"Start"));board.append(tile);
  });
  const core=el("div");core.className="table-core";
  const icon=el("img");icon.src=artURL("marks.svg")+"#property";icon.alt="";
  core.append(icon,el("strong",lots[state.square]),el("span",state.roll?`Rolled ${state.roll}`:"Turn ready"));board.append(core);swap("#canvas",board);
  const canBuy=state.square!==0&&!state.held.has(state.square)&&state.credits>=price(state.square);
  const roll=btn("Roll & advance",()=>{state.roll=[3,5,2,6,4,1][(state.turn-1)%6];state.square=(state.square+state.roll)%lots.length;state.turn++;property("roll");},{icon:"roll"});
  const buy=btn("Acquire lot",()=>{if(!canBuy)return;state.held.add(state.square);state.credits-=price(state.square);property("roll");},{minor:true,disabled:!canBuy});
  core.append(roll);swap("#main-controls",buy);if(focus)roll.focus();
  rail({cap:"Turn desk",heroLabel:"Active balance",heroValue:`$${state.credits}`,heroMeta:"Mara · current player",thinLabel:"Location",thinValue:lots[state.square],readoutLabel:"Land & title",readout:dual(`${state.held.size} owned`,canBuy?"Available":state.square===0?"At gate":state.held.has(state.square)?"Owned":"Unavailable"),
    metrics:[["Turn",state.turn],["Roll",state.roll||"—"],["Cash",`$${state.credits}`,true],["Lots",state.held.size],["Districts",4]],
    actions:[btn("Ledger",b=>open(b,"Your ledger",state.held.size?[...state.held].map(i=>lots[i]).join(", "):"No lots yet. Roll to land on a lot, then acquire it."),{icon:"atlas"}),btn("Table rules",b=>open(b,"Table rules","This example uses a deterministic roll sequence, demo credits, and fictional lots. It does not represent a finished board game."),{icon:"help",minor:true})]});
  put("#result",canBuy?`${lots[state.square]} is available for $${price(state.square)}.`:state.held.has(state.square)?`${lots[state.square]} is in your ledger.`:"Roll to move to a lot.");
}
const projects=[
  {name:"Night Relay",art:"studio.svg",chapter:"01 / North Ridge",status:"DEMO",genre:"Atmospheric exploration",edition:"0.4.1",build:"Playable",copy:"Climb a ridge to repair a relay before nightfall. Search the field notes, find the missing signal and follow it home."},
  {name:"Salt Meridian",art:"studio-alt.svg",chapter:"02 / Salt Basin",status:"LAB",genre:"Narrative prototype",edition:"0.1.0",build:"Prototype",copy:"Trace the ocean floor through remembered maps. A small exploration prototype about landscapes, lost paths and the places people give names to."}
];
function studio(focus){
  const p=projects[state.project];put("#heading",p.name);put("#lead",`${p.genre} from a small independent game studio.`);
  const fig=el("figure");fig.className="studio-art";
  const img=el("img");img.src=artURL(p.art);img.alt=state.project?"A station beneath a rose planet in a dark basin":"A lit radio tower beneath a pale moon in a mountain range";
  const caption=el("figcaption");caption.append(el("strong",p.chapter),el("span",p.status+" · FIELD STUDY"));
  fig.append(img,caption);swap("#canvas",fig);
  swap("#main-controls",btn("Explore the project",b=>open(b,p.name,p.copy),{icon:"next"}));
  const switcher=btn("Next project",()=>{state.project=(state.project+1)%projects.length;studio(true);},{icon:"atlas"});
  const [projectControl]=rail({cap:"Studio desk",heroLabel:"Current build",heroValue:p.status,heroMeta:p.build,thinLabel:"Version",thinValue:p.edition,readoutLabel:"Selected project",readout:dual(p.name,p.build),
    metrics:[["Team","03"],["Projects","02"],["Build",p.edition,true],["Media","SVG"],["Status",p.status]],
    actions:[switcher,btn("About studio",b=>open(b,"About the studio","Two fictional projects demonstrate a reusable studio-site rail. All project artwork is original SVG."),{icon:"help",minor:true})]});
  if(focus)projectControl.focus();
  put("#result",`Project ${state.project+1} of ${projects.length} · original artwork and sample copy`);
}
if(id==="chess"){state.ply=4;chess();}else if(id==="property")property();else studio();

const initialThemes={chess:"16115e3730aaff653fffc85c",property:"f5efe34f5b2ab8892dd8c9a8",studio:"3300728c0dceec5f0af3b33e"};
import("../design-system/picker.mjs").then(({initPicker})=>initPicker($("#theme-picker"),initialThemes[id]))
  .catch(()=>{$("#theme-picker").replaceChildren(new Option("Palette catalogue unavailable",""));});
