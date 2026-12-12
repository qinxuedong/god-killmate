export const PALETTE=['#db506d','#8467bd','#dda94e','#559994','#cc6655','#78546a'];
export const THEMES=[
 {name:'逆风倒刺', desc:'后脑最长，额前留短。', target:[27,51,96,90,58]},
 {name:'霓虹城墙', desc:'中间三束削齐，轮廓像屋顶。',target:[51,81,81,81,51]},
 {name:'向前倒但不倒地', desc:'刘海最高，往后逐束降低。',target:[99,78,55,35,22]}
];
export const ROUTES=[
 {name:'卷帘门街',len:2020, objects:[{x:390,w:66,h:70,k:'gate'},{x:740,w:18,h:82,k:'line'},{x:1100,w:310,h:0,k:'wind'},{x:1530,w:72,h:59,k:'gate'},{x:1800,w:14,h:73,k:'line'}]},
 {name:'夜市后巷',len:2220, objects:[{x:350,w:285,h:0,k:'wind'},{x:780,w:16,h:72,k:'line'},{x:1120,w:76,h:79,k:'gate'},{x:1500,w:220,h:0,k:'wind'},{x:1900,w:18,h:65,k:'line'}]}
];
export const PEOPLE=[
 {name:'阿胜',note:'机修厂学徒',sprite:'rider',portrait:'portrait',portraitX:.516,riderX:.428},
 {name:'阿兰',note:'服装厂夜班',sprite:'rider-lan',portrait:'portrait-lan',portraitX:.45,riderX:.40},
 {name:'小韦',note:'印刷厂修机工',sprite:'rider-wei',portrait:'portrait-wei',portraitX:.476,riderX:.425}
];
export const CUTS=['偏锋倒刺','高顶羽冠','侧翻碎发','低伏扫帚','前倾火焰','不对称后冠'];
export const DISTRICTS=[
 {name:'卷帘门街',art:'street'},
 {name:'夜市后巷',art:'market'},
 {name:'货站围墙',art:'rail'},
 {name:'机修厂宿舍',art:'repair'}
];
export function validSeed(n){return Number.isInteger(n)&&n>=0&&n<=4294967295;}
export function seeded(c){return validSeed(c?.seed);}
function rng(n){
 let state=(n+0x9e3779b9)>>>0;
 state=Math.imul(state^(state>>>16),0x21f0aaad);
 state=Math.imul(state^(state>>>15),0x735a2d97);
 state=(state^(state>>>15))>>>0;
 return (max)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state/4294967296*max);};
}
export function parseSeed(value){
 const s=String(value??'').trim().toUpperCase();
 if(!/^[A-Z0-9]{1,7}$/.test(s))return null;
 const n=parseInt(s,36); return validSeed(n)?n:null;
}
export function seedCode(n){return n.toString(36).toUpperCase().padStart(7,'0');}
export function identity(c){
 if(!seeded(c))return {person:PEOPLE[0],cut:0};
 const draw=rng((c.seed^0x792a6d92)>>>0);
 return {person:PEOPLE[draw(PEOPLE.length)],cut:draw(CUTS.length)};
}
const profiles=[[26,45,69,89,55],[54,91,108,76,39],[57,41,77,46,85],[88,59,38,57,69],[94,81,62,39,28],[32,58,47,92,110]];
export function seedSetup(n){
 if(!validSeed(n))throw new Error('Invalid seed');
 const {cut}=identity({seed:n}),r=rng((n^0xa3ef2519)>>>0);
 const base=r(PALETTE.length),accent=r(PALETTE.length),idx=r(5),shade=r(5);
 return {seed:n,theme:r(THEMES.length),route:r(DISTRICTS.length),h:profiles[cut].map(h=>Math.max(8,Math.min(112,h+r(25)-12))),color:Array.from({length:5},(_,i)=>i===idx?accent:i===shade?(base+1)%PALETTE.length:base),locks:0};
}
export function routeFor(c){
 if(!seeded(c))return {...ROUTES[c.route],art:DISTRICTS[c.route].art};
 const r=rng((c.seed^Math.imul(c.route+1,0x96c70e47)^0x1587aa17)>>>0);
 const types=['gate','line','wind','puddle','signal','supply'];
 const size={gate:66,line:17,wind:167,puddle:54,signal:61,supply:42};
 const bag=types.map(k=>({k,n:r(65536)})).sort((a,b)=>a.n-b.n).map(o=>o.k);
 const count=8+r(4), objects=[];let x=260+r(115);
 for(let i=0;i<count;i++){
   const k=bag[i]??types[r(types.length)];
   const w=size[k]+r(k==='wind'?125:20);
   objects.push({x,w,h:46+r(39),k,phase:r(78)});
   x+=w+85+r(97);
 }
 return {...DISTRICTS[c.route],objects,len:x+175};
}
export const TICK=50, LIMIT=520, MAX=520;
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export function configOK(c){
 return c && Number.isInteger(c.theme)&&c.theme>=0&&c.theme<THEMES.length&&Number.isInteger(c.route)&&c.route>=0&&c.route<(seeded(c)?DISTRICTS.length:ROUTES.length)&&(c.seed===undefined||seeded(c))&&Array.isArray(c.h)&&c.h.length===5&&c.h.every(v=>Number.isInteger(v)&&v>=8&&v<=112)&&Array.isArray(c.color)&&c.color.length===5&&c.color.every(v=>Number.isInteger(v)&&v>=0&&v<PALETTE.length)&&Number.isInteger(c.locks)&&c.locks>=0&&c.locks<32&&c.locks.toString(2).replace(/0/g,'').length<=2;
}
export function start(c){
 if(!configOK(c))throw new Error('Invalid rider');
 return {c,x:0,t:0,v:2,h:[...c.h],done:false,hit:new Set(),log:[],duck:false,route:routeFor(c),brake:false,glueUntil:0,open:new Map(),lastBits:0,hornAt:-100};
}
export function step(s,bits){
 if(s.done)return s;
 const old=s.x, route=s.route;
 s.t++; s.duck=Boolean(bits&2);
 s.brake=seeded(s.c)&&Boolean(bits&4);
 if(seeded(s.c)&&(bits&8)&&!(s.lastBits&8)&&s.t-s.hornAt>15){
   s.hornAt=s.t;
   const at=route.objects.find(o=>o.k==='signal'&&o.x-s.x>=-5&&o.x-s.x<=158);
   if(at){s.open.set(at,s.t+53);s.log.push('道口：响铃后抬杆');}
 }
 s.lastBits=bits;
 s.v=clamp(s.v+(s.brake?-1.05:(bits&1)&&!s.duck?0.35:-0.16),s.brake?1.2:2,9.25);
 s.x=old+s.v;
 const height=(s.duck?42:62);
 for(const o of route.objects){
   if(o.k==='wind'){
     if(s.x>=o.x&&s.x<=o.x+o.w&&s.v>=5&&s.t%4===0&&s.t>=s.glueUntil&&(!seeded(s.c)||(s.t+o.phase)%30<19)){
       if(!s.hit.has(o)) {s.hit.add(o);s.log.push('大风：没定型的发束被压向后方');}
       s.h=s.h.map((h,i)=>s.c.locks&(1<<i)?h:Math.max(8,h-(i<3?2:0.6)));
     } continue;
   }
   if(s.hit.has(o)||old>o.x+o.w||s.x<o.x)continue;
   if(o.k==='puddle'){
     if(s.v>=5&&!s.brake){s.hit.add(o);s.v=2.8;s.h=s.h.map((v,i)=>s.c.locks&(1<<i)?v:Math.max(8,v-(i<3?5:2)));s.log.push('水坑：没减速，碎发被水打湿');}
     continue;
   }
   if(o.k==='supply'){
     if(s.brake){s.hit.add(o);s.glueUntil=s.t+165;s.log.push('修车摊：减速取到发胶，短时防风');}
     continue;
   }
   if(o.k==='signal'&&(s.open.get(o)??0)>s.t)continue;
   const limit=Math.max(8,o.h+65-height);
   const hit=s.h.map((h,i)=>({i,h})).filter(x=>x.h>limit);
   if(!hit.length)continue;
   s.hit.add(o);
   if(o.k==='gate'||o.k==='signal'){
     for(const {i} of hit)s.h[i]=Math.max(8,limit-(s.v>7?9:0));
     s.log.push(o.k==='signal'?'道口：没抬杆，削掉一截':s.v>7?'卷帘门：太快，多削了一截':'卷帘门：低速削出了平顶');
   }else{
     const {i}=hit.sort((a,b)=>b.h-a.h)[0];
     s.h[i]=Math.max(8,s.h[i]-(s.c.locks&(1<<i)?12:31));
     s.log.push('晾衣绳：勾掉第 '+(i+1)+' 束');
   }
 }
 if(s.x>=route.len||s.t>=LIMIT)s.done=true;
 return s;
}
export function result(s){
 const target=THEMES[s.c.theme].target;
 const distance=s.h.reduce((a,h,i)=>a+Math.abs(h-target[i]),0)/5;
 const style=Math.round(clamp(80-distance*1.35,0,80));
 const finish=s.x>=s.route.len;
 return {style,finish,arrival:finish?20:0,score:style+(finish?20:0),t:s.t,h:s.h.map(Math.round)};
}
export function putEvent(events,t,bits){
 if(events.at(-1)?.[1]!==bits)events.push([t,bits]);
}
export function replay(c,events){
 if(!configOK(c)||!Array.isArray(events)||!events.length||events.length>MAX||events[0]?.[0]!==0) return null;
 let prior=-1, prev=-1;
 for(const e of events){
   if(!Array.isArray(e)||e.length!==2||!Number.isInteger(e[0])||e[0]<=prior||e[0]>=LIMIT||!Number.isInteger(e[1])||e[1]<0||e[1]>(seeded(c)?15:3)||e[1]===prev)return null;
   [prior,prev]=e;
 }
 const s=start(c);
 let i=0,b=0;
 while(!s.done){
   if(events[i]?.[0]===s.t)b=events[i++][1];
   step(s,b);
 }
 if(i!==events.length)return null;
 return result(s);
}
export function collect(issues){
 const best=new Map();
 for(const issue of issues){
   if(!issue||issue.state==='closed'||issue.title!=='[PHOTO WALL] 结算照'||typeof issue.body!=='string'||issue.body.length>12000)continue;
   const m=issue.body.match(/(?:^|\n)KM([12]):([\x20-\x7e]+)(?:\r?\n|$)/);
   if(!m)continue;
   let d;try{d=JSON.parse(m[2]);}catch{continue}
   const login=issue.user?.login;
   if(typeof login!=='string'||!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(login)||!Number.isSafeInteger(issue.number)||issue.number<=0||!d||d.v!==Number(m[1])||seeded(d.c)!==(d.v===2))continue;
   if(typeof d.z!=='string'||d.z.length%3!==0||d.z.length>MAX*3||!(/^[0-9a-z]+$/).test(d.z))continue;
   const slots=d.z.match(/.{3}/g).map(z=>parseInt(z,36));
   const radix=d.v===2?16:4;
   const r=replay(d.c,slots.map(v=>[Math.floor(v/radix),v%radix])); if(!r?.finish)continue;
   const row={login,no:issue.number,c:d.c,score:r.score,h:r.h,t:r.t};
   const key=d.c.theme+':'+login.toLowerCase();
   const old=best.get(key);
   if(!old||old.score<row.score||(old.score===row.score&&old.no>row.no))best.set(key,row);
 }
 return [...best.values()].sort((a,b)=>b.score-a.score||a.no-b.no);
}
