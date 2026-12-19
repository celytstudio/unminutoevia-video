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
 {s:0.3,d:2.72,t:"Come fanno i pesci a respirare sott'acqua?",k:['respirare','acqua?']},
 {s:3.3,d:6.15,t:"Anche loro hanno bisogno di ossigeno, e lo prendono dall'acqua, dove ce n'è un po' sciolto dentro.",k:['ossigeno,','sciolto']},
 {s:9.75,d:7.33,t:"L'acqua entra dalla bocca e passa sulle branchie, piene di vasi sanguigni sottilissimi.",k:['bocca','branchie,','sottilissimi.']},
 {s:17.4,d:4.97,t:"Lì il sangue cattura l'ossigeno, e l'acqua esce dai lati della testa.",k:['sangue','ossigeno,','lati']},
 {s:22.7,d:7.19,t:"E il pesce polmone? Respira anche l'aria, e può resistere per mesi nascosto nel fango secco!",k:['polmone?','aria,','fango']},
 {s:30.54,d:5.05,t:"",k:[]}];
const T_END=36.6, ENDT=30.24;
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
  function arrowL(x0,y0,x1,y1,c,w){ oc.strokeStyle=c; oc.fillStyle=c; oc.lineWidth=w; oc.beginPath(); oc.moveTo(x0,y0); oc.lineTo(x1,y1); oc.stroke(); const an=Math.atan2(y1-y0,x1-x0); oc.beginPath(); oc.moveTo(x1+Math.cos(an)*w*2.2,y1+Math.sin(an)*w*2.2); oc.lineTo(x1+Math.cos(an+2.4)*w*2.2,y1+Math.sin(an+2.4)*w*2.2); oc.lineTo(x1+Math.cos(an-2.4)*w*2.2,y1+Math.sin(an-2.4)*w*2.2); oc.fill(); }
  function water(){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#1a7fbf'); g.addColorStop(1,'#08304f'); oc.fillStyle=g; clip(); oc.fill(); }
  function fish(x,y,s,flip,col){ oc.save(); oc.translate(x,y); oc.scale(s*(flip?-1:1),s); oc.fillStyle=col; oc.beginPath(); oc.ellipse(0,0,200,110,0,0,6.283); oc.fill(); oc.beginPath(); oc.moveTo(170,0); oc.lineTo(300,-100); oc.lineTo(300,100); oc.closePath(); oc.fill(); oc.beginPath(); oc.moveTo(-20,-100); oc.lineTo(60,-170); oc.lineTo(90,-95); oc.fill();
    oc.fillStyle='#fff'; oc.beginPath(); oc.arc(-120,-30,24,0,6.283); oc.fill(); oc.fillStyle='#111'; oc.beginPath(); oc.arc(-126,-30,12,0,6.283); oc.fill(); oc.strokeStyle='rgba(0,0,0,0.35)'; oc.lineWidth=8; oc.beginPath(); oc.arc(-40,0,90,-1.1,1.1); oc.stroke(); oc.restore(); }
  function p1(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; water(); oc.save(); clip(); oc.clip();
    for(let i=0;i<34;i++){ const x=100+hr(i)*880, y=1600-((t*40+hr(i+5)*1000)%1040); oc.fillStyle='rgba(255,255,255,0.85)'; oc.beginPath(); oc.arc(x,y,9,0,6.283); oc.fill(); if(i%3===0){ oc.fillStyle='#bfe8ff'; oc.font='700 22px Inter'; oc.textAlign='center'; oc.fillText('O₂',x,y-16); } }
    fish(540+Math.sin(t*0.8)*80,1100,0.9,false,'#ff8a3a'); oc.restore();
    txt('ossigeno sciolto nell\'acqua',540,680,'900 44px Inter','#fff'); oc.restore(); }
  function p2(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; water(); oc.save(); clip(); oc.clip();
    fish(560,1080,1.4,false,'#ff8a3a');
    oc.fillStyle='rgba(220,40,60,0.9)'; for(let i=0;i<7;i++){ oc.fillRect(470+i*12,1000,6,160); }
    for(let i=0;i<5;i++){ const ph=((t*0.8+i*0.2)%1); arrowL(130+ph*200,1040+i*14-ph*0,180+ph*200,1040+i*14,'rgba(200,240,255,'+(1-ph)+')',6); }
    oc.restore(); txt('acqua → bocca → branchie',540,690,'900 42px Inter','#fff'); if(t>12.6){ oc.globalAlpha=a*eo((t-12.6)/0.4); txt('BRANCHIE',500,1330,'900 48px Inter','#ff6b7a'); txt('vasi sanguigni sottilissimi',540,1400,'800 34px Inter','#fff'); } oc.restore(); }
  function p3(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; water(); oc.save(); clip(); oc.clip();
    for(let i=0;i<6;i++){ const x=230+i*125; oc.fillStyle='#e94a5a'; oc.beginPath(); oc.roundRect(x-30,760,60,620,30); oc.fill(); oc.strokeStyle='#8a1020'; oc.lineWidth=4; for(let j=0;j<10;j++){ oc.beginPath(); oc.moveTo(x-30,790+j*60); oc.lineTo(x+30,810+j*60); oc.stroke(); } }
    for(let i=0;i<18;i++){ const ph=((t*0.5+hr(i))%1); const x=170+hr(i+3)*740, y=800+hr(i+7)*540; const tx=230+Math.round((x-230)/125)*125; const xx=x+(tx-x)*ph; oc.globalAlpha=a*(1-ph*0.8); oc.fillStyle='#fff'; oc.beginPath(); oc.arc(xx,y,10,0,6.283); oc.fill(); } oc.globalAlpha=a;
    for(let i=0;i<3;i++){ const ph=((t*0.7+i*0.33)%1); arrowL(900+ph*60,900+i*160,960+ph*60,900+i*160,'rgba(200,240,255,'+(1-ph)+')',8); }
    oc.restore(); txt('il sangue cattura l\'O₂',540,690,'900 46px Inter','#fff'); txt('l\'acqua esce dai lati →',540,1540,'800 38px Inter','#cfe8ff'); oc.restore(); }
  function p4(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#f2c57c'); g.addColorStop(1,'#d9a35b'); oc.fillStyle=g; clip(); oc.fill(); oc.save(); clip(); oc.clip();
    oc.fillStyle='#8a5a32'; oc.fillRect(60,1050,960,570); oc.strokeStyle='#5a3a1e'; oc.lineWidth=5; for(let i=0;i<14;i++){ oc.beginPath(); oc.moveTo(100+hr(i)*880,1050); oc.lineTo(100+hr(i)*880+(hr(i+3)-0.5)*120,1050+80+hr(i+5)*120); oc.stroke(); }
    oc.fillStyle='#6b4528'; oc.beginPath(); oc.ellipse(540,1330,300,130,0,0,6.283); oc.fill();
    oc.save(); oc.translate(540,1330); oc.fillStyle='#7d8a5a'; oc.beginPath(); oc.ellipse(0,0,220,60,0,0,6.283); oc.fill(); oc.beginPath(); oc.moveTo(200,0); oc.quadraticCurveTo(260,-60,250,40); oc.fill(); oc.fillStyle='#111'; oc.beginPath(); oc.arc(-160,-14,8,0,6.283); oc.fill(); oc.restore();
    const br=0.5+0.5*Math.sin(t*1.5); oc.fillStyle='rgba(255,255,255,'+(0.4+0.4*br)+')'; for(let i=0;i<3;i++){ oc.beginPath(); oc.arc(380-i*30,1260-i*50-br*20,10+i*4,0,6.283); oc.fill(); }
    oc.restore(); txt('PESCE POLMONE',540,690,'900 56px Inter','#5a2a00'); txt('respira anche l\'aria 🫁',540,760,'800 38px Inter','#fff'); if(t>26.5){ oc.globalAlpha=a*eo((t-26.5)/0.4); txt('mesi nel fango secco!',540,1560,'900 46px Inter','#ffe9b0'); } oc.restore(); }
  if(t<3.3){ const z=sm(t/3.3); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<9.75){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p1(eo((t-3.4)/0.4)*(1-cl((t-9.45)/0.3)),t); }); }
  else if(t<17.4){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p2(eo((t-9.8)/0.3)*(1-cl((t-17.1)/0.3)),t); }); }
  else if(t<22.7){ S.dim=0.3; ov.push(()=>{ p3(eo((t-17.45)/0.3)*(1-cl((t-22.4)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-29.9)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ p4(eo((t-22.8)/0.4)*(1-cl((t-29.9)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  PESCI'").replace("'Perché la Luna'","'Come respirano'").replace("const s2='cambia forma?';","const s2='i pesci?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.1){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.8)/0.3));")
assert "PESCI" in tail2 and "tn<3.1" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('pesci.html','w').write(out)
j=open('luna.js').read().replace('luna.html','pesci.html').replace('lu_${t}','px_${t}').replace('T=39.0','T=36.6')
assert 'T=36.6' in j
open('pesci.js','w').write(j)
