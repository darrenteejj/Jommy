import json,gzip,base64,re
d=json.load(open('fin.json')); out={}
for k,us in d.items():
    o=[]
    for e in us:
        if e['a']<40: continue
        t=e['o'].upper(); L=None
        if 'THEATRE' in t or 'GSC' in t: L='cinema'
        elif 'EXHIBITION' in t or ('UPPER' in t and 'LEVEL' in t): L='exhibition'
        o.append([e['n'],e['u'],int(e['f']),e['a'],L,[[round(x*2)/2,round(y*2)/2] for x,y in e['p']],e['h']])
    out[k]=o
s=json.dumps(out,ensure_ascii=False,separators=(',',':'))
b=base64.b64encode(gzip.compress(s.encode(),9)).decode()
open('pack.b64','w').write(b); print(len(s),len(b))
