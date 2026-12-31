# packs the tower pictures: full pictures while the logo moves, then one still plus the moving floors
import cv2,numpy as np,json,os,hashlib,glob
from PIL import Image
import io
R='/home/claude/r2/';A=12;BX0,BX1=252,708;BAND=90
ld=lambda p:cv2.imread(p,-1)
fr=[(float(i),ld(f'{R}seq/{i:03d}.png')) for i in range(0,80)]
for p in glob.glob(R+'s8/*.png'):
    a=ld(p);a=a if a.shape[1]==960 else a[40:1320,1160:2120];fr.append((float(os.path.basename(p)[:-4]),a))
fr.sort(key=lambda t:t[0]);still=ld(R+'seq/159.png');E=157.5
bands=[]
for p in sorted(glob.glob(R+'s7/*.png')):
    f=float(os.path.basename(p)[:-4])
    if f<BAND or f>157 or (f*2)%1: continue
    a=ld(p)[40:1320,1160:2120];ys=np.where(a[...,3].max(1)>0)[0];y0=ys.min()//A*A;y1=(ys.max()+1)//A*A;bands.append((f,a,y0,y1))
def enc(im,q):
    b,g,r,a=cv2.split(im);o=io.BytesIO();Image.fromarray(np.dstack([r,g,b,a])).save(o,'WEBP',quality=q,alpha_quality=90,method=6);return o.getvalue()
def small(im,k):
    if k==1: return im
    f=im.astype(np.float32);al=f[...,3:]/255;p=np.dstack([f[...,:3]*al,f[...,3]]);h,w=im.shape[:2];p=cv2.resize(p,(round(w*k),round(h*k)),interpolation=cv2.INTER_AREA);al=np.maximum(p[...,3:]/255,1e-4);return np.clip(np.dstack([p[...,:3]/al,p[...,3]])+.5,0,255).astype(np.uint8)
meta={'end':E,'band':BAND};H=hashlib.md5()
for d,k,q in(('d',1,84),('m',.75,80)):
    F=[];D=[]
    for f,a in fr:
        if f%1 and f<80: continue
        m=a[...,3]>0;ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];y0,y1=ys.min()//A*A,min(1280,-(-(ys.max()+1)//A)*A);x0,x1=xs.min()//A*A,min(960,-(-(xs.max()+1)//A)*A);c=small(a[y0:y1,x0:x1],k);b=enc(c,q);F.append([f,round(x0*k),round(y0*k),c.shape[1],c.shape[0],len(b)]);D.append(b)
    for f,a,y0,y1 in bands:
        c=small(a[y0:y1,BX0:BX1],k);b=enc(c,q);F.append([f,round(BX0*k),round(y0*k),c.shape[1],c.shape[0],len(b)]);D.append(b)
    c=small(still,k);b=enc(c,q+4);F.append([E,0,0,c.shape[1],c.shape[0],len(b)]);D.append(b)
    n=len(F);o=[n-1]
    for s in(16,8,4,2,1):
        o+= [i for i in range(0,n,s) if i not in o]
    raw=b''.join(D[i] for i in o);open(f'site/assets/img/3d/tower-{d}.bin','wb').write(raw);H.update(raw)
    meta[d]={'w':round(960*k),'h':round(1280*k),'f':[[int(v) if v==int(v) else v for v in r] for r in F],'o':o};print(d,n,'pictures',len(raw)//1024,'KB; unpacked',sum(r[3]*r[4]*4 for r in F)//2**20,'MB')
meta['v']=H.hexdigest()[:8];json.dump(meta,open('src/tower.json','w'),separators=(',',':'))
