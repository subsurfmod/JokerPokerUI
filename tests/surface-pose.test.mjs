import test from 'node:test';
import assert from 'node:assert/strict';
import {referenceSurfacePose, referenceFocus, referenceCornerUnit, progressFill} from '../skills/joker-poker-ui/assets/reference/surface-pose.mjs';

test('shadow lies outside at rest and mirrors lateral parallax', () => {
 const left = referenceSurfacePose({centerX: 0, embossWorld: .1});
 const right = referenceSurfacePose({centerX: 1, embossWorld: .1});
 assert.equal(left.shadow.x, -right.shadow.x);
 assert.equal(left.shadow.y - left.face.y, 2.25);
 assert.equal(left.emboss.y - left.face.y, 2);
 assert.equal(left.ink.y, left.face.y);
});

test('a center press collapses the paint stack but keeps input measurement separate', () => {
 const rest = referenceSurfacePose();
 const held = referenceSurfacePose({heldOver: true});
 assert.equal(held.face.y, rest.shadow.y);
 assert.equal(held.face.y, held.shadow.y);
 assert.equal(held.face.scale, .985);
 assert.equal(referenceSurfacePose({now: .0999, activatedAt: 0}).pressed, true);
 assert.equal(referenceSurfacePose({now: .1, activatedAt: 0}).pressed, false);
 assert.equal(referenceSurfacePose({heldOver:true,reducedMotion:true}).face.scale, 1);
});

test('focus settles to a solid outline; accessibility mode skips the flare', () => {
 assert.equal(referenceFocus(0).outlineArtPixels, 6);
 assert.equal(referenceFocus(.3).outlineArtPixels, 1.5);
 assert.equal(referenceFocus(.3).fillAlpha, 0);
 assert.deepEqual(referenceFocus(0, true), referenceFocus(.3));
});

test('corner thresholds are strict and fills are bounded without changing geometry', () => {
 assert.equal(referenceCornerUnit(5, 3.5), .6);
 assert.equal(referenceCornerUnit(5, 3.51), .8);
 assert.equal(referenceCornerUnit(5, .3), .15);
 assert.equal(referenceCornerUnit(5, .31), .6);
 assert.equal(progressFill(39,71), 39/71);
 assert.equal(progressFill(72,71), 1);
 assert.equal(progressFill(-1,71), 0);
 assert.equal(progressFill(8,0), 0);
});
