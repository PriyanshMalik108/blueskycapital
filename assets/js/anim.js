// Service page animations, from the firm's original site, redrawn at full frame rate and made to follow the pointer.
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
export const service=(()=>{
  const C={sky:"96,165,250",sky2:"165,208,251",gold:"237,185,94",dim:"43,76,120",white:"255,255,255"};
  const rgba=(c,a)=>`rgba(${C[c]},${a})`;
  let raf=null,ctx,cv,W,H,t0,mode,state,io,visible=true,mx=0,my=0,px=0,py=0,hot=0,hx=0;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function size(e){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);/* a phone's address bar sliding away is not a new size */if(e&&Math.abs(r.width-W)<1&&Math.abs(r.height-H)<2)return;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);init()}
  const X0=()=>W*(W>900?0.5:0);   // keep motifs mostly to the right of the copy on desktop
  function grid(step=56,a=.06){ctx.strokeStyle=rgba("sky2",a);ctx.lineWidth=1;ctx.beginPath();for(let x=X0()%step;x<W;x+=step){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=0;y<H;y+=step){ctx.moveTo(X0(),y);ctx.lineTo(W,y)}ctx.stroke()}
  const M={
    /* rising candlesticks with moving average */
    "capital-markets":{init(){const n=Math.ceil((W-X0())/22)+4;let p=H*.62;state={c:[],off:0};for(let i=0;i<n;i++){const o=p;p+=rnd(-26,20);p=Math.max(H*.2,Math.min(H*.85,p));state.c.push({o,c:p,h:Math.min(o,p)-rnd(4,18),l:Math.max(o,p)+rnd(4,18)})}},
      draw(t){grid();const s=state,w=22;s.off+=.2;if(s.off>=w){s.off-=w;const last=s.c[s.c.length-1].c;let p=last+rnd(-26,20);p=Math.max(H*.2,Math.min(H*.85,p));s.c.shift();s.c.push({o:last,c:p,h:Math.min(last,p)-rnd(4,18),l:Math.max(last,p)+rnd(4,18)})}
        const ma=[];s.c.forEach((k,i)=>{const x=X0()+i*w-s.off;const up=k.c<k.o;ctx.strokeStyle=rgba(up?"sky":"dim",.9);ctx.beginPath();ctx.moveTo(x+w/2,k.h);ctx.lineTo(x+w/2,k.l);ctx.stroke();ctx.fillStyle=rgba(up?"sky":"dim",up?.75:.6);ctx.fillRect(x+5,Math.min(k.o,k.c),w-10,Math.max(2,Math.abs(k.c-k.o)));const sl=s.c.slice(Math.max(0,i-6),i+1);ma.push([x+w/2,sl.reduce((a,b)=>a+b.c,0)/sl.length])});
        ctx.strokeStyle=rgba("gold",.9);ctx.lineWidth=2;ctx.beginPath();ma.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.lineWidth=1}},
    /* two entities orbiting and merging */
    "mergers-acquisitions":{init(){state={p:Array.from({length:140},(_,i)=>({g:i%2,a:rnd(0,6.28),r:rnd(30,90),s:rnd(.002,.006)}))}},
      draw(t){grid(64,.04);const cx=X0()+(W-X0())*.55,cy=H*.5,ph=(Math.sin(t/4200)+1)/2,sep=(W>900?220:120)*ph;
        [[-1,"sky"],[1,"gold"]].forEach(([d,c])=>{ctx.strokeStyle=rgba(c,.35);ctx.beginPath();ctx.arc(cx+d*sep,cy,Math.min(H*.32,150),0,7);ctx.stroke()});
        state.p.forEach(q=>{q.a+=q.s;const ox=cx+(q.g?1:-1)*sep;const x=ox+Math.cos(q.a)*q.r*1.6,y=cy+Math.sin(q.a)*q.r;ctx.fillStyle=rgba(q.g?"gold":"sky2",.75);ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.fill()});
        if(ph<.25){ctx.strokeStyle=rgba("white",(.25-ph)*2.4);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,Math.min(H*.36,170),0,7);ctx.stroke();ctx.lineWidth=1}}},
    /* investor network graph */
    "private-capital":{init(){const n=W>900?46:28;state={n:Array.from({length:n},(_,i)=>({x:rnd(X0(),W),y:rnd(0,H),vx:rnd(-.16,.16),vy:rnd(-.16,.16),k:i<6}))}},
      draw(t){const N=state.n,D=W>900?150:110;N.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<X0()||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1});
        for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<D){ctx.strokeStyle=rgba(a.k||b.k?"gold":"sky2",(1-d/D)*.45);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
        N.forEach((p,i)=>{const r=p.k?4+Math.sin(t/500+i)*1.2:2.2;ctx.fillStyle=rgba(p.k?"gold":"sky",p.k?.95:.8);ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);ctx.fill();if(p.k){ctx.strokeStyle=rgba("gold",.25);ctx.beginPath();ctx.arc(p.x,p.y,r+8+Math.sin(t/500+i)*3,0,7);ctx.stroke()}})}},
    /* morphing yield curves with coupons travelling along */
    "debt-capital":{init(){state={}},
      draw(t){grid(60,.05);const n=5,x0=X0()+20;for(let k=0;k<n;k++){const lvl=H*(.3+k*.11),amp=30+k*6,ph=t/3000+k*.7;const y=x=>lvl+amp*(1-Math.exp(-(x-x0)/((W-x0)*.35)))*-1+Math.sin(x/140+ph)*6+amp*.8;
          ctx.strokeStyle=rgba(k===2?"gold":"sky2",k===2?.9:.35+k*.05);ctx.lineWidth=k===2?2:1.2;ctx.beginPath();for(let x=x0;x<=W;x+=8)x===x0?ctx.moveTo(x,y(x)):ctx.lineTo(x,y(x));ctx.stroke();
          for(let m=0;m<3;m++){const px=x0+(((t/40+m*220+k*90)%(W-x0)));ctx.fillStyle=rgba(k===2?"gold":"sky",.9);ctx.beginPath();ctx.arc(px,y(px),2.6,0,7);ctx.fill()}}ctx.lineWidth=1}},
    /* certificate tiles with transfers between holders */
    "unlisted-securities":{init(){const s=W>900?46:38,cols=Math.floor((W-X0())/s),rows=Math.floor(H/s);state={s,cols,rows,lit:[],tr:[]}},
      draw(t){const S=state,s=S.s;for(let c=0;c<S.cols;c++)for(let r=0;r<S.rows;r++){ctx.strokeStyle=rgba("sky2",.08);ctx.strokeRect(X0()+c*s+6,r*s+6,s-12,s-12)}
        if(Math.random()<.03)S.lit.push({c:Math.floor(rnd(0,S.cols)),r:Math.floor(rnd(0,S.rows)),life:1});
        if(Math.random()<.012&&S.lit.length>1){const a=S.lit[Math.floor(rnd(0,S.lit.length))],b=S.lit[Math.floor(rnd(0,S.lit.length))];if(a!==b)S.tr.push({a,b,p:0})}
        S.lit=S.lit.filter(l=>(l.life-=.0035)>0);S.lit.forEach(l=>{ctx.fillStyle=rgba("sky",.35*l.life);ctx.fillRect(X0()+l.c*s+6,l.r*s+6,s-12,s-12);ctx.strokeStyle=rgba("sky2",.7*l.life);ctx.strokeRect(X0()+l.c*s+6,l.r*s+6,s-12,s-12)});
        S.tr=S.tr.filter(q=>(q.p+=.007)<1);S.tr.forEach(q=>{const ax=X0()+q.a.c*s+s/2,ay=q.a.r*s+s/2,bx=X0()+q.b.c*s+s/2,by=q.b.r*s+s/2;ctx.strokeStyle=rgba("gold",.45*(1-q.p));ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.fillStyle=rgba("gold",.95);ctx.beginPath();ctx.arc(ax+(bx-ax)*q.p,ay+(by-ay)*q.p,3,0,7);ctx.fill()})}},
    /* valuation dial and bars */
    "valuation-financial-advisory":{init(){state={}},
      draw(t){grid(64,.04);const cx=X0()+(W-X0())*.6,cy=H*.52,R=Math.min(H*.36,190);
        for(let i=0;i<4;i++){ctx.strokeStyle=rgba(i===1?"gold":"sky2",i===1?.7:.25);ctx.lineWidth=i===1?2:1;ctx.beginPath();const a=t/(6000+i*2400)*(i%2?-1:1);ctx.arc(cx,cy,R-i*28,a,a+Math.PI*(1.1+i*.2));ctx.stroke()}
        for(let k=0;k<60;k++){const a=k/60*6.283+t/20000;const r1=R+10,r2=R+(k%5?16:24);ctx.strokeStyle=rgba("sky2",k%5?.25:.6);ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);ctx.stroke()}
        const v=.5+Math.sin(t/2500)*.35;ctx.strokeStyle=rgba("gold",.95);ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(Math.PI*(.8+v*1.4))*R*.7,cy+Math.sin(Math.PI*(.8+v*1.4))*R*.7);ctx.stroke();ctx.lineWidth=1;
        ctx.fillStyle=rgba("gold",1);ctx.beginPath();ctx.arc(cx,cy,4,0,7);ctx.fill();
        for(let b=0;b<6;b++){const h=(Math.sin(t/1800+b)*.3+.6)*H*.22;ctx.fillStyle=rgba("sky",.25+b*.05);ctx.fillRect(cx-R-10+b*((2*R+20)/6),H*.95-h,(2*R+20)/6-10,h)}}},
    /* research: scrolling data rows, sparklines and scanner */
    "market-research":{init(){state={rows:Array.from({length:Math.ceil(H/34)+1},()=>({v:Array.from({length:24},()=>rnd(0,1)),w:rnd(.3,.9)}))}},
      draw(t){const x0=X0()+10,rh=34,off=(t/40)%rh;state.rows.forEach((r,i)=>{const y=i*rh-off;ctx.fillStyle=rgba("sky2",.08);ctx.fillRect(x0,y+12,(W-x0)*.18*r.w,6);
          ctx.strokeStyle=rgba("sky",.55);ctx.beginPath();r.v.forEach((v,k)=>{const x=x0+(W-x0)*.25+k*((W-x0)*.5/24),yy=y+26-v*18;k?ctx.lineTo(x,yy):ctx.moveTo(x,yy)});ctx.stroke();
          ctx.fillStyle=rgba(r.v[23]>r.v[0]?"sky":"dim",.7);ctx.fillRect(x0+(W-x0)*.8,y+12,(W-x0)*.12*r.w,6)});
        const sx=x0+((t/12)%(W-x0));const g=ctx.createLinearGradient(sx-120,0,sx,0);g.addColorStop(0,rgba("gold",0));g.addColorStop(1,rgba("gold",.22));ctx.fillStyle=g;ctx.fillRect(sx-120,0,120,H);ctx.strokeStyle=rgba("gold",.8);ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx,H);ctx.stroke()}}
  };
  function init(){(M[mode]||M["capital-markets"]).init()}
  let last=0;
  function frame(ts){raf=requestAnimationFrame(frame);if(!visible||ts-last<15)return;last=ts;px+=(mx-px)*.06;py+=(my-py)*.06;hx+=(hot-hx)*.08;ctx.clearRect(0,0,W,H);if(hx>.01){const gx=(px+.5)*W,gy=(py+.5)*H,g=ctx.createRadialGradient(gx,gy,0,gx,gy,340);g.addColorStop(0,rgba("sky",.20*hx));g.addColorStop(1,rgba("sky",0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}ctx.save();ctx.translate(-px*34,-py*22);(M[mode]||M["capital-markets"]).draw(ts-t0);ctx.restore()}
  return {start(canvas,m){this.stop();cv=canvas;mode=m;ctx=cv.getContext("2d");t0=performance.now();size();
      if(reduce){(M[mode]||M["capital-markets"]).draw(12000);return}
      raf=requestAnimationFrame(frame);addEventListener("resize",size);const sec=canvas.closest("section");sec.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;hot=1});sec.addEventListener("pointerleave",()=>{hot=0});
      io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(cv)},
    still(c,m){const sv=[cv,ctx,W,H,mode,state];cv=c;mode=m;ctx=cv.getContext("2d");size();(M[mode]||M["capital-markets"]).draw(14000);[cv,ctx,W,H,mode,state]=sv},
    stop(){if(raf)cancelAnimationFrame(raf);raf=null;removeEventListener("resize",size);if(io)io.disconnect()}};
})();


