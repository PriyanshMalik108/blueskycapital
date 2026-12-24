import bpy,math,random,sys,time
from mathutils import Vector,Color
A=sys.argv[1:];F0,F1,STEP=int(A[0]),int(A[1]),int(A[2]);RX,SPP=int(A[3]),int(A[4]);OUT=A[5];N=80
random.seed(5);R=random.random
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;D=bpy.data
def lin(h):
    h=h.lstrip('#');f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4);return [f(int(h[i:i+2],16)/255) for i in(0,2,4)]+[1]
def mat(n,c,rough=.6,metal=0,**k):
    m=D.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(c);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
white=mat('w','#e9eef4',.62);slabM=mat('s','#f3f6fa',.5);core=mat('c','#c9d1da',.85);city=mat('city','#dfe6ee',.7);city2=mat('city2','#c5d3e2',.55);ground=mat('g','#cfd8e2',.8);steel=mat('st','#dfe7ef',.3,.7)
lampM=mat('l','#fff0d8',.5,Emission_Strength=9.0,Emission_Color=lin('#ffc98a'))
# curtain-wall glass: sky reflection over a dark blue body, slightly see-through
gl=D.materials.new('glass');gl.use_nodes=True;nt=gl.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial')
gs=nt.nodes.new('ShaderNodeBsdfGlossy');gs.inputs['Roughness'].default_value=.035;gs.inputs['Color'].default_value=lin('#dcebfb')
tr=nt.nodes.new('ShaderNodeBsdfTransparent');tr.inputs['Color'].default_value=lin('#4f86bd')
df=nt.nodes.new('ShaderNodeBsdfDiffuse');df.inputs['Color'].default_value=lin('#0f3f78')
m1=nt.nodes.new('ShaderNodeMixShader');m1.inputs[0].default_value=.45;nt.links.new(tr.outputs[0],m1.inputs[1]);nt.links.new(df.outputs[0],m1.inputs[2])
fr=nt.nodes.new('ShaderNodeLayerWeight');fr.inputs['Blend'].default_value=.42;mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=.34;mr.inputs['To Max'].default_value=.95;nt.links.new(fr.outputs['Fresnel'],mr.inputs['Value'])
m2=nt.nodes.new('ShaderNodeMixShader');nt.links.new(mr.outputs[0],m2.inputs[0]);nt.links.new(m1.outputs[0],m2.inputs[1]);nt.links.new(gs.outputs[0],m2.inputs[2]);nt.links.new(m2.outputs[0],o.inputs[0])
class MB:
    def __init__(s):s.v=[];s.f=[]
    def box(s,x,y,z,a,b,c,ang=0):
        i=len(s.v);ca,sa=math.cos(ang),math.sin(ang)
        for dz in(-.5,.5):
            for dx,dy in((-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)):
                px,py=dx*a,dy*b;s.v.append((x+px*ca-py*sa,y+px*sa+py*ca,z+dz*c))
        s.f+= [(i+3,i+2,i+1,i),(i+4,i+5,i+6,i+7)]+[(i+k,i+(k+1)%4,i+4+(k+1)%4,i+4+k) for k in range(4)]
    def obj(s,n,m):
        me=D.meshes.new(n);me.from_pydata(s.v,[],s.f);me.materials.append(m);ob=D.objects.new(n,me);S.collection.objects.link(ob);return ob
FH=1.05;TF=11;NT=6;TOP=FH*TF*NT;floors=[]
for f in range(TF*NT):
    t=f//TF;w=9.6-t*.86;d=w*.86;ox=(1 if t%2==0 else -1)*.2*t*.4;last=(f%TF==TF-1)
    a=MB();a.box(ox,0,0,w,d,.13)
    if f%TF==0 and t: a.box(ox,0,-.1,w+1.0,d+1.0,.26)
    for x,y in((-1,-1),(1,-1),(-1,1),(1,1),(0,1),(0,-1),(1,0),(-1,0)): a.box(ox+x*w*.45,y*d*.45,FH/2,.2,.2,FH)
    fr_=a.obj(f'f{f}',slabM)
    c=MB();c.box(0,0,FH/2,2.6,2.4,FH+.01);co=c.obj(f'c{f}',core)
    g=MB();h=FH-.13;z=FH/2+.065;n=8
    gw=w*.985;gd=d*.985
    if not last:
        g.box(ox,0,z,gw,gd,h)
    go=g.obj(f'g{f}',gl)
    e=MB()
    if not last:
        for k in range(n+1):
            u=(k/n-.5)*w;v=(k/n-.5)*d
            for sy in(-1,1): e.box(ox+u,sy*(d/2+.05),z-.06,.07,.24,FH)
            for sx in(-1,1): e.box(ox+sx*(w/2+.05),v,z-.06,.24,.07,FH)
    eo=e.obj(f'e{f}',white)
    floors.append((fr_,co,go,eo))
