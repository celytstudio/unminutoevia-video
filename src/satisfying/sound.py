import json, numpy as np, wave, random
random.seed(3)
import os
SR=44100; T=float(os.environ.get('DUR','48.4')); N=int(SR*T); out=np.zeros(N)
ev=json.load(open('events.json'))
# Inno alla gioia (Beethoven, pubblico dominio), in Do maggiore
import os
mel=os.environ.get("MEL","E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4 G4 E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 G4 G4 F4 D4 C4").split()
names={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def freq(n): return 440*2**((names[n[0]]+12*(int(n[1])+1)-69)/12)
def bell(f,amp,dur=1.6):
    t=np.arange(int(SR*dur))/SR
    s=(np.sin(2*np.pi*f*t)*np.exp(-t*3.2)+0.45*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*5)+0.25*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*8)+0.12*np.sin(2*np.pi*f*4.2*t)*np.exp(-t*12))
    s*=np.minimum(1,t/0.003)
    return s*amp
def add(sig,t0):
    i=int(t0*SR); j=min(N,i+len(sig))
    if i<N: out[i:j]+=sig[:j-i]
last=-1; k=0
for tt,kind in ev:
    if isinstance(kind,str): continue
    if tt-last<0.105: continue
    last=tt; f=freq(mel[k%len(mel)])*2; k+=1
    add(bell(f,0.22),tt)
for tt,kind in ev:
    if isinstance(kind,str):
        d=int(SR*1.2); t=np.arange(d)/SR
        nz=np.random.randn(d)*np.exp(-t*6)
        nz=np.diff(nz,prepend=0)  # brighten
        glass=sum(np.sin(2*np.pi*random.uniform(2500,6500)*t)*np.exp(-t*random.uniform(5,12))*random.uniform(0.2,0.5) for _ in range(14))
        boom=np.sin(2*np.pi*(60+40*np.exp(-t*8))*t)*np.exp(-t*5)
        add(0.25*nz+0.12*glass+0.6*boom,tt)
# simple reverb
rv=np.zeros(N)
for dly,g in [(0.043,0.35),(0.071,0.28),(0.113,0.2),(0.167,0.14),(0.241,0.09)]:
    s=int(dly*SR); rv[s:]+=out[:-s]*g
out=out+rv
out=out/np.max(np.abs(out))*0.85
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('notes',k)
