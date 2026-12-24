# tagline film: above the clouds, the great business districts, back above the clouds
import cv2,numpy as np,subprocess,os
W,H,F=1920,1080,30;X=24
f=lambda n:n if os.path.exists(n) else n.replace('-4k','')
# file, start, length, zoom from, zoom to, centre x, centre y, look
S=[('f/855679.mp4',8,4.6,1.0,1.06,.5,.5,'sky'),('f/5565202-4k.mp4',27,4.4,1.22,1.12,.5,.36,'city'),('f/2985410.mp4',9,3.8,1.0,1.06,.52,.45,'city'),('f/4319342.mp4',2,3.4,1.0,1.05,.5,.5,'stone'),
('f/8359172-4k.mp4',3,4.4,1.0,1.05,.5,.5,'city'),('f/4348383.mp4',28,3.8,1.0,1.04,.5,.5,'burj'),('f/6583582-4k.mp4',1,3.8,1.0,1.05,.5,.5,'gate'),('f/17203336-4k.mp4',2,4.4,1.75,1.62,.30,.27,'gur'),('f/1580104.mp4',6,5.0,1.0,1.06,.5,.5,'sky')]
x=np.linspace(0,1,256)
def curve(c):return np.clip(255*(x+c*np.sin(2*np.pi*x)*-1),0,255).astype(np.uint8)
LU={k:np.dstack([np.clip(curve(c).astype(float)*b,0,255),np.clip(curve(c).astype(float)*g,0,255),np.clip(curve(c).astype(float)*r,0,255)]).astype(np.uint8) for k,c,b,g,r in(('sky',.05,1.05,1.0,.95),('city',.055,1.05,1.0,.965),('stone',.05,1.05,1.0,.97),('burj',.05,1.10,1.02,.95),('gur',.06,1.10,1.0,.94))}
yy=np.linspace(0,1,540)[:,None]
def gate(m):
    s=cv2.resize(m,(960,540),interpolation=cv2.INTER_AREA).astype(np.float32)/255;b,g,r=s[...,0],s[...,1],s[...,2]
    k=np.clip((b-.42)/.22,0,1);k=cv2.GaussianBlur(k,(0,0),1.6);k=cv2.resize(k,(W,H))[...,None]
    M=m.astype(np.float32)/255;l=(M[...,1:2]*.7+M[...,0:1]*.3);l=np.clip((l-.42)/.46,0,1);Y=np.linspace(0,1,H)[:,None,None]
    top=np.array([.84,.55,.25]);bot=np.array([.97,.83,.66]);hi=np.array([1,.985,.97]);base=top+(bot-top)*Y**.9;sky=base+(hi-base)*l**1.5
    q=M.mean(2,keepdims=True);arch=np.clip((q-.02)*1.55,0,1)*np.array([.70,.84,1.02]);return np.clip((sky*k+arch*(1-k))*255,0,255).astype(np.uint8)
def grab(s):
    n,st,ln,z0,z1,cx,cy,look=s;n=f(n);N=int(ln*F);p=subprocess.Popen(['ffmpeg','-v','error','-ss',str(st),'-t',str(ln+.3),'-i',n,'-vf',f'fps={F},scale=2880:1620:flags=lanczos' if '4k' in n else f'fps={F}','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=-1);w,h=(2880,1620) if '4k' in n else (1920,1080);last=None
    for i in range(N):
        b=p.stdout.read(w*h*3)
        if len(b)==w*h*3:last=np.frombuffer(b,np.uint8).reshape(h,w,3)
        t=i/N;z=z0+(z1-z0)*t;cw,ch=w/z,h/z;x0=min(max(cx*w-cw/2,0),w-cw);y0=min(max(cy*h-ch/2,0),h-ch);A=np.float32([[W/cw,0,-x0*W/cw],[0,H/ch,-y0*H/ch]]);o=cv2.warpAffine(last,A,(W,H),flags=cv2.INTER_AREA if cw>W else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        o=gate(o) if look=='gate' else cv2.LUT(o,LU[look]);yield o
    p.kill()
out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','tag-master.mp4'],stdin=-1)
tail=[];first=None
for k,s in enumerate(S):
    fr=list(grab(s))
    if k==0:first=fr[:X];body=fr[X:]
    else:
        for i in range(X):out.stdin.write(cv2.addWeighted(tail[i],1-(i+1)/(X+1),fr[i],(i+1)/(X+1),0).tobytes())
        body=fr[X:]
    for m in body[:-X]:out.stdin.write(m.tobytes())
    tail=body[-X:]
for i in range(X):out.stdin.write(cv2.addWeighted(tail[i],1-(i+1)/(X+1),first[i],(i+1)/(X+1),0).tobytes())
out.stdin.close();out.wait()
