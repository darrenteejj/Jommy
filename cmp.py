
import json,re,math,numpy as np,cv2
info=json.load(open('bnd.json')); m=re.search(r'@(-?[\d.]+),(-?[\d.]+),([\d.]+)z',info['url'])
lat0,lng0,z=float(m[1]),float(m[2]),float(m[3])
im=cv2.imread('bnd.png'); H,W=im.shape[:2]; b,g,r=[im[:,:,i].astype(int) for i in range(3)]
red=((r>190)&(g<120)&(b<110)&(r-g>100)).astype(np.uint8)
s=256*2**z
def px(lat,lng):
    x=(lng+180)/360*s; y=(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*s
    x0=(lng0+180)/360*s; y0=(1-math.log(math.tan(math.radians(lat0))+1/math.cos(math.radians(lat0)))/math.pi)/2*s
    return (x-x0+W/2, y-y0+H/2)
RING=[[1.5283841, 103.7954602], [1.5279607, 103.7960001], [1.5278042, 103.7960709], [1.5261801, 103.7961524], [1.5256036, 103.7986411], [1.5244002, 103.7986216], [1.5181064, 103.7924505], [1.5166737, 103.7917189], [1.5146782, 103.7907051], [1.5160686, 103.7899528], [1.5163721, 103.7896173], [1.5185151, 103.7876704], [1.5194736, 103.786284], [1.5198554, 103.7857174], [1.5207397, 103.7838641], [1.5217522, 103.7829513], [1.5229861, 103.7804023], [1.5240662, 103.7808184], [1.5249099, 103.7816344], [1.5311033, 103.7876247], [1.5318172, 103.7883734], [1.5340613, 103.7907749], [1.5326064, 103.7919286], [1.5313593, 103.7929227], [1.5286707, 103.7951666], [1.5283841, 103.7954602]]
P=np.array([px(a,b) for a,b in RING],np.int32)
line=np.zeros_like(red); cv2.polylines(line,[P],True,1,1)
dt=cv2.distanceTransform((1-line).astype(np.uint8),cv2.DIST_L2,3)
ys,xs=np.nonzero(red); d=dt[ys,xs]
print('red px',len(xs),'within10',round((d<10).mean(),3),'within25',round((d<25).mean(),3))
dr=cv2.distanceTransform((1-cv2.dilate(red,np.ones((3,3),np.uint8))).astype(np.uint8),cv2.DIST_L2,3)
ly,lx=np.nonzero(line); dl=dr[ly,lx]; print('ring px',len(lx),'covered<12',round((dl<12).mean(),3),'<30',round((dl<30).mean(),3))
# ascii
sm=cv2.resize(cv2.dilate(red,np.ones((9,9),np.uint8)),(100,78),interpolation=cv2.INTER_AREA); lm=cv2.resize(cv2.dilate(line,np.ones((9,9),np.uint8)),(100,78),interpolation=cv2.INTER_AREA)
for y in range(78): print(''.join('X' if sm[y,x] and lm[y,x] else ('r' if sm[y,x] else ('o' if lm[y,x] else '.')) for x in range(100)))
