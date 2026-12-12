const I='#202039';
export const ink=I;
export function poly(g,fill,pts,edge=I,w=3){
 g.beginPath();g.moveTo(...pts[0]);pts.slice(1).forEach(p=>g.lineTo(...p));g.closePath();
 if(fill){g.fillStyle=fill;g.fill()}if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke()}
}
export function box(g,fill,x,y,w,h,edge=null,t=3){g.fillStyle=fill;g.fillRect(x,y,w,h);if(edge){g.strokeStyle=edge;g.lineWidth=t;g.strokeRect(x,y,w,h)}}
export function dot(g,fill,x,y,rx,ry,edge=null,t=3){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}if(edge){g.strokeStyle=edge;g.lineWidth=t;g.stroke()}}
export function lines(g,color,w,...pts){g.strokeStyle=color;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.stroke()}
export function text(g,s,x,y,size,fill=I,align='left'){
 g.textAlign=align;g.fillStyle=fill;g.font='900 '+size+'px system-ui,"Microsoft YaHei",sans-serif';g.fillText(s,x,y);g.textAlign='left';
}
const deco=(g,x,y)=>{lines(g,'#f9e7ad',1,[x-5,y],[x+5,y]);lines(g,'#f9e7ad',1,[x,y-5],[x,y+5])};
export function salon(g,w,h){
 box(g,'#332842',0,0,w,h);box(g,'#df966b',13,11,886,317,I,4);box(g,'#efb688',14,13,883,109);
 for(let y=119;y<=315;y+=33){
  box(g,'#77a398',14,y,884,31);
  for(let x=16+(y%2?0:19);x<893;x+=43)box(g,'#a9b7a3',x,y,1,31);
 }
 box(g,'#233042',0,327,w,83);for(let y=328;y<h;y+=15){box(g,y%2?'#3c455b':'#485269',0,y,w,2);for(let x=(y%2?12:40);x<w;x+=58)box(g,'#1c2b3c',x,y,2,13);}
 box(g,'#342440',0,0,w,11);box(g,'#342440',0,0,13,333);box(g,'#342440',899,0,13,333);
 box(g,'#442f48',240,50,434,264,I,5);box(g,'#edb579',246,49,420,253,I,5);box(g,'#527979',254,55,404,236,I,3);box(g,'#6e9991',258,60,395,76);
 poly(g,'#90aea077',[[258,135],[350,61],[397,61],[269,191],[258,180]],null);
 poly(g,'#94b9af55',[[554,59],[634,59],[655,61],[496,291],[442,291]],null);
 lines(g,'#dddbb799',3,[289,135],[340,83]);lines(g,'#dddbb772',2,[568,111],[600,72]);
 box(g,'#463947',331,26,250,14,I,4);box(g,'#fff1b7',339,28,234,7);lines(g,'#efba7b',2,[345,42],[574,42]);
 box(g,'#aa5b49',38,65,118,246,I,4);box(g,'#d57e61',45,80,104,224,I,3);
 for(let j=0;j<3;j++){
  const y=139+j*55;box(g,'#f1b67e',41,y,113,6,I,2);
  for(let i=0;i<3;i++){const cols=['#ead3a2','#7c9b91','#aa574c'];box(g,cols[(i+j)%3],53+i*30,y-26+(i%2)*4,18,25-(i%2)*4,I,2);box(g,'#30283b',58+i*30,y-31+(i%2)*4,8,5);}
 }
 box(g,'#503551',730,69,131,61,I,3);box(g,'#eacca0',736,75,119,49);text(g,'红星理发',795,108,23,'#7b414a','center');
 lines(g,I,3,[760,163],[846,163]);
 poly(g,'#ad6058',[[769,162],[792,164],[792,232],[781,226],[770,232]],I,2);
 box(g,'#a65c4d',710,274,179,57,I,4);box(g,'#eaac7b',702,267,196,9,I,3);
 box(g,'#c7b38b',749,229,25,38,I,3);box(g,'#a65554',748,224,27,7,I,2);
 dot(g,'#f2c37c',812,262,27,7,I,3);box(g,'#492f45',776,285,45,3);
 box(g,'#d28864',216,311,478,13,I,4);box(g,'#593e55',212,323,490,17,I,4);
 text(g,'01 / 红星理发室',19,390,13,'#e5ac87');
}
const DIST=[
 {sky:'#38294c',mist:'#674565',wall:'#a35f62',lit:'#eb9c70',shade:'#5e4863',lamp:'#ffc583',title:'卷帘门街'},
 {sky:'#233e54',mist:'#4d6872',wall:'#6d8d81',lit:'#e5ad75',shade:'#45625d',lamp:'#ffcc83',title:'夜市后巷'},
 {sky:'#372c55',mist:'#6d5b81',wall:'#8b7489',lit:'#d1b798',shade:'#50445e',lamp:'#f7d083',title:'货站围墙'},
 {sky:'#223653',mist:'#485d79',wall:'#6e8192',lit:'#dc9978',shade:'#35485d',lamp:'#f8bc79',title:'机修厂宿舍'}
];
export const palette=n=>DIST[n]||DIST[0];
const sheets=new Map();
function makeTile(n){
 const p=palette(n), cv=document.createElement('canvas');cv.width=912;cv.height=310;const g=cv.getContext('2d');g.lineJoin='round';
 for(let i=0;i<7;i++){
  const x=i*134-3,y=101+((i*53+n*23)%64);
  box(g,p.wall,x,y,134,211-y,I,3);
  box(g,p.shade,x,y+3,132,8);
  for(let j=0;j<2;j++){
   const wx=x+14+j*55,wy=y+19;
   box(g,i%3===j?p.lit:p.shade,wx,wy,32,21,I,2);
   lines(g,I,1,[wx+15,wy],[wx+15,wy+21]);
   lines(g,I,1,[wx,wy+10],[wx+32,wy+10]);
  }
  box(g,p.shade,x+5,211,122,93,I,2);
  if(n===2){
   box(g,'#8d7c7c',x+5,228,122,75,I,2);
   for(let k=0;k<5;k++)box(g,'#6a6476',x+5,231+k*16,122,1);
   if(i%3===1){for(let k=0;k<7;k++)lines(g,'#3e3d58',2,[x+19+k*15,217],[x+19+k*15,274]);}
   if(i===3){box(g,'#c9ad86',x+21,241,89,27,I,2);text(g,'县城货站',x+65,260,13,I,'center');}
  }else if(n===3){
   box(g,'#34495e',x+17,231,96,52,I,3);
   for(let j=0;j<4;j++)box(g,j%3===0&&i%2?'#f6b484':'#809e99',x+22+j*22,237,16,26,I,1);
   if(i===1)text(g,'机修厂',x+63,288,17,'#eed2a8','center');
  }else{
   const sig=n===0?['鞋铺','理发','照相','百货','茶水','修锁','小卖部']:['夜宵','酱菜','副食','杂货','豆浆','修伞','菜摊'];
   const col=i%2?p.lit:'#c08079';
   box(g,col,x+8,206,113,22,I,2);text(g,sig[i],x+65,222,13,'#412f48','center');
   if(n===1){
    poly(g,i%2?'#b87064':'#a79b73',[[x+9,228],[x+120,228],[x+128,244],[x+2,244]],I,2);
    for(let j=0;j<4;j++)lines(g,'#4c3b4d',1,[x+19+j*26,229],[x+14+j*29,243]);
    box(g,'#483f50',x+14,252,96,47);box(g,p.lit,x+27,254,48,13);
   }else{
    box(g,i%2?'#9c7b83':'#79627b',x+21,235,86,67,I,2);
    for(let j=0;j<7;j++)box(g,'#646078',x+23,239+j*8,82,1);
   }
  }
  if(i===1||i===5){
   lines(g,'#242941',4,[x+118,301],[x+118,151],[x+100,149]);
   dot(g,p.lamp,x+98,151,8,3);poly(g,'#f4bb762c',[[x+96,152],[x+54,298],[x+138,298],[x+104,152]],null);
  }
 }
 return cv;
}
export function city(g,n,offset,w,h){
 const p=palette(n);box(g,p.sky,0,0,w,h);
 dot(g,'#f7c593',761,66,25,25);dot(g,p.sky,772,61,24,22);
 for(let i=0;i<15;i++)deco(g,21+(i*141)%880,23+(i*37)%110);
 for(let i=-1;i<16;i++){
  const x=i*69-(offset*.12)%69,y=102+(i*37+90)%72;
  poly(g,p.mist,[[x,y+9],[x+33,y],[x+63,y+13],[x+63,302],[x,302]],null);
 }
 const dx=(offset*.61)%912;
 if(!sheets.has(n))sheets.set(n,makeTile(n));
 const i=sheets.get(n);
 g.drawImage(i,-dx,0);g.drawImage(i,912-dx,0);
 box(g,'#83728a',0,300,w,13);box(g,'#b58c9a',0,300,w,3);box(g,'#34364c',0,313,w,97);
 box(g,'#52546b',0,328,w,5);box(g,'#2a2e44',0,378,w,4);
 for(let i=-1;i<12;i++){const x=i*90-(offset%90);box(g,'#b4998a',x,373,34,3);}
}
