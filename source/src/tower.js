// The Ascent: a glass tower is built through the clouds as the visitor scrolls.
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,Vector3,Vector2,Mesh,BoxGeometry,SphereGeometry,PlaneGeometry,ShaderMaterial,MeshStandardMaterial,MeshPhysicalMaterial,MeshBasicMaterial,InstancedMesh,InstancedBufferAttribute,Object3D,DirectionalLight,HemisphereLight,CanvasTexture,TextureLoader,RepeatWrapping,Plane,PMREMGenerator,BackSide,DoubleSide,ACESFilmicToneMapping,SRGBColorSpace,Group,CylinderGeometry} from 'three';
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=(s=>()=>((s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0)>>>0)/4294967296)(11);
// sky keys: dawn, morning, noon, high altitude
const K=[
 {t:0,  z:'#3f6fae',h:'#ffd2a1',f:'#dfc7bd',s:'#ffb877',i:2.6,c:'#ffe6cf',d:'#8a93b5'},
 {t:.34,z:'#2f7fd6',h:'#dcecf9',f:'#cfe3f5',s:'#fff0d6',i:3.2,c:'#ffffff',d:'#9fbbdc'},
 {t:.7, z:'#1d67c4',h:'#bfe0fa',f:'#bddcf6',s:'#ffffff',i:3.5,c:'#ffffff',d:'#8fb4e0'},
 {t:1,  z:'#0b3f8f',h:'#8cc6f5',f:'#9dcdf4',s:'#ffffff',i:3.6,c:'#ffffff',d:'#86aee0'}];
K.forEach(k=>'zhfscd'.split('').forEach(n=>k[n]=new Color(k[n])));
const at=(p,n)=>{let i=0;while(i<K.length-2&&p>K[i+1].t)i++;const a=K[i],b=K[i+1],t=clamp((p-a.t)/(b.t-a.t));return n==='i'?mix(a.i,b.i,t):a[n].clone().lerp(b[n],t)};

