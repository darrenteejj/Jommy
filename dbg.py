import json, pymupdf as f, numpy as np, cv2, sys
p=f.open('map.pdf')[0]; D=p.get_drawings()
S=0.4166092475067996; OX=-13.8; Z=2.4
bands={'LG':(1724,1960),'3':(472,737),'3M':(131,397)}
d=json.load(open('seg.json'))
for key,(y0,y1) in bands.items():
    cands=[x for x in D if x.get('fill') and x['rect'].y0>=y0-8 and x['rect'].y1<=y1+8 and x['rect'].width>300]
    by=max(cands,key=lambda x:x['rect'].width*x['rect'].height)['rect'].y0
    clip=f.Rect(0,y0-8,802,y1+8)
    pix=p.get_pixmap(matrix=f.Matrix(Z,Z),clip=clip)
    im=np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width,pix.n)[:,:,:3].copy()
    im=cv2.cvtColor(im,cv2.COLOR_RGB2BGR); ov=im.copy()
    rng=np.random.default_rng(1)
    for i,e in enumerate(d[key]):
        pts=np.array([[ (X-OX)/S*Z, ((Y-13.5)/S+by-clip.y0)*Z] for X,Y in e['p']],np.int32)
        c=[int(v) for v in rng.integers(60,255,3)]
        cv2.fillPoly(ov,[pts],c); cv2.polylines(im,[pts],True,(0,0,255),1)
        cx,cy=pts.mean(0).astype(int)
        cv2.putText(im,str(i),(cx-6,cy+4),cv2.FONT_HERSHEY_SIMPLEX,0.35,(0,0,0),1)
    im=cv2.addWeighted(ov,0.35,im,0.65,0)
    cv2.imwrite(f'dbg_{key}.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,70])
    print(key,im.shape)
