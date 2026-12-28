import math, random, json, sys
random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 7)
FPS=30; SUB=8; DT=1/(FPS*SUB)
CX,CY=540,1000
import os
G=650.0; R_BALL=11; MAXB=int(os.environ.get('MAXB','160')); PD=float(os.environ.get('PD','0.5'))
HP=[int(x) for x in os.environ.get('HP','25,120,350,800').split(',')]
rings=[dict(R=120,gap=0.6,w=1.4,hp=HP[0]),dict(R=200,gap=0.5,w=-1.1,hp=HP[1]),dict(R=280,gap=0.42,w=0.9,hp=HP[2]),dict(R=360,gap=0.36,w=-0.7,hp=HP[3]),dict(R=440,gap=0.3,w=0.55,hp=HP[4])]
for r in rings: r.update(hits=0,broken=None,ang=random.random()*6.28)
balls=[[CX-30,CY-30,170.0,-140.0,0,0],[CX+30,CY-30,-160.0,-150.0,1,1],[CX-30,CY+20,150.0,120.0,2,2],[CX+30,CY+20,-140.0,130.0,3,3]]
nid=4; events=[]; frames=[]; shards=[]
T_MAX=52.0; t=0.0; end_t=None
def angdiff(a,b): return (a-b+math.pi)%(2*math.pi)-math.pi
step=0
while t<T_MAX:
    for r in rings: r['ang']+=r['w']*DT
    newb=[]
    for b in balls:
        px,py=b[0]-CX,b[1]-CY; pd=math.hypot(px,py)
        b[3]+=G*DT; b[0]+=b[2]*DT; b[1]+=b[3]*DT
        x,y=b[0]-CX,b[1]-CY; d=math.hypot(x,y)
        for k,r in enumerate(rings):
            if r['broken'] is not None: continue
            R=r['R']; inner = pd<R
            hit=False
            if inner and d>R-R_BALL: hit=True; side=-1
            elif (not inner) and d<R+R_BALL: hit=True; side=1
            if not hit: continue
            a=math.atan2(y,x)
            if abs(angdiff(a,r['ang']))<r['gap']/2: continue
            nx,ny=x/d,y/d
            vn=b[2]*nx+b[3]*ny
            if (side<0 and vn>0) or (side>0 and vn<0):
                b[2]-=2*vn*nx; b[3]-=2*vn*ny
                # add ring tangential speed a bit and keep energy lively
                sp=math.hypot(b[2],b[3])
                if sp<520: f=520/sp; b[2]*=f; b[3]*=f
                if sp>900: f=900/sp; b[2]*=f; b[3]*=f
            tgt=(R-R_BALL-0.5) if side<0 else (R+R_BALL+0.5)
            b[0]=CX+nx*tgt; b[1]=CY+ny*tgt
            if side<0: r['hits']+=1
            events.append((round(t,3),k))
            stage=next((i for i,rr in enumerate(rings) if rr['broken'] is None),4); cap=[12,30,60,110,MAXB][stage]
            if side<0 and len(balls)+len(newb)<cap and random.random()<PD:
                ang=random.uniform(-1.2,1.2); c,s=math.cos(ang),math.sin(ang)
                newb.append([b[0],b[1],b[2]*c-b[3]*s,b[2]*s+b[3]*c,nid,b[5]]); nid+=1
            if r['hits']>=r['hp']:
                r['broken']=t; events.append((round(t,3),'break%d'%k))
                for i in range(60):
                    aa=random.random()*6.283
                    shards.append([CX+math.cos(aa)*R,CY+math.sin(aa)*R,math.cos(aa)*random.uniform(80,420),math.sin(aa)*random.uniform(80,420)-150,t,k])
            break
    balls+=newb
    balls=[b for b in balls if -100<b[0]<1180 and b[1]<2050]
    step+=1; t=step*DT
    if step%SUB==0:
        fr={'b':[[round(b[0],1),round(b[1],1),b[4],b[5]] for b in balls],'t':[sum(1 for b in balls if b[5]==k) for k in range(4)],'r':[[round(r['ang'],4),r['broken'] is None] for r in rings],'n':len(balls)}
        frames.append(fr)
        if all(r['broken'] is not None for r in rings) and end_t is None: end_t=t
        if end_t is not None and (t>end_t+5 or len(balls)==0): break
print('dur',len(frames)/FPS,'breaks',[(round(r['broken'],1) if r['broken'] else None) for r in rings],'events',len(events),'maxballs',max(f['n'] for f in frames))
json.dump(dict(frames=frames,rings=[dict(R=r['R'],gap=r['gap'],broken=r['broken']) for r in rings],shards=shards),open('sim.json','w'))
json.dump(events,open('events.json','w'))
