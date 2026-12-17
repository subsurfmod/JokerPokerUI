import { handPose, trackPose, impact, flip, glyphReveal } from "./motion.mjs";
const $ = (s) => document.querySelector(s);
const items = [
  { name:"Beacon", icon:"beacon.svg", charge:20, gain:0 },
  { name:"Lattice", icon:"lattice.svg", charge:35, gain:0 },
  { name:"Phase", icon:"phase.svg", charge:0, gain:2 },
  { name:"Relay", icon:"relay.svg", charge:15, gain:1 },
];
const systemMotion = matchMedia("(prefers-reduced-motion: reduce)");
const state = { chosen: new Set(), round: 1, last: 0, busy: false, revision: 0 };
const reduce = () => systemMotion.matches || $("#reduce").checked;
const field = $("#field"), ctx = field.getContext("2d");
const receipt = $("#receipt"), buttons = [], started = performance.now() / 1000;
const totals = () => [...state.chosen].reduce((r, i) => ({charge:r.charge + items[i].charge,gain:r.gain + items[i].gain}), {charge:0,gain:1});
function counters(v) {
  $("#charge").textContent = v.charge; $("#gain").textContent = v.gain; $("#projected").textContent = v.charge * v.gain;
  $("#last").textContent = state.last;
  $("#round").textContent = String(state.round).padStart(2, "0");
}
function render() {
  buttons.forEach(({el}, i) => {
    el.setAttribute("aria-pressed", state.chosen.has(i));
    el.setAttribute("aria-disabled", state.busy);
  });
  $("#selection").textContent = `${state.chosen.size} / ${items.length}`;
  $("#send").disabled = state.busy || !state.chosen.size;
  if (!state.busy) counters(totals());
}
function label(item) {
  return [item.charge && `+${item.charge} charge`, item.gain && `+${item.gain} gain`].filter(Boolean).join(" · ");
}
items.forEach((item, i) => {
  const el = document.createElement("button");
  el.className = "card"; el.type = "button";
  el.setAttribute("aria-label", `${item.name}, ${label(item)}`);
  const art = document.createElement("span"); art.className = "art"; art.setAttribute("aria-hidden","true");
  const name = document.createElement("strong"); name.textContent = item.name;
  const picture = document.createElement("img"); picture.className = "card-illustration";
  picture.src = new URL("./art/" + item.icon, import.meta.url).href; picture.alt = "";
  const description = document.createElement("small"); description.textContent = label(item);
  art.append(name, picture, description);
  const tag = document.createElement("span"); tag.className = "tag"; tag.setAttribute("aria-hidden","true");
  const b = { el, art, tag, impulse: -Infinity, amplitude: .02, angleAmplitude: .012, reveal: started + i * .10,
    pose: { x:0, y:0, scale:1, angle:0 } };
  buttons.push(b); el.append(art,tag); $("#hand").append(el);
  el.addEventListener("click", () => {
    if (state.busy) return;
    if (state.chosen.has(i)) state.chosen.delete(i); else state.chosen.add(i);
    b.impulse = performance.now()/1000; b.amplitude = .04; b.angleAmplitude = .014;
    receipt.textContent = state.chosen.size ? `${state.chosen.size} selected · ready to transmit.` : "No signals selected.";
    render();
  });
  el.addEventListener("pointerenter", () => {
    if (!state.busy) { b.impulse = performance.now()/1000; b.amplitude = .02; b.angleAmplitude = .012; }
  });
  el.addEventListener("keydown", (event) => {
    const shift = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!shift) return;
    event.preventDefault(); buttons[(i + shift + items.length) % items.length].el.focus();
  });
});
function clearEffects() {
  buttons.forEach(({el,tag}) => {el.removeAttribute("data-committed");tag.textContent = "";});
}
function reset() {
  state.revision++; state.chosen.clear(); state.last = 0; state.round = 1; state.busy = false;
  clearEffects(); receipt.textContent = "Table reset. No signals selected."; render();
}
async function transmit() {
  if (state.busy || !state.chosen.size) return;
  const source = [...state.chosen].sort((a,b)=>a-b), revision = ++state.revision, result = totals();
  // Commit once, independent of decorative timing.
  state.busy = true; state.last = result.charge * result.gain; state.round++;
  clearEffects(); render();
  const presentation = performance.now()/1000;
  const present = (v) => {
    $("#charge").textContent=v.charge; $("#gain").textContent=v.gain; $("#projected").textContent=v.charge*v.gain;
  };
  const wait = async (ms) => {
    const deadline = performance.now()+ms;
    while (!reduce() && revision === state.revision && performance.now() < deadline) await new Promise(requestAnimationFrame);
  };
  let charge = 0, gain = 1;
  if (!reduce()) {
    present({charge,gain});
    for (const i of source) {
      if (revision !== state.revision || reduce()) break;
      const b = buttons[i], item = items[i];
      b.impulse = performance.now()/1000; b.amplitude=.24; b.angleAmplitude=.04*(i%2 ? -1 : 1);
      b.tag.textContent = label(item);
      b.el.dataset.committed = "";
      charge += item.charge; gain += item.gain; present({charge,gain});
      await wait(190);
    }
    await wait(400);
  }
  if (revision !== state.revision) return;
  state.busy = false; clearEffects(); render();
  receipt.dataset.reveal = presentation;
  receipt.textContent = `Transmitted ${state.last} charge. ${state.last >= 180 ? "Target reached." : "Target not reached."}`;
}
$("#send").addEventListener("click", transmit);
$("#reset").addEventListener("click", reset);
$("#settings").addEventListener("click", () => $("#options").showModal());
$("#reference").addEventListener("click", () => $("#guide").showModal());
for (const el of document.querySelectorAll(".btn")) {
  let clear;
  el.addEventListener("click", () => {
    if (reduce()) return;
    el.dataset.pressed = ""; clearTimeout(clear);
    clear = setTimeout(() => { delete el.dataset.pressed; }, 100);
  });
}
for (const [dialog, trigger] of [["#guide","#reference"],["#options","#settings"]]) {
  $(dialog).addEventListener("close", () => $(trigger).focus());
}
let last = started, prevBackground = -Infinity, previousTheme = -1, image;
let palette = [[22,28,45],[32,44,65],[39,51,77],[49,62,91]];
function backdrop(time) {
  if (!ctx) return;
  const compact = reduce(), freeze = compact ? 1 : 0;
  if (previousTheme === freeze && (compact || time - prevBackground < .08)) return;
  previousTheme = freeze; prevBackground = time;
  const aspect = Math.max(.25,field.clientWidth / Math.max(1,field.clientHeight));
  const w = Math.round(320 * aspect/Math.hypot(1,aspect)), h = Math.round(320/Math.hypot(1,aspect));
  if (!image || w !== field.width || h !== field.height) {
    field.width = w; field.height = h; image = ctx.createImageData(w,h);
  }
  const phase = compact ? .65 : (time-started)*.22;
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const ux=(x-w*.53)/h, uy=(y-h*.54)/h, r=Math.hypot(ux,uy);
    const a=Math.atan2(uy,ux);
    const band=Math.sin(3*a+12*r-phase)+.38*Math.cos(14*ux-9*uy+phase);
    const rgb=palette[band<-.66 ? 0 : band<.16 ? 1 : band<.85 ? 2 : 3];
    const vignette=1-Math.min(.33,r*.23), p=(y*w+x)*4;
    image.data[p]=rgb[0]*vignette;image.data[p+1]=rgb[1]*vignette;image.data[p+2]=rgb[2]*vignette;image.data[p+3]=255;
  }
  ctx.putImageData(image,0,0);
}
function tick(ms) {
  const t=ms/1000, delta=Math.max(0,Math.min(.05,t-last)), steps=Math.max(1,Math.ceil(delta*60));
  last=t; backdrop(t);
  const still=reduce(), time=t-started;
  const unit=$("#hand").clientWidth/12.6;
  buttons.forEach((b,i) => {
    const p=handPose(i,items.length,i*2.2,time,2.4*47/41,state.chosen.has(i),still);
    const f=flip(t-b.reveal,still), u=impact(t-b.impulse,b.amplitude,b.angleAmplitude,still);
    const target={x:0,y:p.y,angle:p.angle+u.angle,scale:1+u.scale};
    for(let j=0;j<steps;j++) b.pose=trackPose(b.pose,target,delta/steps,delta/steps,still);
    b.el.style.setProperty("--y",`${b.pose.y*unit}px`);
    b.el.style.setProperty("--angle",`${b.pose.angle}rad`);
    b.el.style.setProperty("--scale",b.pose.scale);
    b.el.style.setProperty("--flip",f.width);
    b.art.style.visibility = !still && t < b.reveal ? "hidden" : "";
    b.art.style.filter = f.back && !still ? "brightness(.46) saturate(.45)" : "";
    b.tag.style.opacity = b.tag.textContent ? (still ? 1 : glyphReveal(t-b.impulse,2,0,6)) : 0;
  });
  requestAnimationFrame(tick);
}
window.addEventListener("resize",()=>{previousTheme=-1;});
render(); requestAnimationFrame(tick);

import("../design-system/theme.mjs").then(({mix})=>import("../design-system/picker.mjs").then(({initPicker})=>
  initPicker($("#theme-picker"),"e65747f5c46bfaeb9590dcca",({colors})=>{
    palette=[.34,.38,.42,.46].map(n=>mix("#101015",colors[0],n).slice(1).match(/../g).map(n=>parseInt(n,16)));
    previousTheme=-1;
  }))).catch(()=>{$("#theme-picker").replaceChildren(new Option("Palette catalogue unavailable",""));});
