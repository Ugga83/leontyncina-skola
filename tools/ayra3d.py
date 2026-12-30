"""Zkouška 3D Ayry. Spuštění v prázdné složce: python -I ayra3d.py (potřebuje: pip install bpy). Vykreslí 4 pohledy a ayra.glb."""
import bpy, math, random
from mathutils import Vector, noise
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; random.seed(3)
def lin(h): return tuple(((int(h[i:i+2],16)/255)**2.2) for i in (0,2,4))+(1,)
def mat(name,light,shade=None,outline=False):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    N=nt.nodes.new; L=nt.links.new
    out=N('ShaderNodeOutputMaterial'); em=N('ShaderNodeEmission')
    if shade:
        g=N('ShaderNodeNewGeometry'); d=N('ShaderNodeVectorMath'); d.operation='DOT_PRODUCT'
        d.inputs[1].default_value=Vector((-.45,-.7,.55)).normalized(); L(g.outputs['Normal'],d.inputs[0])
        r=N('ShaderNodeValToRGB'); e=r.color_ramp.elements
        e[0].position=-.15; e[0].color=lin(shade); e[1].position=.12; e[1].color=lin(light)
        L(d.outputs['Value'],r.inputs[0]); L(r.outputs[0],em.inputs[0])
    else: em.inputs[0].default_value=lin(light)
    if outline:
        g=N('ShaderNodeNewGeometry'); tr=N('ShaderNodeBsdfTransparent'); mx=N('ShaderNodeMixShader')
        L(g.outputs['Backfacing'],mx.inputs[0]); L(em.outputs[0],mx.inputs[1]); L(tr.outputs[0],mx.inputs[2]); L(mx.outputs[0],out.inputs[0])
    else: L(em.outputs[0],out.inputs[0])
    return m
FUR=mat('fur','ffffff','e4e9f4'); LINE=mat('line','1c181d',outline=True); DARK=mat('dark','241f26'); PINK=mat('pink','f2a3ab','dc8a97')
CHEEK=mat('cheek','ffc4c4'); TONGUE=mat('tongue','f27d8c','d96274'); WHITE=mat('w','ffffff')
def obj(o,m):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    return o
def ball(c,r,s=(1,1,1),m=FUR,rot=(0,0,0),seg=40):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=c,rotation=rot)
    o=bpy.context.object; o.scale=s; return obj(o,m)
def tuft(base,tip,r):
    base=Vector(base); tip=Vector(tip); d=tip-base
    bpy.ops.mesh.primitive_cone_add(vertices=16,radius1=r,radius2=r*.22,depth=d.length,location=base+d/2)
    o=bpy.context.object; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return obj(o,FUR)
def fuse(parts,name,vox=.025,line=.036,smooth=7):
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); bpy.ops.object.join()
    o=bpy.context.object; o.name=name
    md=o.modifiers.new('r','REMESH'); md.mode='VOXEL'; md.voxel_size=vox; md.use_smooth_shade=True
    bpy.ops.object.modifier_apply(modifier='r')
    md=o.modifiers.new('s','SMOOTH'); md.iterations=smooth; md.factor=.6; bpy.ops.object.modifier_apply(modifier='s')
    obj(o,FUR); outline(o,line); return o
def outline(o,t):
    h=o.copy(); h.data=o.data.copy(); sc.collection.objects.link(h)
    h.data.calc_loop_triangles() if hasattr(h.data,'calc_loop_triangles') else None
    ns=[v.normal.copy() for v in h.data.vertices]
    for v,n in zip(h.data.vertices,ns): v.co+=n*t
    h.data.flip_normals(); obj(h,LINE); h.name=o.name+'_line'
    h.visible_shadow=False
    return h
def ring(c,rx,rz,y,angs,length,r):
    out=[]
    for a in angs:
        a=math.radians(a); p=Vector((c[0]+rx*.86*math.cos(a), y, c[2]+rz*.86*math.sin(a)))
        out.append(tuft(p,p+Vector((math.cos(a)*length,0,math.sin(a)*length-length*.25)),r))
    return out
# head
H=(0,-.08,1.78)
head=[ball(H,.74,(1.08,.92,.93)), ball((-.33,-.22,1.55),.42), ball((.33,-.22,1.55),.42)]
head+=ring(H,.80,.69,-.08,[155,178,200,222,-42,-20,2,25],.19,.19)
head+=ring(H,.80,.69,-.02,[78,92,106],.13,.13)
fuse(head,'head',.022,.038,9)
# body
body=[ball((0,.12,.72),.66,(1,.9,1.05)), ball((0,-.05,1.05),.52,(1.05,.9,1))]
body+=ring((0,0,.95),.62,.55,-.05,[165,190,215,-35,-10,15],.16,.16)
for x in (-.5,.5): body.append(ball((x,.05,.42),.36,(1,1.15,1.05)))
fuse(body,'body',.022,.038,9)
for x in (-.25,.25):
    fuse([ball((x*1.15,-.45,.78),.17,(1.2,.9,1.6)), ball((x,-.58,.45),.175,(1,.95,1.6)), ball((x,-.68,.17),.22,(1.05,1.25,.8))],'leg%+.0f'%(x*4),.018,.033)
    for dx in (-.065,.065): ball((x+dx,-.93,.16),.016,(1,.6,3.4),DARK)
