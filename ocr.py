import json, pymupdf as f, numpy as np, subprocess, csv, io, sys
from PIL import Image
A=json.load(open('all.json'))
p=f.open('map.pdf')[0]; D=p.get_drawings()
S=0.4166092475067996
bands={'L4':(131,397),'L3':(472,737),'2':(796,1049),'1':(1113,1366),'G':(1403,1663),'B1':(1724,1960)}
TEAL=(0.33,0.48,0.47)
def poly_of(dr):
    pts=[]
    for it in dr['items']:
        if it[0]=='l': pts+= [it[1],it[2]]
        elif it[0]=='c': pts+= [it[1],it[4]]
        elif it[0]=='re': r=it[1]; pts+=[r.tl,r.tr,r.br,r.bl]
        elif it[0]=='qu': q=it[1]; pts+=[q.ul,q.ur,q.lr,q.ll]
    out=[]
    for pt in pts:
        t=(pt.x,pt.y)
        if not out or abs(out[-1][0]-t[0])+abs(out[-1][1]-t[1])>0.3: out.append(t)
    return out
def pip(x,y,poly):
    n=len(poly); c=False; j=n-1
    for i in range(n):
        xi,yi=poly[i]; xj,yj=poly[j]
        if ((yi>y)!=(yj>y)) and (x<(xj-xi)*(y-yi)/(yj-yi+1e-12)+xi): c=not c
        j=i
    return c
def col(d): return tuple(round(v,2) for v in d['fill']) if d.get('fill') else None
res={}
for key,(y0,y1) in bands.items():
    cands=[d for d in D if d.get('fill') and d['rect'].y0>=y0-8 and d['rect'].y1<=y1+8]
    big=max([d for d in cands if d['rect'].width>300],key=lambda d:d['rect'].width*d['rect'].height)
    B=poly_of(big); bx=min(x for x,y in B); by=min(y for x,y in B)
    tr=lambda x,y,ox,oy:(round(x*S+ox,1),round(y*S+oy,1))
    # offset: if known floor, fit; else align slab bbox min to (14.1, 13.6) average
    if key in A:
        F=np.array(A[key]['floor']); ox=F[:,0].min()-bx*S; oy=F[:,1].min()-by*S
    else:
        ox=None
    res[key]={'bx':bx,'by':by,'ox':ox,'oy':oy if ox is not None else None}
    units=[d for d in cands if col(d)==TEAL and d['rect'].width<300]
    # render band, yellow mask
    clip=f.Rect(0,y0-8,802,y1+8); Z=5
    pix=p.get_pixmap(matrix=f.Matrix(Z,Z),clip=clip)
    im=np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width,pix.n)[:,:,:3].astype(int)
    m=(im[:,:,0]>200)&(im[:,:,1]>150)&(im[:,:,2]<170)
    Image.fromarray(np.where(m,0,255).astype(np.uint8)).save(f'm_{key}.png')
    out=subprocess.run(['tesseract',f'm_{key}.png','-','--psm','11','tsv'],capture_output=True,text=True).stdout
    words=[]
    for r in csv.DictReader(io.StringIO(out),delimiter='\t'):
        if r['text'] and r['text'].strip() and float(r['conf'])>30:
            cx=(int(r['left'])+int(r['width'])/2)/Z; cy=(int(r['top'])+int(r['height'])/2)/Z+clip.y0
            words.append((r['text'].strip(),cx,cy,int(r['top'])//(Z*3),int(r['left'])))
    U=[]
    for d in units:
        P=poly_of(d)
        ws=[w for w in words if pip(w[1],w[2],P)]
        ws.sort(key=lambda w:(round(w[2]/3),w[1]))
        U.append({'pdf':P,'txt':' '.join(w[0] for w in ws)})
    res[key]['units']=U
    res[key]['slab']=B
    res[key]['greys']=[poly_of(d) for d in cands if col(d)==(0.66,0.66,0.67) or col(d)==(0.25,0.25,0.26)]
    print(key,'units',len(U),'words',len(words),'withtext',sum(1 for u in U if u['txt']), flush=True)
    print('  sample:', ' / '.join(u['txt'][:28] for u in U[:12]), flush=True)
json.dump(res,open('res.json','w'))
