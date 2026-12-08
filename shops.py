import json, re, html, subprocess, csv, io, difflib, collections, urllib.request
import pymupdf as f, numpy as np
from PIL import Image, ImageDraw
p=f.open('map.pdf')[0]; D=p.get_drawings()
S=0.4166092475067996; OX=-13.8
bands={'LG':(1724,1960,'floorLG'),'3':(472,737,'floor3'),'3M':(131,397,'floor3M')}
dirh=open('dir.html').read()
def floor_items(fid):
    i=dirh.find(f'id="{fid}"'); j=dirh.find('id="floor',i+10); blk=dirh[i:j if j>0 else len(dirh)]
    return [(html.unescape(n).strip(),h,cls) for cls,h,n in re.findall(r'<li class="([^"]*)"><a href="([^"]+)">([^<]+)</a>',blk)]
def poly_of(dr):
    pts=[]
    for it in dr['items']:
        if it[0]=='l': pts+= [it[1],it[2]]
        elif it[0]=='c': pts+= [it[1],it[4]]
        elif it[0]=='re': r=it[1]; pts+=[r.tl,r.tr,r.br,r.bl]
        elif it[0]=='qu': q=it[1]; pts+=[q.ul,q.ur,q.lr,q.ll]
    out=[]
    for pt in pts:
        if not out or abs(out[-1][0]-pt.x)+abs(out[-1][1]-pt.y)>0.2: out.append((pt.x,pt.y))
    return out
def area(P): return abs(sum(P[i][0]*P[i-1][1]-P[i-1][0]*P[i][1] for i in range(len(P))))/2
out={}
for key,(y0,y1,fid) in bands.items():
    cands=[d for d in D if d.get('fill') and d['rect'].y0>=y0-8 and d['rect'].y1<=y1+8]
    big=max([d for d in cands if d['rect'].width>300],key=lambda d:d['rect'].width*d['rect'].height)
    by=min(y for x,y in poly_of(big))
    T=lambda x,y:[round(x*S+OX,1),round((y-by)*S+13.5,1)]
    hist=collections.Counter()
    shapes=[]
    for d in cands:
        if d is big: continue
        P=poly_of(d); a=area(P); c=tuple(round(v,2) for v in d['fill'])
        if 20<a<12000 and len(P)>=3: hist[c]+=1; shapes.append((c,P,a))
    print(key,'fills',hist.most_common(8),flush=True)
    Z=6; clip=f.Rect(0,y0-8,802,y1+8)
    pix=p.get_pixmap(matrix=f.Matrix(Z,Z),clip=clip)
    im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples).convert('L')
    if key=='3': Image.frombytes('RGB',(pix.width,pix.height),pix.samples).resize((pix.width//4,pix.height//4)).save(f'prev_{key}.jpg',quality=70)
    names=floor_items(fid); res=[]
    for c,P,a in shapes:
        xs=[x for x,y in P]; ys=[y for x,y in P]
        bx0,by0,bx1,by1=min(xs),min(ys),max(xs),max(ys)
        cr=im.crop((int(bx0*Z),int((by0-clip.y0)*Z),int(bx1*Z)+1,int((by1-clip.y0)*Z)+1))
        m=Image.new('L',cr.size,0); ImageDraw.Draw(m).polygon([((x-bx0)*Z,(y-by0)*Z) for x,y in P],fill=255)
        cr=Image.composite(cr,Image.new('L',cr.size,255),m)
        txt=''
        for rot in (0,90,270):
            r=cr.rotate(rot,expand=True,fillcolor=255)
            t=subprocess.run(['tesseract','stdin','stdout','--psm','6'],input=_b(r) if False else None,capture_output=True) if False else None
            r.save('t.png'); t=subprocess.run(['tesseract','t.png','-','--psm','6'],capture_output=True,text=True).stdout.strip()
            t=re.sub(r'\s+',' ',t)
            if len(re.sub('[^A-Za-z]','',t))>len(re.sub('[^A-Za-z]','',txt)): txt=t
        lot=re.search(r'\b(LG|T|TM|AT)\s?-?\s?\d{2,3}[A-Z]?',txt)
        best=None;bs=0
        tl=re.sub(r'[^a-z0-9 ]','',txt.lower())
        for n,h,cls in names:
            nl=re.sub(r'[^a-z0-9 ]','',n.lower())
            s=difflib.SequenceMatcher(None,nl,tl).ratio()
            if nl and nl.split()[0] in tl.split(): s+=0.3
            if s>bs: bs,best=s,(n,h,cls)
        res.append({'fill':c,'area':round(a),'p':[T(x,y) for x,y in P],'ocr':txt[:60],'lot':lot.group(0).replace(' ','') if lot else None,'match':best[0] if best and bs>0.55 else None,'score':round(bs,2),'food':bool(best and bs>0.55 and 'cFOODBEVERAGES' in best[2])})
    out[key]=res
    print(key,len(res),'matched',sum(1 for r in res if r['match']),flush=True)
    for r in sorted(res,key=lambda r:-r['area'])[:45]: print('  ',r['area'],r['fill'],'|',r['ocr'][:40],'|',r['match'],r['score'],r['lot'])
json.dump(out,open('shops.json','w'),ensure_ascii=False)
