import {PALETTE,identity} from './engine.mjs?v=seed';

function asset(name){
 const i=new Image();i.decoding='async';i.src=new URL('./assets/'+name+'.webp',import.meta.url);
 return {i,ready:i.decode().catch(()=>null)};
}
const plates=Object.fromEntries(['barber','street','market','rail','repair','rider','portrait','rider-lan','portrait-lan','rider-wei','portrait-wei'].map(n=>[n,asset(n)]));
export const artReady=Promise.all(Object.values(plates).map(o=>o.ready));
const image=(g,id,...args)=>{const i=plates[id].i;if(i.naturalWidth)g.drawImage(i,...args);};
const rect=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
const line=(g,c,w,x,y,xx,yy)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();};
const type=(g,c,t,x,y,size=13)=>{g.fillStyle=c;g.font='700 '+size+'px "Microsoft YaHei",sans-serif';g.fillText(t,x,y);};
const rand=n=>{const a=Math.sin(n*12.9898+78.233)*43758.5453;return a-Math.floor(a);};
let noise=null;
function aging(g,w,h,p=.16){
 if(!noise){
  noise=document.createElement('canvas');noise.width=127;noise.height=113;
  const n=noise.getContext('2d'),d=n.createImageData(127,113);
  for(let i=0;i<d.data.length;i+=4){const r=rand(i);d.data[i]=d.data[i+1]=d.data[i+2]=r>.53?236:13;d.data[i+3]=Math.floor(18+70*r);}
  n.putImageData(d,0,0);
 }
 g.save();
 g.globalAlpha=p;g.fillStyle=g.createPattern(noise,'repeat');g.fillRect(0,0,w,h);g.restore();
 const v=g.createRadialGradient(w*.51,h*.45,h*.2,w*.5,h*.48,w*.63);
 v.addColorStop(0,'transparent');v.addColorStop(1,'#14100e85');
 rect(g,v,0,0,w,h);
}
function tone(hex,m){
 const rgb=[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*m));
 return 'rgb('+rgb.map(v=>Math.min(255,v)).join(',')+')';
}
function tuft(g,bx,by,tx,ty,sc,col,seed){
 const height=by-ty, spread=(10.7+rand(seed)*3.8)*sc, ox=(tx-bx), sway=(rand(seed+3)-.5)*18*sc;
 const fill=g.createLinearGradient(bx,by,tx,ty);
 fill.addColorStop(0,'#151319');fill.addColorStop(.28,tone(col,.4));fill.addColorStop(.74,tone(col,.92));fill.addColorStop(1,tone(col,.67));
 g.fillStyle=fill;g.beginPath();g.moveTo(bx-spread,by+4*sc);
 g.bezierCurveTo(bx-spread*1.13+ox*.32,by-height*.45,tx-spread*.54+sway,ty+height*.18,tx,ty);
 g.bezierCurveTo(tx+spread*.28+sway,ty+height*.23,bx+spread*.91+ox*.5,by-height*.33,bx+spread,by+3*sc);
 g.bezierCurveTo(bx+spread*.36,by+10*sc,bx-spread*.39,by+7*sc,bx-spread,by+4*sc);g.fill();
 for(let j=0;j<32;j++){
  const r=rand(seed+j*3), q=rand(seed+j*3+1), root=(r-.5)*spread*2.05;
  const ex=tx+(q-.5)*spread*.72,ey=ty+(r*r*14+q*2)*sc;
  g.strokeStyle=j%5===0?tone(col,1.18):tone(col,.4+q*.52);
  g.globalAlpha=j%5===0?.58:.52;g.lineWidth=(.26+.55*q)*sc;g.beginPath();
  g.moveTo(bx+root,by+(q-.25)*6*sc);
  g.bezierCurveTo(bx+root*.87+ox*.42,by-height*(.39+q*.12),ex+root*.46+sway,ey+height*.17,ex,ey);g.stroke();
 }
 g.globalAlpha=1;
 for(let j=0;j<7;j++){
  const r=rand(seed+220+j), ex=tx+(r-.5)*spread*1.46,ey=ty+(r-.41)*height*.22;
  g.strokeStyle=tone(col,.65+r*.43);g.globalAlpha=.61;g.lineWidth=.38*sc;g.beginPath();g.moveTo(bx+(r-.5)*spread,by+2*sc);g.quadraticCurveTo(tx+(r-.5)*spread*1.84,ty+height*.38,ex,ey);g.stroke();
 }
 g.globalAlpha=1;
}
export function hairTip(c,i,x,y,scale,h=c.h[i],wind=0){
 const cut=identity(c).cut;
 const f=[.27,.14,.42,.35,.18,.31][cut];
 const drift=[0,-7,4,-18,15,-12][cut];
 return [x+((2-i)*(10+h*f)+(i%2?4:-5)+drift)*scale-wind*(i<3?1:.4),y-h*scale];
}
function styledHair(g,c,h,x,y,scale,wind=0,editable=false){
 const points=[];
 for(let i=4;i>=0;i--){
  const bx=x+(2-i)*10*scale,[tx,ty]=hairTip(c,i,x,y,scale,h[i],wind);
  tuft(g,bx,y+(i===4?10:i===0?4:5+Math.abs(i-2))*scale,tx,ty,scale,PALETTE[c.color[i]],i*513+29+identity(c).cut*73);
  points.push({x:tx,y:ty,lock:c.locks&(1<<i)});
 }
 if(editable) for(const pt of points){
  g.fillStyle=pt.lock?'#d8aa66':'#eee2b9a5';g.beginPath();g.arc(pt.x,pt.y,2.75,0,Math.PI*2);g.fill();
 }
}
export function shopArt(g,c,w,h){
 rect(g,'#343a2c',0,0,w,h);image(g,'barber',0,0,w,h);
 const shade=g.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#1517140a');shade.addColorStop(.6,'#302b1910');shade.addColorStop(1,'#0c130f38');rect(g,shade,0,0,w,h);
 const {person}=identity(c);image(g,person.portrait,456-176*person.portraitX,223,176,168);
 styledHair(g,c,c.h,456,245,1.3,0,true);
 aging(g,w,h,.24);
 type(g,'#dcb786','录像 01  /  理发店',15,24,13);
}
function street(g,id,offset,w,h){
 const source=plates[id].i;
 rect(g,'#242d2a',0,0,w,h);
 if(source.naturalWidth){
  const dx=offset*.37, stripe=dx%w,n=Math.floor(dx/w);
  for(let i=0;i<=1;i++){
   const sx=i*w-stripe;
   g.save();
   if((n+i)%2){g.translate(sx+w,0);g.scale(-1,1);g.drawImage(source,0,0,w,h);}
   else g.drawImage(source,sx,0,w,h);
   g.restore();
  }
 }
 const dark=g.createLinearGradient(0,0,0,h);dark.addColorStop(0,'#11272826');dark.addColorStop(.7,'#202a1c0d');dark.addColorStop(1,'#14151071');rect(g,dark,0,0,w,h);
}
function shutter(g,x,y,w){
 const m=g.createLinearGradient(x,0,x+w,0);
 m.addColorStop(0,'#464638');m.addColorStop(.12,'#7b7e6c');m.addColorStop(.5,'#9d9981');m.addColorStop(1,'#575b50');
 rect(g,'#191c17bc',x+4,79,w+9,y-75);rect(g,'#292c23',x-6,76,w+11,8);rect(g,m,x,83,w,y-83);
 for(let j=87;j<y-1;j+=5){
   line(g,'#323830b0',1,x,j,x+w,j);line(g,'#bcb49150',.55,x,j+1,x+w,j+1);
 }
 rect(g,'#272d23',x-2,y-4,w+4,4);rect(g,'#9e8d65',x-1,y,w+2,1);
 for(let j=0;j<11;j++){const rx=x+rand(j+29)*w,ry=84+rand(j+100)*(y-85);rect(g,'#583e2960',rx,ry,1+rand(j+226)*3,6+rand(j)*9);}
}
function laundry(g,x,y,frame){
 const swing=Math.sin(frame*.07)*2.5;
 g.strokeStyle='#ad9d7d';g.lineWidth=1;g.beginPath();g.moveTo(x-29,y-2);g.quadraticCurveTo(x+8,y+4,x+58,y-3);g.stroke();
 for(const [dx,col,width,length] of [[0,'#c4ba9b',19,22],[24,'#697f73',15,19],[43,'#885643',9,16]]){
   const at=x+dx,gr=g.createLinearGradient(at,y,at+width,y+6);gr.addColorStop(0,col);gr.addColorStop(.48,'#695c4f');gr.addColorStop(.68,col);gr.addColorStop(1,'#9c8669');
   g.fillStyle=gr;g.beginPath();g.moveTo(at,y);g.lineTo(at+width,y);g.quadraticCurveTo(at+width+swing,y+length*.45,at+width+swing,y+length);g.quadraticCurveTo(at+width*.4+swing,y+length-3,at+swing,y+length+1);g.quadraticCurveTo(at+swing,y+length*.45,at,y);g.fill();
   rect(g,'#b09d76',at+3,y-3,2,6);
 }
}
export function roadArt(g,s,w,h){
 const offset=Math.max(0,s.x-161), lane=s.route, {person}=identity(s.c);
 street(g,lane.art,offset,w,h);
 for(const o of lane.objects){
  const x=o.x-offset;if(x< -320||x>w+65)continue;
  const roof=226-o.h*.62;
  if(o.k==='gate')shutter(g,x,roof,o.w);
  else if(o.k==='line')laundry(g,x,roof,s.t);
  else if(o.k==='signal'){
   const open=(s.open.get(o)??0)>s.t;
   rect(g,'#625345',x-4,roof-21,7,48);rect(g,open?'#a2a46c':'#a05032',x-6,roof-25,11,11);
   if(!open){
    line(g,'#aa7051',5,x,roof,x+o.w,roof);
    for(let j=8;j<o.w;j+=19)line(g,'#d0b492',4,x+j,roof-1,x+j+7,roof-1);
   }
   type(g,open?'#e1dcb5':'#e6b782',open?'已抬杆':'响铃抬杆',x-10,roof-33,12);
  }
  else if(o.k==='puddle'){
   g.fillStyle='#91a09b77';g.beginPath();g.ellipse(x+o.w*.54,346,o.w*.56,8,-.04,0,2*Math.PI);g.fill();
   for(let j=0;j<8;j++)line(g,'#d0ba8c47',.8,x+j*9,344+rand(j)*5,x+j*9+12,344+rand(j)*5);
   type(g,'#e4c589','水坑 · 减速',x,317,12);
  }
  else if(o.k==='supply'){
   rect(g,'#392f27',x-6,265,36,60);rect(g,'#86735a',x-10,260,45,4);
   for(let j=0;j<4;j++){rect(g,'#b9aa80',x-5+j*9,248+(j%2)*3,5,12-(j%2)*3);rect(g,'#6a302c',x-5+j*9,246+(j%2)*3,5,3);}
   type(g,'#e4c589',s.hit.has(o)?'已取发胶':'减速补胶',x-13,239,12);
  }
  else {
   for(let k=0;k<16;k++){
    const xx=x+((k*67+s.t*8)%o.w), yy=171+((k*31)%99);
    if(xx<0||xx>w)continue;
    g.strokeStyle=k%4===0?'#d4c9a795':'#b9bfb066';g.lineWidth=.7;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+3+rand(k)*7,yy-2);g.stroke();
   }
   type(g,'#c2c3a6','风口',x,142,12);
  }
 }
 const finish=lane.len-offset;
 if(finish<w+70){
  rect(g,'#483e30',finish-31,106,69,26);type(g,'#f0d4a3','照 相',finish-17,125,15);
  line(g,'#b39f78',2,finish,132,finish,299);
  const flash=g.createRadialGradient(finish,132,2,finish,132,57);flash.addColorStop(0,'#f6e2ae6b');flash.addColorStop(1,'#d5a86b00');rect(g,flash,finish-58,74,116,116);
 }
 const rx=s.x-offset, nx=rx-166*person.riderX, y=219, dx=s.duck?5:0;
 const shadow=g.createRadialGradient(nx+82,347,5,nx+82,347,68);shadow.addColorStop(0,'#11100faa');shadow.addColorStop(1,'#11100f00');g.save();g.translate(nx+82,347);g.scale(1,.23);g.translate(-nx-82,-347);rect(g,shadow,nx,273,166,148);g.restore();
 if(s.duck){
   const im=plates[person.sprite].i;
   if(im.naturalWidth){const cut=Math.round(im.naturalHeight*.31);g.drawImage(im,0,cut,im.naturalWidth,im.naturalHeight-cut,nx,y+40,166,88);g.save();g.translate(8,13);g.drawImage(im,0,0,im.naturalWidth,cut,nx,y,166,40);g.restore();}
 }else image(g,person.sprite,nx,y,166,128);
 styledHair(g,s.c,s.h,rx+dx,228+(s.duck?13:0),.62,s.v>6?4:0);
 if(s.t-s.hornAt<12){
   const f=(s.t-s.hornAt)/12;
   g.strokeStyle='rgba(210,185,125,'+(0.8*(1-f))+')';g.lineWidth=1.4;
   for(let i=0;i<3;i++){g.beginPath();g.arc(rx+75,278,9+i*6+f*12,-.58,.58);g.stroke();}
 }
 if(s.glueUntil>s.t)type(g,'#dccc96','发胶护风',rx-23,203,11);
 aging(g,w,h,.20);
 type(g,'#e2c7a1','●  录像  /  '+lane.name,15,23,13);
}
export function photo(canvas,c,h,arrival){
 const g=canvas.getContext('2d'),w=canvas.width,ht=canvas.height;
 rect(g,'#daceb0',0,0,w,ht);
 g.save();g.beginPath();g.rect(5,5,w-10,ht-25);g.clip();
 image(g,arrival?(['street','market','rail','repair'][c.route]||'street'):'barber',3,0,w-6,ht+3);
 rect(g,arrival?'#302b244e':'#4a443561',5,5,w-10,ht-10);
 const {person}=identity(c);image(g,person.portrait,w*.51-104*person.portraitX,63,104,96);
 styledHair(g,c,h,w*.51,74,.58,0);
 aging(g,w,ht,.22);g.restore();
 type(g,'#544534',arrival?'到场照  /  曝光 02':'出门前  /  曝光 01',9,ht-6,10);
}
