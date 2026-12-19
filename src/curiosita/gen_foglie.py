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
 {s:0.3,d:2.95,t:"Perché in autunno le foglie cambiano colore?",k:['autunno','colore?']},
 {s:3.55,d:7.48,t:"Le foglie sono verdi grazie alla clorofilla, che usa la luce del Sole per produrre il cibo della pianta.",k:['verdi','clorofilla,','cibo']},
 {s:11.3,d:6.13,t:"Quando le giornate si accorciano, l'albero smette di produrla, e il verde sparisce.",k:['accorciano,','verde']},
 {s:17.75,d:4.71,t:"Così vengono fuori il giallo e l'arancione, che c'erano già, nascosti sotto il verde!",k:['giallo','arancione,','già,']},
 {s:22.75,d:6.26,t:"E il rosso? Alcuni alberi lo producono proprio in autunno, prima di lasciar cadere le foglie.",k:['rosso?','autunno,','cadere']},
 {s:29.66,d:5.05,t:"",k:[]}];
const T_END=35.7, ENDT=29.36;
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
  function mix(a,b,k){ return a.map((v,i)=>Math.round(v+(b[i]-v)*k)); }
  function rgb(c){ return 'rgb('+c[0]+','+c[1]+','+c[2]+')'; }
  function leaf(x,y,s,rot,col){ oc.save(); oc.translate(x,y); oc.rotate(rot); oc.scale(s,s); oc.fillStyle=col; oc.beginPath(); oc.moveTo(0,-200); oc.bezierCurveTo(140,-140,150,80,0,200); oc.bezierCurveTo(-150,80,-140,-140,0,-200); oc.fill();
    oc.strokeStyle='rgba(255,255,255,0.35)'; oc.lineWidth=6; oc.beginPath(); oc.moveTo(0,-190); oc.lineTo(0,260); oc.stroke(); oc.lineWidth=4; for(let i=0;i<4;i++){ const yy=-120+i*70; oc.beginPath(); oc.moveTo(0,yy+30); oc.lineTo(80-i*8,yy-20); oc.moveTo(0,yy+30); oc.lineTo(-80+i*8,yy-20); oc.stroke(); } oc.restore(); }
  function bg(){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#1c3550'); g.addColorStop(1,'#0e1a2b'); oc.fillStyle=g; clip(); oc.fill(); }
  const G=[46,160,67], Y=[245,200,40], O=[240,130,30], R=[200,40,40];
  function p1(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bg();
    const sg=oc.createRadialGradient(220,720,0,220,720,110); sg.addColorStop(0,'#fff6c8'); sg.addColorStop(0.5,'#ffc23a'); sg.addColorStop(1,'rgba(255,160,40,0)'); oc.fillStyle=sg; oc.beginPath(); oc.arc(220,720,110,0,6.283); oc.fill();
    for(let i=0;i<4;i++){ const ph=((t*0.9+i*0.25)%1); const x0=280+ph*260, y0=780+ph*190; oc.strokeStyle='rgba(255,230,120,'+(1-ph)+')'; oc.lineWidth=7; oc.beginPath(); oc.moveTo(x0,y0); oc.lineTo(x0+50,y0+36); oc.stroke(); }
    leaf(640,1060,1.1,0.35,rgb(G)); txt('CLOROFILLA',640,1420,'900 48px Inter','#7be08f');
    if(t>8.3){ oc.globalAlpha=a*eo((t-8.3)/0.4); txt('☀ luce  →  🍬 cibo per la pianta',540,1530,'800 38px Inter','#fff'); }
    oc.restore(); }
  function p2(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bg(); const k=cl((t-12.0)/4.5);
    const h=15-5*k; oc.fillStyle='rgba(255,255,255,0.12)'; oc.beginPath(); oc.roundRect(140,660,800,60,30); oc.fill(); oc.fillStyle='#ffd21a'; oc.beginPath(); oc.roundRect(140,660,800*h/24,60,30); oc.fill();
    txt('☀ luce del giorno: '+h.toFixed(0)+' ore',540,780,'800 38px Inter','#fff');
    leaf(540,1150,1.1,0.2,rgb(mix(G,[150,170,60],k))); oc.globalAlpha=a*(0.6+0.4*k); txt('il verde sparisce...',540,1530,'900 44px Inter','#cfe8ff'); oc.restore(); }
  function p3(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bg(); const k=cl((t-18.0)/3.0);
    leaf(380,1080,0.85,-0.2,rgb(Y)); leaf(700,1080,0.85,0.25,rgb(O)); oc.globalAlpha=a*(1-k); leaf(380,1080,0.85,-0.2,rgb(G)); leaf(700,1080,0.85,0.25,rgb(G)); oc.globalAlpha=a;
    txt('nascosti sotto il verde',540,700,'800 40px Inter','#fff'); if(k>0.6){ txt('GIALLO',380,1440,'900 44px Inter',rgb(Y)); txt('ARANCIONE',700,1440,'900 44px Inter',rgb(O)); } oc.restore(); }
  function p4(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#3a6a9a'); g.addColorStop(1,'#a7c7e0'); oc.fillStyle=g; clip(); oc.fill(); oc.save(); clip(); oc.clip();
    oc.fillStyle='#5a7d3a'; oc.fillRect(60,1450,960,170); oc.fillStyle='#5b3a22'; oc.fillRect(510,1050,60,400); oc.beginPath(); oc.moveTo(540,1150); oc.lineTo(420,1000); oc.lineTo(440,990); oc.lineTo(545,1110); oc.fill(); oc.beginPath(); oc.moveTo(540,1120); oc.lineTo(670,980); oc.lineTo(690,995); oc.lineTo(550,1150); oc.fill();
    const cols=[R,O,Y,[220,70,40]]; for(let i=0;i<70;i++){ const an=hr(i)*6.283, r=Math.sqrt(hr(i+9))*260; oc.fillStyle=rgb(cols[i%4]); oc.beginPath(); oc.arc(540+Math.cos(an)*r*1.15,920+Math.sin(an)*r*0.75,30,0,6.283); oc.fill(); }
    for(let i=0;i<10;i++){ const ph=((t-22.8)*0.18+hr(i+30))%1; const x=300+hr(i)*480+Math.sin(ph*12+i)*40, y=980+ph*480; leaf(x,y,0.12,ph*8+i,rgb(cols[i%4])); }
    oc.restore(); txt('il ROSSO arriva in autunno 🍁',540,690,'900 44px Inter','#fff'); oc.restore(); }
  if(t<3.55){ const z=sm(t/3.55); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<11.3){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p1(eo((t-3.65)/0.4)*(1-cl((t-11.0)/0.3)),t); }); }
  else if(t<17.75){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p2(eo((t-11.35)/0.3)*(1-cl((t-17.45)/0.3)),t); }); }
  else if(t<22.75){ S.dim=0.3; ov.push(()=>{ p3(eo((t-17.8)/0.3)*(1-cl((t-22.45)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-29.0)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ p4(eo((t-22.85)/0.4)*(1-cl((t-29.0)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  AUTUNNO'").replace("'Perché la Luna'","'Perché le foglie'").replace("const s2='cambia forma?';","const s2='cambiano colore?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.4){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.1)/0.3));")
assert "AUTUNNO" in tail2 and "tn<3.4" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('foglie.html','w').write(out)
j=open('luna.js').read().replace('luna.html','foglie.html').replace('lu_${t}','fg_${t}').replace('T=39.0','T=35.7')
assert 'T=35.7' in j
open('foglie.js','w').write(j)
