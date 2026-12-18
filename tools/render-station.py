import bpy, math, random
from pathlib import Path
from mathutils import Vector
random.seed(31)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def material(n, col, rough=.6, metal=0, emit=0):
 m=bpy.data.materials.new(n);m.diffuse_color=(*col,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*col,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emit: p.inputs['Emission Color'].default_value=(*col,1);p.inputs['Emission Strength'].default_value=emit
 return m
stone=material('Weathered limestone',(.27,.28,.30),.8); floor=material('Polished platform stone',(.10,.13,.16),.38); dark=material('Dark structural steel',(.045,.075,.095),.42,.7); glass=material('Blue glass',(.04,.12,.18),.16,.35); concrete=material('Concrete',(.11,.12,.14),.8); rail=material('Steel rails',(.26,.28,.32),.22,.85); yellow=material('Platform line',(.65,.39,.10),.5); red=material('Oxide red',(.28,.045,.039),.55); train=material('Rail carriage steel',(.08,.12,.16),.28,.65); trim=material('Carriage silver',(.36,.4,.44),.26,.65); glow=material('Warm lamps',(.95,.67,.35),.35,0,4); blue=material('Cold tall windows',(.24,.45,.70),.4,0,1.6); white=material('Sign lettering',(.82,.91,.96),.5,0,.7)
def cube(name,loc,dim,mat,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(mat)
 if bevel:
  mod=o.modifiers.new('Soft edges','BEVEL');mod.width=bevel;mod.segments=2;mod=o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def beam(a,b,w,d,mat):
 a,b=Vector(a),Vector(b);o=cube('Steel rib',(a+b)/2,(w,d,(b-a).length),mat,.025);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();return o
def light(loc,color,power,size=4):
 bpy.ops.object.light_add(type='AREA',location=loc);l=bpy.context.object;l.data.energy=power;l.data.color=color;l.data.shape='DISK';l.data.size=size;return l
def text(t,loc,size,mat):
 bpy.ops.object.text_add(location=loc,rotation=(math.pi/2,0,0));o=bpy.context.object;o.data.body=t;o.data.align_x='CENTER';o.data.size=size;o.data.extrude=.005;o.data.materials.append(mat)
# Hall 23m wide, 67m long, steel barrel structure, platform on left and track on right.
cube('Foundation',(0,25,-.36),(25,80,.6),concrete)
cube('Island platform',(-4.9,25,.1),(12.5,72,.35),floor,.06)
cube('Opposite platform',(10.9,25,.1),(4,72,.35),floor,.05)
for x in [1.1,9.05]:cube('Safety strip',(x,25,.285),(.18,72,.025),yellow)
for y in range(-10,61,2):
 for x in [-9,-6,-3,0,10,12]:cube('Platform paving seam',(x,y,.283),(2.94,.02,.005),dark)
for x in [3.55,5.05,6.6,8.1]:cube('Continuous track',(x,25,.02),(.11,73,.18),rail,.02)
for y in [i*.7-10 for i in range(105)]:
 for x in [4.3,7.35]:cube('Rail sleeper',(x,y,-.04),(2.18,.23,.15),stone)
# Side masonry, large clerestory and repeated arched trusses.
for side in [-1,1]:
 x=side*12.1;cube('Station wall base',(x,25,2.1),(.6,72,4.2),stone)
 for y in range(-8,62,5):
  cube('Masonry pier',(x,y,5.3),(.8,.7,10.6),stone,.08)
  cube('Tall glazed clerestory',(x,y+2.4,6.6),(.19,4.3,4.5),blue,.05)
  for zz in [4.8,6.4,8.4]:cube('Window transom',(x-side*.15,y+2.4,zz),(.26,4.5,.12),dark)
  cube('Window mullion',(x-side*.15,y+2.4,6.6),(.28,.12,4.5),dark)
for y in range(-10,65,6):
 for x in [-11.5,11.5]:cube('Hall structural column',(x,y,5),(.56,.56,10),dark,.08)
 pts=[(11.8*math.cos(i*math.pi/14),y,9.4+6.4*math.sin(i*math.pi/14)) for i in range(15)]
 for a,b in zip(pts,pts[1:]):beam(a,b,.22,.24,dark)
 for j in range(0,14,2):
  xx=pts[j][0];zz=pts[j][2];beam((xx,y,zz),(xx,y+6,zz),.13,.14,dark)
 for x in [-6,-1,7]:cube('Suspended luminaire',(x,y,8.6),(1.8,.32,.12),glow,.05)
 for x in [-5.7,5.8]:light((x,y,8.3),(1,.76,.5),450,4)
# barrel roof panels
for j in range(14):
 a=j*math.pi/14;b=(j+1)*math.pi/14
 x1,x2=11.8*math.cos(a),11.8*math.cos(b);z1,z2=9.4+6.4*math.sin(a),9.4+6.4*math.sin(b)
 ob=cube('Roof panel',((x1+x2)/2,25,(z1+z2)/2),(math.hypot(x2-x1,z2-z1),72,.14),glass if j in [6,7] else dark)
 ob.rotation_euler[1]=-math.atan2(z2-z1,x2-x1)
cube('End wall',(0,61,5),(25,.8,10),stone);cube('End arch glass',(0,60.5,6),(10,.2,7),blue)
# Realistic passenger carriage with repeated doors, windows, bogies.
for y in [14,31,48]:
 cube('Passenger carriage',(4.3,y,1.75),(3.15,16.3,3.4),train,.19)
 cube('Carriage stripe',(2.69,y,1.32),(.045,16.1,.17),red)
 cube('Roof cap',(4.3,y,3.48),(3.02,16.1,.33),trim,.15)
 for off in [-6,-3.8,-1.6,.7,2.9,5.1]:
  cube('Window frame',(2.69,y+off,2.45),(.07,1.65,1.05),trim,.06)
  cube('Passenger window',(2.64,y+off,2.45),(.045,1.45,.86),glass,.05)
  cube('Interior light',(2.61,y+off,2.8),(.025,1.35,.08),glow)
 for off in [-7.15,6.7]:
  cube('Door',(2.66,y+off,1.75),(.10,1.1,2.65),trim,.07)
  cube('Door glass',(2.60,y+off,2.45),(.04,.68,.8),glass,.04)
 for off in [-5.6,5.6]:cube('Bogie',(4.3,y+off,.25),(2.6,2,.5),dark,.04)
# Platform furnishings and signage
for y in [4,16,28,40,52]:
 for x in [-8.9]:
  cube('Bench seat',(x,y,.76),(.65,2.8,.12),trim,.04)
  cube('Bench back',(x-.3,y,1.12),(.08,2.8,.68),dark,.03)
  for dy in [-1,1]:cube('Bench leg',(x,y+dy,.5),(.12,.15,.52),dark)
for y in [3,22,43]:
 cube('Sign column',(-7.5,y,2.5),(.22,.22,4.7),dark)
 cube('Platform information board',(-7.5,y,4.7),(5,.24,.85),dark,.05)
 text('ПЛАТФОРМА  01   /   CENTRAL',(-7.5,y-.14,4.53),.27,white)
cube('Station name board',(-2,11,5.2),(7,.3,1.15),dark,.05)
beam((-5,11,5.8),(-5,11,9),.08,.08,rail);beam((1,11,5.8),(1,11,9),.08,.08,rail)
text('ЦЕНТРАЛЬНЫЙ ВОКЗАЛ',(-2,10.82,5.05),.45,white)
# camera, lighting
bpy.ops.object.camera_add(location=(-6.1,-7.2,2.05));cam=bpy.context.object;cam.rotation_euler=(Vector((.2,26,3.5))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=22;bpy.context.scene.camera=cam
world=bpy.context.scene.world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(.10,.18,.32,1);world.node_tree.nodes['Background'].inputs[1].default_value=.45
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=False;scene.render.resolution_x=1000;scene.render.resolution_y=650;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='JPEG';scene.render.image_settings.quality=90;scene.render.filepath=str(Path(__file__).resolve().parent.parent/'assets'/'room-station.jpg');scene.render.threads_mode='FIXED';scene.render.threads=6
bpy.ops.render.render(write_still=True)
