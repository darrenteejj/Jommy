import json, re, html, subprocess, difflib, urllib.request, time
R=json.load(open('res.json')); S=0.4166092475067996
# offsets: known floors -> relation to slab bbox
for k in ('G','1','2'):
    r=R[k]; print('off',k, round(r['ox'],2), round(r['oy'],2), 'bx',round(r['bx'],1),'by',round(r['by'],1), 'oy+by*S', round(r['oy']+r['by']*S,2), 'ox+bx*S', round(r['ox']+r['bx']*S,2))
s=open('dir.html').read()
def floor_items(fid):
    i=s.find(f'id="{fid}"'); j=s.find('id="floor',i+10); blk=s[i:j if j>0 else len(s)]
    out=[]
    for cls,href,name in re.findall(r'<li class="([^"]*)"><a href="([^"]+)">([^<]+)</a>',blk):
        if 'cFOODBEVERAGES' in cls: out.append((html.unescape(name).strip(),href,' '.join(sorted(set(c for c in cls.split() if c.startswith('sc'))))))
    return out
F={'B1':floor_items('floorLG'),'L3':floor_items('floor3'),'L4':floor_items('floor3M')}
for k,v in F.items(): print(k,len(v),'; '.join(n for n,_,_ in v))
json.dump(F,open('food_lists.json','w'),ensure_ascii=False)
