"""Rebuild v31 cropped torso into a continuous dog sweatshirt belly/waist."""
from pathlib import Path
import json, re, math, gzip
root=Path(__file__).resolve().parents[3]
source=gzip.decompress((Path(__file__).parent/'baseline-v31.js.gz').read_bytes()).decode()
m=re.search(r'const DATA=(.*);',source)
d=json.loads(m.group(1))
def smooth(a,b,x):
 t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
cuffs=[d['p'][i] for loop in d['loops'] if sum(d['p'][i][1] for i in loop)/len(loop)<1 for i in loop]
changed=0
for i,(x,y,z) in enumerate(d['p']):
 dist=min(math.dist((x,y,z),q) for q in cuffs)
 cuffFade=smooth(.045,.255,dist)
 rear=1-smooth(.0,.50,z)
 # A rounded rib-cage underside, blended into fixed foreleg openings.
 forward=1-smooth(.48,.88,z)
 low=1-smooth(1.12,1.44,y)
 down=max(0,1.35-y)*.15*low*forward*cuffFade
 lift=.04*(1-smooth(.0,.35,z))*(1-smooth(1.0,1.4,y))
 d['p'][i]=[round(x*(1+.06*rear),7),round(y-down+lift,7),round(z-(.20-.055*low)*rear,7)]
 if down or rear:changed+=1
 # Torso/gusset ownership varies continuously with cuff proximity.
 influence=(1-smooth(.30,.62,z))*cuffFade
 old=dict(zip(d['si'][i],d['sw'][i]));w={k:v*(1-influence) for k,v in old.items()}
 back=1-smooth(-.5,.6,z)
 w[1]=w.get(1,0)+influence*back;w[10]=w.get(10,0)+influence*(1-back)
 vals=sorted(w.items(),key=lambda q:-q[1])[:4];tot=sum(v for k,v in vals)
 while len(vals)<4:vals.append((0,0))
 d['si'][i]=[k for k,v in vals];d['sw'][i]=[round(v/tot,8) for k,v in vals]
# The newly covered ventral strip is body tissue, despite bilateral foreleg
# weights in the original fur model. Keep it inside the torso, never bridge
# opposite moving sleeves. Original unequipped attributes stay untouched.
from model_io import load_dog
q=load_dog(root/'models/kyoto.json');fit=d['tuck'];lookup={v:j for j,v in enumerate(fit['ids'])};newHidden=[]
for i,(x,y,z) in enumerate(q['P']):
 alpha=(1-smooth(.05,.115,abs(x)))*(1-smooth(.90,1.02,z))*smooth(.15,.30,z)*(1-smooth(1.05,1.16,y))*smooth(.60,.66,y)
 if alpha<=0:continue
 if i not in lookup:
  lookup[i]=len(fit['ids']);fit['ids'].append(i);fit['p'].append(q['P'][i].tolist());fit['si'].append(q['J'][i].tolist());fit['sw'].append(q['W'][i].tolist());fit['blend'].append(0)
 j=lookup[i];old=fit['p'][j];target=[x,max(y+.18,.98),z]
 fit['p'][j]=[round(old[k]*(1-alpha)+target[k]*alpha,7) for k in range(3)]
 w={bi:v*(1-alpha) for bi,v in zip(fit['si'][j],fit['sw'][j])};w[10]=w.get(10,0)+alpha
 vals=sorted(w.items(),key=lambda q:-q[1])[:4];tot=sum(v for k,v in vals)
 while len(vals)<4:vals.append((0,0))
 fit['si'][j]=[k for k,v in vals];fit['sw'][j]=[round(v/tot,8) for k,v in vals];fit['blend'][j]=max(fit['blend'][j],alpha)
 if alpha>.999:fit['classes'][i]=2;newHidden.append(i)
covered=set(newHidden);extra=[i for i,face in enumerate(q['I']) if all(int(v) in covered for v in face)]
fit['omittedFaces']=sorted(set(fit['omittedFaces'])|set(extra));fit['restoredUndersideFaces']=[i for i in fit.get('restoredUndersideFaces',[]) if i not in set(extra)]
fit['ventralPanel']={'torsoOwnedVertices':len(newHidden),'additionalHiddenFaces':len(extra),'reason':'New lower torso encloses former exposed center-belly; preserve original on unequip.'}
from fit_waist_band import fit_waist
print(fit_waist(d,q))
from fit_cuff_bands import fit_cuffs
print(fit_cuffs(d,q))
# The actual new opening loops remain authoritative for knit trim generation.
d['metadata']['construction']='Connected long torso sweatshirt with covered belly, tapered foreleg sleeves and compact folded hood.'
d['metadata']['hemZ']=-.33
import hashlib
fit['stats'].update(vertices=len(fit['ids']),removedTriangles=len(fit['omittedFaces']),retainedTriangles=len(q['I'])-len(fit['omittedFaces']))
d['metadata']['sourceModelSHA']=hashlib.sha256((root/'models/kyoto.json').read_bytes()).hexdigest()
d['metadata']['limits']='Pose-specific visual acceptance required. Authoring data preserves the original unequipped model.'
out=source[:m.start(1)]+json.dumps(d,separators=(',',':'))+source[m.end(1):]
out=out.replace('indigo_cropped_dog_hoodie','indigo_fitted_dog_hoodie')

out=out.replace("base=lin('#2a2140')", "base=lin('#3b2d53')")
old="clothMat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>','if (!gl_FrontFacing) gl_FragColor.rgb *= .40;\\n#include <dithering_fragment>');};clothMat.customProgramCacheKey=()=> 'oct12_indigo_cloth_lining_A';"
new="""clothMat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vClothRest;\\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvClothRest=position;');
  shader.fragmentShader='varying vec3 vClothRest;\\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 yarn=vec2(vClothRest.x+vClothRest.z*.7,vClothRest.y+vClothRest.z*.3)*300.;
   float detail=1.-smoothstep(.35,1.2,max(fwidth(yarn.x),fwidth(yarn.y)));
   float weave=sin(yarn.x*6.283185)*sin(yarn.y*6.283185);
   diffuseColor.rgb*=1.+.045*weave*detail;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>','if (!gl_FrontFacing) gl_FragColor.rgb *= .65;\\n#include <dithering_fragment>');
 };clothMat.customProgramCacheKey=()=> 'oct14_fitted_cotton_weave';"""
assert old in out
out=out.replace(old,new)
needle=' // One smooth folded hood bowl, seated on the upper back with a padded rim.'
seams=""" // Fine sewn stitches use the same surface vertices and bone weights as the cloth.
 const shellNormals=shell.geometry.attributes.normal;
 const lifted=i=>new V3(...SP[i]).addScaledVector(new V3().fromBufferAttribute(shellNormals,i),.004).toArray();
 for(const loop of loops)for(let j=0;j<loop.ids.length;j+=4){const a=loop.ids[j],b=loop.ids[(j+1)%loop.ids.length];tube(seamB,[lifted(a),lifted(b)],[wm(a),wm(b)],.0015,accent,4);}
 for(const side of [-1,1]){
  const points=[],weights=[];for(let j=0;j<=20;j++){const t=j/20,id=closest([side*(.23+.21*t),1.69-.50*t,.98-.11*t],q=>q[0]*side>.16&&q[2]>.73);points.push(lifted(id));weights.push(wm(id));}
  tube(seamB,points,weights,.0025,ribColor,6);
 }
"""
out=out.replace(needle,seams+needle)
(root/'src/feat_hoodie.js').write_text(out)
print(json.dumps({'movedTorsoVertices':changed,'total':len(d['p'])}))
