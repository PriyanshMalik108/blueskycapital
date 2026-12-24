import numpy as np,OpenEXR,cv2
def load(f):
    P=OpenEXR.File(f).parts;d={p.name().split('.')[-1]:p.channels for p in P}
    c=list(P[0].channels.values())[0].pixels[...,:3].astype(np.float32);z=list(P[1].channels.values())[0].pixels.astype(np.float32);return c,z
def tone(x,e=1.0):
    x=np.maximum(x*e,0);y=(x*(2.2*x+.03))/(x*(2.05*x+.62)+.10);y=np.clip(y,0,1)
    return np.where(y<.0031308,12.92*y,1.055*np.power(np.maximum(y,1e-6),1/2.4)-.055)
