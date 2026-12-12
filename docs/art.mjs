import {identity} from './engine.mjs?v=ink';
import {ink,poly,box,dot,lines,text,salon,city,palette} from './sets.mjs?v=ink';
export const artReady=Promise.resolve();
const DYES=[
 ['#75214e','#db506d','#ff9b8b'],['#473879','#8467bd','#c3a6de'],['#8c542e','#dda94e','#ffdd8d'],
 ['#24555c','#559994','#8bd0b2'],['#873b4d','#cc6655','#f5a77a'],['#452e47','#78546a','#bc8892']
];
const FACES=[
 {skin:'#dc946d',shade:'#af6266',jacket:'#547f90',dark:'#365266',tee:'#f1d1a0',jaw:0,eye:-1},
 {skin:'#edab7a',shade:'#c07469',jacket:'#c55e62',dark:'#803e5a',tee:'#f7d7a3',jaw:-3,eye:0},
 {skin:'#cc8c6a',shade:'#a25d65',jacket:'#789e78',dark:'#456460',tee:'#f0cb85',jaw:5,eye:2}
];
const fit=c=>FACES[Math.max(0,['阿胜','阿兰','小韦'].indexOf(identity(c).person.name))];
function curve(g,fill,stroke,width,draw){
 g.beginPath();draw(g);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.stroke();}
}
const SWEEP=[-.15,.04,-.23,-.36,.28,-.26], OPEN=[.33,.22,.43,.16,.26,.38], RISE=[1.02,1.10,.82,.55,.91,.96];
export function hairTip(c,i,x,y,s,h=c.h[i],wind=0){
 const k=identity(c).cut;
 return [x+((2-i)*(11+h*OPEN[k])+h*SWEEP[k]+(i%2?-3:4))*s-wind,y-(h*(s<=.65?1:RISE[k])+6)*s];
}
function mane(g,c,h,x,y,s,wind=0,grip=false){
 const k=identity(c).cut;
 const points=[];
 // One continuous fringe joins the forehead and temples; the tufts grow out of it.
 curve(g,DYES[c.color[2]][0],ink,3.1*s,g=>{
  g.moveTo(x-37*s,y+19*s);g.bezierCurveTo(x-44*s,y-12*s,x-22*s,y-25*s,x+5*s,y-24*s);
  g.bezierCurveTo(x+32*s,y-23*s,x+37*s,y-8*s,x+35*s,y+6*s);
  g.quadraticCurveTo(x+24*s,y+10*s,x+17*s,y+18*s);
  g.quadraticCurveTo(x-2*s,y+9*s,x-25*s,y+18*s);g.lineTo(x-30*s,y+28*s);g.closePath();
 });
 for(let i=4;i>=0;i--){
   const [tx,ty]=hairTip(c,i,x,y,s,h[i],wind);
   const by=y-2*s, bx=x+(2-i)*11*s;
   const [deep,mid,hi]=DYES[c.color[i]];
   const dx=tx-bx,dy=by-ty,f=(11+(k+i*3)%8)*s, curl=[-.28,.10,-.54,-.45,.42,-.38][k];
   curve(g,deep,ink,2.8*s,g=>{
     g.moveTo(bx-f*.8,by+7*s);
     g.bezierCurveTo(bx-f*1.6+dx*.14,by-dy*.36,tx-f*1.1+dx*curl,ty+dy*.27,tx,ty);
     g.bezierCurveTo(tx+f*.33,ty+dy*.24,bx+f+dx*.48,by-dy*.49,bx+f,by+3*s);
     g.quadraticCurveTo(bx+f*.2,by+12*s,bx-f*.8,by+7*s);g.closePath();
   });
   curve(g,mid,null,0,g=>{
     g.moveTo(bx-f*.67,by+3*s);
     g.bezierCurveTo(bx-f+dx*.32,by-dy*.33,tx-f*.58+dx*curl,ty+dy*.37,tx,ty+3*s);
     g.quadraticCurveTo(bx+f*.8,by-dy*.51,bx+f*.64,by-1*s);
     g.quadraticCurveTo(bx,by+9*s,bx-f*.67,by+3*s);g.closePath();
   });
   if(h[i]>21)curve(g,null,hi,1.45*s,g=>{
     g.moveTo(bx-f*.45,by-5*s);g.quadraticCurveTo(bx+dx*.55-f*.6,by-dy*.61,tx-f*.34,ty+dy*.24);
   });
   points.push([tx,ty,Boolean(c.locks&(1<<i))]);
 }
 curve(g,DYES[c.color[0]][0],null,0,g=>{
   g.moveTo(x-28*s,y+7*s);g.quadraticCurveTo(x+10*s,y+1*s,x+34*s,y+1*s);g.quadraticCurveTo(x+23*s,y+16*s,x+9*s,y+17*s);
   g.quadraticCurveTo(x-6*s,y+10*s,x-28*s,y+21*s);g.closePath();
 });
 if(grip)for(const [tx,ty,lock] of points)dot(g,lock?'#ffd37c':'#efdcc8',tx,ty,2.6,2.6,ink,1);
}
function head(g,c,h,x,y,s,wind=0,grip=false){
 const p=fit(c), j=p.jaw;
 g.save();g.translate(x,y);g.scale(s,s);
 curve(g,p.skin,ink,3,g=>{
  g.moveTo(-34,21);g.bezierCurveTo(-31,-17,15,-24,29,7);g.quadraticCurveTo(32,18,31,25);
  g.lineTo(37,33);g.quadraticCurveTo(39,37,31,40);g.quadraticCurveTo(29,58+j,15,60+j);
  g.quadraticCurveTo(-15,63,-27,43);g.closePath();
 });
 poly(g,p.shade,[[-27,25],[-16,45],[1,59],[-14,57],[-26,47]],null);
 dot(g,p.skin,-29,32,8,10,ink,2);lines(g,p.shade,2,[-31,29],[-26,31],[-28,35]);
 lines(g,ink,2.5,[11,22+p.eye],[25,20+p.eye]);lines(g,ink,1.7,[15,29+p.eye],[26,27+p.eye]);dot(g,ink,22,28+p.eye,2.3,3.5);
 lines(g,'#814851',1.8,[19,47],[28,47]);dot(g,p.shade,10,41,7,2.8);
 if(j<0){dot(g,'#f4c76e',-29,42,3.1,4.2,ink,1);lines(g,ink,1.3,[22,27],[28,25]);}
 if(j>0){dot(g,ink,3,40,1.6,1.6);lines(g,p.shade,1.4,[5,51],[12,54]);}
 g.restore();
 mane(g,c,h,x,y,s,wind,grip);
}
function bust(g,c,h,x,y,s,grip=false){
 const p=fit(c);
 g.save();g.translate(x,y);g.scale(s,s);
 curve(g,p.jacket,ink,3.5,g=>{
  g.moveTo(-81,106);g.quadraticCurveTo(-73,77,-29,69);g.lineTo(-19,53);g.lineTo(17,55);
  g.lineTo(26,69);g.quadraticCurveTo(63,75,76,106);g.lineTo(81,119);g.lineTo(-83,119);g.closePath();
 });
 poly(g,p.tee,[[-18,67],[20,66],[36,119],[-14,119]],ink,2.2);
 poly(g,p.dark,[[-30,66],[-14,69],[-10,96],[-24,87],[-34,92],[-41,72]],ink,2.2);
 poly(g,p.dark,[[21,66],[33,70],[41,85],[29,87],[38,96],[31,111]],ink,2.2);
 lines(g,ink,2,[-59,100],[-61,116]);lines(g,ink,2,[57,100],[61,116]);
 box(g,p.dark,-54,97,18,12,ink,1.4);box(g,p.tee,-50,98,10,3);
 g.restore();
 head(g,c,h,x,y,s,0,grip);
}
export function shopArt(g,c,w,h){
 salon(g,w,h);g.save();g.beginPath();g.rect(255,55,402,237);g.rect(255,290,402,32);g.clip();
 bust(g,c,c.h,456,207,1.12,false);g.restore();
 const {person}=identity(c);
 box(g,'#27263d',349,318,214,32,ink,2);text(g,person.name+'  /  '+person.note,456,339,13,'#f5cca1','center');
 // The dots are smaller than the locks of hair and only serve as drag anchors in the mirror.
 for(let i=0;i<5;i++){const [xx,yy]=hairTip(c,i,456,207,1.12);if(yy>54)dot(g,c.locks&(1<<i)?'#ffce7d':'#efdfc0b3',xx,yy,2.5,2.5,ink,1);}
}
function wheel(g,x,y,t){
 dot(g,'#212338',x,y,23,23,'#15182b',3);
 dot(g,'#5b5269',x,y,15.7,15.7,'#a48b92',2.5);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3+t*.47;lines(g,'#c6a98f',1.1,[x,y],[x+14*Math.cos(a),y+14*Math.sin(a)]);
 }
 dot(g,'#e1a57d',x,y,4,4,ink,1.5);
}
function bike(g,s,x,y){
 const p=fit(s.c), bend=s.duck?13:0;
 g.save();g.translate(x,y);
 dot(g,'#29283b',14,102,79,10);
 wheel(g,-47,83,s.t);wheel(g,66,83,s.t);
 lines(g,ink,7,[-49,83],[-21,60],[15,80],[51,56],[67,83]);
 lines(g,'#c4a491',3,[-49,83],[-21,61],[16,79],[52,55],[67,83]);
 poly(g,'#a5575a',[[-58,52],[-23,51],[4,57],[-2,77],[-34,76]],ink,3.3);
 poly(g,'#df7770',[[6,47],[29,41],[49,47],[44,63],[16,65],[1,58]],ink,3.5);
 lines(g,'#ffb281',2.2,[12,50],[31,46],[42,49]);
 box(g,ink,-54,47,48,8);box(g,'#c6a08a',-1,69,29,11,ink,2);
 for(let i=0;i<3;i++)lines(g,'#756477',1.1,[4,71+i*3],[25,71+i*3]);
 lines(g,ink,4,[52,52],[45,25],[37,25]);dot(g,'#f4c582',50,43,8,7,ink,2);
 poly(g,'#f5c57a24',[[54,42],[152,15],[151,104],[54,49]],null);
 poly(g,'#46455f',[[-32,38],[-10,36],[17,54],[6,73],[-11,73],[-7,58],[-26,52]],ink,3);
 poly(g,'#26334b',[[6,67],[18,67],[23,76],[1,78]],ink,2);
 curve(g,p.jacket,ink,3,g=>{
   g.moveTo(-35,42);g.quadraticCurveTo(-36,23,-25,7+bend);g.lineTo(0,6+bend);
   g.quadraticCurveTo(16,13+bend*.2,25,29);g.lineTo(42,25);g.lineTo(45,33);
   g.lineTo(23,39);g.quadraticCurveTo(15,39,3,25+bend*.4);g.lineTo(-14,44);g.closePath();
 });
 dot(g,p.skin,43,28,6,4.5,ink,1.5);
 g.restore();
 head(g,s.c,s.h,x-17+(s.duck?7:0),y-5+bend,.62,s.v>6?5:0);
}
function sign(g,label,x,y){
 g.font='900 12px system-ui';const w=g.measureText(label).width+14;
 box(g,'#f4c987',x-w/2,y-13,w,18,ink,2);text(g,label,x,y,11,ink,'center');
}
function hazard(g,s,o,x){
 const y=234.4-o.h*.62;
 if(o.k==='gate'){
  box(g,'#32263e',x-5,78,o.w+11,y-75,ink,2);box(g,'#977690',x,88,o.w,y-88,ink,2);
  for(let i=95;i<y-1;i+=8){lines(g,'#c59ba1',1.7,[x+2,i],[x+o.w-2,i]);lines(g,'#62506e',1.4,[x+2,i+2],[x+o.w-2,i+2]);}
  box(g,'#e49270',x-3,y-3,o.w+6,5,ink,2);sign(g,'低头',x+o.w*.5,79);
 } else if(o.k==='line'){
  lines(g,'#f5d4ab',1.5,[x-21,y-2],[x+20,y+3],[x+66,y-2]);
  poly(g,'#d4847c',[[x,y],[x+18,y+1],[x+19,y+20],[x+3,y+24]],ink,1.5);
  poly(g,'#6f9c9c',[[x+27,y+1],[x+48,y-1],[x+49,y+16],[x+25,y+15]],ink,1.5);
 } else if(o.k==='signal'){
  const open=(s.open.get(o)??0)>s.t;
  box(g,'#69546a',x-5,y-17,11,55,ink,2);dot(g,open?'#9ed1a4':'#ed8074',x,y-18,6,6,ink,2);
  if(!open){box(g,'#dca177',x+3,y-1,o.w,6,ink,2);for(let i=8;i<o.w;i+=18)box(g,'#a65f6c',x+i,y,o.w-i>7?7:o.w-i,4);}
  sign(g,open?'已抬杆':'鸣笛',x+o.w/2,y-24);
 } else if(o.k==='puddle'){
  dot(g,'#6885a0',x+o.w*.50,329,o.w*.56,9,ink,2);lines(g,'#a8b3ac',1.6,[x+8,327],[x+25,325],[x+44,327]);sign(g,'轻刹',x+o.w*.53,310);
 } else if(o.k==='supply'){
  box(g,'#d08573',x-9,267,48,42,ink,3);box(g,'#eac18d',x-12,264,54,7,ink,2);
  for(let i=0;i<3;i++){box(g,'#9cb09a',x-3+i*12,248,8,16,ink,1);box(g,'#ae6270',x-2+i*12,246,6,4,ink,1);}
  sign(g,s.hit.has(o)?'已拿到':'补发胶',x+14,236);
 } else {
  for(let k=0;k<11;k++){const xx=x+((k*49+s.t*12)%o.w),yy=135+(k*37)%108;lines(g,'#edd3ba79',1.7,[xx,yy],[xx+14,yy-3]);}
  sign(g,'侧风',x+34,140);
 }
}
export function roadArt(g,s,w,h){
 const offset=Math.max(0,s.x-160), x=s.x-offset, r=s.route;
 city(g,s.c.route,offset,w,h);
 r.objects.forEach(o=>{const at=o.x-offset;if(at< -360||at>w+90)return;hazard(g,s,o,at);});
 const finish=r.len-offset;
 if(finish<w+85){
  lines(g,'#fad380',3,[finish,113],[finish,345]);
  box(g,'#dc8575',finish-30,110,60,24,ink,3);text(g,'照 相',finish,127,13,ink,'center');
  dot(g,'#f5d38166',finish,147,21,11);
 }
 bike(g,s,x+17,245);
 if(s.t-s.hornAt<12){
  const a=(s.t-s.hornAt)/12;g.strokeStyle='#f2cd8b';g.lineWidth=2;
  for(let i=0;i<3;i++){g.beginPath();g.arc(x+77,280,11+i*8+a*9,-.5,.5);g.stroke();}
 }
 if(s.glueUntil>s.t)sign(g,'发胶有效',x,205);
 box(g,ink,12,10,141,26);text(g,r.name,21,28,13,'#ffcc94');
}
export function photo(canvas,c,h,after){
 const g=canvas.getContext('2d'),w=canvas.width,ht=canvas.height,p=palette(c.route);
 box(g,'#f2d4a2',0,0,w,ht);box(g,after?p.mist:'#577e79',6,6,w-12,ht-29,ink,2);
 g.save();g.beginPath();g.rect(7,7,w-14,ht-31);g.clip();
 dot(g,after?'#ceb09a':'#89a99b',w*.52,ht*.39,67,65);
 bust(g,c,h,w*.52,67,.55);g.restore();
 text(g,after?'到场  ·  底片 02':'出门  ·  底片 01',10,ht-7,10,'#473149');
 text(g,'94',w-11,ht-7,10,'#ad6570','right');
}
