import bpy,math,json,random,sys,os,time
from mathutils import Matrix,Euler,Vector
OUT=sys.argv[1];FR=[int(x) for x in sys.argv[2].split(',')] if ',' in sys.argv[2] or sys.argv[2].isdigit() else sorted(range(*map(int,sys.argv[2].split(':'))),key=lambda f:(0 if f%8==0 or f==159 else 1 if f%4==0 else 2 if f%2==0 else 3,f));SPP=int(sys.argv[3]);PCT=int(sys.argv[4])
random.seed(4);R=random.random
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;D=bpy.data
def lin(h):
    h=h.lstrip('#');f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4);return [f(int(h[i:i+2],16)/255) for i in(0,2,4)]+[1]
def mat(n,c,rough=.5,metal=0,**k):
    m=D.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(c);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
navy=mat('navy','#041c42',.4,0,Specular_IOR_Level=.25,Coat_Weight=.35,Coat_Roughness=.10,Emission_Color=lin('#0a2f66'),Emission_Strength=.30)
white=mat('white','#ffffff',.35,0,Emission_Color=lin('#ffffff'),Emission_Strength=.25)
slabM=mat('slab','#eef3f8',.45);fin=mat('fin','#ffffff',.3,.15);core=mat('core','#9fb0c4',.8);steel=mat('steel','#e8edf3',.25,.8)
glass=mat('glass','#4a86cc',.035,.95)
glass2=mat('glass2','#1b4d8f',.05,.95)
edge=mat('edge','#f2f6fb',.18,.9,Emission_Color=lin('#ffffff'),Emission_Strength=.12)
warm=mat('warmg','#ffb45e',.2,0,Emission_Color=lin('#ffb866'),Emission_Strength=2.0,Coat_Weight=1.0)
gold=mat('gold','#e6b566',.22,.9,Emission_Color=lin('#e0a650'),Emission_Strength=.10)
lamp=mat('lamp','#ffffff',.5,0,Emission_Color=lin('#ffd9a0'),Emission_Strength=14)
class MB:
    def __init__(s):s.v=[];s.f=[]
    def box(s,x,y,z,a,b,c):
        i=len(s.v)
        for dz in(-.5,.5):
            for dx,dy in((-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)): s.v.append((x+dx*a,y+dy*b,z+dz*c))
        s.f+=[(i+3,i+2,i+1,i),(i+4,i+5,i+6,i+7)]+[(i+k,i+(k+1)%4,i+4+(k+1)%4,i+4+k) for k in range(4)]
    def obj(s,n,m,p=None):
        me=D.meshes.new(n);me.from_pydata(s.v,[],s.f);me.materials.append(m);o=D.objects.new(n,me);S.collection.objects.link(o);o.parent=p;return o
