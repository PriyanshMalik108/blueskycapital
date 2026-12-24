import cv2,numpy as np,json
m=cv2.imread('/tmp/logo.png',0).astype(np.float32)
b=cv2.resize(m,(4096,4096),interpolation=cv2.INTER_CUBIC);b=cv2.GaussianBlur(b,(0,0),5)
lo,hi=float(b[50,50]),float(b.max());t=((b-lo)/(hi-lo)>.5).astype(np.uint8)
cs,h=cv2.findContours(t,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
def sm(c):
    p=c[:,0,:].astype(np.float32);k=9;n=len(p);q=np.concatenate([p[-k:],p,p[:k]]);w=np.hanning(2*k+3)[1:-1];w/=w.sum()
    q=np.stack([np.convolve(q[:,i],w,'valid') for i in(0,1)],1)[:n]
    a=cv2.approxPolyDP(q[:,None,:].astype(np.float32),1.1,True)[:,0,:];return (a/4096).round(5).tolist()
L=[]
for i,c in enumerate(cs):
    if h[0][i][3]>=0 or cv2.contourArea(c)<800: continue
    ho=[];j=h[0][i][2]
    while j>=0: ho.append(sm(cs[j]));j=h[0][j][0]
    x,y,w_,h_=cv2.boundingRect(c);L.append(dict(o=sm(c),h=ho,x=x/4096,y=(y+h_/2)/4096))
print(len(L),[ (round(l['x'],2),round(l['y'],2),len(l['o'])) for l in L]);json.dump(L,open('logo.json','w'))
