import json,re,math,numpy as np,cv2
info=json.load(open('bnd.json')); m=re.search(r'@(-?[\d.]+),(-?[\d.]+),([\d.]+)z',info['url'])
lat0,lng0,z=float(m[1]),float(m[2]),float(m[3])
im=cv2.imread('bnd.png'); b,g,r=[im[:,:,i].astype(int) for i in range(3)]
red=((r>190)&(g<120)&(b<110)&(r-g>100)).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(red)
keep=np.zeros_like(red)
for i in range(1,n):
    if st[i,4]<120: keep[lab==i]=1   # dashes are small; drop the big place marker
keep[:110,:]=0; keep[:, -90:]=0; keep[-60:,:]=0
ys,xs=np.nonzero(keep); print('dash bbox',xs.min(),xs.max(),ys.min(),ys.max(), 'n',len(xs))
k=cv2.dilate(keep,np.ones((23,23),np.uint8))
ff=k.copy()*255; mask=np.zeros((ff.shape[0]+2,ff.shape[1]+2),np.uint8)
cv2.floodFill(ff,mask,(0,ff.shape[0]-1),128)
region=(ff!=128).astype(np.uint8)
region=cv2.erode(region,np.ones((11,11),np.uint8))
cs,_=cv2.findContours(region,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
c=max(cs,key=cv2.contourArea)
ap=cv2.approxPolyDP(c,4,True)[:,0,:]
H,W=im.shape[:2]
def ll(px,py):
    s=256*2**z
    x0=(lng0+180)/360*s; y0=(1-math.log(math.tan(math.radians(lat0))+1/math.cos(math.radians(lat0)))/math.pi)/2*s
    x=x0+(px-W/2); y=y0+(py-H/2)
    lng=x/s*360-180; lat=math.degrees(math.atan(math.sinh(math.pi*(1-2*y/s))))
    return [round(lat,6),round(lng,6)]
print('z',z,'dash comps',int(keep.sum()),'area',cv2.contourArea(c),'pts',len(ap), 'bbox',cv2.boundingRect(c))
print(json.dumps([ll(x,y) for x,y in ap]))

sm=cv2.resize(im,(450,350)); cv2.imwrite('small.jpg',sm,[cv2.IMWRITE_JPEG_QUALITY,40])
