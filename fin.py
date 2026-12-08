import json, re, html, difflib, urllib.request, concurrent.futures as cf, os, gzip, base64
dirh=open('dir.html').read()
def floor_items(fid):
    i=dirh.find(f'id="{fid}"'); j=dirh.find('id="floor',i+10); blk=dirh[i:j if j>0 else len(dirh)]
    return [(html.unescape(n).strip(),h,cls) for cls,h,n in re.findall(r'<li class="([^"]*)"><a href="([^"]+)">([^<]+)</a>',blk)]
FL={'LG':'floorLG','3':'floor3','3M':'floor3M'}
LOTRE=re.compile(r'^(?:Lot\s*)?((?:LG|G|T|TM|AT|TK|LK|GK|S|UG)\s?-\s?\d{2,3}[A-Z]?(?:\s?[&,/]\s?\d{2,3}[A-Z]?)*)\s*$')
if os.path.exists('lots.json'): lots=json.load(open('lots.json'))
else:
    lots={}
    def get(h):
        try:
            t=urllib.request.urlopen('https://www.midvalleysouthkey.com'+h,timeout=20).read().decode('utf8','ignore')
            lines=[l.strip() for l in re.sub(r'<script.*?</script>','',t,flags=re.S).replace('<','\n<').split('\n')]
            lines=[re.sub(r'<[^>]*>','',l).strip() for l in lines]
            return [m.group(1).replace(' ','') for l in lines if (m:=LOTRE.match(l))]
        except Exception as e: return []
    for k,fid in FL.items():
        its=floor_items(fid)
        with cf.ThreadPoolExecutor(12) as ex: rs=list(ex.map(lambda it:get(it[1]),its))
        lots[k]=[[n,h,'cFOODBEVERAGES' in c,r] for (n,h,c),r in zip(its,rs)]
    json.dump(lots,open('lots.json','w'),ensure_ascii=False)
def norm(l): return re.sub(r'[^A-Z0-9]','',l.upper().replace('O','0') if False else l.upper())
seg=json.load(open('seg.json')); out={}
for k in FL:
    T=lots[k]; bylot={}
    for n,h,food,ls in T:
        for l in ls:
            base=re.match(r'([A-Z]+)-?(\d+[A-Z]?)',l)
            if base: bylot[base.group(1)+'-'+base.group(2)]=(n,h,food)
            for extra in re.findall(r'[&,/](\d{2,3}[A-Z]?)',l): bylot[base.group(1)+'-'+extra]=(n,h,food)
    units=[]; stats=[0,0,0]
    for e in seg[k]:
        o=e['ocr'].upper().replace('—','-').replace('–','-')
        cand=[m.group(1)+'-'+m.group(2) for m in re.finditer(r'\b(LG|TM|TK|AT|LK|T)\s?[-~=.]?\s?(\d{3}[A-Z]?|\d{2}[A-Z]?)\b',o)]
        hit=None;lot=None
        for c in cand:
            p,num=c.split('-')
            for key in (c,p+'-'+num.zfill(3),p+'-'+num.lstrip('0').zfill(2)):
                if key in bylot: hit=bylot[key];lot=key;break
            if hit: break
        if hit: stats[0]+=1
        else:
            tl=re.sub(r'[^a-z0-9 ]',' ',e['ocr'].lower()); toks=set(tl.split()); bs=0; bn=None
            for t in T:
                nl=re.sub(r'[^a-z0-9 ]',' ',t[0].lower()); w=[x for x in nl.split() if len(x)>2] or nl.split()
                if not w: continue
                s=sum(1 for x in w if x in toks or (len(x)>4 and x in tl))/len(w)
                s+=0.3*max((difflib.SequenceMatcher(None,nl.replace(' ',''),z).ratio() for z in tl.split() if len(z)>3),default=0)
                if s>bs: bs,bn=s,t
            if bn and bs>=0.75: hit=(bn[0],bn[1],bn[2]); lot=(bn[3] or [None])[0]; stats[1]+=1
        if not hit:
            stats[2]+=1; lot=cand[0] if cand else None
        units.append({'n':hit[0] if hit else '','u':lot or '','f':bool(hit and hit[2]),'h':hit[1] if hit else '','a':round(e['a']),'o':e['ocr'][:40],'p':[[round(x,1),round(y,1)] for x,y in e['p']]})
    out[k]=units; print(k,'lot-match',stats[0],'name',stats[1],'none',stats[2],'tenants',len(T),'withlot',sum(1 for t in T if t[3]))
json.dump(out,open('fin.json','w'),ensure_ascii=False,separators=(',',':'))
b=base64.b64encode(gzip.compress(open('fin.json','rb').read(),9)).decode()
open('fin.b64','w').write(b); print('b64',len(b))
