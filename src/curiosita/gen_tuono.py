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
 {s:0.3,d:4.02,t:"Perché vediamo il fulmine prima di sentire il tuono?",k:['fulmine','tuono?']},
 {s:4.6,d:6.49,t:"Perché la luce è velocissima: corre a quasi trecentomila chilometri al secondo.",k:['luce','trecentomila']},
 {s:11.4,d:5.26,t:"Il suono invece è molto più lento: fa circa un chilometro ogni tre secondi.",k:['suono','lento:','tre']},
 {s:16.95,d:6.64,t:"Conta i secondi tra il lampo e il tuono, dividi per tre, e saprai a quanti chilometri è il temporale!",k:['Conta','tre,','temporale!']},
 {s:23.9,d:10.03,t:"E il tuono nasce perché il fulmine scalda l'aria fino a trentamila gradi: cinque volte più della superficie del Sole!",k:['tuono','trentamila','Sole!']},
 {s:34.58,d:5.05,t:"",k:[]}];
const T_END=40.6, ENDT=34.28;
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
  function bolt(x,y,s,a){ oc.save(); oc.globalAlpha=a; oc.strokeStyle='#fffbd0'; oc.shadowColor='#bfe0ff'; oc.shadowBlur=30; oc.lineWidth=10*s; oc.lineJoin='round'; oc.beginPath(); oc.moveTo(x,y); oc.lineTo(x-40*s,y+150*s); oc.lineTo(x+10*s,y+150*s); oc.lineTo(x-50*s,y+330*s); oc.lineTo(x+20*s,y+320*s); oc.lineTo(x-30*s,y+520*s); oc.stroke(); oc.restore(); }
  function storm(a,t,mode){ if(a<=0) return; oc.save(); oc.globalAlpha=a; clip(); oc.save(); oc.clip();
    const fl=mode<2?Math.max(0,1-((t-5.2)%3.0)/0.25):0; const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'rgb('+(30+80*fl)+','+(34+80*fl)+','+(52+90*fl)+')'); g.addColorStop(1,'#141821'); oc.fillStyle=g; oc.fillRect(60,560,960,1060);
    oc.fillStyle='#3a3f4c'; [[220,720,110],[340,690,130],[470,730,100],[300,770,110]].forEach(c=>{ oc.beginPath(); oc.arc(c[0],c[1],c[2],0,6.283); oc.fill(); });
    oc.fillStyle='#1f3a24'; oc.fillRect(60,1430,960,190);
    // house + kid
    oc.fillStyle='#c9a46a'; oc.fillRect(800,1330,140,100); oc.fillStyle='#8a3a2a'; oc.beginPath(); oc.moveTo(785,1335); oc.lineTo(870,1270); oc.lineTo(955,1335); oc.fill(); oc.fillStyle='#111'; oc.beginPath(); oc.arc(740,1370,16,0,6.283); oc.fill(); oc.fillRect(730,1386,20,44);
    if(mode===0){ bolt(330,800,1,fl>0.05?1:0.25); const p=((t-5.2)%3.0); if(p<0.25){ oc.strokeStyle='rgba(255,250,200,'+(1-p*4)+')'; oc.lineWidth=8; oc.beginPath(); oc.moveTo(340,1100); oc.lineTo(730,1360); oc.stroke(); } txt('LUCE ⚡',540,640,'900 52px Inter','#ffe46a'); txt('300.000 km al secondo',540,700,'800 38px Inter','#fff'); txt('arriva subito!',540,1540,'900 44px Inter','#ffe46a'); }
    if(mode===1){ bolt(330,800,1,0.35); const k=cl((t-11.7)/4.5); for(let i=0;i<4;i++){ const r=40+k*450-i*60; if(r<20) continue; oc.strokeStyle='rgba(170,200,255,'+(0.8-i*0.18)+')'; oc.lineWidth=7; oc.beginPath(); oc.arc(330,1320,r,-0.5,0.25); oc.stroke(); } txt('SUONO 🔊',540,640,'900 52px Inter','#9fc2ff'); txt('1 km ogni 3 secondi',540,700,'800 38px Inter','#fff'); txt('arriva dopo...',540,1540,'900 44px Inter','#9fc2ff'); }
    oc.restore(); oc.restore(); }
  function counter(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.9)'; clip(); oc.fill();
    const n=Math.min(9,Math.floor(Math.max(0,(t-17.3))*2.2)); txt('⚡ lampo',300,700,'900 44px Inter','#ffe46a'); txt('tuono 🔊',780,700,'900 44px Inter','#9fc2ff');
    for(let i=0;i<9;i++){ const x=170+i*92; oc.fillStyle=i<n?'#ffd21a':'rgba(255,255,255,0.15)'; oc.beginPath(); oc.arc(x,860,32,0,6.283); oc.fill(); if(i<n) txt(String(i+1),x,872,'900 32px Inter','#111'); }
    txt(n+' secondi',540,1060,'900 80px Inter','#fff');
    if(t>21.6){ oc.globalAlpha=a*eo((t-21.6)/0.4); txt('9 ÷ 3 = 3 km',540,1260,'900 90px Inter','#ffd21a'); txt('il temporale è a 3 km',540,1360,'800 40px Inter','#fff'); }
    oc.restore(); }
  function heat(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.9)'; clip(); oc.fill();
    bolt(240,640,0.9,0.9); const k=eo((t-25.5)/1.2);
    const rows=[['⚡ fulmine',30000,'#ffe46a'],['☀ superficie del Sole',5500,'#ff9b2f'],['🔥 forno di casa',250,'#ff6b5f']];
    rows.forEach((r,i)=>{ const y=760+i*150; txt(r[0],380,y,'800 36px Inter','#fff','left'); oc.fillStyle=r[2]; oc.beginPath(); oc.roundRect(380,y+18,Math.max(8,580*r[1]/30000*k),46,12); oc.fill(); txt(r[1].toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' °C',380+Math.max(8,580*r[1]/30000*k)+(r[1]>20000?-14:14),y+54,'900 32px Inter',r[1]>20000?'#111':'#fff',r[1]>20000?'right':'left'); });
    if(t>29.5){ const p=eo((t-29.5)/0.6); for(let i=0;i<3;i++){ oc.strokeStyle='rgba(255,230,160,'+(0.7-i*0.2)+')'; oc.lineWidth=8; oc.beginPath(); oc.arc(540,1340,40+p*80+i*32,0,6.283); oc.stroke(); } txt('BOOM!',540,1360,'900 60px Inter','#fff'); txt('l\'aria scoppia: è il tuono',540,1585,'800 38px Inter','#ffd21a'); }
    oc.restore(); }
  if(t<4.6){ const z=sm(t/4.6); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<11.4){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ storm(eo((t-4.7)/0.4)*(1-cl((t-11.1)/0.3)),t,0); }); }
  else if(t<16.95){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ storm(eo((t-11.45)/0.3)*(1-cl((t-16.65)/0.3)),t,1); }); }
  else if(t<23.9){ S.dim=0.3; ov.push(()=>{ counter(eo((t-17.0)/0.4)*(1-cl((t-23.6)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-33.9)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ heat(eo((t-24.0)/0.4)*(1-cl((t-33.9)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  TEMPORALI'").replace("'Perché la Luna'","'Prima il lampo,'").replace("const s2='cambia forma?';","const s2='poi il tuono';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<4.4){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.1)/0.3));")
assert "TEMPORALI" in tail2 and "tn<4.4" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('tuono.html','w').write(out)
j=open('luna.js').read().replace('luna.html','tuono.html').replace('lu_${t}','tu_${t}').replace('T=39.0','T=40.6')
assert 'T=40.6' in j
open('tuono.js','w').write(j)
