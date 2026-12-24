import cv2,numpy as np
H='/home/claude/media/H/'
W,Hh=2880,1620;K=W/2560;HZ=int(760*K)
def rd(f):return cv2.imread(H+f).astype(np.float32)/255
stops=[(0,'#04286b'),(.35,'#0b4aa6'),(.68,'#2b7fd4'),(.88,'#8fc0ec'),(1,'#e3eef8')]
def hx(h):return np.array([int(h[i:i+2],16)/255 for i in(5,3,1)],np.float32)
yy=np.arange(HZ+60)/(HZ+60.);sky=np.stack([np.interp(yy,[q[0] for q in stops],[hx(q[1])[k] for q in stops]) for k in range(3)],1)[:,None,:]
xx=np.linspace(0,1,W)[None,:,None];sky=np.repeat(sky,W,1)*(1-.16*np.abs(xx-.62)**1.3*(1-yy[:,None,None]));haze=np.array([.965,.925,.88],np.float32)
c=rd('38351370.jpg');hz=172;fl=c[hz:hz+int((Hh-HZ)*3840/W)];fl=cv2.resize(fl,(W,Hh-HZ),interpolation=cv2.INTER_AREA)
l=fl.mean(2,keepdims=True);sh=np.array([.62,.36,.13],np.float32);md=np.array([.90,.70,.50],np.float32);hi=np.array([1.,.985,.97],np.float32)
# three-tone regrade: deep blue gaps, sky-blue shade, white crowns
l=np.clip((l-.20)/.62,1e-4,1);f=np.where(l<.5,sh+(md-sh)*(l/.5)**.9,md+(hi-md)*(np.maximum(l-.5,0)/.5)**.85)
d=np.arange(Hh-HZ)[:,None,None]/float(Hh-HZ);hzf=np.exp(-d*9)*.8;f=f*(1-hzf)+haze*hzf
p=np.concatenate([sky[:HZ],f.astype(np.float32)]).astype(np.float32)
# soften the join
e=cv2.GaussianBlur(p,(0,0),7);a=np.exp(-((np.arange(Hh)-HZ)/14.)**2)[:,None,None].astype(np.float32);p=p*(1-a)+e*a
def key(n,x0,x1,y0,y1):
    q=rd(n)[y0:y1,x0:x1];b,g,r=q[...,0],q[...,1],q[...,2];a=np.clip((r-.13-.30*np.clip(b-.55,0,1))/.33,0,1);a=a*a*(3-2*a)
    col=q.copy();u=np.maximum(a,.05)[...,None];bg=np.array([.62,.33,.0],np.float32);col=np.clip((q-bg*(1-u))/u,0,1);return col.astype(np.float32),a.astype(np.float32)
def tone(col):
    l=col.mean(2,keepdims=True);l=np.clip((l-.35)/.60,0,1);A=np.array([.80,.62,.46],np.float32);return A+(hi-A)*l**.9
def put(p,col,a,x,y,w,op=1,hz=0):
    s=w/col.shape[1];h=int(col.shape[0]*s);c=cv2.resize(col,(w,h),interpolation=cv2.INTER_AREA);al=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)*op
    fade=np.clip((h-np.arange(h))/(h*.30),0,1)[:,None]**1.0;al=al*fade;c=c*(1-hz)+haze*hz
    X0,Y0,X1,Y1=max(0,x),max(0,y),min(p.shape[1],x+w),min(p.shape[0],y+h);c=c[Y0-y:Y1-y,X0-x:X1-x];al=al[Y0-y:Y1-y,X0-x:X1-x,None];p[Y0:Y1,X0:X1]=p[Y0:Y1,X0:X1]*(1-al)+c*al
q=rd('6058410.jpg');q=q[430:1330];b_,g_,r_=q[...,0],q[...,1],q[...,2]
al=np.clip((r_-.20)/.34,0,1);al=al*al*(3-2*al);ft=np.clip(np.minimum(np.arange(q.shape[1]),np.arange(q.shape[1])[::-1])/300.,0,1)[None];al=al*ft;al[:210]*=np.clip((np.arange(210)-130)/80.,0,1)[:,None]
T=tone(q);w=2500;hh=int(900*w/q.shape[1])
put(p,T.astype(np.float32),al.astype(np.float32),700,HZ-int(hh*.60),w,1,.10)
put(p,T[:,::-1].astype(np.float32),al[:,::-1].astype(np.float32),-760,HZ-int(hh*.36),1500,.85,.35)
# the sea of cloud runs in front of the towers of cloud
d2=np.arange(Hh-HZ)[:,None,None]/90.;m2=np.clip(d2,0,1);p[HZ:]=p[HZ:]*(1-m2)+f*m2
p+=np.random.default_rng(1).normal(0,.005,(Hh,W,1)).astype(np.float32)*(np.arange(Hh)[:,None,None]<HZ)
b=cv2.GaussianBlur(p,(0,0),1.0);p=p+(p-b)*.55
p=(np.clip(p,0,1)*255).astype(np.uint8);cv2.imwrite('plate.png',p,[cv2.IMWRITE_PNG_COMPRESSION,1])
E_=np.zeros((1024,2048,3),np.uint8);E_[:512]=cv2.resize(p[:HZ],(2048,512));q=cv2.resize(p[HZ:],(1024,512));E_[512:]=np.concatenate([q,q[:,::-1]],1);cv2.imwrite('env.png',E_)
l=cv2.GaussianBlur(p.astype(np.float32).mean(2)/255,(0,0),26);y=np.arange(Hh)[:,None].astype(np.float32)/K
A=np.clip((y-(1255-110*np.clip((l-.62)/.33,0,1)))/60,0,1);A=A*A*(3-2*A);y0=int(1080*K);cv2.imwrite('front.png',np.dstack([p,(A*255).astype(np.uint8)])[y0:],[cv2.IMWRITE_PNG_COMPRESSION,1])
