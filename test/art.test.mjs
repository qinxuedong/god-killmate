import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {hairTip,artReady} from '../docs/art.mjs';
import {seedSetup,identity} from '../docs/engine.mjs';

test('all six cartoon silhouettes expose stable, draggable tips',()=>{
 const styles=new Map();
 for(let i=0;i<270;i++){
  const c=seedSetup(Math.imul(i,2654435761)>>>0);
  const short=hairTip(c,2,456,207,1.12,8), tall=hairTip(c,2,456,207,1.12,112);
  assert.ok(tall[1]<short[1]);
  assert.ok(tall.every(Number.isFinite));
  styles.set(identity(c).cut,tall);
 }
 assert.equal(styles.size,6);
 assert.equal(new Set([...styles.values()].map(p=>p.join(','))).size,6);
});
test('cartoon art is local vector drawing, no embedded photographic dependencies',async()=>{
 await artReady;
 for(const f of ['art.mjs','sets.mjs','style.css']){
  const txt=await readFile(new URL('../docs/'+f,import.meta.url),'utf8');
  assert.doesNotMatch(txt,/\.(?:webp|jpe?g|png)\b|new Image\s*\(/i);
 }
});
