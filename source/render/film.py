# tagline film: from the air, above the clouds, the towers that reach them, back above the clouds
import cv2,numpy as np,subprocess,sys
W,H,F=1920,1080,30;X=26
# id, start s, out length s, zoom a,b, centre x,y, wb(b,g,r), contrast, sat, gamma, sky amount, horizon, step(60fps=2), sharpen, denoise
S=[dict(i='855557',s=8,n=4.6,z=(1.04,1.11),c=(.5,.45),wb=(1.04,1.03,.98),k=.075,sat=1.1,g=1.08,sky=0,hz=.4,sh=.5,dn=1),
dict(i='855679',s=8,n=4.3,z=(1.07,1.0),c=(.5,.5),wb=(1.05,1.0,.95),k=.05,sat=1.08,g=1.0,sky=0,hz=.4,sh=.5,dn=1),
dict(i='2015875',s=1.5,n=4.4,z=(1.0,1.06),c=(.5,.45),wb=(1.03,1.03,.94),k=.055,sat=1.0,g=1.0,sky=.85,hz=.55,sh=.55,dn=1,lo=.42),
dict(i='18637270',s=9.5,n=4.5,z=(1.22,1.14),c=(.53,.40),wb=(1.17,1.02,.93),k=.05,sat=1.05,g=1.05,sky=.62,hz=.72,sh=.35,dn=1,lo=.5),
dict(i='8359173',s=8.3,n=4.6,z=(1.0,1.04),c=(.5,.4),wb=(1.03,1.0,.97),k=.06,sat=1.15,g=1.06,sky=.95,hz=.55,sh=.4,dn=0,lo=.5),
dict(i='5827633',s=1,n=4.4,z=(1.0,1.08),c=(.5,.55),wb=(1.03,1.02,.93),k=.035,sat=1.0,g=1.16,sky=.5,hz=.62,sh=.4,dn=0,lo=.4),
dict(i='16560848',s=.6,n=4.8,z=(1.0,1.0),c=(.5,.5),wb=(1.02,1.0,.98),k=.03,sat=1.02,g=1.04,sky=0,hz=.5,sh=.35,dn=0),
dict(i='39648416',s=6,n=4.2,z=(1.22,1.30),c=(.53,.38),wb=(1.0,1.0,1.0),k=.05,sat=1.05,g=.96,sky=1.0,hz=.60,sh=.3,dn=1,lo=.55,sea=1),
dict(i='31320448',s=6.5,n=4.6,z=(1.5,1.42),c=(.66,.34),wb=(1.04,1.0,.98),k=.02,sat=1.0,g=1.38,sky=.5,hz=.42,sh=.4,dn=0,lo=.4),
dict(i='1580104',s=6,n=4.8,z=(1.0,1.06),c=(.5,.5),wb=(1.06,1.0,.95),k=.05,sat=1.1,g=1.05,sky=0,hz=.4,sh=.45,dn=1)]
SRC={s['i']:tuple(map(float,subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',f"f/{s['i']}.mp4"],capture_output=True,text=True).stdout.split(','))) for s in S}
x=np.linspace(0,1,256)
Y=np.linspace(0,1,H,dtype=np.float32)[:,None]
def prep(s):
    c=np.clip(x,0,1)**(1/s['g']);c=c-s['k']*np.sin(2*np.pi*c)
    s['lut']=np.dstack([np.clip(c*b*255,0,255) for b in s['wb']]).astype(np.uint8)
    hz=s['hz'];t=np.clip(Y/hz,0,1)[...,None]
    top=np.array([.93,.66,.40],np.float32);bot=np.array([1.0,.93,.84],np.float32);s['grad']=(top+(bot-top)*t**.85).astype(np.float32)
    s['fall']=np.clip((hz+.10-Y[::4])/.14,0,1)
def grade(o,s):
    if s.get('logo'):o=logo(o)
    o=cv2.LUT(o,s['lut'])
    if s['sky']:
        q=cv2.resize(o,(W//4,H//4),interpolation=cv2.INTER_AREA).astype(np.float32)/255;l=q.mean(2);lo=s['lo']
        a=np.clip((l-lo)/.18,0,1)*s['fall'][:, :1];a=cv2.GaussianBlur(a,(0,0),1.2)
        a=cv2.resize(a,(W,H),interpolation=cv2.INTER_LINEAR)*s['sky'];a=a[...,None]
        o=np.clip(o*(1-a+a*s['grad']),0,255).astype(np.uint8)
    if s.get('sea'):
        f=np.clip((Y-.72)/.05,0,1)[...,None];o=(o*(1-f+f*np.array([.86,.72,.56],np.float32))).astype(np.uint8)
    if s['sat']!=1:
        g=cv2.cvtColor(cv2.cvtColor(o,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);o=cv2.addWeighted(o,s['sat'],g,1-s['sat'],0)
    b=cv2.GaussianBlur(o,(0,0),1.3);return cv2.addWeighted(o,1+s['sh'],b,-s['sh'],0)
def logo(o):
    # remove the airline emblem: the one small pale mark on the winglet
    h,w=o.shape[:2];x0,x1,y0,y1=int(.34*w),int(.48*w),int(.22*h),int(.42*h);r=o[y0:y1,x0:x1]
    n,_,st,_=cv2.connectedComponentsWithStats((r[...,2]>95).astype(np.uint8),8);k=np.zeros(r.shape[:2],np.uint8)
    for x,y,ww,hh,ar in st[1:]:
        if ww<60 and hh<60 and x>0 and y>0 and x+ww<r.shape[1] and y+hh<r.shape[0]:k[y:y+hh,x:x+ww]=255
    if k.any():r=cv2.inpaint(r,cv2.dilate(k,np.ones((9,9),np.uint8)),5,cv2.INPAINT_TELEA);o=o.copy();o[y0:y1,x0:x1]=r
    return o
def frames(s,only=None):
    w,h=map(int,SRC[s['i']]);N=int(s['n']*F);vf=[]
    if s['i'] in('31320448',):vf.append('fps=30000/1001')
    if s['dn']:vf.append('hqdn3d=1.5:1.2:4:4')
    if w>2880:vf.append('scale=2880:1620:flags=lanczos');w,h=2880,1620
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',str(s['s']),'-i',f"f/{s['i']}.mp4"]+(['-vf',','.join(vf)] if vf else [])+['-fps_mode','passthrough','-frames:v',str(N),'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=-1);prep(s);last=None
    for i in range(N):
        b=p.stdout.read(w*h*3)
        if len(b)==w*h*3:last=np.frombuffer(b,np.uint8).reshape(h,w,3)
        if only is not None and i not in only:continue
        t=i/N;z=s['z'][0]+(s['z'][1]-s['z'][0])*t;cw,ch=w/z,h/z;x0=min(max(s['c'][0]*w-cw/2,0),w-cw);y0=min(max(s['c'][1]*h-ch/2,0),h-ch)
        o=cv2.warpAffine(last,np.float32([[W/cw,0,-x0*W/cw],[0,H/ch,-y0*H/ch]]),(W,H),flags=cv2.INTER_AREA if cw>W*1.02 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        yield grade(o,s)
    p.kill()
if sys.argv[1]=='still':
    C=np.zeros((5*406,2*2*362,3),np.uint8);C=np.zeros((len(S)*300,3*533,3),np.uint8)
    for k,s in enumerate(S):
        N=int(s['n']*F)
        for j,m in enumerate(frames(s,(4,N//2,N-6))):C[k*300:k*300+300,j*533:j*533+533]=cv2.resize(m,(533,300),interpolation=cv2.INTER_AREA)
    cv2.imwrite('/tmp/st.jpg',C,[1,90]);sys.exit()
out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','13','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','master.mp4'],stdin=-1)
sm=lambda i:(lambda t:t*t*(3-2*t))((i+1)/(X+1))
tail=first=None
for k,s in enumerate(S):
    buf=[]
    for i,m in enumerate(frames(s)):
        if i<X:
            if k==0:first=(first or [])+[m];continue
            m=cv2.addWeighted(tail[i],1-sm(i),m,sm(i),0);out.stdin.write(m.tobytes());continue
        buf.append(m)
        if len(buf)>X:out.stdin.write(buf.pop(0).tobytes())
    tail=buf
for i in range(X):out.stdin.write(cv2.addWeighted(tail[i],1-sm(i),first[i],sm(i),0).tobytes())
out.stdin.close();out.wait()
