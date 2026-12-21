"""Build the sculpture and outdoor furniture library, in metres.

Run with Blender's bpy Python package, no GUI or render required:
    python art/grounds.py /tmp/grounds.glb
    gltf-transform meshopt /tmp/grounds.glb public/scene/grounds.glb

Coordinates here are Blender Z-up. The exporter changes them to glTF Y-up.
Radial castings are modeled once, then arranged around the centre in Three.
"""

from contextlib import contextmanager
from math import cos, pi, sin, sqrt, tau
from pathlib import Path
import sys

import bpy
import bmesh  # The standalone bpy module registers bmesh on import.
from mathutils import Euler, Matrix, Vector, noise
from mathutils.bvhtree import BVHTree


bpy.ops.wm.read_factory_settings(use_empty=True)


def finish(name, color, metallic=0.0, roughness=.65):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs['Base Color'].default_value = [((n / 255 + .055) / 1.055) ** 2.4 for n in bytes.fromhex(color)] + [1]
    bsdf.inputs['Metallic'].default_value = metallic
    bsdf.inputs['Roughness'].default_value = roughness
    return mat


limestone = finish("Travertine", "e5d4b4", .025, .68)
shadow = finish("Pietra", "988368", 0, .74)
patina = finish("Verdigris", "518578", .56, .41)
bronze = finish("Bronze", "825937", .58, .36)
gold = finish("Ormolu", "dfac5a", .74, .28)
iron = finish("Cast", "354740", .71, .45)
teak = finish("Teak", "a45a32", .07, .42)
hide = finish("Oxhide", "4e291d", .07, .54)
canvas = finish("Duck", "916a42", 0, .86)
straw = finish("Straw", "edd696", 0, .79)
belt = finish("Grosgrain", "263248", 0, .78)