// Global Alpha One: a globe you can turn. Land in dots, with routes from India to the world's business hubs.
export function globe(cv,dots){
  const ctx=cv.getContext("2d"),D=Math.PI/180,ll=(la,lo)=>[Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D),Math.cos(la*D)*Math.cos(lo*D)];
  const P=new Float32Array(dots.length*3);dots.forEach(([lo,la],i)=>P.set(ll(la,lo),i*3));
  const HOME=ll(21,78),HUB=[[25.2,55.3],[51.5,-.1],[1.3,103.8],[40.7,-74],[35.7,139.7],[-33.9,151.2],[-26.2,28]].map(a=>ll(...a));
  // great-circle routes, lifted off the surface
  const ARC=HUB.map(h=>{const dot=h.reduce((s,v,i)=>s+v*HOME[i],0),w=Math.acos(dot),a=[];for(let i=0;i<=60;i++){const t=i/60,s=Math.sin(w),k0=Math.sin((1-t)*w)/s,k1=Math.sin(t*w)/s,l=1+Math.sin(Math.PI*t)*(.10+.16*w/Math.PI);a.push([0,1,2].map(q=>(HOME[q]*k0+h[q]*k1)*l))}return a});
  let W,H,R,cx,cy,rot=-1.25,tilt=.34,vr=0,vt=0,drag=false,lx,ly,vis=true,raf=0,last=0,t0=performance.now();
  const size=e=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(e&&Math.abs(r.width-W)<1&&Math.abs(r.height-H)<2)return false;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);const wide=W>900;const tx=cv.closest('section').querySelector('.ph-t'),T=tx?tx.getBoundingClientRect().top-r.top-22:H*.44;/* upright screens: the globe ends where the words begin */R=wide?Math.min(H*.41,W*.25):Math.min(T/2.2,W*.42);cx=wide?W*.735:W*.5;cy=wide?H*.52:T-R};
  const draw=t=>{const c=Math.cos(rot),s=Math.sin(rot),ct=Math.cos(tilt),st=Math.sin(tilt),pr=(x,y,z)=>{const X=x*c+z*s,Z=-x*s+z*c;return[cx+X*R,cy-(y*ct-Z*st)*R,y*st+Z*ct]};
    ctx.clearRect(0,0,W,H);
    let g=ctx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.45);g.addColorStop(0,"rgba(70,140,245,.34)");g.addColorStop(1,"rgba(70,140,245,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R*1.45,0,7);ctx.fill();
    g=ctx.createRadialGradient(cx-R*.38,cy-R*.42,R*.1,cx,cy,R);g.addColorStop(0,"#1d5fc4");g.addColorStop(.55,"#0b357e");g.addColorStop(1,"#061c49");ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
    const z=Math.max(2.2,R/92);for(let b=0;b<3;b++){ctx.fillStyle=["rgba(150,196,250,.42)","rgba(178,214,255,.78)","rgba(222,238,255,.98)"][b];ctx.beginPath();for(let i=0;i<P.length;i+=3){const p=pr(P[i],P[i+1],P[i+2]);if(p[2]<.03)continue;const k=p[2]<.32?0:p[2]<.62?1:2;if(k!==b)continue;const q=z*(.55+p[2]*.6);ctx.rect(p[0]-q/2,p[1]-q/2,q,q)}ctx.fill()}
    ctx.strokeStyle="rgba(165,208,251,.55)";ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
    ctx.lineCap="round";ARC.forEach((a,i)=>{const pt=a.map(p=>pr(...p)),show=p=>p[2]>0||Math.hypot(p[0]-cx,p[1]-cy)>R;ctx.strokeStyle="rgba(237,185,94,.42)";ctx.lineWidth=1.3;ctx.beginPath();let on=false;pt.forEach(p=>{if(show(p)){on?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);on=true}else on=false});ctx.stroke();
      const u=((t/3400+i*.29)%1)*1.25,e=Math.floor(Math.min(1,u)*60),f=Math.max(0,Math.floor((u-.25)*60));ctx.strokeStyle="#FFD48A";ctx.lineWidth=2.4;ctx.beginPath();on=false;for(let k=f;k<=e;k++){const p=pt[k];if(show(p)){on?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);on=true}else on=false}ctx.stroke();
      const h=pr(...HUB[i]);if(h[2]>0){const q=u>1?(u-1)*4:0;if(q){ctx.strokeStyle=`rgba(255,212,138,${1-q})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(h[0],h[1],4+q*13,0,7);ctx.stroke()}ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(h[0],h[1],3.4,0,7);ctx.fill()}});
    const m=pr(...HOME);if(m[2]>0){const q=(t/1700)%1;ctx.strokeStyle=`rgba(237,185,94,${.9*(1-q)})`;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(m[0],m[1],6+q*20,0,7);ctx.stroke();ctx.fillStyle="#EDB95E";ctx.beginPath();ctx.arc(m[0],m[1],5.5,0,7);ctx.fill()}};
  const loop=n=>{raf=0;const dt=Math.min(48,n-last||16);last=n;if(!drag){vr+=((-.00011)-vr)*.025;vt*=.93;rot+=vr*dt;tilt+=vt*dt;tilt+=(.34-tilt)*.012}tilt=Math.max(-.5,Math.min(1,tilt));draw(n-t0);if(vis)raf=requestAnimationFrame(loop)};
  size();document.fonts&&document.fonts.ready.then(()=>size());addEventListener("resize",()=>{if(size(1)!==false)draw(reduce?2600:performance.now()-t0)});if(reduce){draw(2600);return}
  const hit=e=>{const r=cv.getBoundingClientRect();return Math.hypot(e.clientX-r.left-cx,e.clientY-r.top-cy)<R*1.12},sec=cv.closest("section");
  sec.addEventListener("pointerdown",e=>{if(e.target.closest("a,button")||!hit(e))return;drag=true;lx=e.clientX;ly=e.clientY;vr=vt=0;sec.classList.add("grab");if(e.pointerType==="mouse")e.preventDefault()});
  addEventListener("pointermove",e=>{if(drag){const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;rot+=dx/R;vr=dx/R/16;if(e.pointerType==="mouse"){tilt+=dy/R;vt=dy/R/16}}else if(e.pointerType==="mouse"&&vis)sec.style.cursor=hit(e)?"grab":""});
  const up=()=>{drag=false;sec.classList.remove("grab")};addEventListener("pointerup",up);addEventListener("pointercancel",up);
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}}).observe(cv)}
