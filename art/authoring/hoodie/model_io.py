import json,base64,struct,numpy as np
from pathlib import Path
PROJECT_ROOT=Path(__file__).resolve().parents[3]
FMT={5126:('f',4),5123:('H',2),5125:('I',4),5121:('B',1),5120:('b',1),5122:('h',2)}
AR={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load_dog(path=None):
    path=Path(path) if path else PROJECT_ROOT/'models/kyoto.json'
    D=json.loads(path.read_text())
    B=base64.b64decode(D['buffers'][0]['uri'].split(',')[1])
    def attr(i):
        a=D['accessors'][i];v=D['bufferViews'][a['bufferView']]
        f,w=FMT[a['componentType']];n=AR[a['type']]
        o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride') or n*w
        if s==n*w:
            return np.frombuffer(B,dtype=np.dtype('<'+f),count=a['count']*n,offset=o).reshape(-1,n)
        return np.array([struct.unpack_from('<'+f*n,B,o+j*s) for j in range(a['count'])])
    pr=D['meshes'][0]['primitives'][0];at=pr['attributes']
    P=attr(at['POSITION']).astype(np.float64)
    N=attr(at['NORMAL']).astype(np.float64)
    UV=attr(at['TEXCOORD_0']).astype(np.float64)
    J=attr(at['JOINTS_0']).astype(np.int64)
    W=attr(at['WEIGHTS_0']).astype(np.float64)
    IDX=attr(pr['indices']).astype(np.int64).reshape(-1,3)
    FL=attr(at['_FLUFF']).astype(np.float64).reshape(-1) if '_FLUFF' in at else None
    names=[D['nodes'][n].get('name') for n in D['skins'][0]['joints']]
    return dict(D=D,P=P,N=N,UV=UV,J=J,W=W,I=IDX,FL=FL,names=names)