class Mold:
    def __init__(self):
        self.vertices = []
        self.faces = []
        self.materials = []
        self.frame = Matrix.Identity(4)

    @contextmanager
    def at(self, center=(0, 0, 0), rotation=(0, 0, 0), scale=(1, 1, 1)):
        saved = self.frame
        self.frame = saved @ Matrix.LocRotScale(Vector(center), Euler(rotation), Vector(scale))
        yield
        self.frame = saved

    def add(self, material, vertices, faces):
        base = len(self.vertices)
        self.vertices.extend(self.frame @ Vector(v) for v in vertices)
        self.faces.extend(tuple(base + i for i in f) for f in faces)
        self.materials.extend([material] * len(faces))

    def grid(self, material, rings):
        n = len(rings[0])
        faces = []
        for i in range(len(rings) - 1):
            for j in range(n):
                a = n * i + j
                b = n * i + (j + 1) % n
                faces.append((a, b, b + n, a + n))
        self.add(material, (v for row in rings for v in row), faces)

    def turn(self, mat, profile, sides=80, ribs=0):
        rings = []
        for radius, z, *modulation in profile:
            row = []
            for j in range(sides):
                a = j * tau / sides
                wave = .5 - .5 * cos(ribs * a)
                r = radius + (modulation[0] * wave if modulation else 0)
                row.append((r*cos(a), r*sin(a), z + (modulation[1]*wave if len(modulation) > 1 else 0)))
            rings.append(row)
        self.grid(mat, rings)

    def ring(self, mat, radius, z, wire, sides=72, section=8):
        self.turn(mat, [(radius + wire*cos(tau*i/section), z + wire*sin(tau*i/section))
                        for i in range(section + 1)], sides)

    def oval(self, mat, center, radii, sides=18):
        with self.at(center, scale=radii):
            n = max(6, sides // 2)
            self.turn(mat, [(max(.001, sin(pi*j/n)), -cos(pi*j/n)) for j in range(n + 1)], sides)

    def bar(self, mat, center, dims, edge=.012, cuts=3):
        # Use Blender's bevel with a real world radius, not a scaled fillet.
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.scale(bm, verts=bm.verts[:], vec=dims)
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(edge, min(dims)*.45),
                        segments=cuts, profile=.5, affect='EDGES')
        bm.verts.index_update()
        with self.at(center):
            self.add(mat, (v.co for v in bm.verts), [tuple(v.index for v in f.verts) for f in bm.faces])
        bm.free()

    def snake(self, mat, points, width, sides=10, steps=4):
        """Parallel-transport a varying round section along a sculpted spline."""
        path = [Vector((*p, width if isinstance(width, (int, float)) else width[i])) for i, p in enumerate(points)]
        pts = []
        for i in range(1, len(path)):
            a, b, c, d = path[max(0, i-2)], path[i-1], path[i], path[min(len(path)-1, i+1)]
            for j in range(steps):
                t = j / steps
                pts.append(b + .5*t*((c-a) + t*((2*a-5*b+4*c-d) + t*(-a+3*b-3*c+d))))
        pts.append(path[-1])
        rings = []
        normal = None
        for i, p in enumerate(pts):
            tangent = (pts[min(len(pts)-1, i+1)].xyz - pts[max(0, i-1)].xyz).normalized()
            if normal is None:
                normal = tangent.orthogonal().normalized()
            binormal = tangent.cross(normal).normalized()
            normal = binormal.cross(tangent)
            rings.append([p.xyz + max(.0001, p.w) * (cos(j*tau/sides)*normal + sin(j*tau/sides)*binormal)
                          for j in range(sides)])
        self.grid(mat, rings)

    def bake(self, name):
        data = bpy.data.meshes.new(name)
        data.from_pydata(self.vertices, [], self.faces)
        slots = list(dict.fromkeys(self.materials))
        for slot in slots:
            data.materials.append(slot)
        data.polygons.foreach_set('material_index', [slots.index(m) for m in self.materials])
        bm = bmesh.new()
        bm.from_mesh(data)
        bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.00001)
        # Preserve the facets at architectural edges and soften sculpted profiles.
        for edge in bm.edges:
            edge.smooth = edge.calc_face_angle(0) < .87
        for face in bm.faces:
            face.smooth = True
        bm.to_mesh(data)
        bm.free()
        data.update()
        obj = bpy.data.objects.new(name, data)
        bpy.context.collection.objects.link(obj)
        # Trace local occlusion, retaining cool mineral stains and warm patina.
        tree = BVHTree.FromPolygons([v.co for v in data.vertices], [f.vertices[:] for f in data.polygons])
        shade = data.color_attributes.new(name='Cavity', type='FLOAT_COLOR', domain='POINT')
        hemisphere = []
        for i in range(18):
            r = sqrt((i + .5) / 18)
            hemisphere.append(Vector((r*cos(2.4*i), r*sin(2.4*i), sqrt(1-r*r))))
        colors = []
        for vertex in data.vertices:
            normal = vertex.normal
            q = normal.to_track_quat('Z', 'Y')
            p = vertex.co + normal * .0008
            occlusion = 0
            for v in hemisphere:
                dist = tree.ray_cast(p, q @ v, .226)[3]
                if dist is not None:
                    occlusion += 1 - dist/.226
            grain = noise.fractal(vertex.co * 12.8, .71, 2, 4)
            light = min(1, .935 + .128*grain - .68*occlusion/len(hemisphere))
            colors.extend((light, min(1, light*(1-.043*grain)), min(1, light*(1-.086*grain)), 1))
        shade.data.foreach_set('color', colors)
        data.color_attributes.active_color = shade
        data.calc_loop_triangles()
        print(f'{name}: {len(data.vertices):,} vertices / {len(data.loop_triangles):,} triangles', flush=True)


