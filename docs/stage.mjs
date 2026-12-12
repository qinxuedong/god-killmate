import {WebGLRenderer,Scene,PerspectiveCamera,PlaneGeometry,BoxGeometry,Mesh,MeshBasicMaterial,CanvasTexture,SRGBColorSpace,LinearFilter} from 'three';
import {bust,face,hair,hairTip,pen,ink,cream,red,dyes} from './art.mjs';
import * as sets from './sets.mjs';

const H=440, D=650;
export function createStage(canvas,notice){
 let renderer,flat,screen=canvas;
 function fallback(){
  if(!flat){
   screen=canvas.cloneNode();
   canvas.replaceWith(screen);
   flat=screen.getContext('2d');
   notice.hidden=false;
  }
 }
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false});
 if(gl){
  try{renderer=new WebGLRenderer({canvas,context:gl,alpha:false})}catch{fallback()}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();resize()});
 }else fallback();
 const scene=new Scene(),camera=new PerspectiveCamera(2*Math.atan(H/2/D)*180/Math.PI,1,1,2000);
 camera.position.z=D;
 const plane=new PlaneGeometry(),box=new BoxGeometry();
 let W,mode,items=[],draw,lastConfig;
 function resize(){
  if(!screen.clientHeight||!screen.clientWidth)return;
  W=Math.min(1024,Math.round(H*screen.clientWidth/screen.clientHeight));
  if(!W||!Number.isFinite(W))return;
  const scale=Math.min(devicePixelRatio,2,1600/screen.clientWidth);
  const w=Math.round(screen.clientWidth*scale),h=Math.round(screen.clientHeight*scale);
  if(flat){screen.width=w;screen.height=h}else renderer.setSize(w,h,false);
  camera.aspect=W/H;camera.updateProjectionMatrix();
  draw?.();
 }
 function clear(){
  for(const m of scene.children){m.material.map?.dispose();m.material.dispose()}
  scene.clear();items=[];
 }
 function sheet(width,height,z,paint,ratio=1.6){
  const source=document.createElement('canvas');
  source.width=Math.ceil(width*ratio);source.height=Math.ceil(height*ratio);
  const g=source.getContext('2d');g.scale(ratio,ratio);
  const texture=new CanvasTexture(source);
  texture.colorSpace=SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=LinearFilter;
  const m=new Mesh(plane,new MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
  m.renderOrder=z;scene.add(m);
  const f=(D-z)/D;
  const obj={z,source,width,height,
   fade(alpha){m.material.opacity=alpha;obj.alpha=alpha},
   paint(fn){g.clearRect(0,0,width,height);g.save();fn(g);g.restore();texture.needsUpdate=true},
   at(x,y,angle=0,scale=1){
    Object.assign(obj,{x,y,angle,scale});
    m.visible=x+width*scale>0&&x<W;
    m.scale.set(width*f*scale,height*f*scale,1);
    m.position.set((x+width*scale/2-W/2)*f,(H/2-y-height*scale/2)*f,z);
    m.rotation.z=-angle;
   }};
  items.push(obj);if(paint)obj.paint(paint);return obj;
 }
 function present(){
  if(!flat){renderer.render(scene,camera);return}
  flat.setTransform(screen.width/W,0,0,screen.height/H,0,0);
  flat.fillStyle='#473948';flat.fillRect(0,0,W,H);
  for(const a of items){
   const w=a.width*a.scale,h=a.height*a.scale;
   flat.save();flat.globalAlpha=a.alpha??1;flat.translate(a.x+w/2,a.y+h/2);flat.rotate(a.angle);
   flat.drawImage(a.source,-w/2,-h/2,w,h);flat.restore();
  }
 }
 function buildShop(){
  const wall=sheet(900,H,-120,sets.salon),body=sheet(310,244,0),
        head=sheet(300,310,20), fringe=sheet(320,210,35),
        table=sheet(900,140,92,sets.counter),light=sheet(180,142,155,sets.lamp);
  let prev;
  return (c,selected)=>{
   const dx=(c.h[selected]-60)/15;
   wall.at(W/2-450+dx,0);table.at(W/2-450-dx,300);
   light.at(W/2-255-dx*2,-3,dx*.015);
   if(prev!==c){
    body.paint(g=>{g.translate(155,0);bust(g,c)});
    head.paint(g=>{g.translate(150,145);face(g,c)});
    prev=c;
   }
   body.at(W/2-155,170);head.at(W/2-150,25);
   fringe.paint(g=>{g.translate(160,170);hair(g,c,c.h,0,selected)});
   fringe.at(W/2-160,0);
  };
 }
 function buildRide(s){
  const sky=sheet(900,H,-490,sets.sky,1.25);
  const blocks=Array.from({length:3},()=>sheet(620,312,-190,sets.districts[s.route.art],1.3));
  // A continuous extruded road and painted lane markers recede towards the horizon.
  function solid(w,h,d,color,y,z){
   const m=new Mesh(box,new MeshBasicMaterial({color}));
   m.scale.set(w,h,d);m.position.set(0,y,z);scene.add(m);return m;
  }
  solid(1700,12,640,0x504154,-142,-30);
  solid(1700,1,5,0xffcb73,-135,-245);
  const stripes=Array.from({length:12},()=>solid(78,1,8,0xebbd80,-135,129));
  const ground=sheet(1040,138,-100,g=>{
   const {r,p}=pen(g);
   if(flat){r(0,0,1040,138,'#504154');for(let x=0;x<1040;x+=126)r(x,91,78,5,cream)}
   r(0,0,1040,11,'#b77965',ink,2);
   for(let i=0;i<41;i++)p('M'+(i*26)+' 17 l15 0',null,'#8a6263',3);
  });
  const objects=s.route.objects.map(o=>{
   const make=open=>sheet(Math.max(o.k==='puddle'?112:73,o.w+10),204,o.k==='supply'?-50:52,g=>sets.obstacle(g,o,open));
   return {o,normal:make(false),raised:o.k==='signal'?make(true):null};
  });
  const shadow=sheet(260,25,1,g=>pen(g).e(130,12,129,11,'#2a1e31cc'));
  const wheels=[sheet(68,68,-20,sets.wheel),sheet(68,68,-20,sets.wheel)];
  const bike=sheet(228,120,-10,sets.bike);
  const legs=sheet(110,80,0,sets.legs);
  const torso=sheet(110,105,5,g=>sets.torso(g,s.c));
  const arm=sheet(100,60,8,g=>sets.arm(g,s.c));
  const head=sheet(150,160,10);
  const locks=sheet(170,120,12);
  const effects=sheet(220,180,60);
  const post=sheet(109,420,175,g=>{
   const {r,p}=pen(g);
   r(44,0,18,414,ink);r(47,0,5,420,'#71424b');
   for(let i=0;i<5;i++)p('M46 '+(276+i*15)+' l14 -8',null,'#ffbf58',6);
   r(33,388,40,27,ink,ink,3,4);r(17,411,73,8,ink);
   r(27,120,51,65,ink);r(32,125,41,54,'#684555');
  });
  let prevH=[...s.h],hit=-100,changed=0,blink;
  return ()=>{
   const x=Math.round(W*.32),y=354,bob=Math.sin(s.x*.083)*1.6;
   const duck=s.duck?1:0;
   sky.at(-s.x*.045,0,0,Math.max(1,(W+180)/900));
   blocks.forEach((m,i)=>m.at(i*620-(s.x*.53)%620,0));
   ground.at(-(s.x%26),302);
   stripes.forEach((m,i)=>m.position.x=i*126-700-s.x%126);
   shadow.at(x-145,y-16);
   wheels.forEach((m,i)=>m.at(x-123+i*150,y-67,s.x/33));
   bike.at(x-128,y-128+bob);
   legs.at(x-86,y-108+bob);
   torso.at(x-105+duck*7,y-175+bob+duck*7,.04+duck*.34);
   arm.at(x-71+duck*5,y-150+bob+duck*5,-.03-duck*.13);
   const crown=y-185+duck*16+bob,center=x-19+duck*17;
   if(blink!==(s.t%83<3)){
    blink=s.t%83<3;
    head.paint(g=>{g.translate(75,74);g.scale(.56,.56);face(g,s.c,blink)});
   }
   head.at(center-75,crown-74,duck*.09);
   const gust=s.route.objects.some(o=>o.k==='wind'&&o.x<=s.x&&s.x<=o.x+o.w);
   if(s.h.some((h,i)=>h<prevH[i])){
    hit=s.t;changed=prevH.findIndex((v,i)=>v>s.h[i]);prevH=[...s.h];
   }
   const age=s.t-hit;
   locks.paint(g=>{
    g.translate(85,105);g.scale(.56,.76);
    hair(g,s.c,s.h,s.v*1.9+Math.sin(s.t*.89)*4+(gust?30:0)+Math.max(0,9-age)*4);
   });
   locks.at(center-85,crown-105);
   effects.paint(g=>{
    const {p,t}=pen(g);
    if(age<12)for(let i=0;i<8;i++){
     g.save();g.translate(109-age*6+Math.cos(i*3)*(age+2)*5,74-Math.sin(i*.4)*age*12+age*age*.8);
     g.rotate(i+age*.6);p('M-11 0 Q-5 -8 13 1 L0 4Z',dyes[s.c.color[changed]],ink,1.4);g.restore();
    }
    if(s.t-s.hornAt<9)t('叮！',172,125,24,cream);
    if(s.t<s.glueUntil)t('定型',69,128,16,cream);
   });
   effects.at(center-108,crown-128);
   for(const {o,normal,raised} of objects){
    const dx=x+o.x-s.x, open=s.open.get(o)>s.t;
    const top={gate:165-o.h*.76-200,signal:165-o.h*.76-200,line:165-o.h*.76-200,
     wind:55,puddle:178,supply:118}[o.k];
    normal.at(open?-300:dx,top);
    raised?.at(open?dx:-300,top);
   }
   // Keep the telegraph pole out of the rider's sightline at a crossing.
   const poleX=W+110-(s.x*1.46+263)%(W+420);
   post.fade(Math.min(1,.12+Math.max(0,Math.abs(poleX+54-x)-45)/60));
   post.at(poleX,0);
  };
 }
 let update;
 function display(next,c,...args){
  if(mode!==next||lastConfig!==c){
   clear();mode=next;lastConfig=c;draw=null;resize();
   update=mode==='shop'?buildShop():buildRide(c);
   items.sort((a,b)=>a.z-b.z);
  }
  draw=()=>{update(c,...args);present()};draw();
 }
 new ResizeObserver(resize).observe(screen);
 return {
  shop:(c,i)=>display('shop',c,i),ride:s=>display('ride',s),
  pick(c,event){
   const b=screen.getBoundingClientRect(),x=(event.clientX-b.left)*W/b.width,y=(event.clientY-b.top)*H/b.height;
   if(Math.abs(x-W/2)>146||y>209)return;
   let best=Infinity,pick;
   for(let i=0;i<5;i++){
    const [tx,ty]=hairTip(c,i,W/2,170,1);
    const d=(tx-x)**2+(ty-y)**2;
    if(d<best){best=d;pick=i}
   }
   return pick;
  }
 };
}
