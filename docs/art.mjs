import {identity,PEOPLE} from './engine.mjs';
export const artReady=Promise.resolve();
export const ink='#271e32', cream='#ffedc3', red='#c84438', mint='#7ebea7';
export const dyes=['#da4061','#9056b8','#ef9c39','#29958a','#d05637','#803966'];
const sheen=['#ff947f','#d091dd','#ffdd82','#89e2ba','#ff9671','#ce7390'];
export function pen(g){
 g.lineJoin='round';g.lineCap='round';
 const style=(fill,line,w)=>{if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke()}};
 return {
  p(d,fill,line=ink,w=2.6){const path=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(path)}if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke(path)}},
  r(x,y,a,b,fill,line=null,w=2,radius=0){g.beginPath();g.roundRect(x,y,a,b,radius);style(fill,line,w)},
  e(x,y,a,b,fill,line=null,w=2){g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);style(fill,line,w)},
  t(s,x,y,size,color=ink,font='Microsoft YaHei, sans-serif',align='center'){g.font='900 '+size+'px '+font;g.textAlign=align;g.fillStyle=color;g.fillText(s,x,y)}
 };
}
export function printGrain(g,w,h){
 let n=126;
 for(let i=0;i<w*h/19;i++){
  n=Math.imul(n,1664525)+1013904223>>>0;
  g.fillStyle=(n&4)?'#42193420':'#fff7c128';
  g.fillRect((n>>>16)*w/65536,(n&65535)*h/65536,1.25,.8);
 }
}
// Hair coordinates share an origin at the crown. Positive x is the front.
const sweep=[[3,-3,-15,-25,-31],[8,7,0,-11,-15],[8,-8,10,-18,-35],[-6,-19,-24,-37,-43],[26,23,19,9,-8],[12,0,-8,-28,-39]];
export function hairTip(c,i,x,y,k,h=c.h[i],gust=0){
 const {cut}=identity(c);
 const dx=54-27*i+sweep[cut][i]*(.45+h/145)-gust*(h/92);
 return [x+dx*k,y-(h+10-2*Math.abs(i-2))*k];
}
export function hair(g,c,h,gust=0,selected=-1){
 const {p,e}=pen(g), {cut}=identity(c);
 const tips=[];
 for(let i=4;i>=0;i--){
  const [tx,ty]=tips[i]=hairTip(c,i,0,0,1,h[i],gust*(c.locks&(1<<i)?.17:1));
  const base=54-27*i, y=10+Math.abs(i-2)*9;
  const bow=[-18,16,i%2?17:-20,-24,21,-22][cut];
  const col=c.color[i], a=dyes[col], b=sheen[col];
  g.save();g.translate(base,y);
  // Normalised brush silhouettes. The same curve bends with speed and loses height on contact.
  const u=tx-base,v=ty-y;
  g.transform(1,0,-u/100,-v/100,0,0);
  const d='M-23 4 Q-30 -27 '+(bow-18)+' -49 Q'+(bow-12)+' -77 0 -100 Q'+(bow-5)+' -73 '+(bow+12)+' -60 C'+(bow+40)+' -31 33 9 8 20 L-6 9 L-15 14 Z';
  p(d,a,ink,3);
  g.save();g.clip(new Path2D(d));
  p('M-39 -65 Q-19 -8 6 -21 L0 -6 Q22 -19 24 -41 L49 38 H-58Z','#471f43',null);
  p('M'+(bow-14)+' -47 l3 -8 9 -4 -1 5 13 -9 -4 9 7 -4 2 5 -17 13 2 -6Z',b,null);
  p('M-18 -13 Q'+(bow-20)+' -70 -2 -92 M6 -5 Q'+(bow+29)+' -36 '+(bow+8)+' -54',null,ink,1.5);
  g.restore();g.restore();
 }
 if(selected>=0)tips.forEach(([x,y],i)=>{
  e(x,y,selected===i?8:4,selected===i?8:4,selected===i?cream:ink,selected===i?ink:cream,2);
  if(selected===i)e(x,y,3,3,red);
  if(c.locks&(1<<i))e(x,y+13,4,4,'#fcbe37',ink);
 });
}
export function look(c){return PEOPLE.indexOf(identity(c).person)}
const jackets=['#31867c','#d64b3e','#4e7390'];
export function jacket(c){return jackets[look(c)]}
export function bust(g,c){
 const {p,e}=pen(g);
 p('M-150 283 L-124 190 Q-116 167 -58 155 L-45 132 L29 134 L42 154 Q94 164 102 184 L141 283Z',jacket(c),ink,4);
 p('M-38 88 L-42 160 Q-8 211 25 182 L37 154 L21 105Z','#ed906b');
 p('M-39 105 L22 117 L26 141 L-25 158Z','#9f4848',null);
 p('M-70 172 Q-1 219 42 156 L78 290 H-51Z',cream);
 p('M-48 137 L-76 150 L-88 197 L-61 192 L-79 215 L-18 277 L-23 195Z M34 141 L67 165 L72 196 L58 189 L67 214 L40 259 L30 184Z',jacket(c));
 p('M-121 185 L-86 227 L-108 221 L-90 259 H-142Z M78 205 L108 186 L98 213 L115 206 L134 267 L75 262Z',ink,null);
 p('M-48 161 Q-6 218 31 166 M-60 163 L-74 185 M56 171 L62 185',null,cream,4);
 e(-50,208,4,4,cream,ink);
}
export function face(g,c,blink=false){
 const {p,e,r}=pen(g),who=look(c),lan=who===1,wei=who===2;
 const skin=['#ea9062','#ffb07e','#f0a36c'][who],shade=['#b45141','#dd6759','#c26149'][who];
 p(lan?'M-74 80 Q-126 -10 -18 -29 Q98 -29 72 73 Q70 112 97 124 Q30 149 -7 117 Q-65 163 -105 128 Q-75 119 -74 80Z':'M-75 83 Q-117 -27 -9 -27 Q82 -30 73 57 L56 77 L24 101 L-49 126 L-49 115 L-75 121Z',ink);
 if(lan)p('M-80 37 Q-74 113 -96 126 L-63 122 L-71 134 L-37 121 L-39 62 M66 58 L65 120 L87 123 Q72 102 74 51','#673053',null);
 const jaw=lan?'Q63 106 24 128 Q14 133 -20 117':'L55 110 L29 132 L1 129 L-25 114';
 const outline='M-60 46 Q-63 -17 12 -11 Q72 -7 65 51 L71 81 '+jaw+' L-53 95 Q-69 105 -78 80 Q-83 58 -60 65Z';
 p(outline,skin,ink,3.5);
 g.save();g.clip(new Path2D(outline));
 p('M-75 28 L-27 33 L-9 43 L-25 50 L-37 71 L-21 72 L-30 89 L-1 118 L43 120 L7 148 L-95 108Z M-32 39 Q21 52 75 28 L44 9 L-50 -8Z',shade,null);
 p('M28 57 L22 82 L39 81Z',shade,null);
 p('M19 84 L27 87 L32 85 M-69 74 Q-57 72 -58 88 L-65 85',null,ink,2);
 p('M-16 100 Q17 110 38 95 Q15 106 -16 100Z',ink,ink,1.6);
 if(lan)p('M5 107 Q18 113 26 105',null,'#b73743',3);
 else p('M9 111 L21 112',null,shade,3);
 for(const x of [-9,49]){
  g.save();g.translate(x,63);if(x>0)g.scale(.74,1);
  p('M-23 -18 L-13 -24 L16 -18 L18 -13 L-12 -17Z',ink,null);
  if(!blink){
   p('M-17 -3 Q-5 -13 15 -5 Q10 12 -8 8Z','#fff7da',ink,1.7);
   e(4,0,7,8,ink);e(6,-3,2.3,2.3,'white');
   p('M-23 -10 L-14 -7 Q-3 -13 18 -6 Q-4 -9 -16 0Z',ink,ink,2);
  }else p('M-17 0 Q0 8 16 -3',null,ink,4);
  p('M-17 14 l-4 6 M-10 14 l-4 6 M-3 14 l-4 6',null,'#c34b47',1.7);
  g.restore();
 }
 g.restore();
 if(wei){
  for(const x of [-10,51]){e(x,63,x<0?26:20,22,'#baf5da29',ink,4);p('M'+(x-10)+' 53 l9 -6',null,cream,3)}
  p('M16 60 Q24 55 31 60 M-36 57 L-59 55',null,ink,4);
 }
 if(lan){
  e(-58,99,9,14,null,ink,5);e(-58,99,9,14,null,'#ffdc62',3);
  e(-23,89,1.9,1.9,ink);
 }else if(!wei)p('M-24 99 l-4 5 M-18 103 l-3 5 M-12 106 l-3 5 M48 94 l4 5',null,ink,1.6);
 p('M-64 56 Q-98 -29 3 -27 Q83 -26 70 36 Q61 32 48 14 Q48 26 55 34 L28 24 Q26 41 0 48 L11 28 Q-24 48 -46 38 L-48 73 L-57 65Z','#492143',ink,3);
 p('M-72 37 L-67 51 L-56 29 L-48 36 L-36 16 L-18 25 L8 12 L-12 -14 L-60 -6Z',ink,null);
 if(lan)p('M-62 43 L-38 30 M-59 51 L-35 38',null,'#ffd873',4);
}
export function photo(canvas,c,h,arrival){
 const g=canvas.getContext('2d'),{p,r,e,t}=pen(g);
 g.scale(canvas.width/304,canvas.height/356);
 r(0,0,304,356,arrival?'#dc694d':'#71ab9f');
 e(190,170,135,135,arrival?'#ffba62':'#add3b1');
 p('M0 268 L304 190 V356 H0Z',arrival?'#994040':'#41696b',null);
 g.save();g.translate(150,138);bust(g,c);face(g,c);hair(g,c,h);g.restore();
 printGrain(g,304,356);
 t("’94  08  17",286,340,16,'#ffcd64','monospace','right');
}