mast=MB();mast.box(0,0,5,.34,.34,10);mast.box(0,0,12,.14,.14,5);mast=mast.obj('mast',steel)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.3);lamp=bpy.context.object;lamp.data.materials.append(lampM)
# the city, as an architect's white model with real floor plates
cb=MB();cb2=MB();cg=MB()
cells=[]
for i in range(-17,18):
    for j in range(-17,18):
        x,y=i*9.2,j*9.2
        dd=math.hypot(x,y)
        if dd<13 or dd>150 or R()<.1: continue
        aa=math.atan2(y,x)
        if dd<64 and -1.45<aa<-.35: continue
        cells.append((x+(R()-.5)*1.6,y+(R()-.5)*1.6,dd))
for x,y,dd in cells:
    hh=3+R()**2.7*(25 if dd>26 else 11);w=4.2+R()*2.8;d=4.2+R()*2.8;tgt=cb if R()<.7 else cb2
    ln=False
    for q_ in range(12,46,2):
        p_=q_/79;an_=-1.02+1.44*p_;e_=min(1,max(0,(p_-.03)/.97));ds_=47+57*e_*e_*(3-2*e_)
        al_=x*math.cos(an_)+y*math.sin(an_);pe_=abs(-x*math.sin(an_)+y*math.cos(an_))
        if 14<al_<ds_+6 and pe_<12: ln=True
    if ln: hh=min(hh,6)
    if dd<75:
        k=max(2,int(hh/.95));fl=hh/k
        cg.box(x,y,hh/2,w*.93,d*.93,hh)
        for q in range(k+1): tgt.box(x,y,q*fl,w,d,.2)
        if R()<.45:
            for sx in range(5):
                u=(sx/4-.5)*w
                tgt.box(x+u,y-d/2,hh/2,.1,.12,hh);tgt.box(x+u,y+d/2,hh/2,.1,.12,hh)
        tgt.box(x+w*.1,y,hh+.45,w*.35,d*.35,.9)
    else:
        tgt.box(x,y,hh/2,w,d,hh)
cb.obj('city',city);cb2.obj('cityb',city2);cg.obj('cityg',gl)
gp=MB();gp.box(0,0,-.5,1600,1600,1);gp.obj('ground',ground)
# clouds
img=D.images.load('/home/claude/media/out/puffs.png')
cmats=[]
for q in range(4):
    m=D.materials.new(f'p{q}');m.use_nodes=True;n=m.node_tree;n.nodes.clear();ou=n.nodes.new('ShaderNodeOutputMaterial');ti=n.nodes.new('ShaderNodeTexImage');ti.image=img
    ra=n.nodes.new('ShaderNodeMapRange');ra.inputs['From Min'].default_value=.45;ra.inputs['From Max'].default_value=.95
    sp=n.nodes.new('ShaderNodeSeparateColor');n.links.new(ti.outputs['Color'],sp.inputs[0]);n.links.new(sp.outputs[0],ra.inputs['Value'])
    mx=n.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.name='tint';n.links.new(ra.outputs[0],mx.inputs[0])
    em=n.nodes.new('ShaderNodeEmission');em.name='em';n.links.new(mx.outputs[2],em.inputs[0]);tp=n.nodes.new('ShaderNodeBsdfTransparent');mi=n.nodes.new('ShaderNodeMixShader');n.links.new(ti.outputs['Alpha'],mi.inputs[0]);n.links.new(tp.outputs[0],mi.inputs[1]);n.links.new(em.outputs[0],mi.inputs[2]);n.links.new(mi.outputs[0],ou.inputs[0]);cmats.append(m)
