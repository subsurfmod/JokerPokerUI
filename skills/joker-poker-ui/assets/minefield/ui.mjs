import { SIZE, TOTAL_MINES, createGame } from "./game.mjs";
const get=id=>document.getElementById(id);
const game=createGame({now:()=>performance.now()});
const states={ready:"Ready",active:"Sweeping",won:"Cleared",lost:"Mine hit",expired:"Time up"};
const safeTotal=SIZE*SIZE-TOTAL_MINES;
let mode="reveal", current=0, lastState="", lastClock="", urgentShown=false;
const svgNS="http://www.w3.org/2000/svg";
const nodes=[];
const initial="Pick any tile. Your first reveal is safe and starts the clock.";
const board=get("board"), receipt=get("receipt"), info=get("info");
let opener=null;
function icon(id){
 const s=document.createElementNS(svgNS,"svg"), u=document.createElementNS(svgNS,"use");
 s.setAttribute("aria-hidden","true");u.setAttribute("href","#"+id);s.append(u);return s;
}
function announce(text){if(receipt.textContent!==text)receipt.textContent=text;}
function moveFocus(i,focus=true){
 nodes[current].tabIndex=-1;current=i;nodes[i].tabIndex=0;
 if(focus)nodes[i].focus();
}
function makeBoard(){
 const frag=document.createDocumentFragment();
 for(let y=0;y<SIZE;y++){
  const row=document.createElement("div");row.setAttribute("role","row");
  for(let x=0;x<SIZE;x++){
   const i=y*SIZE+x,b=document.createElement("button"),mark=document.createElement("span");
   b.type="button";b.className="cell raised";b.setAttribute("role","gridcell");
   b.tabIndex=i===0?0:-1;b.append(mark);nodes.push(b);row.append(b);
   b.addEventListener("focus",()=>moveFocus(i,false));
   b.addEventListener("click",()=>perform(i,mode));
   b.addEventListener("contextmenu",e=>{e.preventDefault();perform(i,"flag");});
   b.addEventListener("keydown",e=>{
     const movements={ArrowUp:i-SIZE,ArrowDown:i+SIZE,ArrowLeft:x>0?i-1:i,ArrowRight:x<SIZE-1?i+1:i,Home:y*SIZE,End:y*SIZE+SIZE-1};
     if(Object.hasOwn(movements,e.key)){e.preventDefault();moveFocus(Math.max(0,Math.min(SIZE*SIZE-1,movements[e.key])));return;}
     if(e.key.toLowerCase()==="f"){e.preventDefault();if(!e.repeat)perform(i,"flag");}
     if([" ","Enter"].includes(e.key)){
       e.preventDefault();if(!e.repeat)perform(i,mode);
     }
   });
  }
  frag.append(row);
 }
 board.replaceChildren(frag);
}
function draw(){
 const terminal=!["ready","active"].includes(game.status);
 game.cells.forEach((cell,i)=>{
   const b=nodes[i],mark=b.firstElementChild;
   const uncover=(game.status==="lost"||game.status==="expired")&&cell.mine;
   const mine=(cell.revealed||uncover)&&cell.mine;
   const wrong=terminal&&cell.flagged&&!cell.mine;
   const state=mine?"mine":wrong?"wrong":cell.flagged?"flag":cell.revealed?String(cell.number):"covered";
   if(b.dataset.state!==state){
     b.dataset.state=state;
     b.dataset.open=String(cell.revealed&&!mine);
     b.dataset.zero=String(cell.revealed&&!mine&&cell.number===0);
     b.dataset.mine=String(mine);
     b.dataset.flagged=String(cell.flagged&&!uncover);
     b.dataset.wrong=String(wrong);
     b.dataset.number=cell.revealed&&!mine?String(cell.number):"";
     mark.replaceChildren();
     if(mine)mark.append(icon("mine-mark"));
     else if(cell.flagged)mark.append(icon("flag-mark"));
     else if(cell.revealed&&cell.number>0)mark.textContent=String(cell.number);
   }
   b.dataset.detonated=String(game.detonation===i);
   b.setAttribute("aria-disabled",String(terminal||cell.revealed));
   const label=mine?(i===game.detonation?"mine hit":"mine"):wrong?"incorrect flag":cell.flagged?"flagged":cell.revealed?(cell.number===0?"clear, no adjacent mines":`clear, ${cell.number} adjacent ${cell.number===1?"mine":"mines"}`):"covered";
   b.setAttribute("aria-label",`Row ${Math.floor(i/SIZE)+1}, column ${i%SIZE+1}: ${label}`);
 });
 get("phase").textContent=states[game.status];
 get("flags").textContent=String(game.flagCount);
 get("clear-count").textContent=String(game.cleared);
 get("progress").value=game.cleared;
 receipt.dataset.terminal=String(terminal);
 get("flag-mode").disabled=terminal;get("reveal-mode").disabled=terminal;
}
function clock(){
 const left=game.remaining(), state=game.status;
 const seconds=Math.ceil(left/1000), formatted=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
 const urgent=state==="active"&&seconds<=60;
 if(formatted!==lastClock){
  get("clock").textContent=formatted;get("mobile-clock").textContent=formatted;lastClock=formatted;
 }
 const changed=state!==lastState;
 if(changed||urgent!==urgentShown){
  get("clock-note").textContent=state==="ready"?"Starts on first reveal":urgent?"Final minute":state==="active"?"Counting down":state==="expired"?"Deadline reached":"Clock stopped";
  get("mobile-clock-label").textContent=urgent?"Final minute":"Time left";
  get("clock").parentElement.dataset.urgent=String(urgent);
  if(changed)draw();
  if(state==="expired"&&changed)announce(`Time’s up. ${game.cleared} of ${safeTotal} safe tiles cleared. Start a new field to try again.`);
  else if(urgent&&!urgentShown)announce("One minute or less remains.");
  urgentShown=urgent;lastState=state;
 }
}
function perform(i,action){
 const before=game.status, cleared=game.cleared;
 const changed=action==="flag"?game.flag(i):game.reveal(i);
 if(!changed){
  clock();
  if(["ready","active"].includes(game.status)&&action==="reveal"&&game.cells[i].flagged)announce("That tile is flagged. Remove its flag before revealing it.");
  return;
 }
 draw();clock();
 if(game.status==="won")announce("Field cleared. You found every safe tile before the deadline.");
 else if(game.status==="lost")announce("Mine hit. The field is locked. Start a new field to try again.");
 else if(action==="flag")announce(game.cells[i].flagged?`Flag placed. ${game.flagCount} placed.`:`Flag removed. ${game.flagCount} placed.`);
 else if(before==="ready")announce(`Clock started. ${game.cleared} of ${safeTotal} safe tiles cleared.`);
 else if(game.cleared!==cleared)announce(`${game.cleared} of ${safeTotal} safe tiles cleared.`);
}
function setMode(value, speak=true){
 mode=value;get("reveal-mode").setAttribute("aria-pressed",String(mode==="reveal"));get("flag-mode").setAttribute("aria-pressed",String(mode==="flag"));
 get("tool").textContent=mode==="flag"?"Flag":"Reveal";
 if(speak)announce(mode==="flag"?"Flag tool selected. Tap a covered tile to mark or unmark it.":"Reveal tool selected. Tap a covered tile to uncover it.");
}
const explanations={
 rules:["Rules",["Clear all 71 safe tiles in five minutes. Your first reveal and its neighboring tiles are safe. Numbers count the adjacent mines; blank areas open together.","Right-click or use Flag mode to mark a tile. On a keyboard, use arrow keys to move, Enter or Space to act, and F to flag. The clock does not pause when you open this panel."]],
 design:["How the skill shaped it",["The rail is inset horizontally and flush to the top and bottom of the game scene. Its lower HUD stays put when the Field briefing opens above it. On a narrow portrait phone it follows the board; the essential clock stays beside the field.","The selected Color Hunt palette uses #1A4C59 for the field, tones of #C18652 for structure, and #E9C5A2 for selection. #FFEED9 highlights the primary action in the active layer. The opaque dialog shares the board’s stepped contour; the rim, paper, action and underside are separate planes.","The clock, flag, mine and control glyphs are original SVGs. A pressed tile drops toward its shadow without moving its hitbox. Reduced motion removes that movement."]],
};
for(const id of Object.keys(explanations))get(id).addEventListener("click",()=>{
 opener=get(id);const [title,paragraphs]=explanations[id];
 get("dialog-heading").textContent=title;
 const contents=paragraphs.map(t=>{
  const p=document.createElement("p");
  const phrases=id==="rules"? /^(Clear all )|(71 safe tiles in five minutes)|(first reveal)|(does not pause)/g : /(#(?:1A4C59|C18652|E9C5A2|FFEED9))/g;
  let start=0;
  for(const match of t.matchAll(phrases)){
    if(!match[2]&&!match[3]&&!match[4]&&id==="rules")continue;
    p.append(t.slice(start,match.index));
    const b=document.createElement("strong");b.textContent=match[0];p.append(b);
    start=match.index+match[0].length;
  }
  p.append(t.slice(start));return p;
 });
 if(id==="design"){const a=document.createElement("a");a.href="https://colorhunt.co/palette/1a4c59c18652e9c5a2ffeed9";a.textContent="Compare the original Color Hunt swatches";contents.push(a);
 const credit=document.createElement("p");
 credit.append("Typeface: ");
 const pixel=document.createElement("a");pixel.href="https://managore.itch.io/m6x11";pixel.textContent="m6x11plus by Daniel Linssen";
 const noto=document.createElement("a");noto.href="../fonts/NotoSans-OFL.txt";noto.textContent="Noto Sans (OFL)";
 credit.append(pixel," · ",noto);contents.push(credit);
 }
 get("dialog-content").replaceChildren(...contents);info.showModal();get("dialog-content").scrollTop=0;
});
info.addEventListener("close",()=>opener?.focus());
get("reveal-mode").addEventListener("click",()=>setMode("reveal"));
get("flag-mode").addEventListener("click",()=>setMode("flag"));
get("restart").addEventListener("click",()=>{
 game.reset();setMode("reveal",false);lastState="";lastClock="";urgentShown=false;clock();announce(initial);moveFocus(0);
});
makeBoard();setMode("reveal",false);clock();
setInterval(clock,100);
document.addEventListener("visibilitychange",clock);

const briefingToggle=get("briefing-toggle"), briefing=get("field-briefing");
briefingToggle.addEventListener("click",()=>{
 const open=briefingToggle.getAttribute("aria-expanded")!=="true";
 briefingToggle.setAttribute("aria-expanded",String(open));
 briefing.hidden=!open;
});
