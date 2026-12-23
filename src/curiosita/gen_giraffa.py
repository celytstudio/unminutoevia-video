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
 {s:0.3,d:4.66,t:"Lo sapevi che il collo della giraffa ha solo sette vertebre?",k:['giraffa','sette','vertebre?']},
 {s:5.26,d:6.22,t:"Proprio come il nostro! Ma ognuna è lunga più di venticinque centimetri.",k:['nostro!','venticinque','centimetri.']},
 {s:11.78,d:6.56,t:"Per spingere il sangue fin lassù, alla testa, ha un cuore enorme: pesa circa undici chili!",k:['cuore','undici','chili!']},
 {s:18.64,d:5.48,t:"La sua lingua è lunga quasi mezzo metro, e la usa per strappare le foglie tra le spine.",k:['lingua','mezzo','metro,']},
 {s:24.42,d:7.42,t:"E in natura dorme pochissimo, a volte meno di un'ora al giorno, con pisolini di pochi minuti!",k:['pochissimo,',"un'ora",'pisolini']},
 {s:32.49,d:5.05,t:"",k:[]}];
const T_END=38.6, ENDT=32.19;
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
  function clip(){ oc.beginPath(); oc.roundRect(60,560,960,1060,28); }
  function hr(i){ const r=Math.sin(i*12.9898)*43758.5453; return r-Math.floor(r); }
  function sky(top,bot,ground){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,top); g.addColorStop(1,bot); oc.fillStyle=g; clip(); oc.fill(); if(ground){ oc.save(); clip(); oc.clip(); oc.fillStyle=ground; oc.fillRect(60,1470,960,150); oc.restore(); } }
  function heart(x,y,s,c){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.fillStyle=c; oc.beginPath(); oc.moveTo(0,12); oc.bezierCurveTo(-30,-10,-14,-34,0,-18); oc.bezierCurveTo(14,-34,30,-10,0,12); oc.fill(); oc.restore(); }
  const GC='#e8b04a', SP='#8a4f1c';
  // giraffe: origin at ground under body; hl = number of highlighted vertebrae (0..7)
  function giraffe(x,y,s,t,hl,sleepy){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.lineCap='round'; oc.lineJoin='round';
    oc.fillStyle='#c98f34'; [[-115,0],[-75,0],[75,0],[115,0]].forEach((l,i)=>{ oc.beginPath(); oc.roundRect(l[0]-13,-270,26,270,10); oc.fill(); oc.fillStyle=i<1?'#c98f34':'#c98f34'; });
    oc.fillStyle='#3a2410'; [[-115,0],[-75,0],[75,0],[115,0]].forEach(l=>{ oc.fillRect(l[0]-14,-18,28,18); });
    oc.strokeStyle=GC; oc.lineWidth=10; oc.beginPath(); oc.moveTo(-160,-330); oc.quadraticCurveTo(-200,-250+Math.sin(t*3)*10,-190,-180); oc.stroke();
    oc.fillStyle=GC; oc.beginPath(); oc.ellipse(0,-320,175,85,0,0,6.283); oc.fill();
    oc.save(); oc.beginPath(); oc.ellipse(0,-320,175,85,0,0,6.283); oc.clip(); oc.fillStyle=SP; for(let i=0;i<22;i++){ oc.beginPath(); oc.ellipse(-170+hr(i)*340,-400+hr(i+9)*160,16+hr(i+4)*12,13+hr(i+6)*9,hr(i+2)*3,0,6.283); oc.fill(); } oc.restore();
    const sway=Math.sin(t*1.3)*0.04; const A=[115,-360], B=[sleepy?330:215+Math.sin(sway)*120,sleepy?-420:-840];
    for(let i=0;i<7;i++){ const u0=i/7,u1=(i+1)/7; const p0=[A[0]+(B[0]-A[0])*u0,A[1]+(B[1]-A[1])*u0], p1=[A[0]+(B[0]-A[0])*u1,A[1]+(B[1]-A[1])*u1];
      const w0=72-u0*30, w1=72-u1*30; const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), nx=-dy/L, ny=dx/L;
      oc.fillStyle=(i<hl)?'#ffd21a':GC; oc.beginPath(); oc.moveTo(p0[0]+nx*w0/2,p0[1]+ny*w0/2); oc.lineTo(p1[0]+nx*w1/2,p1[1]+ny*w1/2); oc.lineTo(p1[0]-nx*w1/2,p1[1]-ny*w1/2); oc.lineTo(p0[0]-nx*w0/2,p0[1]-ny*w0/2); oc.closePath(); oc.fill();
      if(hl>0){ oc.strokeStyle='rgba(60,30,5,0.8)'; oc.lineWidth=4; oc.stroke(); } else { oc.fillStyle=SP; oc.beginPath(); oc.arc((p0[0]+p1[0])/2+nx*8,(p0[1]+p1[1])/2+ny*8,9,0,6.283); oc.fill(); } }
    oc.save(); oc.translate(B[0],B[1]); oc.rotate(sleepy?0.9:0.35);
    oc.strokeStyle='#5a3510'; oc.lineWidth=8; oc.beginPath(); oc.moveTo(-10,-20); oc.lineTo(-18,-55); oc.moveTo(12,-22); oc.lineTo(10,-58); oc.stroke(); oc.fillStyle='#3a2410'; oc.beginPath(); oc.arc(-18,-58,9,0,6.283); oc.arc(10,-61,9,0,6.283); oc.fill();
    oc.fillStyle=GC; oc.beginPath(); oc.ellipse(-30,-18,22,10,-0.6,0,6.283); oc.fill();
    oc.fillStyle=GC; oc.beginPath(); oc.ellipse(30,0,62,30,0,0,6.283); oc.fill(); oc.fillStyle='#d79a3e'; oc.beginPath(); oc.ellipse(78,6,22,20,0,0,6.283); oc.fill();
    if(sleepy){ oc.strokeStyle='#222'; oc.lineWidth=4; oc.beginPath(); oc.arc(20,-8,9,0.2,2.9); oc.stroke(); } else { oc.fillStyle='#111'; oc.beginPath(); oc.arc(20,-8,8,0,6.283); oc.fill(); oc.fillStyle='#fff'; oc.beginPath(); oc.arc(23,-11,3,0,6.283); oc.fill(); }
    oc.restore(); oc.restore(); return [x+B[0]*s,y+B[1]*s]; }
  function human(x,y,s,hl){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.fillStyle='#9ec5ff'; oc.beginPath(); oc.roundRect(-40,-210,80,130,20); oc.fill(); oc.fillRect(-35,-90,28,90); oc.fillRect(7,-90,28,90);
    for(let i=0;i<7;i++){ oc.fillStyle=i<hl?'#ffd21a':'#f2c9a0'; oc.fillRect(-10,-214-(i+1)*6,20,5); } oc.fillStyle='#f2c9a0'; oc.beginPath(); oc.arc(0,-290,36,0,6.283); oc.fill(); oc.restore(); }
  function p1(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; sky('#7cc4f0','#f3d9a0','#c8a050'); oc.save(); clip(); oc.clip();
    const hl=Math.min(7,Math.max(0,Math.floor((t-5.6)/0.35)));
    giraffe(400,1490,0.8,t,hl,false); human(860,1500,0.85,hl); oc.restore();
    txt('7 vertebre',540,680,'900 60px Inter','#fff'); txt('anche noi: 7!',860,1180,'800 34px Inter','#1b2a44');
    if(t>8.6){ const k=eo((t-8.6)/0.4); oc.globalAlpha=a*k; oc.fillStyle='rgba(8,10,18,0.82)'; oc.beginPath(); oc.roundRect(200,1530,680,72,20); oc.fill(); txt('ognuna > 25 cm',540,1580,'900 44px Inter','#ffd21a'); } oc.restore(); }
  function p2(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.92)'; clip(); oc.fill(); oc.save(); clip(); oc.clip();
    oc.globalAlpha=a*0.35; giraffe(430,1560,0.95,t,0,false); oc.globalAlpha=a;
    const pu=1+0.14*Math.max(0,Math.sin(t*6.5)); heart(560,1250,3.4*pu,'#ff3b5c');
    const k=cl((t-12.6)/2.2); const P0=[560,1210], P1=[680,800];
    oc.strokeStyle='#ff6b81'; oc.lineWidth=10; oc.setLineDash([24,18]); oc.lineDashOffset=-t*90; oc.shadowColor='#ff3b5c'; oc.shadowBlur=14; oc.beginPath(); oc.moveTo(P0[0],P0[1]); oc.lineTo(P0[0]+(P1[0]-P0[0])*k,P0[1]+(P1[1]-P0[1])*k); oc.stroke(); oc.setLineDash([]); oc.shadowBlur=0; oc.restore();
    txt('sangue fin lassù ⬆',540,690,'900 52px Inter','#ffb3c0');
    if(t>14.8) bigNum('≈ 11 kg','il peso del suo cuore',a*eo((t-14.8)/0.4),1420); oc.restore(); }
  function p3(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; sky('#8fd0f5','#d7eec0'); oc.save(); clip(); oc.clip();
    oc.strokeStyle='#6b4a2a'; oc.lineWidth=18; oc.beginPath(); oc.moveTo(1040,760); oc.lineTo(700,820); oc.stroke();
    for(let i=0;i<9;i++){ const x=1000-i*36, y=767+i*6.5; oc.fillStyle='#4f9a3a'; oc.beginPath(); oc.ellipse(x,y+((i%2)?-24:24),26,13,(i%2)?-0.5:0.5,0,6.283); oc.fill(); oc.strokeStyle='#eee'; oc.lineWidth=3; oc.beginPath(); oc.moveTo(x,y); oc.lineTo(x+8,y+((i%2)?28:-28)); oc.stroke(); }
    oc.save(); oc.translate(360,1060); oc.scale(3.0,3.0); oc.rotate(-0.25);
    oc.fillStyle=GC; oc.fillRect(-60,10,60,200); oc.strokeStyle='#5a3510'; oc.lineWidth=7; oc.beginPath(); oc.moveTo(-10,-20); oc.lineTo(-18,-55); oc.moveTo(12,-22); oc.lineTo(10,-58); oc.stroke(); oc.fillStyle='#3a2410'; oc.beginPath(); oc.arc(-18,-58,9,0,6.283); oc.arc(10,-61,9,0,6.283); oc.fill();
    oc.fillStyle=GC; oc.beginPath(); oc.ellipse(30,0,62,30,0,0,6.283); oc.fill(); oc.fillStyle='#d79a3e'; oc.beginPath(); oc.ellipse(78,6,22,20,0,0,6.283); oc.fill(); oc.fillStyle='#111'; oc.beginPath(); oc.arc(20,-8,7,0,6.283); oc.fill(); oc.restore();
    const k=eo((t-19.2)/1.6); const M=[600,990], E=[760,820]; const T2=[M[0]+(E[0]-M[0])*k, M[1]+(E[1]-M[1])*k];
    oc.strokeStyle='#3b2a5a'; oc.lineWidth=26; oc.lineCap='round'; oc.beginPath(); oc.moveTo(M[0],M[1]); oc.quadraticCurveTo((M[0]+T2[0])/2+30,(M[1]+T2[1])/2+30,T2[0],T2[1]); oc.stroke(); oc.restore();
    txt('lingua ≈ 50 cm',540,690,'900 58px Inter','#1b2a44');
    if(t>20.8){ oc.globalAlpha=a*eo((t-20.8)/0.4); oc.fillStyle='rgba(8,10,18,0.8)'; oc.beginPath(); oc.roundRect(190,1440,700,130,22); oc.fill(); txt('strappa le foglie',540,1495,'900 42px Inter','#fff'); txt('anche tra le spine 🌿',540,1548,'800 34px Inter','#bfe8a8'); } oc.restore(); }
  function p4(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; sky('#0b1535','#26305a','#1b2238'); oc.save(); clip(); oc.clip();
    for(let i=0;i<40;i++){ const tw=0.5+0.5*Math.sin(t*3+i); oc.fillStyle='rgba(255,255,255,'+(0.3+0.7*tw)+')'; oc.beginPath(); oc.arc(80+hr(i)*920,580+hr(i+30)*500,2+hr(i+5)*2,0,6.283); oc.fill(); }
    oc.fillStyle='#fff3c0'; oc.beginPath(); oc.arc(860,720,60,0,6.283); oc.fill(); oc.fillStyle='#0f1a3f'; oc.beginPath(); oc.arc(885,705,55,0,6.283); oc.fill();
    const H=giraffe(400,1500,0.85,t,0,true); oc.restore();
    for(let i=0;i<3;i++){ const ph=((t*0.7+i/3)%1); oc.globalAlpha=a*(1-ph); txt('z',H[0]+40+ph*90+i*10,H[1]-40-ph*150,'900 '+(34+i*14)+'px Inter','#cfe0ff'); } oc.globalAlpha=a;
    txt('dorme pochissimo',540,690,'900 56px Inter','#cfe0ff');
    if(t>27.0) bigNum('< 1 ora','al giorno, a pisolini',a*eo((t-27.0)/0.4),1000); oc.restore(); }
  if(t<5.26){ const z=sm(t/5.26); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<11.78){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p1(eo((t-5.36)/0.4)*(1-cl((t-11.48)/0.3)),t); }); }
  else if(t<18.64){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p2(eo((t-11.83)/0.3)*(1-cl((t-18.34)/0.3)),t); }); }
  else if(t<24.42){ S.dim=0.3; ov.push(()=>{ p3(eo((t-18.69)/0.3)*(1-cl((t-24.12)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-31.84)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ p4(eo((t-24.5)/0.4)*(1-cl((t-31.84)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  GIRAFFA'").replace("'Perché la Luna'","'Il collo'").replace("const s2='cambia forma?';","const s2='della giraffa';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<4.9){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.6)/0.3));")
assert "GIRAFFA" in tail2 and "tn<4.9" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('giraffa.html','w').write(out)
j=open('luna.js').read().replace('luna.html','giraffa.html').replace('lu_${t}','gi_${t}').replace('T=39.0','T=38.6')
assert 'T=38.6' in j
open('giraffa.js','w').write(j)
