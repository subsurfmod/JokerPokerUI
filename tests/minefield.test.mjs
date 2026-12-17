import test from 'node:test';
import assert from 'node:assert/strict';
import {SIZE,TOTAL_MINES,LIMIT_MS,createGame} from '../skills/joker-poker-ui/assets/minefield/game.mjs';
function fixture(){
  let time=0, calls=0;
  const game=createGame({random:()=>((++calls*37)%103)/103,now:()=>time});
  return {game, advance:n=>time+=n,get calls(){return calls;}};
}
test('no mine placement or time use until a successful reveal; flags cannot change placement',()=>{
  const a=fixture(), b=fixture(), g=a.game;
  assert.equal(g.flag(0),true);
  a.advance(LIMIT_MS*2);
  assert.equal(g.reveal(0),false);
  assert.equal(g.status,'ready');assert.equal(g.remaining(),LIMIT_MS);assert.equal(a.calls,0);
  assert.equal(g.reveal(-1),false);assert.equal(g.reveal(1.5),false);
  g.flag(0);g.flag(1);g.reveal(0); b.game.reveal(0);
  assert.equal(a.calls,TOTAL_MINES);
  assert.deepEqual(g.cells.map(c=>c.mine),b.game.cells.map(c=>c.mine));
  assert.equal(g.cells.filter(c=>c.mine).length,TOTAL_MINES);
});
test('the first reveal and its neighbors are safe, and flood fill never exposes a flag',()=>{
  const {game:g}=fixture(), center=40;
  g.flag(center-1);g.reveal(center);
  for(const offset of [-SIZE-1,-SIZE,-SIZE+1,-1,0,1,SIZE-1,SIZE,SIZE+1]) assert.equal(g.cells[center+offset].mine,false);
  assert.equal(g.cells[center].number,0);assert.ok(g.cleared>1);
  assert.equal(g.cells[center-1].revealed,false);assert.equal(g.flagCount,1);assert.equal(g.flag(center),false);
});
test('revealing every safe cell wins without flags and freezes remaining time',()=>{
  const f=fixture(),g=f.game;
  g.reveal(0);f.advance(6000);
  for(const [i,c] of g.cells.entries()) if(!c.mine)g.reveal(i);
  assert.equal(g.status,'won');assert.equal(g.cleared,SIZE*SIZE-TOTAL_MINES);
  f.advance(LIMIT_MS);assert.equal(g.remaining(),LIMIT_MS-6000);assert.equal(g.flag(2),false);
});
test('a mine reveal records detonation and freezes remaining time',()=>{
  const f=fixture(),g=f.game;
  g.reveal(0);const i=g.cells.findIndex(c=>c.mine);f.advance(1);
  assert.equal(g.reveal(i),true);assert.equal(g.status,'lost');assert.equal(g.detonation,i);
  f.advance(LIMIT_MS);assert.equal(g.remaining(),LIMIT_MS-1);
});
test('expiry wins the deadline race and reset rebuilds the complete board',()=>{
  const f=fixture(),g=f.game;
  g.flag(1);g.reveal(0);const cells=g.cells,i=cells.findIndex(c=>c.mine);
  f.advance(LIMIT_MS-1);assert.equal(g.tick(),'active');assert.equal(g.remaining(),1);
  f.advance(1);assert.equal(g.reveal(i),false);assert.equal(g.flag(i),false);
  assert.equal(g.status,'expired');assert.equal(g.detonation,null);assert.equal(g.remaining(),0);
  g.reset();assert.notEqual(g.cells,cells);assert.equal(g.status,'ready');
  assert.equal(g.flagCount,0);assert.equal(g.cleared,0);assert.equal(g.remaining(),LIMIT_MS);
  assert.ok(g.cells.every(c=>!c.flagged&&!c.revealed&&!c.mine&&c.number===0));
  g.reveal(80);assert.equal(g.status,'active');
});
