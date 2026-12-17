import test from "node:test";
import assert from "node:assert/strict";
import { handPose, trackPose, impact, flip, glyphReveal, glyphPulse } from "../skills/joker-poker-ui/assets/reference/motion.mjs";

test("rest hand is symmetric and selection lifts by a fifth of card height", () => {
  const a=handPose(0,4,0,0,2.75,false,true), b=handPose(3,4,0,123,2.75,false,true);
  assert.equal(a.angle,-b.angle); assert.equal(a.y,b.y);
  assert.ok(Math.abs(handPose(0,4,0,1,2.75,true,true).y-a.y+.55)<1e-12);
  assert.throws(()=>handPose(4,4,0,0,1),RangeError);
});
test("tracking caps travel and converges on the target", () => {
  const start={x:0,y:0,angle:0,scale:1}, target={x:11,y:-3,angle:.08,scale:1.2};
  for (const hz of [30,60,120]) {
    const step=1/hz; let s=start;
    for(let i=0;i<hz*3;i++){s=trackPose(s,target,step);assert.ok(Math.hypot(s.dx,s.dy)<=70*step+1e-12);}
    for(const key of ["x","y","angle","scale"]) assert.ok(Math.abs(s[key]-target[key]) < .011);
  }
  assert.equal(trackPose(start,target,1/60,1/60,true).x,11);
});
test("half flip is edge-on, switches face just once and finishes full width", () => {
  assert.deepEqual(flip(0),{width:1,back:true});
  assert.deepEqual(flip(.125),{width:0,back:false});
  assert.deepEqual(flip(.25),{width:1,back:false});
  assert.equal(flip(.03,true).width,1);
});
test("impact ends exactly; reduced motion skips every nonzero sample", () => {
  let largest=0;
  for(let i=0;i<=400;i++){
    const t=i/1000,p=impact(t,.24,.04);
    assert.ok(Number.isFinite(p.scale)&&Number.isFinite(p.angle));
    largest=Math.max(largest,Math.abs(p.scale));
    assert.deepEqual(impact(t,.24,.04,true),{scale:0,angle:0});
  }
  assert.ok(largest>.1&&largest<=.24);
  assert.deepEqual(impact(.4),{scale:0,angle:0});
});
test("glyphs retain order, settle after one third of a second and pulse locally", () => {
  assert.equal(glyphReveal(0,8,0),0);
  assert.ok(glyphReveal(.12,8,0)>glyphReveal(.12,8,3));
  assert.equal(glyphReveal(1/3,8,7),1);
  assert.equal(glyphPulse(.25,10),.2);
  assert.equal(glyphPulse(.25,15),0);
});
