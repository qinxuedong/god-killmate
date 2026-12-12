import {ink,cream,red,mint,pen,printGrain,jacket} from './art.mjs';
export function salon(g){
 const {p,r,e,t}=pen(g);
 r(0,0,900,440,'#e8c98f');
 for(let y=0;y<440;y+=46)for(let x=0;x<900;x+=69){
  r(x+1,y+1,67,44,y>200?'#82b6a1':'#eed9aa','#805a52',1,3);
  p('M'+(x+4)+' '+(y+38)+'v-34h54',null,'#ffefbe',2);
 }
 g.translate(450,0);
 p('M-450 0 H-170 L-423 368 H-450Z M-450 370 H450 V440 H-450Z','#552d4233',null);
 for(const [w,y,h,color] of [[198,14,416,ink],[191,7,416,'#62988a'],[185,10,415,'#d6ebc3'],[180,16,404,mint],[167,28,383,'#357674'],[161,34,379,'#b7dabc']])r(-w,y,w*2,h,color,ink,3,36);
 g.save();g.beginPath();g.roundRect(-160,36,320,373,33);g.clip();
 r(-160,265,320,144,'#78a999');
 for(let x=-156;x<180;x+=38)r(x,264,36,154,'#8bb8a5');
 r(-170,251,340,12,'#37595c');
 r(86,94,100,141,'#ffe2a1','#588e7e',5);
 for(let y=98;y<232;y+=14)r(89,y,79,6,'#dd9970');
 r(116,93,6,149,'#588e7e');
 p('M-160 100 Q-50 150 166 56',null,'#548577',2);
 for(let i=0;i<4;i++){r(-148+i*22,111+i*2,18,25,i%2?cream:'#e78860');r(-141+i*22,106+i*2,4,9,ink)}
 p('M-160 36 H-10 L-160 216Z M-160 236 L8 36 H35 L-160 275Z M130 256 L161 224 V291 L117 336Z','#fff6d366',null);
 g.restore();
 for(const x of [-176,176])for(const y of [57,348]){e(x,y,4,4,cream,ink,1.5);p('M'+(x-2)+' '+(y+2)+'l4 -4',null,ink,1)}
 r(-342,114,121,159,cream,ink,3);r(-342,114,121,40,red,ink);
 t('八 月',-282,142,22,cream);t('17',-282,228,75,red,'Georgia');t('星期三',-282,255,16);
 r(220,66,78,272,'#f9c972',red,4);
 [...'新潮烫染'].forEach((s,i)=>t(s,259,128+i*58,42,red,'SimSun'));
 g.translate(-450,0);printGrain(g,900,440);
}
export function counter(g){
 const {p,r,e,t}=pen(g);g.translate(450,0);
 r(-450,111,900,29,'#8a5341',ink,3);r(-450,105,900,10,'#ffc576',ink,3);
 for(const x of [-177,179,-235,215]){
  g.save();g.translate(x,0);
  const a=x===179?red:'#357474';
  r(-19,47,38,58,a,ink,3,8);r(-12,30,24,18,cream,ink,3,3);
  r(-15,58,30,33,cream,ink,1);t('美',0,80,18,a,'SimSun');
  r(-14,51,5,6,'#ffcf83');g.restore();
 }
 r(-152,84,71,21,'#f5c851',ink,3,6);r(-154,78,75,10,red,ink,3,5);
 p('M130 87 L101 28 L136 57 L140 85 M142 84 L146 27 L156 37 L149 89',cream);
 for(let i=0;i<7;i++)p('M'+(144+i*.4)+' '+(34+i*5)+'l-6 1',null,ink,2);
 p('M114 66 H162 L155 105 H121Z',mint);
}
export function lamp(g){
 const {p,e,r}=pen(g);
 e(90,76,69,69,'#ffb93630');e(90,76,48,44,'#ffae4255');
 r(85,-6,9,52,ink);
 e(90,75,23,24,'#fffbad',ink,3);
 p('M72 27 H107 Q111 44 144 66 L144 76 Q84 65 36 76 L36 66 Q69 42 72 27Z','#ee6630',ink,4);
 p('M70 42 L83 33 L75 53 L52 64Z','#ffba56',null);
 p('M36 71 Q83 60 144 71',null,ink,3);
 p('M60 92 l-13 13 M86 108 v16 M112 96 l11 17',null,'#fff8b1',5);
}
export function sky(g){
 const {p,r,e}=pen(g);
 r(0,0,900,440,'#ec956a');r(0,84,900,260,'#ffb56e');
 e(366,107,65,65,'#ffdd89');
 for(let i=0;i<17;i++)r(i*59,(i*37)%87+12,94,5,'#ffd989');
 for(let i=0;i<16;i++){
  const x=i*60,y=105+((i*47)%79);
  r(x,y,64,240,'#a85d5d');r(x+8,y-14,17,19,'#a85d5d');
  for(let j=0;j<4;j++)r(x+j*12+6,y+14,8,17,'#d17c60');
 }
 p('M0 100 Q270 175 470 48 Q640 158 900 100 M0 88 Q245 150 470 37 Q703 141 900 88',null,ink,2);
 r(462,15,11,254,ink);r(425,37,89,6,ink);
 printGrain(g,900,305);
}
export function market(g){
 const {p,r,e,t}=pen(g);
 r(0,175,620,136,'#473448');
 for(let i=0;i<3;i++){
  g.save();g.translate(i*207,0);
  const a=[red,'#367971','#bd4b42'][i], b=i===1?cream:'#ffd883';
  r(0,120,207,70,a,ink,4);r(6,126,195,50,null,b,2);
  t(['南 记 鲜 果','永 兴 商 店','大 众 冰 室'][i],104,160,27,b,'SimSun');
  r(12,196,181,90,'#f7ab5e',ink,4);
  for(let j=0;j<6;j++)r(23+j*28,201,21,69,'#855054');
  for(let j=0;j<10;j++){
   const x=j*20.7;
   p('M'+x+' 176 h20.7 l10 32 v13 q-11 10 -20.7 0 v-13Z',j%2?a:cream,ink,1.7);
  }
  p('M10 206 h206',null,ink,3);
  for(const x of [26,153]){
   r(x,223,3,13,ink);e(x+1,239,8,9,'#fff09f');e(x,239,18,18,'#ffdb6026');
  }
  for(let j=0;j<3;j++){
   const x=j*66;
   for(let k=0;k<9;k++)e(x+8+(k%4)*15,274-Math.floor(k/4)*9,9,9,['#fd9c34','#78ad68','#e35242'][j],ink,1.4);
   r(x,276,64,33,'#b86244',ink,3);r(x+5,282,55,4,'#e4965e');
  }
  g.restore();
 }
}
export function wheel(g){
 const {e,p}=pen(g);e(34,34,33,33,ink);e(34,34,26,26,cream);e(34,34,22,22,'#625060');
 for(let i=0;i<10;i++){
  g.save();g.translate(34,34);g.rotate(i*Math.PI/5);p('M0 0 L7 23',null,cream,1.5);g.restore();
 }
 e(34,34,9,9,'#ba6b48',ink,3);
}
export function bike(g){
 const {p,r,e,t}=pen(g);
 p('M39 95 L105 42 L157 42 L189 95 M39 95 L102 93 L69 48',null,ink,10);
 p('M39 95 L105 42 L157 42 L189 95 M39 95 L102 93 L69 48',null,cream,4);
 p('M8 69 Q34 43 73 60 L133 56 Q138 37 151 21 L168 35 Q146 55 155 82 L113 98 L95 95 L66 68 Q29 60 12 78Z',cream,ink,4);
 p('M32 55 L112 51 L98 76 L70 71 L53 60Z',red);
 r(11,41,83,15,ink,ink,3,6);r(18,43,68,3,'#865c5b');
 r(5,49,16,12,red,ink,3,4);r(12,89,106,14,'#b7b5a3',ink,3,7);r(19,92,81,3,cream);
 p('M154 66 Q187 36 220 67 L215 73 Q191 57 156 76Z',red);
 p('M141 49 Q114 35 121 23 L160 19 L175 52 L157 66Z',red,ink,3);
 p('M126 29 L164 28 L168 35 L132 34Z',cream,null);
 r(149,16,30,23,cream,ink,3,6);e(175,27,8,11,'#ffe982',ink,3);
 p('M131 25 L150 23 L164 61 M153 24 L144 5 L135 5',null,ink,5);
 e(134,5,9,5,mint,ink);t('94',79,67,13,cream,'Georgia');
}
export function legs(g){
 const {p}=pen(g);
 p('M8 5 L56 0 L85 19 L81 61 L60 62 L54 34 Q-7 40 8 5Z','#324055',ink,4);
 p('M67 30 L77 26 L70 54 M16 15 L57 24 L31 24',null,'#697384',4);
 p('M58 55 L81 53 L104 67 L99 73 L57 72Z',cream,ink,3);
 p('M58 67 L100 69 M78 59 L84 56',null,red,3);
}
export function torso(g,c){
 const {p}=pen(g);
 p('M20 90 Q24 23 67 10 L95 11 L100 31 L74 92 Q48 106 20 90Z',jacket(c),ink,4);
 p('M26 61 L56 64 L47 53 L79 44 L74 89 Q61 98 24 91Z',ink,null);
 p('M66 14 L80 0 L99 7 L98 29Z','#ef9164');
 p('M67 11 L48 9 L61 28 L90 36Z',cream);
 p('M61 20 L0 11 L26 25 L4 31 L53 31Z',red);
}
export function arm(g,c){
 const {p,e}=pen(g);
 p('M14 5 Q4 5 4 21 L35 57 L78 54 L76 40 L45 37Z',jacket(c),ink,3);
 p('M12 19 L40 46 L66 46',null,cream,4);
 e(83,47,10,8,'#ffa06c',ink,3);
}
export function obstacle(g,o,open){
 const {p,r,e,t}=pen(g),w=o.w;
 switch(o.k){
 case 'gate':
  r(4,0,w,200,'#46837a',ink,4);
  for(let y=0;y<199;y+=12){r(6,y,w-4,3,'#9ec5a5');r(6,y+4,w-4,2,'#284547')}
  r(1,151,w+6,32,'#ffcf61',ink,3);t('限 高',w/2+4,174,17);
  r(1,189,w+6,11,red,ink,3);
  for(let x=6;x<w-7;x+=21)p('M'+x+' 190 l10 9',null,cream,6);
  break;
 case 'line':
  p('M0 4 L35 199 L68 9',null,ink,3);
  p('M14 77 L54 76 L43 123 L37 178 L26 171 L25 121Z',cream);
  r(19,96,28,8,red);break;
 case 'signal':
  r(0,0,9,open?60:180,ink);
  r(0,open?60:180,w,19,cream,ink,3);
  for(let x=4;x<w-10;x+=23)p('M'+x+' '+(open?63:183)+'l9 13',null,red,8);
  e(20,open?40:160,22,22,open?mint:red,ink,3);t(open?'通':'铃',20,open?47:167,18,cream);break;
 case 'puddle':
  e(55,180,53,9,'#81c6ba',ink,2);p('M22 178 h40 M59 183 h32',null,cream,3);break;
 case 'supply':
  r(8,125,49,69,red,ink,3);r(3,118,59,16,cream,ink,3);
  t('发胶',33,158,18,cream);t('慢',33,184,17,cream);break;
 case 'wind':
  for(let i=0;i<6;i++){
   g.save();g.translate(15+(i*97)%(w-85),33+i*26);
   p('M80 0 H5 Q-9 -6 7 -15 M26 6 H66',null,'#fff1bb',4);
   g.restore();
  }
 }
}

