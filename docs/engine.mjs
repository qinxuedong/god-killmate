export const PALETTE=['#963d41','#78608d','#b49a57','#4f8780','#a15839','#a5987c'];
export const THEMES=[
 {name:'逆风倒刺', desc:'后脑最长，额前留短。', target:[27,51,96,90,58]},
 {name:'霓虹城墙', desc:'中间三束削齐，轮廓像屋顶。',target:[51,81,81,81,51]},
 {name:'向前倒但不倒地', desc:'刘海最高，往后逐束降低。',target:[99,78,55,35,22]}
];
export const ROUTES=[
 {name:'卷帘门街',len:2020, objects:[{x:390,w:66,h:70,k:'gate'},{x:740,w:18,h:82,k:'line'},{x:1100,w:310,h:0,k:'wind'},{x:1530,w:72,h:59,k:'gate'},{x:1800,w:14,h:73,k:'line'}]},
 {name:'夜市后巷',len:2220, objects:[{x:350,w:285,h:0,k:'wind'},{x:780,w:16,h:72,k:'line'},{x:1120,w:76,h:79,k:'gate'},{x:1500,w:220,h:0,k:'wind'},{x:1900,w:18,h:65,k:'line'}]}
];
export const TICK=50, LIMIT=520, MAX=520;
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export function configOK(c){
 return c && Number.isInteger(c.theme)&&c.theme>=0&&c.theme<THEMES.length&&Number.isInteger(c.route)&&c.route>=0&&c.route<ROUTES.length&&Array.isArray(c.h)&&c.h.length===5&&c.h.every(v=>Number.isInteger(v)&&v>=8&&v<=112)&&Array.isArray(c.color)&&c.color.length===5&&c.color.every(v=>Number.isInteger(v)&&v>=0&&v<PALETTE.length)&&Number.isInteger(c.locks)&&c.locks>=0&&c.locks<32&&c.locks.toString(2).replace(/0/g,'').length<=2;
}
export function start(c){
 if(!configOK(c))throw new Error('Invalid rider');
 return {c,x:0,t:0,v:2,h:[...c.h],done:false,hit:new Set(),log:[],duck:false};
}
export function step(s,bits){
 if(s.done)return s;
 const old=s.x, route=ROUTES[s.c.route];
 s.t++; s.duck=Boolean(bits&2);
 s.v=clamp(s.v+((bits&1)&&!s.duck?0.35:-0.16),2,9.25);
 s.x=old+s.v;
 const height=(s.duck?42:62);
 for(const o of route.objects){
   if(o.k==='wind'){
     if(s.x>=o.x&&s.x<=o.x+o.w&&s.v>=5&&s.t%4===0){
       if(!s.hit.has(o)) {s.hit.add(o);s.log.push('大风：没定型的发束被压向后方');}
       s.h=s.h.map((h,i)=>s.c.locks&(1<<i)?h:Math.max(8,h-(i<3?2:0.6)));
     } continue;
   }
   if(s.hit.has(o)||old>o.x+o.w||s.x<o.x)continue;
   const limit=Math.max(8,o.h+65-height);
   const hit=s.h.map((h,i)=>({i,h})).filter(x=>x.h>limit);
   if(!hit.length)continue;
   s.hit.add(o);
   if(o.k==='gate'){
     for(const {i} of hit)s.h[i]=Math.max(8,limit-(s.v>7?9:0));
     s.log.push(s.v>7?'卷帘门：太快，多削了一截':'卷帘门：低速削出了平顶');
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
 const finish=s.x>=ROUTES[s.c.route].len;
 return {style,finish,arrival:finish?20:0,score:style+(finish?20:0),t:s.t,h:s.h.map(Math.round)};
}
export function putEvent(events,t,bits){
 if(events.at(-1)?.[1]!==bits)events.push([t,bits]);
}
export function replay(c,events){
 if(!configOK(c)||!Array.isArray(events)||!events.length||events.length>MAX||events[0]?.[0]!==0) return null;
 let prior=-1, prev=-1;
 for(const e of events){
   if(!Array.isArray(e)||e.length!==2||!Number.isInteger(e[0])||e[0]<=prior||e[0]>=LIMIT||!Number.isInteger(e[1])||e[1]<0||e[1]>3||e[1]===prev)return null;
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
   const m=issue.body.match(/(?:^|\n)KM1:([\x20-\x7e]+)(?:\r?\n|$)/);
   if(!m)continue;
   let d;try{d=JSON.parse(m[1]);}catch{continue}
   const login=issue.user?.login;
   if(typeof login!=='string'||!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(login)||!Number.isSafeInteger(issue.number)||issue.number<=0||!d||d.v!==1)continue;
   if(typeof d.z!=='string'||d.z.length%3!==0||d.z.length>MAX*3||!(/^[0-9a-z]+$/).test(d.z))continue;
   const slots=d.z.match(/.{3}/g).map(z=>parseInt(z,36));
   const r=replay(d.c,slots.map(v=>[Math.floor(v/4),v%4])); if(!r?.finish)continue;
   const row={login,no:issue.number,c:d.c,score:r.score,h:r.h,t:r.t};
   const key=d.c.theme+':'+login.toLowerCase();
   const old=best.get(key);
   if(!old||old.score<row.score||(old.score===row.score&&old.no>row.no))best.set(key,row);
 }
 return [...best.values()].sort((a,b)=>b.score-a.score||a.no-b.no);
}
