import json, re, html, subprocess, csv, io, difflib, urllib.request, gzip, base64
R=json.load(open('res.json')); F=json.load(open('food_lists.json')); S=0.4166092475067996; OX=-13.8
bands={'L4':(131,397),'L3':(472,737),'B1':(1724,1960)}; Z=5
PICK={'B1':["Din by Din Tai Fung","Dragon-i","Mak's Chee","FUIYOH","Nando's","Meng Meng Roasted Duck","Sisters Crispy Popiah","Oriental Kopi"],
'L3':["Sushi Zanmai","Arashi Shabu","Palsaik Korean BBQ","RA-MEN BANKARA","Sin Man Kee","Nam Heong Ipoh","Fix Banana Leaf","Absolute Thai"],
'L4':["Bar.B.Q Plaza","Mr Dakgalbi","Nong Geng Ji","Ichiban Ramen","Sukiya","HEYTEA"]}
def T(key,x,y): return [round(x*S+OX,1), round((y-R[key]['by'])*S+13.5,1)]
def simp(P):
    out=[]
    for p in P:
        if out and abs(out[-1][0]-p[0])<0.25 and abs(out[-1][1]-p[1])<0.25: continue
        out.append(p)
    return out
res={}; info={}
for key,(y0,y1) in bands.items():
    out=subprocess.run(['tesseract',f'm_{key}.png','-','--psm','11','tsv'],capture_output=True,text=True).stdout
    lines={}
    for r in csv.DictReader(io.StringIO(out),delimiter='\t'):
        t=(r['text'] or '').strip()
        if not t or float(r['conf'])<20: continue
        k=(r['block_num'],r['par_num'],r['line_num'])
        cx=(int(r['left'])+int(r['width'])/2)/Z; cy=(int(r['top'])+int(r['height'])/2)/Z+(y0-8)
        lines.setdefault(k,[]).append((t,cx,cy))
    L=[(' '.join(w[0] for w in ws), sum(w[1] for w in ws)/len(ws), sum(w[2] for w in ws)/len(ws)) for ws in lines.values()]
    foods=[]
    for want in PICK[key]:
        full=next((f for f in F[key] if want.lower().replace("'","") in f[0].lower().replace("'","")), None)
        best=max(L,key=lambda l: difflib.SequenceMatcher(None,want.lower(),l[0].lower()).ratio())
        sc=difflib.SequenceMatcher(None,want.lower(),best[0].lower()).ratio()
        foods.append({'want':want,'name':full[0] if full else None,'href':full[1] if full else None,'cats':full[2] if full else None,'ocr':best[0],'score':round(sc,2),'at':T(key,best[1],best[2])})
    slab=[T(key,x,y) for x,y in R[key]['slab']]
    units=[simp([T(key,x,y) for x,y in u['pdf']]) for u in R[key]['units']]
    greys=[simp([T(key,x,y) for x,y in g]) for g in R[key]['greys']]
    res[key]={'floor':simp(slab),'blocks':units,'greys':greys,'foods':foods}
# tenant pages
for key in res:
    for f in res[key]['foods']:
        if not f['href']: continue
        try:
            h=urllib.request.urlopen(urllib.request.Request('https://www.midvalleysouthkey.com'+f['href'],headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read().decode('utf8','ignore')
            t=re.sub(r'<[^>]+>',' ',h); t=html.unescape(re.sub(r'\s+',' ',t))
            lot=re.search(r'\b(LG|T|TM|AT)[-\s]?\d{2,3}[A-Z]?(\s*(&|,|-)\s*\d{2,3}[A-Z]?)*',t)
            hrs=re.search(r'(\d{1,2}[:.]\d{2}\s*[AaPp][Mm]\s*(-|–|to)\s*\d{1,2}[:.]\d{2}\s*[AaPp][Mm])',t)
            f['lot']=lot.group(0) if lot else None; f['hours']=hrs.group(0) if hrs else None
        except Exception as e: f['lot']=f['hours']=None; f['err']=str(e)[:60]
json.dump(res,open('new_floors.json','w'),separators=(',',':'),ensure_ascii=False)
for key in res:
    print(key,'blocks',len(res[key]['blocks']),'greys',len(res[key]['greys']))
    for f in res[key]['foods']: print(' ',f['want'],'|',f['name'],'|',f['ocr'][:30],f['score'],f['at'],f.get('lot'),f.get('hours'))
b=base64.b64encode(gzip.compress(open('new_floors.json','rb').read(),9)).decode(); open('nf.b64','w').write(b); print('b64len',len(b))
