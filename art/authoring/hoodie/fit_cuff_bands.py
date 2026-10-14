"""Physical retained cuff-throat fit with actual opening geometry and sleeve skinning."""
import numpy as np
from scipy.spatial import cKDTree
from pathlib import Path
import json

def fit_cuffs(d,q):
 P=np.array(d['p']);I=np.array(d['i']);B=q['P'];fit=d['tuck'];n=len(B)
 def smooth(a,b,x):
  t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
 bodyW=np.zeros((n,21));clothW=np.zeros((len(P),21));J=np.array(d['si']);SW=np.array(d['sw'])
 for k in range(4):
  np.add.at(bodyW,(np.arange(n),q['J'][:,k]),q['W'][:,k]);np.add.at(clothW,(np.arange(len(P)),J[:,k]),SW[:,k])
 legL=bodyW[:,11:14].sum(1);legR=bodyW[:,14:17].sum(1);total=legL+legR
 N=np.zeros_like(P);fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])
 for k in range(3):np.add.at(N,I[:,k],fn)
 N/=np.maximum(np.linalg.norm(N,axis=1),1e-15)[:,None]
 lookup={int(v):i for i,v in enumerate(fit['ids'])};counts=[];attachments=[]
 F=B.copy();F[fit['ids']]=np.array(fit['p'])
 poseFile=Path(__file__).with_name('pose-samples.json.gz');poseData=json.loads(__import__('gzip').decompress(poseFile.read_bytes()));poses=np.array([f['matrices'] for f in poseData['frames']]).reshape(-1,21,4,4).transpose(0,1,3,2)
 def posed(V,weights,M,vector=False):
  out=np.zeros_like(V)
  for bone in range(21):
   out+=weights[:,bone,None]*(V@M[bone,:3,:3].T+(0 if vector else M[bone,:3,3]))
  return out
 clothPoses=[posed(P,clothW,M) for M in poses]
 poseProof=[]
 for loop in [a for a in d['loops'] if P[a,1].mean()<1]:
  ring=P[loop];center=ring.mean(0);a=ring;b=np.roll(ring,-1,axis=0)
  normal=np.array([np.sum((a[:,1]-b[:,1])*(a[:,2]+b[:,2])),np.sum((a[:,2]-b[:,2])*(a[:,0]+b[:,0])),np.sum((a[:,0]-b[:,0])*(a[:,1]+b[:,1]))]);normal/=np.linalg.norm(normal)
  if normal@(np.array([center[0],1.30,.75])-center)>0:normal=-normal
  u=np.array([1.,0,0]);u-=normal*(u@normal);u/=np.linalg.norm(u);v=np.cross(normal,u);rr=ring-center;angle=np.arctan2(rr@v,rr@u);order=np.argsort(angle);radius=np.hypot(rr@u,rr@v);height=rr@normal;delta=B-center;theta=np.arctan2(delta@v,delta@u);r=np.hypot(delta@u,delta@v);rimR=np.interp(theta,angle[order],radius[order],period=2*np.pi);rimH=np.interp(theta,angle[order],height[order],period=2*np.pi)
  depth=rimH*np.minimum(r/np.maximum(rimR,1e-12),1)-delta@normal
  # A legacy fitted corner can already be under cloth although its original point
  # was below the aperture. Use both physical locations, rather than blending an
  # already-deformed old point as if it were still original exposed anatomy.
  fd=F-center;ftheta=np.arctan2(fd@v,fd@u);fr=np.hypot(fd@u,fd@v);fR=np.interp(ftheta,angle[order],radius[order],period=2*np.pi);fH=np.interp(ftheta,angle[order],height[order],period=2*np.pi);fdepth=fH*np.minimum(fr/np.maximum(fR,1e-12),1)-fd@normal;depth=np.maximum(depth,fdepth)
  capNormal=normal.copy();side=1 if center[0]>0 else -1;own=legL if side==1 else legR;chain=slice(11,14) if side==1 else slice(14,17)
  # Smooth anatomical ownership excludes bilateral sternum and rear/head; no lateral
  # gap threshold can split adjacent points belonging to the same foreleg.
  dominance=own/np.maximum(total,1e-12);blend=smooth(-.06,0,depth)*smooth(.40,.50,total)*(dominance>=.75)*(1-smooth(1.15,1.25,B[:,1]))
  blend*=1-smooth(.05,.20,bodyW[:,2:10].sum(1)+bodyW[:,18:21].sum(1))
  ids=np.where(blend>1e-6)[0];cw=clothW[:,chain].sum(1);triP=P[I];centers=triP.mean(1);faces=np.where((cw[I].mean(1)>.80)&(side*centers[:,0]>.03))[0]
  _,near=cKDTree(centers[faces]).query(B[ids],k=min(32,len(faces)));tri=triP[faces[near]];a=tri[:,:,0];e=tri[:,:,1]-a;f=tri[:,:,2]-a;ap=B[ids,None,:]-a;ee=(e*e).sum(2);ff=(f*f).sum(2);ef=(e*f).sum(2);pe=(ap*e).sum(2);pf=(ap*f).sum(2);den=np.maximum(ee*ff-ef*ef,1e-20);alpha=(ff*pe-ef*pf)/den;beta=(ee*pf-ef*pe)/den;target=a+alpha[:,:,None]*e+beta[:,:,None]*f;bary=np.stack([1-alpha-beta,alpha,beta],2);dist=((target-B[ids,None,:])**2).sum(2);dist[(alpha<0)|(beta<0)|(alpha+beta>1)]=np.inf
  for aa,bb in [(0,1),(1,2),(2,0)]:
   pa=tri[:,:,aa];edge=tri[:,:,bb]-pa;t=np.clip(((B[ids,None,:]-pa)*edge).sum(2)/np.maximum((edge*edge).sum(2),1e-20),0,1);candidate=pa+t[:,:,None]*edge;dd=((candidate-B[ids,None,:])**2).sum(2);weights=np.zeros_like(bary);weights[:,:,aa]=1-t;weights[:,:,bb]=t;take=dd<dist;target[take]=candidate[take];bary[take]=weights[take];dist[take]=dd[take]
  k=np.argmin(dist,1);row=np.arange(len(ids));face=faces[near[row,k]];weights=bary[row,k];surface=target[row,k];normal=(N[I[face]]*weights[:,:,None]).sum(1);normal/=np.maximum(np.linalg.norm(normal,axis=1),1e-15)[:,None];signed=((B[ids]-surface)*normal).sum(1);target=B[ids].copy();move=signed>-.045;target[move]=surface[move]-.045*normal[move];attached=(clothW[I[face]]*weights[:,:,None]).sum(1)
  top=np.argsort(attached,axis=1)[:,-4:];skin=np.zeros_like(attached);np.put_along_axis(skin,top,np.take_along_axis(attached,top,axis=1),axis=1);skin/=skin.sum(1)[:,None]
  full=blend[ids]>.999;startTarget=target.copy();planes=[];limits=[]
  # LBS is affine in each rest point. Invert the posed cloth half-space to a
  # rest-space half-space and project in3D, rather than assuming one rest-normal
  # direction remains perpendicular after joint blending.
  for M,CP in zip(poses,clothPoses):
   ct=CP[I[face]];sp=(ct*weights[:,:,None]).sum(1);pn=np.cross(ct[:,1]-ct[:,0],ct[:,2]-ct[:,0]);pn/=np.maximum(np.linalg.norm(pn,axis=1),1e-15)[:,None];direction=posed(normal,skin,M,True);pn*=np.where((direction*pn).sum(1)<0,-1.,1.)[:,None];matrix=np.einsum('nb,bij->nij',skin,M[:,:3,:3]);translation=skin@M[:,:3,3];a=np.einsum('nji,nj->ni',matrix,pn);h=((sp-translation)*pn).sum(1)-.008;planes.append(a);limits.append(h)
  planes=np.array(planes);limits=np.array(limits)
  for iteration in range(32):
   for a,h in zip(planes,limits):
    violation=(target*a).sum(1)-h;step=np.where(full,np.maximum(violation,0)/np.maximum((a*a).sum(1),1e-15),0);target-=a*step[:,None]
  residual=np.sum(planes*target[None,:,:],axis=2)-limits;worst=float(residual[:,full].max()) if np.any(full) else 0.;extra=np.linalg.norm(target-startTarget,axis=1)
  poseProof.append({'side':side,'frames':len(poses),'fullAttachments':int(full.sum()),'worstHalfspaceResidual':round(worst,7),'extraDisplacementMaximum':round(float(extra.max()),7),'unresolvedAttachments':int(np.any(residual[:,full]>1e-5,axis=0).sum()),'method':'Exact affine LBS rest-space halfspaces;8mm inward of geometrical attachment planes oriented to cloth outward vertex normals.'})
  attached=skin
  for k,i in enumerate(ids):
   if int(i) not in lookup:
    lookup[int(i)]=len(fit['ids']);fit['ids'].append(int(i));fit['p'].append(B[i].tolist());fit['si'].append(q['J'][i].tolist());fit['sw'].append(q['W'][i].tolist());fit['blend'].append(0)
   j=lookup[int(i)];t=float(blend[i]);fit['p'][j]=(np.array(fit['p'][j])*(1-t)+target[k]*t).round(7).tolist();oldW=np.zeros(21)
   for bi,w in zip(fit['si'][j],fit['sw'][j]):oldW[bi]+=w
   newW=oldW*(1-t)+attached[k]*t;top=np.argsort(newW)[-4:][::-1];ww=newW[top];ww/=ww.sum();fit['si'][j]=top.tolist();fit['sw'][j]=ww.round(8).tolist();fit['blend'][j]=max(fit['blend'][j],t);attachments.append((int(i),int(face[k]),weights[k].tolist(),t,float(depth[i])))
  counts.append({'side':side,'vertices':len(ids),'fullInside':int((blend[ids]>.999).sum()),'capCenter':center.round(7).tolist(),'outwardNormal':capNormal.round(7).tolist()})
 # No triangle visibility changes: retain genuine cuff apertures and source restoration.
 fit['cuffBand']={'sides':counts,'poseClearance':poseProof,'clearance':.045,'outsideTransition':.06,'upperTransition':[1.15,1.25],'method':'Actual nonplanar cuff cap; smooth original unilateral foreleg ownership; ipsilateral closest triangle barycentric attachment and weights; no added or masked faces.'}
 displacement=np.linalg.norm(np.array(fit['p'])-B[fit['ids']],axis=1);fit['stats'].update(vertices=len(fit['ids']),moved=int((displacement>1e-6).sum()),maximumDisplacement=round(float(displacement.max()),7),meanDisplacement=round(float(displacement.mean()),7))
 return fit['cuffBand']