def fountain():
    m = Mold()
    m.turn(limestone, [
        (.01, -.03), (2.18,-.03), (2.18,.031), (2.16,.06), (2.08,.064), (2.06,.08),
        (2.06,.179), (2.048,.19), (1.985,.2), (1.979,.231), (1.95,.257), (1.932,.33),
        (1.95,.391),(1.985,.433),(1.991,.472),(2.018,.487),(2.03,.512),(2.025,.562),
        (2.009,.576),(1.827,.576),(1.808,.559),(1.801,.52),(1.817,.465),(1.822,.399),
        (1.778,.33),(1.612,.244),(.802,.241),(.779,.31),(.714,.342),(.671,.594),
        (.662,.618),(.521,.636),(.521,.694),(.493,.717),(.372,.74),(.01,.74)
    ], 144)
    m.ring(shadow, 1.977, .22, .014, 128)
    m.ring(gold, 1.974, .458, .02, 128)
    m.turn(patina, [
        (.508,.714),(.517,.748),(.498,.79),(.331,.839),(.29,.861),(.253,.926,.023),
        (.188,1.18,.034),(.196,1.414,.042),(.243,1.535,.036),(.267,1.574),
        (.261,1.638),(.212,1.73),(.031,1.737)
    ], 108, 18)
    for z,r in [(.705,.514),(.778,.492),(.872,.263),(1.568,.26),(1.62,.26)]:
        m.ring(gold, r, z, .017)
    for z, k in [(1.61, 1), (2.308, .541)]:
        with m.at((0,0,z), scale=(k,k,k)):
            m.turn(limestone, [(.074,0),(.266,.032),(.29,.069),(.447,.122,.036),(.626,.181,.045),
                               (.791,.289,.051),(.871,.344,.053),(.902,.365,.052),(.918,.398,.057,-.024),
                               (.902,.425,.058,-.024),(.84,.43,.058,-.024),(.83,.409,.053,-.023),
                               (.809,.372,.051),(.704,.307,.036),(.521,.242),(.051,.238)], 192, 16)
            m.ring(bronze,.302,.082,.025)
    m.turn(patina, [(.215,1.855),(.207,2.058),(.163,2.087),(.145,2.147,.012),(.102,2.213,.014),
                    (.118,2.277,.014),(.158,2.29),(.151,2.343)], 80, 10)
    m.turn(gold, [(.14,2.451),(.129,2.588),(.081,2.621),(.074,2.645),(.111,2.709,.018),
                  (.112,2.755,.014),(.074,2.853,.01),(.032,2.913),(.003,2.922)], 84, 14)
    m.ring(gold, .161, 2.092, .021)
    m.bake('Basin')

    # A section of the cast shell-and-leaf relief, repeated around the plinth.
    m = Mold()
    for i in range(-5,6):
        t = i * .162
        m.snake(limestone, [(1.946,.009*i,.263),(1.965,.077*sin(t),.292),
                            (1.99,.174*sin(t),.251+.16*cos(t)),(1.988,.17*sin(t),.267+.164*cos(t))],
                [.007,.014,.022,.001], 10, 3)
    m.oval(bronze,(1.978,0,.264),(.027,.039,.027))
    for d in (-1,1):
        m.snake(gold,[(1.941,d*.042,.272),(1.949,d*.122,.31),(1.958,d*.193,.395),
                      (1.945,d*.226,.355),(1.942,d*.21,.321),(1.943,d*.186,.357)],.009)
    m.bake('Escallop')

    # Figural spouts around the lower tier. Water emerges from each bill.
    m = Mold()
    m.snake(patina,[(.171,0,1.09),(.279,0,.964),(.397,0,.914),(.59,0,.919),(.72,0,.968),
                    (.776,0,1.185),(.676,0,1.391),(.647,0,1.559),(.714,0,1.644),
                    (.809,0,1.638),(.87,0,1.593)],
            [.003,.078,.159,.205,.154,.086,.069,.058,.077,.068,.012],24,7)
    m.snake(gold,[(.78,0,1.625),(.859,0,1.592),(.944,0,1.55)],[.046,.032,.008],20)
    for side in [-1,1]:
        m.oval(gold,(.768,.068*side,1.662),(.014,.009,.013))
        for i in range(10):
            h = i/9
            p = [(.675,.107*side,.854+h*.078),(.539,.192*side,.851+h*.228),
                 (.372,.14*side,.926+h*.271),(.252-h*.076,.053*side,1.061+h*.354)]
            m.snake(patina,p,[.015,.047,.042,.001],10)
            m.snake(gold,[(x,y+side*.035,z+.018) for x,y,z in p],[.001,.005,.005,.001],6)
        for i in range(8):
            a = i*.34
            m.snake(bronze,[(.729,0,.843),(.703+.09*cos(a),side*(.125+.041*sin(a)),.97),
                            (.736,side*.096,1.087+i*.008)], [.006,.026,.004])
    m.bake('Swan')