for x in (-.66,.66):
    fuse([ball((x,-.28,.16),.21,(1.05,1.35,.75))],'foot%+.0f'%(x),.018,.033)
    for dx in (-.065,.065): ball((x+dx,-.55,.16),.016,(1,.6,3),DARK)
# tail
tail=[ball(p,r) for p,r in [((.62,.35,.5),.26),((.93,.35,.66),.30),((1.05,.35,.98),.27),((.93,.35,1.23),.18)]]
tail+=ring((.98,0,.85),.34,.46,.35,[-30,0,30,60,90],.15,.15)
fuse(tail,'tail',.022,.038,8)
# ears
for x,sg in ((-.5,-1),(.5,1)):
    def cone(c,r1,h,m,sy):
        bpy.ops.mesh.primitive_cone_add(vertices=40,radius1=r1,radius2=r1*.18,depth=h,location=c,rotation=(0,sg*.36,0))
        o=bpy.context.object; o.scale=(1,sy,1); obj(o,m); return o
    fuse([cone((x*1.02,-.05,2.44),.33,.62,FUR,.8)],'ear%d'%sg,.016,.034,6)
    cone((x*1.03,-.30,2.43),.18,.4,PINK,.22)
# face (put on the head surface by ray cast)
dg=bpy.context.evaluated_depsgraph_get(); hd=bpy.data.objects['head']
def surf(x,z):
    ok,p,n,i=hd.ray_cast(Vector((x,-3,z)),Vector((0,1,0))); return p
for x in (-.29,.29):
    p=surf(x,1.86); ball(p+Vector((0,.015,0)),.095,(1,.5,1.18),DARK)
    ball(p+Vector((-.028,-.045,.042)),.03,m=WHITE)
    tuft_p=surf(x*1.05,2.09); ball(tuft_p,.026,(3,.6,.8),DARK,(0,x*-.7,0))
    c=surf(x*1.72,1.62); ball(c+Vector((0,.012,0)),.11,(1.15,.25,.7),CHEEK,(0,0,x*1.3))
# muzzle
mz=surf(0,1.6); mz=Vector((0,mz.y-.14,mz.z))
fuse([ball((-.11,mz.y+.04,1.56),.2,(1,1.3,.82)),ball((.11,mz.y+.04,1.56),.18,(1,1.15,.82))],'muzzle',.012,.0,4)
bpy.data.objects.remove(bpy.data.objects['muzzle_line'])
F=mz.y-.215
ball((0,F-.015,1.66),.092,(1.2,.75,.85),DARK); ball((-.03,F-.085,1.69),.022,(1.4,.6,.8),WHITE)
ball((0,F+.04,1.41),.11,(1,.55,1),DARK); ball((0,F-.005,1.375),.085,(1,.55,1.05),TONGUE)
def curve(pts,r=.017):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.use_fill_caps=True
    s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for bp,p in zip(s.bezier_points,pts): bp.co=p; bp.handle_left_type=bp.handle_right_type='AUTO'
    o=bpy.data.objects.new('c',cu); sc.collection.objects.link(o); cu.materials.append(DARK)
for sg in (-1,1):
    curve([(0,F-.03,1.57),(0,F-.035,1.50),(sg*.09,F-.02,1.465),(sg*.2,F+.035,1.515)])
# fur lines
dg=bpy.context.evaluated_depsgraph_get()
def front(x,z):
    ok,p,n,i,o,mx=sc.ray_cast(dg,Vector((x,-4,z)),Vector((0,1,0)))
    return p+Vector((0,-.02,0)) if ok else None
def line(pts,r=.02):
    q=[front(x,z) for x,z in pts]; q=[p for p in q if p]
    if len(q)>1: curve(q,r)
line([(-.62,1.24),(-.46,1.17),(-.44,1.08),(-.3,1.10),(-.2,.98),(-.07,1.03),(0,.91),(.07,1.03),(.2,.98),(.3,1.10),(.44,1.08),(.46,1.17),(.62,1.24)],.022)
for sg in (-1,1):
    line([(sg*.1,2.5),(sg*.04,2.43),(0,2.5)],.016)
    line([(sg*.62,.72),(sg*.55,.55),(sg*.58,.36)],.018)
# camera
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=3.25; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
piv=Vector((0,0,1.38))
sc.render.engine='CYCLES'; sc.cycles.samples=24; sc.cycles.transparent_max_bounces=32; sc.cycles.use_denoising=False
sc.render.film_transparent=True; sc.render.resolution_x=sc.render.resolution_y=700
sc.view_settings.view_transform='Standard'
import time
for name,az in (('front',0),('q',35),('side',80),('back',160)):
    a=math.radians(az); co.location=piv+Vector((math.sin(a)*8,-math.cos(a)*8,.9)); co.rotation_euler=(piv-co.location).to_track_quat('-Z','Y').to_euler()
    sc.render.filepath=f'{name}.png'; t=time.time(); bpy.ops.render.render(write_still=True); print(name,time.time()-t)
bpy.ops.export_scene.gltf(filepath='ayra.glb',export_apply=True)
import os; print('glb',os.path.getsize('ayra.glb'), 'tris', sum(len(o.data.loop_triangles) or len(o.data.polygons)*2 for o in sc.objects if o.type=='MESH'))
