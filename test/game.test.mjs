import test from 'node:test';
import assert from 'node:assert/strict';
import {ROUTES,LIMIT,start,step,result,replay,collect,configOK} from '../docs/engine.mjs';
const c={theme:0,route:0,h:[90,99,110,101,100],color:[0,1,2,3,4],locks:0};
test('ride is playable, scoring is reproducible',()=>{
 const s=start(c);while(!s.done)step(s,1);
 const r=result(s);assert.equal(r.finish,true);assert.equal(r.arrival,20);assert.ok(r.h.some((v,i)=>v!==c.h[i]));assert.deepEqual(replay(c,[[0,1]]),r);
 const idle=replay(c,[[0,0]]);assert.equal(idle.finish,false);assert.equal(idle.t,LIMIT);
});
test('low gear + duck clips to a different visible contour',()=>{
 const strong=start(c), duck=start(c);strong.x=ROUTES[0].objects[0].x-1;duck.x=strong.x;strong.v=9;
 step(strong,1);step(duck,2);assert.ok(strong.h[2]<duck.h[2]);assert.equal(strong.log.length,1);assert.equal(duck.log.length,1);
});
test('photo wall accepts finished verified runs, ranks, deduplicates and excludes closed or malformed posts',()=>{
 const entry=(number,login,options={})=>({title:'[PHOTO WALL] 结算照',user:{login},number,state:'open',body:'KM1:'+JSON.stringify({v:1,c,z:'001',score:9999})+'\r\n\r\nPublic submission',...options});
 const r=collect([entry(4,'alice'),entry(7,'alice'),entry(2,'bob'),entry(8,'z',{state:'closed'}),entry(10,'bad',{body:'KM1:{}'}),entry(11,'notfinished',{body:'KM1:'+JSON.stringify({v:1,c,z:'000'})})]);
 assert.deepEqual(r.map(x=>x.no),[2,4]);assert.ok(r.every(x=>x.score<=100&&x.h.length===5));
 assert.equal(configOK({...c,locks:31}),false);
 for(const e of [[],[[1,1]],[[0,6]],[[0,1],[400,0]],[[0,1],[1,1]]])assert.equal(replay(c,e),null);
});
