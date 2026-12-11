import {PALETTE,ROUTES} from './engine.mjs';
const rect=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
const path=(g,c,points)=>{g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);g.closePath();g.fill();};
const label=(g,c,t,x,y,size=18)=>{g.fillStyle=c;g.font='900 '+size+'px monospace';g.fillText(t,x,y);};
function ellipse(g,c,x,y,rx,ry){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
export function hair(g,c,h,x,y,wind=0,editable=false){
 for(let i=4;i>=0;i--){
   const bx=x+(2-i)*13, ex=bx+(2-i)*h[i]*.25-wind*(i<3?1:.4),ey=y-h[i];
   path(g,'#140f17',[[bx-13,y+9],[ex-4,ey-4],[ex+8,ey+4],[bx+12,y+14]]);
   path(g,PALETTE[c.color[i]],[[bx-11,y+5],[ex,ey],[ex+6,ey+14],[bx+10,y+8]]);
   path(g,'#fff3',[[bx-6,y],[ex,ey+3],[bx-2,y+4]]);
   if(editable){ellipse(g,c.locks&(1<<i)?'#edf664':'#fff7',ex,ey,4,4);}
 }
}
export function rider(g,c,h,x,y,opt={}){
 g.save();g.translate(x,y);
 const dy=opt.duck?20:0, lean=opt.duck?14:0;
 if(opt.bike){
   for(const w of [-46,45]){ellipse(g,'#17121b',w,81,22,22);ellipse(g,'#b4a6ae',w,81,16,16);ellipse(g,'#2d2232',w,81,12,12);}
   path(g,'#fb754b',[[-49,65],[4,65],[24,39],[36,42],[50,76],[37,78],[28,55],[12,80],[-54,80]]);
   rect(g,'#aaa0aa',27,30,5,20);rect(g,'#1c1420',23,27,21,5);
 }
 path(g,'#302440',[[-34,16],[18+lean,17],[25,53],[-41,56]]);
 path(g,'#e58b70',[[-18+lean,12+dy],[11+lean,11+dy],[21+lean,36+dy],[-13+lean,39+dy]]);
 path(g,'#e7a68a',[[-23+lean,-1+dy],[14+lean,-4+dy],[25+lean,10+dy],[29+lean,16+dy],[22+lean,23+dy],[20+lean,33+dy],[-15+lean,29+dy],[-23+lean,17+dy]]);
 path(g,'#913d67',[[-23+lean,2+dy],[-6+lean,0+dy],[-10+lean,20+dy],[-18+lean,22+dy]]);
 rect(g,'#281629',12+lean,10+dy,9,3);rect(g,'#40222d',20+lean,24+dy,4,2);
 hair(g,c,h,lean,dy,opt.wind??0,opt.editable);
 g.restore();
}
function dots(g,x,y,n){for(let i=0;i<n;i++){let xx=(i*283+75)%850, yy=(i*79+17)%92;rect(g,i%5?'#75516e':'#e6cfb9',x+xx,y+yy,i%5?2:4,2);}}
export function shopArt(g,c,w,h){
 rect(g,'#221833',0,0,w,h);for(let i=0;i<w;i+=34){rect(g,'#3e273d',i,0,2,h);for(let j=0;j<h;j+=34)rect(g,'#3e273d',i,j,32,1);}
 rect(g,'#171420',92,30,728,360);rect(g,'#af577d',103,40,706,310);rect(g,'#39213d',109,46,694,298);
 const grad=g.createLinearGradient(0,50,0,340);grad.addColorStop(0,'#4d3056');grad.addColorStop(1,'#261c3a');g.fillStyle=grad;g.fillRect(115,52,682,286);
 rect(g,'#7a4c72',135,79,138,3);rect(g,'#7a4c72',653,79,117,3);rect(g,'#7a4c72',135,307,138,3);rect(g,'#7a4c72',653,307,117,3);
 label(g,'#f2c5b7','LAST HAIRCUT',145,108,15);label(g,'#eaf06c','02:07 AM',678,108,15);
 rect(g,'#311928',335,313,240,27);rect(g,'#6c3a63',355,309,189,6);
 g.save();g.translate(456,245);g.scale(1.3,1.3);rider(g,c,c.h,0,0,{editable:true});g.restore();
 rect(g,'#4e2d45',87,353,738,22);rect(g,'#d86591',87,351,738,3);label(g,'#f5beda','01   MIRROR ROOM',120,372,12);
}
export function roadArt(g,s,w,h){
 rect(g,'#21182d',0,0,w,h);dots(g,0,25,63);
 const offset=Math.max(0,s.x-161), par=offset*.33;
 for(let i=-1;i<12;i++){
   const x=i*108-(par%108),ht=100+(i*41+200)%90;
   rect(g,i%2?'#30213a':'#35243e',x,300-ht,104,ht);
   for(let j=0;j<3;j++)for(let k=0;k<2;k++)rect(g,(i+j+k)%3?'#53354a':'#ab715b',x+13+j*27,324-ht+k*35,11,10);
   rect(g,'#665163',x,294,103,5);rect(g,'#1d1824',x+15,251,70,43);
 }
 const floor=336; rect(g,'#362734',0,300,w,36);rect(g,'#a46177',0,331,w,5);rect(g,'#1a1923',0,floor,w,74);
 for(let i=-1;i<15;i++)rect(g,'#71515e',i*75-(offset%75),384,40,3);
 for(const o of ROUTES[s.c.route].objects){
   const sx=o.x-offset; if(sx<-320||sx>w+50)continue;
   const roof=228-o.h;
   if(o.k==='gate'){
     rect(g,'#412a40',sx-9,112,o.w+18,roof-112);for(let j=113;j<roof;j+=8)rect(g,'#79506b',sx-8,j,o.w+16,2);
     rect(g,'#ffad6b',sx-7,roof-4,o.w+14,4);label(g,'#f7d7a4','门',sx+7,107,19);
   } else if(o.k==='line'){
     rect(g,'#9e657e',sx-11,roof,57,2);rect(g,'#b84484',sx+4,roof+2,16,17);rect(g,'#7e527f',sx+32,roof+2,11,24);
   } else {
     for(let k=0;k<8;k++)rect(g,'#d2c9ee6b',sx+((k*53+s.t*13)%o.w),149+k*14,24+k,2);
     label(g,'#9cd9d9','WIND',sx,133,15);
   }
 }
 const finish=ROUTES[s.c.route].len-offset;if(finish<w+70){rect(g,'#e6ef66',finish,100,5,236);label(g,'#e6ef66','FLASH',finish-65,89,18);}
 const rx=s.x-offset;
 rider(g,s.c,s.h,rx,231,{bike:true,duck:s.duck,wind:s.v>6?6:0});
 label(g,'#f2bec9',ROUTES[s.c.route].name,16,32,19);
}
export function photo(canvas,c,h,arrival){
 const g=canvas.getContext('2d'),w=canvas.width,ht=canvas.height;
 rect(g,'#f6e5cb',0,0,w,ht);rect(g,arrival?'#3a2440':'#59364b',6,6,w-12,ht-26);
 for(let i=0;i<9;i++)rect(g,'#fff1',12+(36*i)%w,14+(59*i)%92,16,2);
 g.save();g.translate(w*.51,ht*.7);g.scale(.76,.76);rider(g,c,h,0,0);g.restore();
 label(g,'#482a4a',arrival?'KILL MATE / AFTER':'KILL MATE / BEFORE',8,ht-6,10);
}