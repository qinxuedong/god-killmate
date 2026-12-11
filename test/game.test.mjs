import test from 'node:test';
import assert from 'node:assert/strict';
import {ROUTES,LIMIT,start,step,result,replay,collect,configOK,seedSetup,parseSeed,seedCode,identity,routeFor,DISTRICTS,CUTS,PEOPLE} from '../docs/engine.mjs';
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

test('seed input round-trips full uint32 range and rejects ambiguous inputs',()=>{
 for(const n of [0,1,36,12345,4294967295])assert.equal(parseSeed(seedCode(n)),n);
 for(const v of ['-1','1.2','ZZZZZZZ','','1Z141Z4','???'])assert.equal(parseSeed(v),null);
});
test('same seed gives stable appearance and course, many seeds cover every selection and obstacle class',()=>{
 const people=new Set(),cuts=new Set(),routes=new Set(),hazards=new Set(),plans=new Set();
 for(let i=0;i<240;i++){
  const n=(Math.imul(i,2654435761)>>>0), c=seedSetup(n), d=seedSetup(n);
  assert.deepEqual(d,c);assert.deepEqual(routeFor(d),routeFor(c));assert.equal(configOK(c),true);
  const r=routeFor(c);assert.equal(r.objects.length>=8,true);
  assert.ok(r.objects.every((o,i)=>r.objects[i-1]===undefined||r.objects[i-1].x+r.objects[i-1].w<o.x));
  const id=identity(c);people.add(id.person.name);cuts.add(id.cut);routes.add(c.route);plans.add(JSON.stringify(r));
  r.objects.forEach(o=>hazards.add(o.k));
 }
 assert.equal(people.size,PEOPLE.length);assert.equal(cuts.size,CUTS.length);
 assert.equal(routes.size,DISTRICTS.length);assert.equal(hazards.size,6);assert.equal(plans.size,240);
});
test('seeded controls open a rail, avoid soaking and collect temporary glue; legacy stays unchanged',()=>{
 const s=start(seedSetup(341));const signal=s.route.objects.find(o=>o.k==='signal');s.x=signal.x-60;s.v=6;
 step(s,8);assert.ok(s.open.get(signal)>s.t);assert.ok(s.log.at(-1).includes('抬杆'));
 const p=s.route.objects.find(o=>o.k==='puddle');s.x=p.x-1;s.v=8;
 const copy=[...s.h];step(s,4);assert.deepEqual(s.h,copy);
 s.x=p.x-1;s.v=8;step(s,1);assert.ok(s.h.some((v,i)=>v<copy[i]));
 const vendor=s.route.objects.find(o=>o.k==='supply');s.x=vendor.x-1;step(s,4);assert.ok(s.glueUntil>s.t);
 const legacy=start(c);legacy.v=7;step(legacy,4);assert.equal(legacy.brake,false);
});
test('both generations can rank, and seed replay is reconstructed from event bits',()=>{
 const c=seedSetup(9991), events=[[0,1],[15,5],[19,1],[36,9],[37,1]];
 const s=start(c);let i=0,b=0;while(!s.done){if(events[i]?.[0]===s.t)b=events[i++][1];step(s,b);}
 assert.deepEqual(replay(c,events),result(s));assert.equal(result(s).finish,true);
 const z=events.map(([t,b])=>(t*16+b).toString(36).padStart(3,'0')).join('');
 const issue={title:'[PHOTO WALL] 结算照',state:'open',number:1,user:{login:'seed-player'},body:'KM2:'+JSON.stringify({v:2,c,z})};
 assert.equal(collect([issue])[0].c.seed,c.seed);
 assert.equal(collect([{...issue,body:issue.body.replace('KM2','KM1')}]).length,0);
});
