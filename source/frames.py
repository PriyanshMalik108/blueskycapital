# object frames, sky plate and front cloud to webp
import cv2,numpy as np,sys,os
from PIL import Image
S='/home/claude/r2/';O='/home/claude/bsc/site/assets/img/3d/'
def sv(a,f,q,**k):Image.fromarray(a[...,[2,1,0,3]] if a.shape[2]==4 else a[...,::-1]).save(f,quality=q,method=4,**k)
def rs(a,w,h):
    f=a.astype(np.float32);f[...,:3]*=f[...,3:]/255;f=cv2.resize(f,(w,h),interpolation=cv2.INTER_AREA);f[...,:3]/=np.maximum(f[...,3:]/255,1e-3);return np.clip(f,0,255).astype(np.uint8)
if 'plate' in sys.argv:
    p=cv2.imread(S+'plate.png');sv(p,O+'plate.webp',86);sv(cv2.resize(p,(1440,810),interpolation=cv2.INTER_AREA),O+'plate-m.webp',84)
    f=cv2.imread(S+'front.png',-1);sv(f,O+'front.webp',84,alpha_quality=90)
    Z=np.load('/home/claude/media/out/clouds.npz');print([(k,Z[k].shape,Z[k].dtype,float(Z[k].max())) for k in Z.files])
for i in range(160):
    s=f'{S}seq/{i:03d}.png';d=f'{O}seq/d{i:03d}.webp'
    if os.path.exists(s) and not os.path.exists(d):
        a=cv2.imread(s,-1)
        if a is None: continue
        sv(a,d,84,alpha_quality=92);sv(rs(a,560,747),O+f'seq/m{i:03d}.webp',80,alpha_quality=88)
