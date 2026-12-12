import {PALETTE,THEMES,DISTRICTS,LIMIT,TICK,start,step,result,putEvent,collect,identity,CUTS,seeded,parseSeed,seedCode,seedSetup} from './engine.mjs?v=ink';
import {shopArt,roadArt,photo,artReady,hairTip} from './art.mjs?v=ink';
const $=id=>document.getElementById(id);
const scene=$('scene'), g=scene.getContext('2d'), panels=['shop','ride','end'];
const repo='qinxuedong/god-killmate';
const roll=()=>crypto.getRandomValues(new Uint32Array(1))[0];
const getSeed=()=>parseSeed(new URL(location.href).searchParams.get('seed'));
let c=seedSetup(getSeed()??roll()), selected=2, mode='shop', game, played, events=[], localBits=0, pointerBits=0,pulse=0,last=0,lag=0,af=0,wallRows=[], wallMessage='正在读取公开榜单…', drag=null;
const copy=v=>JSON.parse(JSON.stringify(v));
const names=['刘海','前顶','冠顶','后顶','后脑'];
const txt=(id,s)=>{$(id).textContent=s;};
const make=(t,s)=>{const el=document.createElement(t);if(s!==undefined)el.textContent=s;return el;};
for(const [id,values] of [['theme',THEMES],['wallTheme',THEMES],['route',DISTRICTS]]) values.forEach((v,i)=>$(id).add(new Option(v.name,i)));
function view(name){
 mode=name;
 for(const p of panels)$(p).hidden=p!==name;
 txt('phase',{shop:'01 / 理发店',ride:'02 / 骑过夜街',end:'03 / 广场闪光灯'}[name]);
}
function updateSeedURL(){
  const url=new URL(location.href);
  if(seeded(c))url.searchParams.set('seed',seedCode(c.seed));else url.searchParams.delete('seed');
  history.replaceState(null,'',url);
}
function useSeed(n,flags={}){
 c=seedSetup(n);
 if(flags.route!==undefined)c.route=flags.route;
 if(flags.theme!==undefined)c.theme=flags.theme;
 selected=2;updateSeedURL();returnShop();
}
$('roll').onclick=()=>{let n=roll();if(n===c.seed)n=(n+1)>>>0;useSeed(n);};
$('seedForm').onsubmit=e=>{e.preventDefault();const n=parseSeed($('seedInput').value);if(n===null){txt('status','局号只能用 0–9、A–Z，最多 7 位，且不能超过 1Z141Z3。');return;}useSeed(n);};
$('copySeed').onclick=async()=>{
 try{await navigator.clipboard.writeText($('seedInput').value);txt('status','局号已复制。发给朋友就能开同一局。');}
 catch{$('seedInput').select();txt('status','已选中局号，可手动复制。');}
};
function drawShop(){shopArt(g,c,scene.width,scene.height);}
function updateShop(){
 $('theme').value=c.theme;$('route').value=c.route;
 const {person,cut}=identity(c);
 txt('brief',THEMES[c.theme].desc);
 txt('identity',person.name+' · '+person.note+' / '+CUTS[cut]);
 $('seedInput').value=seeded(c)?seedCode(c.seed):'';
 for(let i=0;i<5;i++){
  const row=$('locks').children[i];
  row.classList.toggle('active',selected===i);row.querySelector('input').value=c.h[i];
  row.querySelector('button').setAttribute('aria-pressed',Boolean(c.locks&(1<<i)));
 }
 [...$('swatches').children].forEach((b,i)=>b.setAttribute('aria-pressed',c.color[selected]===i));
 drawShop();
}
for(let i=0;i<5;i++){
 const row=make('div'), label=make('label',names[i]), slider=make('input'), lock=make('button','发胶');
 slider.type='range'; slider.id='hair'+i; slider.min=8;slider.max=112;label.htmlFor=slider.id;
 slider.addEventListener('focus',()=>{selected=i;updateShop();});
 slider.addEventListener('input',()=>{selected=i;c.h[i]=Number(slider.value);updateShop();});
 lock.setAttribute('aria-label',names[i]+'发胶');
 lock.onclick=()=>{
   selected=i; if(c.locks&(1<<i))c.locks^=1<<i;
   else if(c.locks.toString(2).replace(/0/g,'').length<2)c.locks|=1<<i;
   else txt('status','发胶只够两束，先松开一束。');
   updateShop();
 };
 row.append(label,slider,lock);$('locks').append(row);
}
PALETTE.forEach((color,i)=>{
 const b=make('button','发色 '+(i+1));b.setAttribute('aria-label','发色 '+(i+1));b.style.setProperty('--swatch',color);b.onclick=()=>{c.color[selected]=i;updateShop()};$('swatches').append(b);
});
$('theme').onchange=e=>{c.theme=Number(e.target.value);updateShop();};
$('route').onchange=e=>{c.route=Number(e.target.value);updateShop();};
$('reset').onclick=()=>{const d=seedSetup(c.seed??0);c.h=d.h;c.color=d.color;c.locks=0;updateShop();};
function coord(e){const r=scene.getBoundingClientRect();return [(e.clientX-r.left)*scene.width/r.width,(e.clientY-r.top)*scene.height/r.height];}
scene.onpointerdown=e=>{
 if(mode!=='shop'||drag!==null)return; const [x,y]=coord(e); if(Math.abs(x-456)>163||y<50||y>238)return;
 let best=Infinity;
 for(let i=0;i<5;i++){const [ex,ey]=hairTip(c,i,456,207,1.12);const d=(x-ex)**2+(y-ey)**2;if(d<best){best=d;selected=i;}}
 drag=e.pointerId;scene.setPointerCapture(e.pointerId);updateShop();
};
scene.onpointermove=e=>{if(drag!==e.pointerId||mode!=='shop')return;const y=coord(e)[1];c.h[selected]=Math.min(112,Math.max(8,Math.round((hairTip(c,selected,456,207,1.12,0)[1]-y)/(hairTip(c,selected,456,207,1.12,0)[1]-hairTip(c,selected,456,207,1.12,1)[1]))));updateShop();};
scene.onlostpointercapture=()=>{drag=null;};
function startRide(){
 if(af)cancelAnimationFrame(af);
 played=copy(c);game=start(played);events=[];localBits=pointerBits=pulse=0;last=0;lag=0;
 view('ride'); for(const id of ['brake','horn'])$(id).hidden=!seeded(played);
 txt('status','看前面的路。拍照倒计时开始！');renderRide();$('boost').focus({preventScroll:true});
 if(scene.getBoundingClientRect().top < 0 || scene.getBoundingClientRect().top>innerHeight*.58)scene.scrollIntoView({block:'start'});
 af=requestAnimationFrame(loop);
}
function loop(ts){
 if(mode!=='ride')return;
 if(!last)last=ts;
 lag+=Math.min(200,ts-last);last=ts;
 while(lag>=TICK&&!game.done){const v=localBits|pointerBits|pulse;pulse=0;putEvent(events,game.t,v);step(game,v);lag-=TICK;}
 renderRide();
 if(game.done){showEnd();return;}
 af=requestAnimationFrame(loop);
}
function renderRide(){
 roadArt(g,game,scene.width,scene.height);
 txt('time',Math.max(0,(LIMIT-game.t)*TICK/1000).toFixed(1)+' 秒');
 $('progress').value=Math.min(100,100*game.x/game.route.len);
 txt('pace',game.brake?'轻刹':game.duck?'低头':game.v>6?'快骑':'滑行');
 if(game.log.length&&$('status').textContent!==game.log.at(-1))txt('status',game.log.at(-1));
}
function buttonBits(id,b){
 const el=$(id);el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);pointerBits|=b;if(b===8)pulse|=b;};
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{pointerBits&=~b;});
 el.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();pointerBits|=b;if(b===8&&!e.repeat)pulse|=b;}});
 el.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='Enter')pointerBits&=~b;});el.addEventListener('blur',()=>{pointerBits&=~b;});
}
buttonBits('boost',1);buttonBits('duck',2);buttonBits('brake',4);buttonBits('horn',8);
function kb(e,down){
 if(mode!=='ride')return;
 const n={ArrowRight:1,KeyD:1,ArrowDown:2,KeyS:2,ArrowLeft:4,KeyA:4,KeyF:8}[e.code];
 if(n&&(seeded(played)||n<=2)){e.preventDefault();if(down){localBits|=n;if(n===8&&!e.repeat)pulse|=n;}else localBits&=~n;}
}
window.addEventListener('keydown',e=>kb(e,true));window.addEventListener('keyup',e=>kb(e,false));
window.addEventListener('blur',()=>{localBits=pointerBits=pulse=0;});
document.addEventListener('visibilitychange',()=>{localBits=pointerBits=0;last=0;});
function returnShop(){cancelAnimationFrame(af);view('shop');txt('status','在镜子里拖发束，也可以用滑杆。');updateShop();}
$('go').onclick=startRide;$('retry').onclick=startRide;$('back').onclick=returnShop;$('abort').onclick=returnShop;
function photoCanvas(config,h,on){const canvas=make('canvas');canvas.width=224;canvas.height=149;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',on?'到场游戏结算照':'出门前游戏造型照');photo(canvas,config,h,on);return canvas;}
function figure(c,h,arrival,label){const el=make('figure');el.append(photoCanvas(c,h,arrival),make('figcaption',label));return el;}
function showEnd(){
 const r=result(game);
 view('end');
 txt('status',r.finish?'拍下来了。只有这一张。':'错过闪光灯。这张留作试拍。');
 txt('score',r.score+' / 100');txt('scoreParts','贴题 '+r.style+'/80 · 到场 '+r.arrival+'/20');
 $('pairs').replaceChildren(figure(played,played.h,false,'出门前'),figure(played,r.h,true,r.finish?'到场照':'未到场 · 试拍'));
 txt('logs',game.log.length?game.log.join(' / '):'今晚，发型原样抵达。');
 const sub=$('submit');
 sub.hidden=!r.finish;$('submitNote').hidden=!r.finish;
 if(r.finish){
   const v=seeded(played)?2:1, radix=v===2?16:4;
   const z=events.map(([t,b])=>(t*radix+b).toString(36).padStart(3,'0')).join('');
   const body='KM'+v+':'+JSON.stringify({v,c:played,z})+'\n\n公开投稿：昵称来自 GitHub。关闭此 Issue 即可撤下。';
   sub.href='https://github.com/'+repo+'/issues/new?'+new URLSearchParams({title:'[PHOTO WALL] 结算照',body});
 }
 $('download').onclick=()=>{
   const strip=make('canvas');strip.width=448;strip.height=149;
   const ctx=strip.getContext('2d');
   ctx.drawImage(photoCanvas(played,played.h,false),0,0);
   ctx.drawImage(photoCanvas(played,r.h,true),224,0);
   const link=make('a');link.download='kill-mate-photo.png';link.href=strip.toDataURL('image/png');link.click();
 };
 $('score').focus({preventScroll:true});$('end').scrollIntoView({block:'nearest'});
}
function drawWall(){
 const theme=Number($('wallTheme').value), top=wallRows.filter(r=>r.c.theme===theme).slice(0,20);
 txt('wallStatus',wallMessage||(!top.length?'今晚还没照片。跑完一局，就能贴出第一张。':'已上墙 '+top.length+' 张 · 同一人每个主题只展示最高分。'));
 $('rank').replaceChildren();
 top.forEach((r,i)=>{
   const a=make('article');a.className='card';
   const line=make('div');line.append(make('b','#'+(i+1)+' · '+r.score+' 分'),make('small',r.login));
   const d=make('details');d.append(make('summary','看出门前的发型'),photoCanvas(r.c,r.c.h,false));
   const btn=make('button',seeded(r.c)?'复跑此局':'复跑旧路线');btn.onclick=()=>{
     c=copy(r.c);updateSeedURL();returnShop();
     $('go').focus();$('shop').scrollIntoView({block:'nearest'});
   };
   if(seeded(r.c))line.prepend(make('small',seedCode(r.c.seed)));
   a.append(photoCanvas(r.c,r.h,true),line,d,btn);$('rank').append(a);
 });
}
$('wallTheme').onchange=drawWall;
async function loadWall(){
 const all=[];
 try{
   for(let page=1;;page++){
      const q=new URLSearchParams({state:'open',per_page:'100',page:String(page)});
      const res=await fetch('https://api.github.com/repos/'+repo+'/issues?'+q,{headers:{Accept:'application/vnd.github+json'}});
      if(!res.ok)throw new Error('榜单暂不可用');
      const rows=await res.json();if(!Array.isArray(rows))throw new Error('榜单数据无效');
      all.push(...rows);if(rows.length<100)break;
   }
   wallRows=collect(all);wallMessage='';
 }catch{wallRows=[];wallMessage='公开榜单暂时读不到，可继续玩。稍后刷新再看。';}
 drawWall();
}
updateSeedURL();updateShop();drawWall();loadWall();
artReady.then(()=>{if(mode==='shop')drawShop();drawWall();});
