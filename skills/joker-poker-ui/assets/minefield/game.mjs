export const SIZE=9, TOTAL_MINES=10, LIMIT_MS=300000;
const area=SIZE*SIZE;
const indices=Array.from({length:area},(_,i)=>i);
const neighbors=indices.map(i=>indices.filter(j=>i!==j && Math.abs(i%SIZE-j%SIZE)<=1 && Math.abs(Math.floor(i/SIZE)-Math.floor(j/SIZE))<=1));
export function createGame({random=Math.random,now=()=>Date.now()}={}) {
  let cells,status,flagCount,cleared,detonation,deadline,frozen;
  function reset(){
    cells=indices.map(()=>({mine:false,number:0,revealed:false,flagged:false}));
    status='ready'; flagCount=cleared=0; detonation=null; deadline=null; frozen=LIMIT_MS;
  }
  function sample(time) {
    if(status!=='active') return frozen;
    const left=Math.min(LIMIT_MS,Math.max(0,deadline-time));
    if(left===0){ status='expired'; frozen=0; }
    return left;
  }
  function remaining(){return sample(now());}
  function tick(){remaining();return status;}
  function eligible(i){return Number.isInteger(i)&&i>=0&&i<area&&!cells[i].revealed&&(status==='ready'||status==='active');}
  function flag(i){
    tick(); if(!eligible(i))return false;
    cells[i].flagged=!cells[i].flagged; flagCount+=cells[i].flagged?1:-1; return true;
  }
  function generate(first){
    const safe=new Set([first,...neighbors[first]]),pool=indices.filter(i=>!safe.has(i));
    for(let n=0;n<TOTAL_MINES;n++){
      const pick=n+Math.min(pool.length-n-1,Math.floor(random()*(pool.length-n)));
      [pool[n],pool[pick]]=[pool[pick],pool[n]]; cells[pool[n]].mine=true;
    }
    for(const i of indices) cells[i].number=neighbors[i].filter(j=>cells[j].mine).length;
  }
  function reveal(i){
    const time=now(), left=sample(time);
    if(!eligible(i)||cells[i].flagged) return false;
    if(status==='ready'){generate(i); deadline=time+LIMIT_MS; status='active';}
    if(cells[i].mine){cells[i].revealed=true; detonation=i; status='lost'; frozen=left; return true;}
    const stack=[i];
    while(stack.length){
      const j=stack.pop(), c=cells[j];
      if(c.revealed||c.flagged||c.mine) continue;
      c.revealed=true; cleared++;
      if(c.number===0)stack.push(...neighbors[j]);
    }
    if(cleared===area-TOTAL_MINES){status='won';frozen=left;}
    return true;
  }
  reset();
  return {
    get cells(){return cells;},get status(){return status;},get flagCount(){return flagCount;},
    get cleared(){return cleared;},get detonation(){return detonation;},reveal,flag,tick,remaining,reset
  };
}
