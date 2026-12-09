import numpy as np, wave, sys
sr=44100; bpm=84; beat=60/bpm; dur=float(sys.argv[1]) if len(sys.argv)>1 else 64
n=int(sr*dur); out=np.zeros((n,2))
rng=np.random.default_rng(7)
def midi(m): return 440*2**((m-69)/12)
def add(sig,t0,pan=0.0,g=1.0):
    i=int(t0*sr); 
    if i>=n: return
    s=sig[:n-i]*g; out[i:i+len(s),0]+=s*(1-pan)*0.5*2**0.5; out[i:i+len(s),1]+=s*(1+pan)*0.5*2**0.5
def epiano(f,d):
    t=np.arange(int(sr*d))/sr; env=np.exp(-t*2.2)*(1-np.exp(-t*60))
    s=np.sin(2*np.pi*f*t+0.6*np.sin(2*np.pi*f*2*t)*np.exp(-t*4))+0.25*np.sin(2*np.pi*f*3*t)*np.exp(-t*6)
    trem=1+0.15*np.sin(2*np.pi*4.5*t); return s*env*trem*0.16
def bass(f,d):
    t=np.arange(int(sr*d))/sr; env=np.exp(-t*1.5)*(1-np.exp(-t*80)); return (np.sin(2*np.pi*f*t)+0.2*np.sin(4*np.pi*f*t))*env*0.30
def kick():
    t=np.arange(int(sr*0.35))/sr; f=50+70*np.exp(-t*30); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*9)*0.55
def hat():
    t=np.arange(int(sr*0.06))/sr; s=rng.standard_normal(len(t)); s=np.diff(np.concatenate([[0],s])); return s*np.exp(-t*70)*0.05
def snare():
    t=np.arange(int(sr*0.25))/sr; s=rng.standard_normal(len(t)); s=np.convolve(s,np.ones(6)/6,'same'); return s*np.exp(-t*18)*0.12
# progression: Fmaj7 - Em7 - Dm7 - Cmaj9 (2 beats? 4 beats each)
chords=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59,62]]
roots=[41,40,38,36]
bar=4*beat; t=0.0; k=0
while t<dur:
    c=chords[k%4]; r=roots[k%4]
    for j,m in enumerate(c): add(epiano(midi(m),bar*1.05),t+j*0.012,pan=-0.3+0.15*j,g=0.9)
    add(epiano(midi(c[-1]+12),beat*0.9),t+2.5*beat,pan=0.4,g=0.5)
    add(bass(midi(r),beat*1.8),t); add(bass(midi(r+7),beat*1.2),t+2.5*beat)
    for b in range(4):
        tb=t+b*beat
        if b in (0,): add(kick(),tb)
        if b==2: add(kick(),tb+beat*0.5,g=0.7)
        if b in (1,3): add(snare(),tb,pan=0.1)
        for h in range(2): add(hat(),tb+h*beat/2+(0.03 if h else 0),pan=0.3,g=0.8 if h==0 else 0.5)
    t+=bar; k+=1
# vinyl crackle + lowpass-ish smoothing
cr=(rng.random(n)<0.0006)*rng.standard_normal(n)*0.15; out[:,0]+=cr; out[:,1]+=cr
noise=np.convolve(rng.standard_normal(n),np.ones(40)/40,'same')*0.01; out[:,0]+=noise; out[:,1]+=noise
fade=int(sr*2); out[:fade]*=np.linspace(0,1,fade)[:,None]; out[-fade:]*=np.linspace(1,0,fade)[:,None]
out/=np.abs(out).max()*1.12
w=wave.open(sys.argv[2] if len(sys.argv)>2 else 'lofi.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