# ---- the logo, traced from the firm's own file
LS=14.6;TH=1.1
piv=D.objects.new('piv',None);S.collection.objects.link(piv)
b=MB();b.box(0,0,0,LS,LS,TH);sq=b.obj('sq',navy,piv);bv=sq.modifiers.new('b','BEVEL');bv.width=.10;bv.segments=4
b=MB();h_=LS/2+.03
for x,y,a_,c_ in((0,h_,LS+.2,.14),(0,-h_,LS+.2,.14),(h_,0,.14,LS+.2),(-h_,0,.14,LS+.2)): b.box(x,y,TH/2-.02,a_,c_,.16)
eg=b.obj('edge',edge,piv)
let=[]
for i,l in enumerate(json.load(open('logo.json'))):
    cu=D.curves.new(f'l{i}','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=.20;cu.bevel_depth=.022;cu.bevel_resolution=2
    for c in [l['o']]+l['h']:
        sp=cu.splines.new('POLY');sp.points.add(len(c)-1);sp.use_cyclic_u=True
        for p,(x,y) in zip(sp.points,c): p.co=((x-.5)*LS,(.5-y)*LS,0,1)
    cu.materials.append(white);o=D.objects.new(f'l{i}',cu);S.collection.objects.link(o);o.parent=piv
    row=0 if l['y']<.4 else 1 if l['y']<.62 else 2;let.append((o,row,l['x']))
# ---- the tower, turning a little on every floor
NF=54;FH=.375;fl=[]
def wid(f): return 5.7-1.35*(f/NF)**1.3
TW=1.25
def ring(f,sd,u,out=0):
    # point u (-.5...5) along side sd of the plan at height f
    w=wid(f)+out*2;an=math.radians(f*TW)+sd*math.pi/2;x,y=u*wid(f),-w/2;return (x*math.cos(an)-y*math.sin(an),x*math.sin(an)+y*math.cos(an))
def quad(m,f,sd,u0,u1,z0,z1,o0,o1,j=(0,0,0,0)):
    i=len(m.v)
    P=[(f+z0,u0,o0+j[0],z0),(f+z0,u1,o0+j[1],z0),(f+z1,u1,o1+j[2],z1),(f+z1,u0,o1+j[3],z1)]
    for ff,u,o,z in P: x,y=ring(ff,sd,u,o);m.v.append((x,y,z*FH))
    m.f.append((i,i+1,i+2,i+3))
def bar(m,f,sd,u,hw,o0,o1):
    i=len(m.v)
    for z in(0,1):
        for uu,o in((u-hw,o0),(u+hw,o0),(u+hw,o1),(u-hw,o1)): x,y=ring(f+z,sd,uu,o);m.v.append((x,y,z*FH))
    m.f+=[(i+3,i+2,i+1,i),(i+4,i+5,i+6,i+7)]+[(i+k,i+(k+1)%4,i+4+(k+1)%4,i+4+k) for k in range(4)]
mull=mat('mull','#9fc0e4',.25,.85)
for f in range(NF):
    w=wid(f);a=MB();a.box(0,0,0,w-.10,w-.10,.07)
    for x,y in((-1,-1),(1,-1),(-1,1),(1,1)): a.box(x*w*.42,y*w*.42,FH/2,.16,.16,FH)
    s_=a.obj(f's{f}',slabM);s_.rotation_euler=(0,0,math.radians(f*TW))
    hold=D.objects.new(f'h{f}',None);S.collection.objects.link(hold);hold.parent=s_;hold.rotation_euler=(0,0,-math.radians(f*TW))
    c=MB();c.box(0,0,FH/2,w*.42,w*.42,FH);co=c.obj(f'c{f}',core,s_)
    g=MB();e=MB();au=MB();n=6;mech=f in(17,35)
    for sd in range(4):
        for k in range(n):
            j=[(R()-.5)*.022 for _ in range(4)];quad(g,f,sd,k/n-.5+.004,(k+1)/n-.5-.004,.03,.985,0,0,j)
        for k in range(1,n): bar(e,f,sd,k/n-.5,.0035,0,.045)
        bar(au,f,sd,-.5,.017,-.05,.09)
    go=g.obj(f'g{f}',glass2 if mech else glass,hold);go.data.shade_smooth();eo_=e.obj(f'e{f}',mull,hold);au_=au.obj(f'a{f}',gold,hold);fl.append((s_,co,go,au_,eo_))
wt=wid(NF);cr=MB()
for sd in range(4):
    for k in range(19):
        u=(k-9)*wt/18;q=(u,-wt/2) if sd==0 else (wt/2,u) if sd==1 else (-u,wt/2) if sd==2 else (-wt/2,-u);cr.box(q[0],q[1],.6,.05 if sd%2==0 else .17,.17 if sd%2==0 else .05,1.2)
cr.box(0,0,.02,wt,wt,.08);cr.box(0,0,.35,wt*.45,wt*.45,.7);crown=cr.obj('crown',gold);crown.rotation_euler=(0,0,math.radians(NF*TW))
ms=MB();ms.box(0,0,1.2,.12,.12,2.4);mast=ms.obj('mast',steel);bpy.ops.mesh.primitive_uv_sphere_add(radius=.13);lm=bpy.context.object;lm.data.materials.append(lamp)
# ---- light
W=D.worlds.new('w');S.world=W;W.use_nodes=True;n=W.node_tree;bg=n.nodes['Background'];t=n.nodes.new('ShaderNodeTexEnvironment');t.image=D.images.load(os.path.abspath('env.png'));n.links.new(t.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=1.25
def sun(e,az,s,c,a=.01):
    l=D.lights.new('s','SUN');l.energy=s;l.color=lin(c)[:3];l.angle=a;o=D.objects.new('s',l);S.collection.objects.link(o);o.rotation_euler=(math.radians(90-e),0,math.radians(az));return o
sun(34,-48,4.6,'#ffe6c4');sun(20,60,.7,'#9cc8ff',.3)
sw=D.lights.new('sw','AREA');sw.shape='RECTANGLE';sw.size=1.2;sw.size_y=26;sw.energy=0;swo=D.objects.new('sw',sw);S.collection.objects.link(swo)
# ---- camera: level, so every upright stays upright
cam=D.cameras.new('c');ca=D.objects.new('c',cam);S.collection.objects.link(ca);S.camera=ca
PW,PH=2560,1440;F=3100;Dst=70;HC=9.0;cam.sensor_width=36;cam.lens=F/PW*36;cam.shift_x=-(.64-.5);cam.shift_y=(760-720)/PW;cam.clip_end=3000
ca.location=(0,-Dst,HC);ca.rotation_euler=(math.pi/2,0,0)
C=S.cycles;S.render.engine='CYCLES';C.device='CPU';C.samples=SPP;C.use_adaptive_sampling=True;C.adaptive_threshold=.02;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=4;C.diffuse_bounces=2;C.glossy_bounces=3;C.caustics_reflective=False;C.caustics_refractive=False
rr=S.render;rr.use_persistent_data=True;rr.film_transparent=True;rr.resolution_x=PW;rr.resolution_y=PH;rr.resolution_percentage=PCT;rr.use_border=True;rr.use_crop_to_border=True
X0=1640-480;rr.border_min_x=X0/PW;rr.border_max_x=(X0+960)/PW;rr.border_min_y=1-1320/PH;rr.border_max_y=1-40/PH
rr.image_settings.file_format='PNG';rr.image_settings.color_mode='RGBA';rr.image_settings.compression=15;S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=0
rr.filter_size=1.2
def ss(a,b,x):x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)
def eo(x):x=min(1,max(0,x));return 1-(1-x)**3
def L(a,b,t):return a+(b-a)*t
BASE=-.55
for fr in FR:
    fn=f'{OUT}/{fr:03d}.png'
    if os.path.exists(fn): continue
    T0=time.time()
    up=eo(fr/30);tl=ss(60,84,fr)
    z=L(L(-9.5,11.6,up),BASE,tl);yaw=L(L(-38,-9,ss(0,34,fr)),0,ss(34,58,fr));yaw=L(yaw,24,tl)
    piv.location=(0,0,z);piv.rotation_mode='XYZ';M=Matrix.Rotation(math.radians(yaw),4,'Z')@Matrix.Rotation(math.radians(90*(1-tl)),4,'X');piv.matrix_world=Matrix.Translation((0,0,z))@M
    for o,row,x in let:
        k=eo((fr-(20+row*8+x*8))/9);o.location=(0,0,TH/2+L(-.30,.10,k));k*=1-ss(76,88,fr);o.location=(0,0,TH/2+L(-.30,.10,k));o.hide_render=k<=0
    sx=L(-26,26,ss(44,62,fr));swo.location=(sx,-16,12);swo.rotation_euler=(math.pi/2,math.radians(24),0);sw.energy=1100*ss(43,47,fr)*(1-ss(59,63,fr));sw.color=(1,.96,.9)
    b_=L(-1,NF+6,(fr-82)/(156-82))
    top=0
    for f,(s_,co,go,gw,e) in enumerate(fl):
        q=b_-f;v=q>0;s_.hide_render=co.hide_render=not v;zz=BASE+TH/2+f*FH
        s_.location=(0,0,zz+1.3*(1-eo(q/2.2)));w=eo((q-2.6)/2)
        for o in(go,gw,e):
            if o: o.hide_render=w<=0;o.scale=(L(1.35,1,w),L(1.35,1,w),max(.02,w))
        if v:top=f+1
    k=b_-NF;crown.hide_render=k<=0;zt=BASE+TH/2+NF*FH;crown.location=(0,0,zt+1.6*(1-eo(k/2.4)))
    k2=eo((b_-NF-1.5)/3.5);mast.hide_render=k2<=0;mast.location=(0,0,zt);mast.scale=(1,1,max(.01,k2));lm.hide_render=k2<=0;lm.location=(0,0,zt+2.4*k2)
    rr.filepath=os.path.abspath(fn);bpy.ops.render.render(write_still=True);print('F',fr,round(time.time()-T0,1),flush=True)
