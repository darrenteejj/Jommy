import json, re, html, subprocess, difflib, collections
import pymupdf as f, numpy as np, cv2
from scipy import ndimage as ndi
from PIL import Image
p=f.open('map.pdf')[0]; D=p.get_drawings()
S=0.4166092475067996; OX=-13.8; Z=5
bands={'LG':(1724,1960,'floorLG'),'3':(472,737,'floor3'),'3M':(131,397,'floor3M')}
dirh=open('dir.html').read()
def floor_items(fid):
    i=dirh.find(f'id="{fid}"'); j=dirh.find('id="floor',i+10); blk=dirh[i:j if j>0 else len(dirh)]
    return [(html.unescape(n).strip(),h,cls) for cls,h,n in re.findall(r'<li class="([^"]*)"><a href="([^"]+)">([^<]+)</a>',blk)]
def poly_of(dr):
    return [(it[1].x,it[1].y) for it in dr['items'] if it[0] in ('l','c')]
PAL=np.array([(84,122,120),(176,143,112),(255,166,0),(79,128,112),(0,110,148),(36,31,33),(64,64,66)])
out={}
for key,(y0,y1,fid) in bands.items():
    cands=[d for d in D if d.get('fill') and d['rect'].y0>=y0-8 and d['rect'].y1<=y1+8 and d['rect'].width>300]
    big=max(cands,key=lambda d:d['rect'].width*d['rect'].height); by=big['rect'].y0
    clip=f.Rect(0,y0-8,802,y1+8)
    pix=p.get_pixmap(matrix=f.Matrix(Z,Z),clip=clip)
    im=np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width,pix.n)[:,:,:3].astype(int)
    dist=np.min(np.stack([np.abs(im-c).sum(2) for c in PAL]),0)
    shop=dist<45
    cut=np.zeros(shop.shape,np.uint8)
    for d in D:
        r=d['rect']
        if r.y0>=y0-8 and r.y1<=y1+8 and d.get('color') is not None and tuple(round(v,2) for v in d['color'])==(1.0,1.0,1.0) and (d.get('width') or 0)<=2:
            for it in d['items']:
                if it[0] in ('l','c'):
                    a_=it[1]; b_=it[-1]
                    cv2.line(cut,(int(a_.x*Z),int((a_.y-clip.y0)*Z)),(int(b_.x*Z),int((b_.y-clip.y0)*Z)),1,max(2,int(round(0.9*Z))))
                elif it[0]=='re':
                    q=it[1]; cv2.rectangle(cut,(int(q.x0*Z),int((q.y0-clip.y0)*Z)),(int(q.x1*Z),int((q.y1-clip.y0)*Z)),1,max(2,int(round(0.9*Z))))
    shop&=cut==0
    filled=ndi.binary_fill_holes(shop)
    lab,n=ndi.label(filled)
    names=floor_items(fid); res=[]
    T=lambda x,y:[round(x/Z*S+OX,1),round(((y/Z+clip.y0)-by)*S+13.5,1)]
    for i in range(1,n+1):
        m=(lab==i)
        a=m.sum()
        if a<(Z*Z*12): continue
        ys,xs=np.nonzero(m); y_0,y_1,x_0,x_1=ys.min(),ys.max(),xs.min(),xs.max()
        if (x_1-x_0)>Z*500: continue
        sub=m[y_0:y_1+1,x_0:x_1+1]
        cs,_=cv2.findContours(sub.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        c=max(cs,key=cv2.contourArea); ap=cv2.approxPolyDP(c,Z*0.8,True)[:,0,:]
        P=[T(x+x_0,y+y_0) for x,y in ap]
        col=tuple(int(v) for v in im[ys[len(ys)//2],xs[len(xs)//2]])
        txtmask=sub & ~shop[y_0:y_1+1,x_0:x_1+1]
        img=Image.fromarray(np.where(txtmask,0,255).astype(np.uint8)); img=img.resize((img.width*2,img.height*2))
        best=''
        for rot in (0,90,270):
            r=img.rotate(rot,expand=True,fillcolor=255); r.save('t.png')
            t=re.sub(r'\s+',' ',subprocess.run(['tesseract','t.png','-','--psm','6'],capture_output=True,text=True).stdout).strip()
            if len(re.sub('[^A-Za-z]','',t))>len(re.sub('[^A-Za-z]','',best)): best=t
        tl=re.sub(r'[^a-z0-9 ]','',best.lower()); bn=None;bs=0
        for nm,h,cls in names:
            nl=re.sub(r'[^a-z0-9 ]','',nm.lower())
            s=difflib.SequenceMatcher(None,nl,tl).ratio()
            w=[x for x in nl.split() if len(x)>2]
            if w and all(x in tl for x in w[:2]): s+=0.5
            elif w and w[0] in tl: s+=0.3
            if s>bs: bs,bn=s,(nm,h,cls)
        lot=re.search(r'\b(LG|T|TM|AT|TK|LK)\s?-?\s?\d{2,3}[A-Z]?',best)
        res.append({'p':P,'a':round(a/Z/Z),'col':col,'ocr':best[:70],'lot':lot.group(0).replace(' ','') if lot else None,
                    'n':bn[0] if bn and bs>0.6 else None,'s':round(bs,2),'food':bool(bn and bs>0.6 and 'cFOODBEVERAGES' in bn[2]),'h':bn[1] if bn and bs>0.6 else None})
    out[key]=res
    print(key,'shops',len(res),'named',sum(1 for r in res if r['n']),flush=True)
    for r in sorted(res,key=lambda r:-r['a']): print('   %5d %-14s | %-38s | %s %s %s'%(r['a'],r['col'],r['ocr'][:38],r['n'],r['s'],r['lot']))
json.dump(out,open('seg.json','w'),ensure_ascii=False)
