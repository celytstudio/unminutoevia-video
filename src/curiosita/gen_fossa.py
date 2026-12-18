txt=open('luna.html').read()
head=txt[:txt.index('<script id="fs"')]
js_start=txt.index('</script>\n<script>')+len('</script>\n<script>')
glsetup=txt[js_start:txt.index('\nfunction render(')]
proj=txt[txt.index('function project('):txt.index('// ---------- timeline')]
helpers=txt[txt.index('LINES.forEach'):txt.index('const tmpC')]
postfn=txt[txt.index('const tmpC'):txt.index('function arrow(')]
arrowfns=txt[txt.index('function arrow('):txt.index('\nfunction seg2(')]
tail=txt[txt.index('  render(cam,tgt,fov,S,t);'):]
fs=r'''<script id="fs" type="x-shader">#version 300 es
precision highp float;
uniform vec2 uRes; uniform vec3 uCamPos; uniform vec3 uCamTgt; uniform float uFov; uniform float uTime;
uniform vec4 uE; uniform float uRot; uniform float uSpot; uniform float uDim;
out vec4 o;
const vec3 L=normalize(vec3(0.55,0.25,0.8)); const float JR=1.0;
float h3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0., a=0.5; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=0.5; } return s; }
float sph(vec3 ro, vec3 rd, vec3 c, float r){ vec3 oc=ro-c; float b=dot(oc,rd); float h=b*b-dot(oc,oc)+r*r; if(h<0.) return -1.; return -b-sqrt(h); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
vec3 stars(vec3 rd){ vec3 c=vec3(0.004,0.005,0.012); vec3 q=rd*180.; vec3 id=floor(q); float h=h3(id); vec3 f=fract(q)-0.5;
  if(h>0.985){ c+=vec3(0.8,0.85,1.0)*smoothstep(0.25,0.0,length(f))*(h-0.985)*70.; } return c; }
vec3 jtex(vec3 n){
  vec3 q=n; q.xz=rot(uRot)*q.xz;
  float land=smoothstep(0.5,0.56,fbm(q*2.2+3.));
  vec3 col=mix(vec3(0.02,0.06,0.16),mix(vec3(0.10,0.15,0.05),vec3(0.24,0.2,0.12),fbm(q*6.)),land);
  col=mix(col,vec3(0.9,0.92,0.96),smoothstep(0.86,0.93,abs(q.y)));
  float cl=smoothstep(0.55,0.75,fbm(q*4.+vec3(uTime*0.02,0,0))); col=mix(col,vec3(0.92),cl*0.7);
  return col; }
float lights(vec3 n){ vec3 q=n; q.xz=rot(uRot)*q.xz; float land=smoothstep(0.52,0.56,fbm(q*2.2+3.)); return land*smoothstep(0.6,0.9,fbm(q*30.))*0.8; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  { vec3 oc=-ro; float bb=dot(oc,rd); float d=length(oc-rd*bb); if(bb>0.){ float g=smoothstep(JR+0.06,JR,d)*step(JR,d); vec3 pc=ro+rd*bb; col+=vec3(0.3,0.6,1.0)*g*0.9*clamp(dot(normalize(pc),L)+0.4,0.,1.); } }
  float tj=sph(ro,rd,vec3(0),JR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(tj>0. && (te<0.||tj<te)){ vec3 p=ro+rd*tj, n=normalize(p); vec3 alb=jtex(n);
    float dif=clamp(dot(n,L),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=alb*dif*0.9+vec3(1.0,0.75,0.4)*lights(n)*smoothstep(0.1,-0.15,dot(n,L))*0.5+vec3(0.25,0.5,1.0)*fr*0.9*clamp(dot(n,L)+0.35,0.,1.); }
  if(te>0. && (tj<0.||te<tj)){ vec3 p=ro+rd*te, n=normalize(p-uE.xyz);
    vec3 alb=vec3(0.45,0.43,0.41)*(0.7+0.5*fbm(n*6.));
    col=alb*clamp(dot(n,L),0.,1.)*0.55+vec3(0.2,0.4,1.)*pow(1.-clamp(dot(n,-rd),0.,1.),3.)*0.5; }
  col*=1.-uDim;
  col=(col*(2.51*col+0.03))/(col*(2.43*col+0.59)+0.14);
  col=pow(clamp(col,0.,1.),vec3(0.4545));
  o=vec4(col,1);
}
</script>'''
render=r'''
function render(cam,tgt,fov,S,t){
  gl.viewport(0,0,glc.width,glc.height); gl.uniform2f(u('uRes'),glc.width,glc.height);
  gl.uniform3fv(u('uCamPos'),cam); gl.uniform3fv(u('uCamTgt'),tgt); gl.uniform1f(u('uFov'),fov); gl.uniform1f(u('uTime'),t);
  gl.uniform4fv(u('uE'),S.e); gl.uniform1f(u('uRot'),S.rot); gl.uniform1f(u('uSpot'),S.spot); gl.uniform1f(u('uDim'),S.dim);
  gl.drawArrays(gl.TRIANGLES,0,3); }
'''
lines=r'''// ---------- timeline ----------
const LINES=[
 {s:0.3,d:3.95,t:"Quanto è profondo il punto più profondo dell'oceano?",k:['profondo','oceano?']},
 {s:4.55,d:6.66,t:"Si chiama Fossa delle Marianne, nell'Oceano Pacifico, ed è profonda circa undici chilometri.",k:['Marianne,','undici']},
 {s:11.5,d:6.96,t:"Se ci mettessi dentro il Monte Everest, la sua cima resterebbe ancora sott'acqua di oltre due chilometri!",k:['Everest,','due']},
 {s:18.75,d:6.04,t:"Laggiù è sempre buio, e l'acqua spinge più di mille volte più forte che in superficie.",k:['buio,','mille']},
 {s:25.1,d:10.71,t:"I primi a toccare il fondo sono stati due esploratori, su un batiscafo chiamato Trieste, nel millenovecentosessanta!",k:['esploratori,','Trieste,']},
 {s:36.46,d:5.05,t:"",k:[]}];
const T_END=42.5, ENDT=36.16;
'''
draw=r'''
function seg2(A,B,col,w,a,dash){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.strokeStyle=col; oc.lineWidth=w; oc.lineCap='round'; oc.shadowColor=col; oc.shadowBlur=12; if(dash) oc.setLineDash(dash); oc.beginPath(); oc.moveTo(A[0],A[1]); oc.lineTo(B[0],B[1]); oc.stroke(); oc.restore(); }
function bigNum(txt,sub,a,y){ if(a<=0) return; y=y||1480; oc.save(); oc.globalAlpha=a; oc.textAlign='center'; oc.textBaseline='middle'; oc.shadowColor='rgba(0,0,0,0.85)'; oc.shadowBlur=26;
  oc.fillStyle='#ffd21a'; oc.font='900 110px Inter'; oc.fillText(txt,540,y); oc.fillStyle='#fff'; oc.font='800 40px Inter'; oc.fillText(sub,540,y+100); oc.restore(); }
function swirl(cx,cy,rx,ry,a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.strokeStyle='#ffd21a'; oc.lineWidth=6; oc.shadowColor='#ffd21a'; oc.shadowBlur=14;
  for(let k=0;k<3;k++){ const s=-t*2.2+k*2.094; oc.beginPath(); oc.ellipse(cx,cy,rx,ry,0,s,s+1.3); oc.stroke(); const ex=cx+Math.cos(s)*rx, ey=cy+Math.sin(s)*ry; const tx=Math.sin(s)*rx, ty=-Math.cos(s)*ry; const an=Math.atan2(ty,tx);
    oc.fillStyle='#ffd21a'; oc.beginPath(); oc.moveTo(ex+Math.cos(an)*14,ey+Math.sin(an)*14); oc.lineTo(ex+Math.cos(an+2.5)*20,ey+Math.sin(an+2.5)*20); oc.lineTo(ex+Math.cos(an-2.5)*20,ey+Math.sin(an-2.5)*20); oc.fill(); }
  oc.restore(); }
window.draw=function(tn){ const t=tn;
  let cam=[-0.3,0.9,1.45],tgt=[-0.05,1.0,0],fov=1.5; window.DOF=[1000,2000,0.0];
  const S={e:[0,0,0,0],rot:t*0.03,spot:1.0,dim:0};
  const ov=[];
  function txt(s,x,y,f,c,al){ oc.font=f; oc.fillStyle=c; oc.textAlign=al||'center'; oc.fillText(s,x,y); }
  function arrowL(x0,y0,x1,y1,c,w){ oc.strokeStyle=c; oc.fillStyle=c; oc.lineWidth=w; oc.beginPath(); oc.moveTo(x0,y0); oc.lineTo(x1,y1); oc.stroke(); const an=Math.atan2(y1-y0,x1-x0); oc.beginPath(); oc.moveTo(x1+Math.cos(an)*w*2.2,y1+Math.sin(an)*w*2.2); oc.lineTo(x1+Math.cos(an+2.4)*w*2.2,y1+Math.sin(an+2.4)*w*2.2); oc.lineTo(x1+Math.cos(an-2.4)*w*2.2,y1+Math.sin(an-2.4)*w*2.2); oc.fill(); }
  const Y0=640, KM=84; // surface y, px per km
  function section(a,t,mode){ if(a<=0) return; oc.save(); oc.globalAlpha=a;
    oc.save(); oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.clip();
    oc.fillStyle='#9fd0ff'; oc.fillRect(60,560,960,Y0-560);
    const g=oc.createLinearGradient(0,Y0,0,Y0+11.5*KM); g.addColorStop(0,'#1f7fd0'); g.addColorStop(0.12,'#0d4a8f'); g.addColorStop(0.35,'#06224a'); g.addColorStop(1,'#01060f'); oc.fillStyle=g; oc.fillRect(60,Y0,960,1620-Y0);
    // sea floor with trench
    const yb=Y0+4*KM, yt=Y0+11*KM; oc.fillStyle='#3b2f28'; oc.beginPath(); oc.moveTo(60,1620); oc.lineTo(60,yb); oc.lineTo(380,yb); oc.lineTo(530,yt); oc.lineTo(670,yt); oc.lineTo(820,yb); oc.lineTo(1020,yb); oc.lineTo(1020,1620); oc.closePath(); oc.fill();
    // depth scale
    oc.strokeStyle='rgba(255,255,255,0.5)'; oc.lineWidth=3; oc.beginPath(); oc.moveTo(150,Y0); oc.lineTo(150,yt); oc.stroke(); oc.font='700 26px Inter'; oc.fillStyle='#cfe0ff'; oc.textAlign='right'; for(let k=0;k<=11;k+=1){ if(k%2&&k!==11) continue; oc.fillText(k+' km',140,Y0+k*KM+9); oc.fillRect(146,Y0+k*KM-1,10,3); }
    if(mode===0){ const k=cl((t-6.0)/3.0); const y=Y0+11*KM*k; oc.strokeStyle='#ffd21a'; oc.setLineDash([12,10]); oc.lineWidth=4; oc.beginPath(); oc.moveTo(600,Y0); oc.lineTo(600,y); oc.stroke(); oc.setLineDash([]); oc.fillStyle='#ffd21a'; oc.beginPath(); oc.arc(600,y,10,0,6.283); oc.fill();
      txt((11*k).toFixed(1).replace('.',',')+' km',820,Math.min(y,yt-60)+12,'900 50px Inter','#ffd21a'); txt('Fossa delle Marianne',800,Y0+3.2*KM,'800 36px Inter','#fff'); }
    if(mode===1){ const k=eo((t-12.2)/1.0); const hgt=8.85*KM*k; oc.fillStyle='#8b7c6c'; oc.beginPath(); oc.moveTo(470,yt); oc.lineTo(600,yt-hgt); oc.lineTo(730,yt); oc.closePath(); oc.fill(); oc.fillStyle='#f2f4f8'; oc.beginPath(); oc.moveTo(600,yt-hgt); oc.lineTo(600-26*k,yt-hgt+60*k); oc.lineTo(600+26*k,yt-hgt+60*k); oc.closePath(); oc.fill();
      txt('🏔 Everest 8,8 km',820,yt-hgt+90,'800 34px Inter','#fff');
      if(t>14.2){ const top=yt-8.85*KM; oc.globalAlpha=a*eo((t-14.2)/0.4); oc.strokeStyle='#ffd21a'; oc.lineWidth=5; oc.beginPath(); oc.moveTo(640,Y0); oc.lineTo(660,Y0); oc.lineTo(660,top); oc.lineTo(640,top); oc.stroke(); txt('+2 km d\'acqua!',850,(Y0+top)/2+14,'900 42px Inter','#ffd21a'); } }
    oc.restore(); oc.restore(); }
  function deep(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='#01060f'; oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.fill();
    for(let i=0;i<10;i++){ const an=i/10*6.283; const ph=((t-19)*0.8+i*0.1)%1; const R0=420-ph*150; arrowL(540+Math.cos(an)*R0,1080+Math.sin(an)*R0,540+Math.cos(an)*(R0-70),1080+Math.sin(an)*(R0-70),'rgba(120,170,255,'+(0.3+0.5*ph)+')',7); }
    const fx=540+Math.sin(t*0.8)*40, fy=1080; const lg=oc.createRadialGradient(fx+70,fy-60,0,fx+70,fy-60,90); lg.addColorStop(0,'rgba(180,255,240,0.9)'); lg.addColorStop(1,'rgba(180,255,240,0)'); oc.fillStyle=lg; oc.beginPath(); oc.arc(fx+70,fy-60,90,0,6.283); oc.fill();
    oc.fillStyle='#2a2a38'; oc.beginPath(); oc.ellipse(fx,fy,80,50,0,0,6.283); oc.fill(); oc.beginPath(); oc.moveTo(fx-70,fy); oc.lineTo(fx-130,fy-40); oc.lineTo(fx-130,fy+40); oc.closePath(); oc.fill(); oc.strokeStyle='#2a2a38'; oc.lineWidth=5; oc.beginPath(); oc.moveTo(fx+30,fy-40); oc.quadraticCurveTo(fx+60,fy-100,fx+70,fy-60); oc.stroke(); oc.fillStyle='#e8fff8'; oc.beginPath(); oc.arc(fx+70,fy-60,9,0,6.283); oc.fill(); oc.fillStyle='#fff'; oc.beginPath(); oc.arc(fx+40,fy-10,8,0,6.283); oc.fill();
    txt('BUIO TOTALE',540,700,'900 54px Inter','#cfe0ff'); if(t>21.2){ oc.globalAlpha=a*eo((t-21.2)/0.4); txt('pressione × 1.000',540,1530,'900 60px Inter','#ffd21a'); }
    oc.restore(); }
  function trieste(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#0b3a73'); g.addColorStop(1,'#01060f'); oc.fillStyle=g; oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.fill();
    const y=760+cl((t-25.3)/8)*520; oc.save(); oc.translate(540,y); oc.fillStyle='#d8dde3'; oc.beginPath(); oc.roundRect(-220,-60,440,110,55); oc.fill(); oc.fillStyle='#b23a2a'; oc.fillRect(-30,-100,60,44); oc.fillStyle='#9aa3ad'; oc.beginPath(); oc.arc(0,100,52,0,6.283); oc.fill(); oc.fillStyle='#ffe9a0'; oc.beginPath(); oc.arc(18,96,12,0,6.283); oc.fill(); txt('TRIESTE',0,10,'900 40px Inter','#223'); oc.restore();
    for(let i=0;i<14;i++){ const ph=((t*0.5+i*0.07)%1); oc.fillStyle='rgba(200,230,255,0.5)'; oc.beginPath(); oc.arc(380+((i*67)%300),y-60-ph*300,4+i%3,0,6.283); oc.fill(); }
    oc.fillStyle='#3b2f28'; oc.fillRect(60,1520,960,100);
    if(t>31.5){ oc.globalAlpha=a*eo((t-31.5)/0.4); txt('1960',540,700,'900 100px Inter','#ffd21a'); txt('Jacques Piccard e Don Walsh',540,1590,'800 32px Inter','#fff'); }
    oc.restore(); }
  if(t<4.55){ const z=sm(t/4.55); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<11.5){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ section(eo((t-4.65)/0.4),t,0); }); }
  else if(t<18.75){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ section(1-cl((t-18.45)/0.3),t,1); }); }
  else if(t<25.1){ S.dim=0.3; ov.push(()=>{ deep(eo((t-18.85)/0.4)*(1-cl((t-24.8)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-35.8)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ trieste(eo((t-25.2)/0.4)*(1-cl((t-35.8)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  OCEANO'").replace("'Perché la Luna'","'Il punto più'").replace("const s2='cambia forma?';","const s2='profondo del mare';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<4.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.0)/0.3));")
assert "OCEANO" in tail2 and "tn<4.3" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('fossa.html','w').write(out)
j=open('luna.js').read().replace('luna.html','fossa.html').replace('lu_${t}','fo_${t}').replace('T=39.0','T=42.5')
assert 'T=42.5' in j
open('fossa.js','w').write(j)