def bench():
    m = Mold()
    for i in range(6):
        a = i/5
        m.bar(teak,(0,.406*a-.229,.444-.019*sin(pi*a)),(1.83,.074,.05),.009)
        with m.at((0,.213+.103*a,.564+.414*a),(-.224,0,0)):
            m.bar(teak,(0,0,0),(1.83,.043,.076),.009)
    for side in [-1,1]:
        with m.at((.749*side,0,0)):
            m.snake(iron,[(0,-.324,.017),(0,-.226,.136),(0,-.15,.308),(0,-.164,.461),
                          (0,-.221,.608),(0,-.162,.667),(0,.136,.673),(0,.273,.705)],
                    [.041,.021,.029,.024,.018,.021,.025,.013],14)
            m.snake(iron,[(0,.346,.023),(0,.227,.148),(0,.144,.373),(0,.238,.561),(0,.347,.986)],
                    [.048,.02,.033,.03,.028],14)
            m.snake(iron,[(0,-.248,.412),(0,-.109,.38),(0,.064,.379),(0,.21,.414)],.031,14)
            m.bar(iron,(0,.021,.263),(.048,.466,.043))
            for d in [-1,1]:
                m.oval(gold,(0,d*.323,.027),(.055,.062,.029))
                m.snake(iron,[(0,-d*.184,.632),(0,d*.096,.552),(0,d*.106,.474),
                              (0,d*.04,.485),(0,d*.064,.539)],.013)
                m.snake(iron,[(0,.008,.392),(0,d*.211,.178),(0,d*.093,.123),
                              (0,d*.064,.212),(0,d*.109,.193)],.013)
            m.oval(gold,(0,.347,.983),(.038,.041,.057))
            for i in range(6):
                a = i/5
                m.oval(gold,(0,.406*a-.229,.468-.019*sin(pi*a)),(.009,.009,.004),10)
                m.oval(gold,(0,.191+.103*a,.564+.414*a),(.009,.006,.009),10)
    m.snake(iron,[(-.756,0,.317),(-.46,.04,.282),(0,.066,.239),(.46,.04,.282),(.756,0,.317)],.019)
    m.snake(iron,[(-.931,.343,1.026),(-.518,.348,1.031),(0,.363,1.148),
                  (.518,.348,1.031),(.931,.343,1.026)],.023)
    for i in range(15):
        x = (i-7)*.071
        m.snake(iron,[(x,.348,.981),(x,.348,1.011+.114*(1-abs(x)/.56))],.007,8,1)
    with m.at((0,.334,1.044),(pi/2,0,0)):
        m.oval(iron,(0,0,0),(.096,.084,.019))
        m.ring(gold,.081,.018,.008)
        for i in range(8):
            with m.at(rotation=(0,0,i*tau/8)):
                m.oval(gold,(.039,0,.017),(.029,.009,.007),10)
    m.bake('Bench')