export function tower(canvas,{small=false,assets='assets/'}={}){
 const r=new WebGLRenderer({canvas,antialias:!small,powerPreference:'high-performance'});
 r.toneMapping=ACESFilmicToneMapping;r.toneMappingExposure=.92;r.outputColorSpace=SRGBColorSpace;r.localClippingEnabled=true;
 const sc=new Scene(),cam=new PerspectiveCamera(34,1,.5,900);sc.fog=new Fog('#dfc7bd',60,330);
 const sunDir=new Vector3(.62,.42,.5).normalize();
 // sky
 const skyU={z:{value:new Color()},h:{value:new Color()},s:{value:new Color()},d:{value:sunDir}};
 const sky=new Mesh(new SphereGeometry(600,32,20),new ShaderMaterial({side:BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 z,h,s,d;varying vec3 v;void main(){vec3 n=normalize(v);float y=max(n.y,0.);vec3 c=mix(h,z,pow(smoothstep(-.02,.62,n.y),.62));float g=max(dot(n,d),0.);c+=s*(pow(g,8.)*.18+pow(g,220.)*.9);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
 const skyG=new Group();skyG.add(sky);sc.add(skyG);
 const sun=new DirectionalLight('#fff',3),hemi=new HemisphereLight('#cfe6ff','#9fb2cc',1.1);sc.add(sun,sun.target,hemi);
 // facade textures
 const facade=(cols,rows,lit)=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#dfe8f2';g.fillRect(0,0,512,512);const w=512/cols,h=512/rows;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const v=rnd();g.fillStyle=lit&&v>.93?'#ffe2b0':`rgb(${66+v*46|0},${104+v*52|0},${150+v*56|0})`;g.fillRect(x*w+w*.09,y*h+h*.2,w*.82,h*.72)}
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;return t};
 const glassTex=()=>{const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');for(let y=0;y<16;y++)for(let x=0;x<12;x++){const v=rnd();const w=512/12,h=64;g.fillStyle=`rgb(${28+v*26|0},${84+v*36|0},${150+v*44|0})`;g.fillRect(x*w,y*h,w,h);if(v>.9){g.fillStyle='rgba(255,226,176,.75)';g.fillRect(x*w,y*h+10,w,h-20)}g.fillStyle='rgba(214,230,246,.95)';g.fillRect(x*w,y*h,w,7);g.fillStyle='rgba(196,216,238,.8)';g.fillRect(x*w,y*h,2.4,h)}
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=8;return t};
 // the tower: six tiers, one for each stage
 const FH=1.05,TF=11,TH=FH*TF,N=6,TOP=TH*N;
 const cut=new Plane(new Vector3(0,-1,0),0),cut2=new Plane(new Vector3(0,-1,0),0),cut3=new Plane(new Vector3(0,-1,0),0);
 const T=new Group();sc.add(T);const gt=glassTex();
 const white=new MeshStandardMaterial({color:'#eef4fb',roughness:.55,metalness:.1,clippingPlanes:[cut2],side:DoubleSide});
 const steel=new MeshStandardMaterial({color:'#c3d2e4',roughness:.4,metalness:.6,clippingPlanes:[cut2]});
 const coreM=new MeshStandardMaterial({color:'#cfd6de',roughness:.9,clippingPlanes:[cut3],side:DoubleSide});
 const fin=new MeshStandardMaterial({color:'#f4f8fd',roughness:.35,metalness:.35,clippingPlanes:[cut]});
 const o=new Object3D(),W=i=>9.4-i*.82,slabs=[],cols=[],fins=[];
 for(let i=0;i<N;i++){const w=W(i),y0=i*TH,d=w*.86,ox=(i%2?-.22:.22)*i*.35;
  const tex=gt.clone();tex.repeat.set(1.15-i*.06,TF/16);tex.needsUpdate=true;
  const gm=new MeshPhysicalMaterial({map:tex,roughness:.09,metalness:.62,envMapIntensity:1.5,clearcoat:.6,clearcoatRoughness:.05,clippingPlanes:[cut],side:DoubleSide});
  const m=new Mesh(new BoxGeometry(w,TH-.5,d),gm);m.position.set(ox,y0+TH/2-.1,0);T.add(m);
  for(let f=0;f<=TF;f++)slabs.push([ox,y0+f*FH,w*(f===TF?1.05:.99),d*(f===TF?1.05:.99),f===TF?.34:.12]);
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,1],[0,-1],[1,0],[-1,0]])cols.push([ox+a*w*.46,y0+TH/2,b*d*.46]);
  const nf=9;for(let k=0;k<=nf;k++){const u=(k/nf-.5)*w;fins.push([ox+u,y0+TH/2,d/2+.07,.09,.26],[ox+u,y0+TH/2,-d/2-.07,.09,.26]);const v=(k/nf-.5)*d;fins.push([ox+w/2+.07,y0+TH/2,v,.26,.09],[ox-w/2-.07,y0+TH/2,v,.26,.09])}}
 const inst=(arr,mat,fn)=>{const m=new InstancedMesh(new BoxGeometry(1,1,1),mat,arr.length);arr.forEach((a,i)=>{o.rotation.set(0,0,0);fn(a);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;T.add(m);return m};
 inst(slabs,white,a=>{o.position.set(a[0],a[1],0);o.scale.set(a[2],a[4],a[3])});
 inst(cols,steel,a=>{o.position.set(...a);o.scale.set(.2,TH,.2)});
 inst(fins,fin,a=>{o.position.set(a[0],a[1],a[2]);o.scale.set(a[3],TH-.5,a[4])});
 const core=new Mesh(new BoxGeometry(2.6,TOP+3,2.4),coreM);core.position.y=(TOP+3)/2;T.add(core);
 const crown=new Group();const mast=new Mesh(new CylinderGeometry(.05,.24,13,10),new MeshStandardMaterial({color:'#ffffff',metalness:.7,roughness:.25}));mast.position.y=6.5;crown.add(mast);const lamp=new Mesh(new SphereGeometry(.24,14,10),new MeshBasicMaterial({color:'#ffcf8f'}));lamp.position.y=13;crown.add(lamp);crown.position.y=TOP;T.add(crown);
 // the city below
 const ctx=[facade(9,14,1),facade(6,20,1)];
 ctx.forEach((tx,q)=>{const n=small?130:260,g=new BoxGeometry(1,1,1);g.translate(0,.5,0);const m=new InstancedMesh(g,new MeshStandardMaterial({map:tx,roughness:.42,metalness:.25,envMapIntensity:.7}),n);const col=new Color();
  for(let i=0;i<n;i++){let a=rnd()*6.283,d=15+Math.pow(rnd(),.8)*150;const hh=(4+Math.pow(rnd(),2.6)*24)*(d<34?.75:1);o.position.set(Math.cos(a)*d,0,Math.sin(a)*d);o.position.x=Math.round(o.position.x/9)*9+rnd()*1.5;o.position.z=Math.round(o.position.z/9)*9+rnd()*1.5;if(Math.hypot(o.position.x,o.position.z)<13)o.position.x+=22;o.scale.set(4+rnd()*3.4,hh,4+rnd()*3.4);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,col.setHSL(.58+rnd()*.03,.18,.78+rnd()*.2))}
  m.frustumCulled=false;sc.add(m)});
 const ground=new Mesh(new PlaneGeometry(900,900),new MeshStandardMaterial({color:'#aebfd3',roughness:1}));ground.rotation.x=-Math.PI/2;sc.add(ground);
 // clouds
 const nC=small?120:230,cg=new PlaneGeometry(1,1),cu={map:{value:null},a:{value:new Color()},b:{value:new Color()},f:{value:new Color()},tm:{value:0},cy:{value:0}};
 const off=new Float32Array(nC*4),sz=new Float32Array(nC*4),list=[];
 for(let i=0;i<nC;i++){const a=rnd()*6.283,near=i<nC*.3,d=near?12+rnd()*20:30+Math.pow(rnd(),.7)*190,y=near?20+rnd()*7:18+rnd()*8;list.push([Math.cos(a)*d,y,Math.sin(a)*d,rnd(),near?13+rnd()*11:26+rnd()*34,(rnd()*4)|0,rnd()>.5?1:-1,near?.8:.95])}
 for(let i=0;i<(small?5:10);i++){const a=rnd()*6.283,d=30+rnd()*70;list[i]=[Math.cos(a)*d,46+rnd()*22,Math.sin(a)*d,rnd(),16+rnd()*16,(rnd()*4)|0,1,.6]}
 const cm=new InstancedMesh(cg,new ShaderMaterial({transparent:true,depthWrite:false,uniforms:cu,
  vertexShader:`attribute vec4 off;attribute vec4 sz;uniform float tm;varying vec2 u;varying float al;varying float dist;void main(){float s=sz.x;vec3 p=off.xyz;p.x+=sin(tm*.05+off.w*6.28)*3.;u=vec2(uv.x*sz.z<0.?1.+uv.x*sz.z:uv.x*sz.z,uv.y);u=(u+vec2(mod(sz.y,2.),floor(sz.y/2.)))*.5;vec4 mv=viewMatrix*vec4(p,1.);mv.xy+=position.xy*s*vec2(1.5,1.);dist=-mv.z;al=sz.w*smoothstep(5.,20.,dist);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform sampler2D map;uniform vec3 a,b,f;varying vec2 u;varying float al;varying float dist;void main(){vec4 t=texture2D(map,u);if(t.a<.01)discard;float l=smoothstep(.5,.98,t.r);vec3 c=mix(b,a,l);c=mix(c,f,smoothstep(70.,260.,dist)*.8);gl_FragColor=vec4(c,t.a*al);\n#include <colorspace_fragment>\n}`}),list.length);
 cm.frustumCulled=false;cm.renderOrder=5;const ao=new InstancedBufferAttribute(off,4),as=new InstancedBufferAttribute(sz,4);cg.setAttribute('off',ao);cg.setAttribute('sz',as);o.position.set(0,0,0);o.scale.set(1,1,1);o.rotation.set(0,0,0);o.updateMatrix();for(let i=0;i<list.length;i++)cm.setMatrixAt(i,o.matrix);
 cm.visible=false;new TextureLoader().load(assets+'img/3d/puffs.webp',t=>{cu.map.value=t;cm.visible=true;dirty=true});sc.add(cm);
 // reflections taken from the sky itself
 const pm=new PMREMGenerator(r);let envAt=-1,envRT=null;
 const setEnv=p=>{const e=new Scene();const s2=sky.clone();e.add(s2);const fl=new Mesh(new PlaneGeometry(900,900),new MeshBasicMaterial({color:at(p,'f')}));fl.rotation.x=-Math.PI/2;fl.position.y=-6;e.add(fl);const n=pm.fromScene(e,.01,.5,900);sc.environment=n.texture;envRT&&envRT.dispose();envRT=n;envAt=p};
 let tp=0,p=0,yaw=0,tyaw=0,mx=0,tmx=0,dirty=true,time=0,w=0,h=0,run=false,last=0,raf=0,view='scroll';
 const resize=()=>{const b=canvas.getBoundingClientRect();if(!b.width)return;w=b.width;h=b.height;r.setPixelRatio(Math.min(devicePixelRatio||1,small?1.5:1.75));r.setSize(w,h,false);cam.aspect=w/h;dirty=true};
 const v=new Vector3();
 function frame(){
  const g=clamp(p);skyU.z.value.copy(at(g,'z'));skyU.h.value.copy(at(g,'h'));skyU.s.value.copy(at(g,'s'));
  const f=at(g,'f');sc.fog.color.copy(f);cu.f.value.copy(f);cu.a.value.copy(at(g,'c'));cu.b.value.copy(at(g,'d'));sun.color.copy(at(g,'s'));sun.intensity=at(g,'i');
  if(Math.abs(g-envAt)>.12)setEnv(g);
  const bh=mix(5,TOP+.8,ss(0,.93,g));cut.constant=bh;const open=(1-ss(.86,.96,g));cut2.constant=bh+4.4*open+.3;cut3.constant=bh+7*open;
  crown.scale.setScalar(Math.max(.001,ss(.9,1,g)));crown.visible=g>.9;
  const port=cam.aspect<.9;
  const ty=mix(8,TOP*.72,ss(0,.94,g)),dist=mix(port?58:46,port?92:74,ss(.05,1,g)),cy=mix(9,TOP*.80,ss(0,.92,g));
  const a=.62+g*1.35+yaw+mx*.08;cam.fov=port?42:34;cam.position.set(Math.sin(a)*dist,cy+3,Math.cos(a)*dist);
  v.set(0,ty,0);cam.lookAt(v);
  // keep the tower clear of the text
  if(!port)cam.setViewOffset(w,h,-w*.17,0,w,h);else cam.setViewOffset(w,h,0,h*.16,w,h);
  cam.updateProjectionMatrix();skyG.position.copy(cam.position);sun.position.copy(v).addScaledVector(sunDir,80);sun.target.position.copy(v);
  cam.updateMatrixWorld();const m=cam.matrixWorldInverse.elements;list.forEach(c=>c.z=m[2]*c[0]+m[6]*c[1]+m[10]*c[2]);list.sort((x,y)=>x.z-y.z);
  list.forEach((c,i)=>{off.set([c[0],c[1],c[2],c[3]],i*4);sz.set([c[4],c[5],c[6],c[7]],i*4)});ao.needsUpdate=as.needsUpdate=true;
  cu.tm.value=time;r.render(sc,cam)}
 const loop=t=>{raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;time+=dt;const k=1-Math.pow(.0015,dt);p+=(tp-p)*k;yaw+=(tyaw-yaw)*k;mx+=(tmx-mx)*k;frame()};
 resize();new ResizeObserver(resize).observe(canvas);
 // drag to look around
 let dx=null;canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;dx=e.clientX;canvas.setPointerCapture(e.pointerId);canvas.classList.add('grab')});
 canvas.addEventListener('pointermove',e=>{tmx=(e.clientX/innerWidth-.5)*2;if(dx!==null){tyaw-=(e.clientX-dx)*.006;dx=e.clientX}});
 const up=()=>{dx=null;canvas.classList.remove('grab')};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 return{set:x=>{tp=x},jump:x=>{tp=p=x;frame()},play:()=>{if(!run){run=true;last=performance.now();raf=requestAnimationFrame(loop)}},pause:()=>{run=false;cancelAnimationFrame(raf)}}}