clouds=[]
def cloud(x,y,z,s):
    q=int(R()*4);me=D.meshes.new('cl');me.from_pydata([(-.75*s,-.5*s,0),(.75*s,-.5*s,0),(.75*s,.5*s,0),(-.75*s,.5*s,0)],[],[(0,1,2,3)]);uv=me.uv_layers.new();u0,v0=(q%2)*.5,(q//2)*.5;fl=R()<.5
    for l,(a,b) in zip(uv.data,((0,0),(1,0),(1,1),(0,1))): l.uv=(u0+(1-a if fl else a)*.5,v0+b*.5)
    me.materials.append(cmats[q]);ob=D.objects.new('cl',me);S.collection.objects.link(ob);ob.visible_shadow=False;ob.visible_diffuse=False;clouds.append((ob,x,y,z,R()))
# light
W=D.worlds.new('w');S.world=W;W.use_nodes=True;wn=W.node_tree;wn.nodes.clear();wo=wn.nodes.new('ShaderNodeOutputWorld');bg=wn.nodes.new('ShaderNodeBackground');wn.links.new(bg.outputs[0],wo.inputs[0])
tc=wn.nodes.new('ShaderNodeTexCoord');sx=wn.nodes.new('ShaderNodeSeparateXYZ');wn.links.new(tc.outputs['Generated'],sx.inputs[0]);cr=wn.nodes.new('ShaderNodeValToRGB');wn.links.new(sx.outputs['Z'],cr.inputs[0]);wn.links.new(cr.outputs[0],bg.inputs[0])
el=cr.color_ramp.elements;el[0].position=0;el[1].position=.62;e2=el.new(.13)
sl=D.lights.new('sun','SUN');sl.angle=.02;so=D.objects.new('sun',sl);S.collection.objects.link(so)
cam=D.cameras.new('cam');ca=D.objects.new('cam',cam);S.collection.objects.link(ca);S.camera=ca;cam.clip_end=2000;cam.sensor_width=36
def L(a,b,t):return a+(b-a)*t
def ss(a,b,x):x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)
KEY=[(0,'#f6b27c','#e9c9b4','#4f7fb8','#ffb270',2.6,'#ffd9b0','#8b93b4','#ecd0bf',9),(.32,'#d9e7f4','#a9cdee','#2f78c8','#ffe3bd',3.4,'#ffffff','#9db6d6','#d3e3f2',24),(.7,'#cbe3f8','#7db6ea','#1b5fb8','#fff4e2',3.9,'#ffffff','#94b5dc','#c3dcf3',38),(1,'#b7daf7','#5fa3e2','#0c469c','#fff8ee',4.1,'#ffffff','#8db1dd','#b4d6f3',44)]
def kv(p):
    for a,b in zip(KEY,KEY[1:]):
        if p<=b[0]:
            t=(p-a[0])/(b[0]-a[0]);return [([L(x,y,t) for x,y in zip(lin(a[i]),lin(b[i]))] if isinstance(a[i],str) else L(a[i],b[i],t)) for i in range(1,10)]
C=S.cycles;S.render.engine='CYCLES';C.device='CPU';C.samples=SPP;C.use_adaptive_sampling=True;C.adaptive_threshold=.03;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=6;C.diffuse_bounces=2;C.glossy_bounces=3;C.transparent_max_bounces=12;C.caustics_reflective=False;C.caustics_refractive=False
S.render.use_persistent_data=True;S.render.resolution_x=RX;S.render.resolution_y=RX*9//16;S.render.image_settings.media_type='MULTI_LAYER_IMAGE';S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.image_settings.color_depth='16';S.render.image_settings.exr_codec='DWAA';S.view_layers[0].use_pass_z=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
# aerial haze
S.view_layers[0].use_pass_mist=False
import os
T0=float(open('t0').read())
for fr in [f for f in sorted(set(list(range(14,40))+list(range(1,79,2)))) if not os.path.exists(f'{OUT}/{f:03d}.exr') or os.path.getmtime(f'{OUT}/{f:03d}.exr')<T0]:
    p=fr/(N-1);k=kv(p);el[0].color=k[0];el[1].color=k[1];el[2].color=k[2];bg.inputs[1].default_value=.95;sl.color=k[3][:3];sl.energy=k[4]
    for m in cmats: x=m.node_tree.nodes['tint'];x.inputs[6].default_value=k[6];x.inputs[7].default_value=k[5];m.node_tree.nodes['em'].inputs[1].default_value=1.05
    sel=math.radians(k[8]);az=math.radians(-58);so.rotation_euler=Vector((math.cos(az)*math.cos(sel),math.sin(az)*math.cos(sel),math.sin(sel))).to_track_quat('Z','Y').to_euler()
    B=L(4,TF*NT+6,ss(0,.95,p)) # floors built
    for f,(a,c,g,e) in enumerate(floors):
        def put(ob,lead,h):
            t=B-f+lead;vis=t>0;ob.hide_render=not vis
            if vis: u=min(1,t/1.6);ob.location=(0,0,f*FH+(1-(1-(1-u)**3))*h)
        put(c,6,.6);put(a,3.4,1.6);put(g,0,1.1);put(e,-.3,1.1)
    cu=ss(.88,1,p);mast.hide_render=lamp.hide_render=cu<=0;mast.location=(0,0,TOP-14+14*cu);lamp.location=(0,0,TOP+.8+14*cu)
    ang=L(-1.02,.42,p);tz=L(9,TOP*.93,ss(0,.97,p));dist=L(47,104,ss(.03,1,p));cz=L(11,TOP*1.04,ss(0,.94,p))
    ca.location=(math.cos(ang)*dist,math.sin(ang)*dist,cz+2);ca.rotation_euler=(Vector((0,0,tz))-ca.location).to_track_quat('-Z','Y').to_euler();cam.lens=L(38,42,p);cam.shift_x=-.17
    for ob,x,y,z,s in clouds: ob.location=(x+math.sin(p*3+s*6.28)*5,y+math.cos(p*2+s*6)*4,z);ob.rotation_euler=ca.rotation_euler;dc=(ob.location-ca.location).length;ob.hide_render=dc<15
    S.render.filepath=f'{OUT}/{fr:03d}.exr';t0=time.time();bpy.ops.render.render(write_still=True);print('frame',fr,round(time.time()-t0,1),flush=True)