def trunks():
    for small in [False,True]:
        m = Mold()
        h, w, d = (.18,.65,.37) if small else (.543,.964,.536)
        m.bar(canvas,(0,0,h/2),(w,d,h),.025,5)
        for sign in [-1,1]:
            y = sign*(d/2+.002)
            for level in [.017, h*.728, h-.017]:
                m.bar(hide,(0,y,level),(w,.019,.032),.006)
            for side in [-1,1]:
                x = side*(w/2-.026)
                m.bar(hide,(x,y,h/2),(.046,.018,h-.014),.007)
                for z in [.028,h-.028]:
                    m.bar(gold,(x,y,z),(.067,.033,.045),.01)
                    m.bar(bronze,(x,sign*(d/2-.028),z),(.068,.076,.046),.008)
                x = side*w*.32
                m.bar(hide,(x,y,h/2),(.058,.022,h+.009),.008)
                m.bar(hide,(x,0,h),(.058,d+.01,.018),.005)
                m.bar(gold,(x,y+sign*.012,h*.703),(.073,.018,.063),.007)
                m.bar(bronze,(x,y+sign*.017,h*.724),(.039,.024,.039),.004)
                for j in range(4):
                    m.oval(gold,(x,y+.012*sign,h*(.1+j*.125)),(.006,.004,.006),10)
            m.bar(gold,(0,y+sign*.013,h*.679),(.079,.012,.074),.005)
            m.oval(bronze,(0,y+sign*.021,h*.655),(.013,.006,.014),12)
            if small and sign < 0:
                m.snake(hide,[(-.091,y,.09),(-.067,y-.066,.09),(.066,y-.066,.09),(.091,y,.09)],.012)
            elif not small:
                x = (w/2+.003)*sign
                for z in [.042,.227,.451]:
                    m.bar(teak,(x,0,z),(.027,d,.041),.006)
                m.snake(hide,[(x,-.12,.33),(x+sign*.059,-.082,.311),
                              (x+sign*.059,.082,.311),(x,.12,.33)],.018)
            for i in range(16):
                m.oval(gold,((i/15-.5)*(w-.09),y+sign*.01,.019),(.005,.003,.005),8)
        if not small:
            for i in range(4):
                m.bar(teak,(0,(i-1.5)*.121,h-.002),(w,.057,.027),.011)
        m.bake('Case' if small else 'Trunk')
    m = Mold()
    with m.at(scale=(1,.88,1)):
        m.turn(straw,[(.002,0),(.182,0),(.19,.003),(.19,.009),(.184,.012),(.119,.012),
                      (.111,.018),(.109,.094),(.105,.103),(.096,.107),(.002,.107)])
        m.turn(belt,[(.115,.02),(.114,.027),(.113,.052)])
        for z in [.023,.048]:
            m.ring(bronze,.114,z,.0018)
        for i in range(11):
            m.ring(straw,.122+i*.006,.012,.0015)
        for d in [-1,1]:
            with m.at((-.114,d*.02,.034),(.0,.0,-d*.113)):
                m.bar(belt,(0,0,0),(.011,.048,.029))
    m.bake('Boater')


def armillary():
    m = Mold()
    m.bar(limestone,(0,0,.052),(.69,.69,.105),.035)
    m.turn(limestone,[(.308,.101),(.309,.158),(.267,.187),(.276,.213),(.238,.227),(.199,.266,.016),
                      (.161,.73,.014),(.184,.808),(.224,.851),(.234,.892),(.259,.909),(.25,.951),(.001,.951)],96,16)
    for z,r in [(.214,.26),(.251,.201),(.819,.191),(.952,.23)]:
        m.ring(bronze,r,z,.011)
    m.turn(bronze,[(.178,.943),(.153,.991),(.103,1.04),(.059,1.062),(.046,1.162),(.034,1.222)])
    with m.at((0,0,1.563),(.17,-.5,.04)):
        for a in [0,pi/2,pi/4]:
            with m.at(rotation=(pi/2,a,0)):
                m.ring(patina,.431,0,.014,100)
        for a in [-.91,0,.91]:
            m.ring(gold,.428*cos(a),.428*sin(a),.01)
        with m.at(rotation=(.14,.348,.624)):
            m.turn(bronze,[(.466,-.054),(.471,-.052),(.471,.052),(.466,.054),
                           (.456,.054),(.456,-.054),(.466,-.054)],96)
            for i in range(60):
                with m.at(rotation=(0,0,tau*i/60)):
                    m.bar(gold,(.472,0,.013),(.007,.005,.078 if i%5==0 else .029),.001,1)
        m.oval(gold,(0,0,0),(.086,.086,.086),30)
        m.snake(gold,[(0,0,-.607),(0,0,.581)],.013,14,1)
        m.turn(gold,[(.001,.552),(.042,.558),(.001,.695)],24)
    m.bake('Armillary')


if __name__ == '__main__':
    fountain()
    bench()
    trunks()
    armillary()
    bpy.ops.export_scene.gltf(filepath=str(Path(sys.argv[-1]).resolve()), export_format='GLB',
                              export_vertex_color='ACTIVE', export_yup=True,
                              export_cameras=False, export_lights=False)
