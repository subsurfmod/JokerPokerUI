export const weights = Object.freeze([41, 26, 18, 15]);
export const roles = Object.freeze(["Field", "Structure", "Selection", "Signal"]);
export const isHex = (s) => typeof s === "string" && /^#[0-9a-f]{6}$/i.test(s);
const rgb = (s) => {
  if (!isHex(s)) throw new TypeError("Expected #RRGGBB");
  return [1,3,5].map(i=>Number.parseInt(s.slice(i,i+2),16));
};
const linear = (v) => (v/=255) <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4;
export const light = (s) => rgb(s).map(linear).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
export function contrast(a,b) {
  const [lo,hi]=[light(a),light(b)].sort((x,y)=>x-y);
  return (hi+.05)/(lo+.05);
}
export function mix(a,b,amount) {
  if (!(amount>=0&&amount<=1)) throw new RangeError("Mix must be between zero and one");
  const y=rgb(b);
  return "#"+rgb(a).map((v,i)=>Math.round(v*(1-amount)+y[i]*amount).toString(16).padStart(2,"0")).join("");
}
export function on(color) {
  return contrast("#ffffff",color) >= contrast("#000000",color) ? "#ffffff" : "#000000";
}
export function inkFor(preferred, backgrounds, min=4.5) {
  for (const neutral of ["#ffffff","#000000"]) {
    for (let i=0;i<=20;i++) {
      const candidate=mix(preferred,neutral,i/20);
      if(backgrounds.every(bg=>contrast(candidate,bg)>=min))return candidate;
    }
  }
  return null; // One ink cannot satisfy every mixed-lightness background: pair per surface.
}
export function themeFrom(colors) {
  if(!Array.isArray(colors)||colors.length!==4||!colors.every(isHex))throw new TypeError("Four ordered colors required");
  const [field,structure,selection,signal]=colors;
  // Derived dark surfaces preserve slot hue but deliberately reduce luminance.
  const deep="#101015", variant=(c,value)=>mix(deep,c,value);
  const bg=variant(field,.22), ground=variant(field,.36), slab=variant(structure,.31);
  const ledge=variant(structure,.38), well=variant(structure,.19), well2=variant(structure,.26);
  const ink="#fbfaf5", lightBackgrounds=[bg,ground,slab,ledge,well,well2];
  const safe=(color)=>inkFor(color,lightBackgrounds)??ink;
  const signalHover=mix(signal,on(signal),.08);
  return { bg, field:ground, slab, ledge, well, well2, line:variant(structure,.10),
    ink, soft:safe(mix(field,"#ffffff",.58)), tone:safe(selection),
    warm:safe(signal), cool:safe(structure), signal, "on-signal":on(signal),
    "signal-hover":signalHover, "signal-hover-ink":on(signalHover),
    "signal-icon-invert":String(on(signal)==="#ffffff"?1:0), "signal-hover-icon-invert":String(on(signalHover)==="#ffffff"?1:0),
    "palette-field":field,"palette-structure":structure,"palette-selection":selection,"palette-signal":signal };
}
export function applyTheme(root, colors) {
  const tokens=themeFrom(colors);
  for(const [key,value] of Object.entries(tokens))root.style.setProperty("--"+key,value);
  return tokens;
}
export async function fetchPalettes() {
  const data=await fetch(new URL("./color-hunt.json",import.meta.url));
  if(!data.ok)throw new Error("Palette catalogue could not load");
  return (await data.json()).palettes;
}
