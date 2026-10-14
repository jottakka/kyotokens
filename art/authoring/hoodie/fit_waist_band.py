"""Fit newly covered waist fur to the actual garment, including its skin weights."""
import numpy as np
from scipy.spatial import cKDTree

def fit_waist(d,q):
 P=np.array(d['p']);I=np.array(d['i']);B=q['P'];fit=d['tuck'];n=len(B)
 def smooth(a,b,v):
  t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
 hem=next(ids for ids in d['loops'] if P[ids,2].mean()<.3 and P[ids,1].mean()>1)
 pts=P[hem];cy=(pts[:,1].max()+pts[:,1].min())/2
 angle=np.arctan2(pts[:,1]-cy,pts[:,0]);order=np.argsort(angle)
 theta=np.arctan2(B[:,1]-cy,B[:,0]);edge=np.interp(theta,angle[order],pts[order,2],period=2*np.pi)
 depth=B[:,2]-edge
 blend=smooth(-.10,-.02,depth)*(1-smooth(.36,.53,B[:,2]))
 weights=np.zeros((n,21))
 for k in range(4):np.add.at(weights,(np.arange(n),q['J'][:,k]),q['W'][:,k])
 blend*=1-smooth(.20,.40,weights[:,2:8].sum(1))
 blend*=1-smooth(.05,.20,weights[:,8:10].sum(1)+weights[:,18:21].sum(1))
 ids=np.where(blend>1e-6)[0]
 # Restrict nearest cloth attachment to the continuous torso.
 faces=np.where((P[I].mean(1)[:,2]<.55)&(P[I].mean(1)[:,1]>.70))[0]
 tris=P[I[faces]];centers=tris.mean(1)
 _,near=cKDTree(centers).query(B[ids],k=20);tri=tris[near]
 a=tri[:,:,0];e=tri[:,:,1]-a;v=tri[:,:,2]-a;ap=B[ids,None,:]-a
 ee=(e*e).sum(2);vv=(v*v).sum(2);ev=(e*v).sum(2);pe=(ap*e).sum(2);pv=(ap*v).sum(2);den=np.maximum(ee*vv-ev*ev,1e-18)
 u=(vv*pe-ev*pv)/den;w=(ee*pv-ev*pe)/den
 closest=a+u[:,:,None]*e+w[:,:,None]*v;bary=np.stack([1-u-w,u,w],2)
 dist=((closest-B[ids,None,:])**2).sum(2);dist[(u<0)|(w<0)|(u+w>1)]=np.inf
 for aa,bb in [(0,1),(1,2),(2,0)]:
  pa=tri[:,:,aa];delta=tri[:,:,bb]-pa;t=np.clip(((B[ids,None,:]-pa)*delta).sum(2)/np.maximum((delta*delta).sum(2),1e-15),0,1);candidate=pa+t[:,:,None]*delta;dd=((candidate-B[ids,None,:])**2).sum(2);bw=np.zeros_like(bary);bw[:,:,aa]=1-t;bw[:,:,bb]=t;take=dd<dist;closest[take]=candidate[take];bary[take]=bw[take];dist[take]=dd[take]
 k=np.argmin(dist,1);row=np.arange(len(ids));face=faces[near[row,k]];bw=bary[row,k];surface=closest[row,k]
 norms=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])
 N=np.zeros_like(P)
 for j in range(3):np.add.at(N,I[:,j],norms)
 N/=np.maximum(np.linalg.norm(N,axis=1)[:,None],1e-15)
 normal=(N[I[face]]*bw[:,:,None]).sum(1);normal/=np.maximum(np.linalg.norm(normal,axis=1)[:,None],1e-15)
 signed=((B[ids]-surface)*normal).sum(1);target=B[ids].copy();move=signed>-.045;target[move]=surface[move]-.045*normal[move]
 cw=np.zeros((len(P),21));J=np.array(d['si']);SW=np.array(d['sw'])
 for j in range(4):np.add.at(cw,(np.arange(len(P)),J[:,j]),SW[:,j])
 attached=(cw[I[face]]*bw[:,:,None]).sum(1)
 lookup={v:i for i,v in enumerate(fit['ids'])};full=[]
 for row,i in enumerate(ids):
  if i not in lookup:
   lookup[int(i)]=len(fit['ids']);fit['ids'].append(int(i));fit['p'].append(B[i].tolist());fit['si'].append(q['J'][i].tolist());fit['sw'].append(q['W'][i].tolist());fit['blend'].append(0)
  j=lookup[i];t=float(blend[i]);old=np.array(fit['p'][j]);fit['p'][j]=(old*(1-t)+target[row]*t).round(7).tolist()
  oldW=np.zeros(21)
  for bi,v in zip(fit['si'][j],fit['sw'][j]):oldW[bi]+=v
  newW=oldW*(1-t)+attached[row]*t;top=np.argsort(newW)[-4:][::-1];ww=newW[top];ww/=ww.sum();fit['si'][j]=top.tolist();fit['sw'][j]=ww.round(8).tolist();fit['blend'][j]=max(fit['blend'][j],t)
  if t>.999 and depth[i]>.07:fit['classes'][i]=2;full.append(int(i))
 full=set(full);extra=[i for i,face in enumerate(q['I']) if all(int(v) in full for v in face)]
 fit['omittedFaces']=sorted(set(fit['omittedFaces'])|set(extra));fit['restoredUndersideFaces']=[i for i in fit.get('restoredUndersideFaces',[]) if i not in set(extra)]
 fit['waistBand']={'fitVertices':len(ids),'fullyCoveredVertices':len(full),'additionalFullyCoveredFaces':len(extra),'clearance':.045,'method':'New actual hem cap plus closest cloth surface with matching barycentric bone weights'}
 return fit['waistBand']
