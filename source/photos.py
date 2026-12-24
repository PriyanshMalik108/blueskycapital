# crisp, consistent photographs: gentle contrast curve, colour lift, two-radius sharpening
import cv2,numpy as np,glob,os,sys
from PIL import Image
OUT='/home/claude/bsc/site/assets/img/photo/';IND={'technology','industrials','healthcare','consumer','real-estate-infrastructure','energy-climate','financial-services'}
for f in ([] if sys.argv[1:] else os.listdir(OUT)):
    if f not in('share.jpg','hero.webp','hero-m.webp','film.webp'): os.remove(OUT+f)
x=np.arange(256)/255.;C=np.clip(255*(x+.045*np.sin((x-.0)*2*np.pi)*-1+.0),0,255).astype(np.uint8)
ONLY=sys.argv[1:]
for f in sorted(glob.glob('/home/claude/media/X/*.jpg')):
    if ONLY and os.path.basename(f)[:-4] not in ONLY: continue
    n=os.path.basename(f)[:-4];m=np.array(Image.open(f).convert('RGB'))[...,::-1];lab=cv2.cvtColor(m,cv2.COLOR_BGR2LAB)
    cl=cv2.createCLAHE(1.3,(6,6)).apply(lab[...,0]);lab[...,0]=cv2.LUT(cv2.addWeighted(lab[...,0],.6,cl,.4,0),C)
    for k in(1,2):lab[...,k]=cv2.LUT(lab[...,k],np.clip((np.arange(256)-128)*1.10+128,0,255).astype(np.uint8))
    m=cv2.cvtColor(lab,cv2.COLOR_LAB2BGR)
    for w,s,q in((2400,'',80),(1200,'-m',80)):
        h=round(m.shape[0]*w/m.shape[1]);r=cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA);b=cv2.GaussianBlur(r,(0,0),.9);r=cv2.addWeighted(r,1.55,b,-.55,0)
        Image.fromarray(r[...,::-1]).save(f"{OUT}{'i-' if n in IND else ''}{n}{s}.webp",quality=q,method=4)
