import numpy as np,cv2,math,random,sys,os
from tm import load
N=80;TOP=1.05*66
def L(a,b,t):return a+(b-a)*t
def ss(a,b,x):x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)
def lin(h):
    h=h.lstrip('#');f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4);return np.array([f(int(h[i:i+2],16)/255) for i in(0,2,4)],np.float32)
# lit colour, shade colour, haze
KEY=[(0,'#ffcf9e','#7079a6','#e2b595'),(.32,'#fff6e8','#6f91c2','#b9d2ea'),(.7,'#ffffff','#6490ca','#a5c8ea'),(1,'#ffffff','#5c8aca','#96c0ea')]
def kv(p):
    for a,b in zip(KEY,KEY[1:]):
        if p<=b[0]: t=(p-a[0])/(b[0]-a[0]);return [L(lin(x),lin(y),t) for x,y in zip(a[1:],b[1:])]
Z=np.load('/home/claude/media/out/clouds.npz');T=[Z[k] for i,k in enumerate(Z.files) if i!=3];T[6]=np.rot90(T[6]).copy()
# flat, wide shapes make the cloud sea; the airy ones float
wide=[0,1,2,4,5,6];airy=[3,5,7]
T=[cv2.copyMakeBorder(t,2,2,2,2,cv2.BORDER_CONSTANT) for t in T]
M=[[t]+[cv2.resize(t,None,fx=f,fy=f,interpolation=cv2.INTER_AREA) for f in(.5,.25)] for t in T]
r=random.Random(9);C=[]
for i in range(95):
    a=r.random()*6.283;d=12+r.random()*26;C.append((math.cos(a)*d,math.sin(a)*d,18.5+r.random()*5,11+r.random()*10,r.choice(wide),r.random()<.5,r.random()))
for i in range(330):
    a=r.random()*6.283;d=34+r.random()**.62*330;C.append((math.cos(a)*d,math.sin(a)*d,17+r.random()*6+d*.012,20+r.random()*26+d*.05,r.choice(wide),r.random()<.5,r.random()))
for i in range(14):
    a=r.random()*6.283;d=70+r.random()*150;C.append((math.cos(a)*d,math.sin(a)*d,48+r.random()*45,16+r.random()*20,r.choice(airy),r.random()<.5,r.random()))
def frame(fr):
    c,z=load(f'{sys.argv[1]}/{fr:03d}.exr');H,W=z.shape;p=fr/(N-1);lit,sh,hz=kv(p)
    ang=L(-1.02,.42,p);tz=L(9,TOP*.93,ss(0,.97,p));dist=L(47,104,ss(.03,1,p));cz=L(11,TOP*1.04,ss(0,.94,p))+2;lens=L(38,42,p)
    cam=np.array([math.cos(ang)*dist,math.sin(ang)*dist,cz]);f=np.array([0,0,tz])-cam;f/=np.linalg.norm(f);rt=np.cross(f,[0,0,1]);rt/=np.linalg.norm(rt);up=np.cross(rt,f);F=lens/36*W
    sky=z>1e5;zz=np.minimum(z,2000);g=ss(.1,.5,p);v=np.linspace(1,0,H)[:,None];top=lin('#1f5aa6');bot=lin('#b4d3ee');sk=bot+(top-bot)*np.clip((v[...,None]-.42)/.58,0,1)**.8;sk=np.broadcast_to(sk,c.shape);m=(sky*g*.92)[...,None].astype(np.float32);c=c*(1-m)+sk*m
    h=(1-np.exp(-np.maximum(zz-35,0)/420))*np.where(sky,0,1)*.9
    c=c*(1-h[...,None])+hz*h[...,None]
    L_=[]
    for x,y,q,s,t,fl,ph in C:
        x+=math.sin(p*3+ph*6.28)*5;y+=math.cos(p*2+ph*6)*4;v=np.array([x,y,q])-cam;dz=float(v@f)
        if dz<9: continue
        L_.append((dz,0.5*W+.17*W+float(v@rt)/dz*F,.5*H-float(v@up)/dz*F,s/dz*F,t,fl,ph))
    L_.sort(reverse=True)
    for dz,px,py,sz,t,fl,ph in L_:
        im=M[t][0];w=sz*1.7;hh=w*im.shape[0]/im.shape[1]
        x0,x1,y0,y1=int(max(0,px-w/2)),int(min(W,px+w/2+1)),int(max(0,py-hh/2)),int(min(H,py+hh/2+1))
        if x1-x0<2 or y1-y0<2: continue
        lv=0 if w>im.shape[1]*.6 else 1 if w>im.shape[1]*.3 else 2;im=M[t][lv]
        k=im.shape[1]/w;A=np.float32([[(-k if fl else k),0,((px+w/2)-x0)*k if fl else (x0-(px-w/2))*k],[0,k,(y0-(py-hh/2))*k]])
        s=cv2.warpAffine(im,A,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
        soft=max(2.5,min(9,dz*.06));vis=np.clip((zz[y0:y1,x0:x1]-dz)/(2*soft)+.5,0,1);vis=vis*vis*(3-2*vis)
        a=s[...,1]*vis*ss(9,34,dz)*(.97 if ph>.15 else .7)
        lum=s[...,0];gy=np.linspace(1.0,.0,y1-y0)[:,None]  # lit from above
        lum=np.clip(lum*.72+gy*.34-.06,0,1)**1.9
        col=sh+(lit-sh)*lum[...,None]*1.0;hh2=(1-math.exp(-max(dz-50,0)/420))*.75;col=col*(1-hh2)+hz*hh2
        d=c[y0:y1,x0:x1];d+= (col*1.02-d)*a[...,None]
    x=np.maximum(c*1.02,0);y=(x*(2.35*x+.03))/(x*(2.2*x+.58)+.12);y=np.clip(y,0,1);y=np.where(y<.0031308,12.92*y,1.055*np.power(np.maximum(y,1e-6),1/2.4)-.055)
    g=(y*(1,1,1)).mean(2,keepdims=True);y=np.clip(g+(y-g)*1.09,0,1);y=y+(y*y*(3-2*y)-y)*.42
    return (y*255+.5).astype(np.uint8)[...,::-1]
if __name__=='__main__':
    out=sys.argv[2];os.makedirs(out,exist_ok=True)
    fs=[int(x) for x in sys.argv[3:]] or range(N)
    for fr in fs:
        if os.path.exists(f'{sys.argv[1]}/{fr:03d}.exr'): cv2.imwrite(f'{out}/{fr:03d}.png',frame(fr))
