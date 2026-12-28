import numpy as np, wave
sr=44100; T=57.6; n=int(sr*T); out=np.zeros(n)
def note(f,t0,d,amp,kind='pluck'):
    i0=int(t0*sr); m=int(d*sr); 
    if i0>=n: return
    m=min(m,n-i0); tt=np.arange(m)/sr
    if kind=='pluck': s=(np.sin(2*np.pi*f*tt)+0.4*np.sin(4*np.pi*f*tt)+0.15*np.sin(6*np.pi*f*tt))*np.exp(-tt*5)
    elif kind=='bass': s=np.sin(2*np.pi*f*tt)*np.exp(-tt*3)
    else: s=np.random.randn(m)*np.exp(-tt*40)
    out[i0:i0+m]+=amp*s
def hz(k): return 440*2**((k-69)/12)
bpm=112; b=60/bpm
prog=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]]
t=0;bar=0
while t<T:
    ch=prog[bar%4]
    note(hz(ch[0]-24),t,b*2,0.35,'bass'); note(hz(ch[0]-24),t+2*b,b*2,0.3,'bass')
    pat=[0,1,2,1,0,2,1,2]
    for k in range(8): note(hz(ch[pat[k]]+12),t+k*b/2,0.4,0.16)
    for k in range(4): note(0,t+k*b+b/2,0.05,0.05,'hat')
    t+=4*b; bar+=1
# puffs
for tp in [5.3,15.6,53.0]:
    i0=int(tp*sr); m=int(0.35*sr); tt=np.arange(m)/sr
    s=np.random.randn(m)*np.exp(-tt*12)*0.5; s=np.convolve(s,np.ones(30)/30,'same')*3
    s+=np.sin(2*np.pi*(600-1200*tt)*tt)*np.exp(-tt*10)*0.4
    out[i0:i0+m]+=s
out[int(55.8*sr):]*=np.linspace(1,0,n-int(55.8*sr))
out=out/np.abs(out).max()*0.9
wave.open('music.wav','wb').__enter__()
w=wave.open('music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
