import sys,glob,os,cv2
from PIL import Image
S,O=sys.argv[1],'/home/claude/bsc/site/assets/img/3d/asc/'
for f in glob.glob(O+'*'):os.remove(f)
for i,f in enumerate(sorted(glob.glob(S+'/*.png'))):
    im=Image.open(f).convert('RGB');im.save(O+f'd{i:03d}.webp',quality=70,method=4)
    w,h=im.size;c=w*.67;m=h*.62;im.crop((int(c-m/2),0,int(c+m/2),h)).save(O+f'm{i:03d}.webp',quality=66,method=4)
