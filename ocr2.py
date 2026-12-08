import json, re, subprocess, pymupdf as f, numpy as np
from PIL import Image
p=f.open('map.pdf')[0]; D=p.get_drawings()
S=0.4166092475067996; OX=-13.8; Z=12
bands={'LG':(1724,1960),'3':(472,737),'3M':(131,397)}
seg=json.load(open('seg.json'))
for key,(y0,y1) in bands.items():
    cands=[x for x in D if x.get('fill') and x['rect'].y0>=y0-8 and x['rect'].y1<=y1+8 and x['rect'].width>300]
    by=max(cands,key=lambda x:x['rect'].width*x['rect'].height)['rect'].y0
    for e in seg[key]:
        xs=[(X-OX)/S for X,Y in e['p']]; ys=[(Y-13.5)/S+by for X,Y in e['p']]
        r=f.Rect(min(xs),min(ys),max(xs),max(ys))
        pix=p.get_pixmap(matrix=f.Matrix(Z,Z),clip=r)
        im=np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width,pix.n)[:,:,:3].astype(int)
        col=np.array(e['col']); d=np.abs(im-col).sum(2)
        txt=(d>110)&(im.sum(2)>400)
        img=Image.fromarray(np.where(txt,0,255).astype(np.uint8))
        if img.width*img.height>4e6: img=img.resize((img.width//2,img.height//2))
        best=''
        for rot in (0,90,270):
            img.rotate(rot,expand=True,fillcolor=255).save('t2.png')
            t=re.sub(r'\s+',' ',subprocess.run(['tesseract','t2.png','-','--psm','11'],capture_output=True,text=True).stdout).strip()
            sc=len(re.findall(r'[A-Za-z]{3,}',t))*3+len(re.sub('[^A-Za-z]','',t))*0.1
            bs=len(re.findall(r'[A-Za-z]{3,}',best))*3+len(re.sub('[^A-Za-z]','',best))*0.1
            if sc>bs: best=t
        e['ocr']=(best+' || '+e['ocr'])[:160]
    print(key,'done',flush=True)
json.dump(seg,open('seg.json','w'),ensure_ascii=False)
