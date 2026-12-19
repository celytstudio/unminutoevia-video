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
 {s:0.3,d:3.2,t:"Lo sapevi che il polpo ha tre cuori?",k:['polpo','tre']},
 {s:3.8,d:5.69,t:"Due spingono il sangue nelle branchie, e il terzo lo manda in tutto il corpo.",k:['Due','branchie,','terzo']},
 {s:9.8,d:8.07,t:"E il suo sangue è blu! Perché contiene rame, invece del ferro che rende rosso il nostro.",k:['blu!','rame,','ferro']},
 {s:18.15,d:7.57,t:"Circa due terzi dei suoi neuroni si trovano nei tentacoli, che possono quasi pensare da soli.",k:['due','terzi','tentacoli,']},
 {s:26.0,d:4.92,t:"E in un attimo cambia colore, per mimetizzarsi con quello che ha intorno!",k:['colore,','mimetizzarsi']},
 {s:31.57,d:5.05,t:"",k:[]}];
const T_END=37.6, ENDT=31.27;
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
  function water(){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#1a6fa8'); g.addColorStop(1,'#062a45'); oc.fillStyle=g; clip(); oc.fill(); }
  function heart(x,y,s,c){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.fillStyle=c; oc.beginPath(); oc.moveTo(0,12); oc.bezierCurveTo(-30,-10,-14,-34,0,-18); oc.bezierCurveTo(14,-34,30,-10,0,12); oc.fill(); oc.restore(); }
  function octo(x,y,s,col,t,neur){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.strokeStyle=col; oc.lineCap='round';
    for(let i=0;i<8;i++){ const base=-1.25+i*(2.5/7); oc.lineWidth=34; oc.beginPath(); let px=Math.sin(base)*80, py=60; oc.moveTo(px,py); const pts=[]; for(let k=1;k<=6;k++){ const u=k/6; const a=base+Math.sin(t*1.6+i+u*3)*0.35*u; px+=Math.sin(a)*48; py+=Math.cos(a)*48; pts.push([px,py]); oc.lineTo(px,py); oc.lineWidth=34*(1-u*0.7); } oc.stroke();
      if(neur){ pts.forEach((p,k)=>{ const g=0.5+0.5*Math.sin(t*6+i*1.3+k); oc.fillStyle='rgba(255,240,140,'+(0.4+0.6*g)+')'; oc.beginPath(); oc.arc(p[0],p[1],9,0,6.283); oc.fill(); }); } }
    oc.fillStyle=col; oc.beginPath(); oc.ellipse(0,-70,150,170,0,0,6.283); oc.fill();
    oc.fillStyle='#fff'; [[-55,10],[55,10]].forEach(e=>{ oc.beginPath(); oc.arc(e[0],e[1],26,0,6.283); oc.fill(); }); oc.fillStyle='#111'; [[-55,14],[55,14]].forEach(e=>{ oc.beginPath(); oc.arc(e[0],e[1],13,0,6.283); oc.fill(); }); oc.restore(); }
  function p1(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; water(); oc.save(); clip(); oc.clip(); octo(540,1060,1.25,'#e8743b',t,false);
    const pu=1+0.12*Math.max(0,Math.sin(t*7)); heart(450,920,2.2*pu,'#ff3b5c'); heart(630,920,2.2*pu,'#ff3b5c'); heart(540,830,3.0*pu,'#ff3b5c'); oc.restore();
    txt('3 cuori!',540,680,'900 60px Inter','#fff'); if(t>5.0){ oc.globalAlpha=a*eo((t-5.0)/0.4); txt('2 → branchie',300,1520,'800 36px Inter','#ffd0d8'); } if(t>7.2){ oc.globalAlpha=a*eo((t-7.2)/0.4); txt('1 → tutto il corpo',760,1520,'800 36px Inter','#ffd0d8'); } oc.restore(); }
  function drop(x,y,s,c){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.fillStyle=c; oc.beginPath(); oc.moveTo(0,-120); oc.bezierCurveTo(70,-20,90,40,0,90); oc.bezierCurveTo(-90,40,-70,-20,0,-120); oc.fill(); oc.fillStyle='rgba(255,255,255,0.35)'; oc.beginPath(); oc.ellipse(-25,10,14,30,0.3,0,6.283); oc.fill(); oc.restore(); }
  function p2(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.9)'; clip(); oc.fill(); const k=eo((t-10.2)/0.6), k2=eo((t-13.8)/0.6);
    drop(330,1050,1.6*k,'#2f6bff'); txt('POLPO',330,1300,'900 44px Inter','#8fb2ff'); txt('rame (Cu)',330,1360,'800 36px Inter','#fff');
    if(k2>0){ drop(750,1050,1.6*k2,'#d12a2a'); txt('NOI',750,1300,'900 44px Inter','#ff8a8a'); txt('ferro (Fe)',750,1360,'800 36px Inter','#fff'); }
    txt('sangue BLU 💙',540,700,'900 58px Inter','#8fb2ff'); oc.restore(); }
  function p3(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; water(); oc.save(); clip(); oc.clip(); octo(540,980,1.25,'#c9613a',t,true); oc.restore();
    const k=eo((t-20.5)/0.8); oc.fillStyle='rgba(8,10,18,0.8)'; oc.beginPath(); oc.roundRect(160,1430,760,150,24); oc.fill(); oc.fillStyle='#ffe98c'; oc.beginPath(); oc.moveTo(300,1505); oc.arc(300,1505,55,-Math.PI/2,-Math.PI/2+6.283*0.667*k); oc.closePath(); oc.fill(); oc.strokeStyle='#ffe98c'; oc.lineWidth=3; oc.beginPath(); oc.arc(300,1505,55,0,6.283); oc.stroke();
    txt('2/3 dei neuroni',600,1495,'900 44px Inter','#ffe98c'); txt('sono nei tentacoli',600,1548,'800 34px Inter','#fff'); oc.restore(); }
  function p4(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='#4a5a3a'; clip(); oc.fill(); oc.save(); clip(); oc.clip();
    for(let i=0;i<90;i++){ const x=60+hr(i)*960, y=560+hr(i+11)*1060; oc.fillStyle=['#5f7048','#3d4b2f','#6e5a3a','#7a8a58'][i%4]; oc.beginPath(); oc.ellipse(x,y,40+hr(i+3)*60,30+hr(i+5)*40,hr(i+7)*3,0,6.283); oc.fill(); }
    const k=cl((t-27.0)/2.2); const c=[Math.round(232+(95-232)*k),Math.round(116+(112-116)*k),Math.round(59+(72-59)*k)]; octo(540,1100,1.2,'rgb('+c+')',t,false); oc.restore();
    txt('mimetismo! 🦎',540,690,'900 54px Inter','#fff'); oc.restore(); }
  if(t<3.8){ const z=sm(t/3.8); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<9.8){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p1(eo((t-3.9)/0.4)*(1-cl((t-9.5)/0.3)),t); }); }
  else if(t<18.15){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p2(eo((t-9.85)/0.3)*(1-cl((t-17.85)/0.3)),t); }); }
  else if(t<26.0){ S.dim=0.3; ov.push(()=>{ p3(eo((t-18.2)/0.3)*(1-cl((t-25.7)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-30.9)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ p4(eo((t-26.1)/0.4)*(1-cl((t-30.9)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  POLPO'").replace("'Perché la Luna'","'Il polpo'").replace("const s2='cambia forma?';","const s2='ha 3 cuori!';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.6){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.3)/0.3));")
assert "POLPO" in tail2 and "tn<3.6" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('polpo.html','w').write(out)
j=open('luna.js').read().replace('luna.html','polpo.html').replace('lu_${t}','po_${t}').replace('T=39.0','T=37.6')
assert 'T=37.6' in j
open('polpo.js','w').write(j)
