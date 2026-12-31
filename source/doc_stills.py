# high-resolution stills for the brochure and company profile
import cv2,numpy as np,subprocess,os,sys
sys.path.insert(0,'/home/claude/media/c4');os.chdir('/home/claude/media/c4')
O='/home/claude/bsc/docsrc/ph';os.makedirs(O,exist_ok=True)
x=np.linspace(0,1,256)
def dust(m,cx=2794,cy=1609,r=95):
    m=m.copy();p=m[cy-r:cy+r,cx-r:cx+r].astype(np.float32);yy,xx=np.mgrid[-r:r,-r:r].astype(np.float32);d=np.hypot(xx,yy);k=(d>70)&(d<r);A=np.c_[xx[k],yy[k],np.ones(k.sum())]
    c=np.linalg.lstsq(A,p[k],rcond=None)[0];pl=np.dstack([xx*c[0,j]+yy*c[1,j]+c[2,j] for j in range(3)]);a=np.clip((78-d)/22,0,1)[...,None];m[cy-r:cy+r,cx-r:cx+r]=np.clip(p*(1-a)+pl*a,0,255);return m
S={'clouds':('1580104',8,(1.05,1,.96),.05,1.12,1.05),'burj':('7168646',6,(1.12,1.03,.92),.07,1.25,1.2),'glasscity':('6950323',3,(1.05,1,.97),.04,1.15,1.08),'sealink':('16083045',.9,(1.05,1,.96),.05,1.18,1.06),'newyork':('5827633',2.5,(1.05,1.01,.95),.05,1.15,1.16),'manhattan':('16560848',3,(1.03,1,.98),.03,1.08,1.05),'golden':('6595764',2,(1.04,1,.98),.04,1.1,1.14),
'ship':('ship',3,(1,1,1),.06,1.25,1.12),'towers':('7168644',9,(1.05,1,.97),.05,1.25,1.12),'lookup':('7065796',4,(1.02,1,1),.05,1.15,1.1),'edge':('7065794',5,(1.02,1,1),.04,1.12,1.08),'campus':('6775059',4,(1,1,1),.03,1.08,1),'applause':('10150928',16,(1,1,1),.03,1.05,1.03),'handshake':('6952022',19.5,(1.02,1,.98),.05,1.08,1.15),'signing':('8440326',10,(1.02,1,.98),.03,1.05,1),'chip':('3866849',.6,(1.03,1,1),.05,1.15,1.08),'lab':('8326892',2.5,(1.02,1,1),.03,1.08,1.03),'mall':('20597684',5,(1,1,1),.03,1.08,1.02),'solar':('2804592',5,(1,1,1),.04,1.12,1)}
for n,(i,t,wb,k,sat,g) in S.items():
    if os.path.exists(f'{O}/{n}.jpg') and n not in sys.argv:continue
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f'f/{i}.mp4','-frames:v','1','/tmp/st.png']);m=cv2.imread('/tmp/st.png')
    if n=='burj':m=dust(m)
    c=np.clip(x,0,1)**(1/g);c=c-k*np.sin(2*np.pi*c);lut=np.dstack([np.clip(c*b*255,0,255) for b in wb]).astype(np.uint8)
    o=cv2.LUT(m,lut);gr=cv2.cvtColor(cv2.cvtColor(o,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);o=cv2.addWeighted(o,sat,gr,1-sat,0);b=cv2.GaussianBlur(o,(0,0),1.6);o=cv2.addWeighted(o,1.35,b,-.35,0);cv2.imwrite(f'{O}/{n}.jpg',o,[1,95])