function street(g){
 const {p,r,e,t}=pen(g);
 for(let i=0;i<3;i++){
  g.save();g.translate(207*i,0);
  r(0,86,207,226,'#e5a66e',ink,3);
  for(let x=14;x<194;x+=48){
   r(x,97,32,58,'#694459',ink,2);
   r(x+3,101,11,47,'#a55851');r(x+17,102,12,27,cream);
  }
  r(0,146,207,55,i===0?'#29766a':'#ac3b37',ink,4);
  r(5,151,197,45,null,cream,1);
  t(['红 星 理 发','南 城 百 货','利 民 五 金'][i],103,182,26,cream,'SimSun');
  r(9,202,189,104,'#497474',ink,3);
  for(let y=205;y<300;y+=9){r(10,y,187,2,'#81a395');r(10,y+4,187,2,'#354452')}
  p('M20 203 L165 203 L81 298 H10Z','#fff09922',null);
  if(i===0){
   r(9,230,189,74,'#ffba63',ink,3);
   for(let x=20;x<186;x+=60){
    r(x,238,45,55,mint,ink,2,10);r(x-1,277,47,23,'#75394a',ink,3,6);
   }
   r(174,201,26,80,cream,ink,3,11);
   for(let y=211;y<271;y+=16)p('M178 '+(y+8)+'l18 -9',null,red,7);
  }
  e(105,302,6,2,'#f7ba71');g.restore();
 }
}
function rail(g){
 const {p,r,e,t}=pen(g);
 for(let x=0;x<620;x+=310){
  g.save();g.translate(x,0);
  r(0,130,310,118,'#a44640',ink,4);
  for(let dx=3;dx<310;dx+=23){r(dx,136,4,100,'#d56e4c');r(dx+5,136,3,100,'#783442')}
  r(104,136,109,110,'#87363e',ink,3);
  for(let j=0;j<13;j++)r(108,144+j*7,100,3,'#4b3342');
  r(14,146,77,49,'#e6a162',ink,3);t('南 铁',52,178,19);
  r(251,137,38,96,null,ink,3);
  for(let y=141;y<221;y+=13)r(252,y,35,4,ink);
  for(const cx of [59,250]){e(cx,242,24,24,ink);e(cx,242,15,15,'#a2796e')}
  g.restore();
 }
 r(0,238,620,76,'#b76c51',ink,3);
 for(let i=0;i<12;i++)r(i*55,242,5,66,'#d28b62');
 for(let i=0;i<6;i++){r(20+i*108,232,66,66,cream,ink,3);t('南城铁路货站'[i],53+i*108,280,41,red,'SimSun')}
}
function dorm(g){
 const {p,r,e,t}=pen(g);
 r(0,50,620,260,'#efaa70',ink,3);
 for(let y=64;y<264;y+=79){
  for(let x=0;x<600;x+=124){
   r(x+15,y,56,53,'#6e4451',ink,3);
   r(x+19,y+3,22,36,'#fadd8c');r(x+44,y+3,23,36,'#cd6953');
   r(x+83,y,32,69,'#437972',ink,3);
  }
  for(let x=5;x<620;x+=19)r(x,y+42,3,30,ink);
  r(0,y+39,620,5,'#463244');
  r(0,y+64,620,11,'#814452',ink,3);
 }
 p('M0 93 Q154 131 312 91 Q457 142 620 91',null,ink,2);
 for(let i=0;i<6;i++){
  g.save();g.translate(50+93*i,105+7*Math.sin(i*2));g.rotate(Math.sin(i*3)*.15);
  p('M0 0 l-10 14 9 5 4 -6 -1 27 h30 l-3 -26 5 6 9 -7 -10 -13Z',[mint,cream,red][i%3],ink,2);g.restore();
 }
 r(0,254,620,56,'#395c57',ink,3);
 r(194,258,234,41,cream,ink,2);t('机 修 厂 家 属 院',310,289,25,red,'SimSun');
 for(const x of [15,105,481,540])for(let j=0;j<5;j++)e(x+10*j,277+15*Math.sin(j),24,32,j%2?'#396256':'#547659');
}
export const districts={market,street,rail,repair:dorm};
