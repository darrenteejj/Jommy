import pymupdf as f, collections
p=f.open('map.pdf')[0]; D=p.get_drawings()
for key,(y0,y1) in {'3':(472,737),'LG':(1724,1960),'3M':(131,397)}.items():
    st=collections.Counter()
    for d in D:
        r=d['rect']
        if r.y0>=y0-8 and r.y1<=y1+8 and d.get('color') is not None:
            st[(tuple(round(v,2) for v in d['color']), round(d.get('width') or 0,2), d.get('type'), bool(d.get('fill')))]+=1
    print(key, st.most_common(12))
