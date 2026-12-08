import json
N=json.load(open('new_floors.json'))
def dp(P,eps):
    if len(P)<3: return P
    import math
    a,b=P[0],P[-1]
    def d(p):
        x0,y0=p; x1,y1=a; x2,y2=b
        L=math.hypot(x2-x1,y2-y1)
        return math.hypot(x0-x1,y0-y1) if L==0 else abs((y2-y1)*x0-(x2-x1)*y0+x2*y1-y2*x1)/L
    i,m=max(((i,d(p)) for i,p in enumerate(P[1:-1],1)),key=lambda t:t[1])
    return dp(P[:i+1],eps)[:-1]+dp(P[i:],eps) if m>eps else [a,b]
def area(P): return abs(sum(P[i][0]*P[i-1][1]-P[i-1][0]*P[i][1] for i in range(len(P))))/2
out={}
for k,v in N.items():
    f=lambda P:[[round(x),round(y)] for x,y in dp(P+[P[0]],0.7)[:-1]]
    out[k]={'floor':f(v['floor']),'blocks':[f(b) for b in v['blocks'] if area(b)>6],'greys':[f(g) for g in v['greys'] if area(g)>6],
            'foods':[{'n':x['name'],'h':x['href'],'l':x.get('lot'),'at':x['at'],'c':x['cats']} for x in v['foods']]}
s=json.dumps(out,separators=(',',':'),ensure_ascii=True); open('c.json','w').write(s); print(len(s))
for k,v in out.items(): print(k,len(v['floor']),len(v['blocks']),len(v['greys']),sum(len(b) for b in v['blocks'])+sum(len(g) for g in v['greys']))
