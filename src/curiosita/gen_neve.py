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
 {s:0.3,d:4.72,t:"Perché la neve è bianca, se il ghiaccio è trasparente?",k:['bianca,','trasparente?']},
 {s:5.3,d:6.06,t:"Ogni fiocco è fatto di tanti cristalli di ghiaccio, e ognuno ha sei punte.",k:['cristalli','sei']},
 {s:11.65,d:10.35,t:"La luce rimbalza tra tutti quei cristalli in ogni direzione, e torna indietro con tutti i suoi colori insieme: cioè bianca!",k:['rimbalza','direzione,','colori','bianca!']},
 {s:22.3,d:5.46,t:"La neve appena caduta è fatta per circa il novanta per cento d'aria.",k:['novanta','aria.']},
 {s:28.05,d:5.23,t:"Per questo assorbe i rumori, e dentro un igloo si sta molto più caldi che fuori!",k:['rumori,','igloo','caldi']},
 {s:33.93,d:5.05,t:"",k:[]}];
const T_END=40.0, ENDT=33.63;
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
  function flake(x,y,R,rot,col,w){ oc.save(); oc.translate(x,y); oc.rotate(rot); oc.strokeStyle=col; oc.lineWidth=w; oc.lineCap='round'; for(let i=0;i<6;i++){ oc.save(); oc.rotate(i*Math.PI/3); oc.beginPath(); oc.moveTo(0,0); oc.lineTo(0,-R); for(let j=1;j<=3;j++){ const yy=-R*j/4, l=R*0.28*(1-j*0.18); oc.moveTo(0,yy); oc.lineTo(-l,yy-l*0.8); oc.moveTo(0,yy); oc.lineTo(l,yy-l*0.8);} oc.stroke(); oc.restore(); } oc.restore(); }
  function hex(x,y,r,a){ oc.beginPath(); for(let i=0;i<6;i++){ const an=a+i*Math.PI/3; const px=x+Math.cos(an)*r, py=y+Math.sin(an)*r; if(i===0) oc.moveTo(px,py); else oc.lineTo(px,py);} oc.closePath(); }
  function bgw(){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#26405e'); g.addColorStop(1,'#0e1a2b'); oc.fillStyle=g; clip(); oc.fill(); }
  function p1(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bgw(); const k=eo((t-5.6)/1.0);
    flake(540,1020,300*k,t*0.15,'#e9f6ff',14); flake(540,1020,300*k,t*0.15,'rgba(150,210,255,0.5)',4);
    for(let i=0;i<6;i++){ const an=t*0.15+i*Math.PI/3-Math.PI/2; if(t>8.0+i*0.35){ oc.fillStyle='#ffd21a'; oc.beginPath(); oc.arc(540+Math.cos(an)*330,1020+Math.sin(an)*330,26,0,6.283); oc.fill(); txt(String(i+1),540+Math.cos(an)*330,1020+Math.sin(an)*330+11,'900 30px Inter','#111'); } }
    txt('6 punte, sempre!',540,1520,'900 50px Inter','#fff'); oc.restore(); }
  function p2(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bgw(); oc.save(); clip(); oc.clip();
    const cr=[]; for(let i=0;i<14;i++) cr.push([360+hr(i)*400,860+hr(i+20)*420,34+hr(i+40)*22,hr(i+60)*3]);
    cr.forEach(c=>{ hex(c[0],c[1],c[2],c[3]); oc.fillStyle='rgba(200,235,255,0.18)'; oc.fill(); oc.strokeStyle='rgba(220,245,255,0.8)'; oc.lineWidth=3; oc.stroke(); });
    const k=cl((t-12.0)/1.2); oc.strokeStyle='#fffbe8'; oc.lineWidth=10; oc.shadowColor='#fff'; oc.shadowBlur=16; oc.beginPath(); oc.moveTo(80,700); oc.lineTo(80+(cr[0][0]-80)*k,700+(cr[0][1]-700)*k); oc.stroke(); oc.shadowBlur=0;
    if(t>13.2){ const path=[0,3,7,2,9,5,11,1,12]; const m=Math.min(path.length-1,Math.floor((t-13.2)*2)); oc.strokeStyle='rgba(255,255,240,0.85)'; oc.lineWidth=4; oc.beginPath(); oc.moveTo(cr[path[0]][0],cr[path[0]][1]); for(let i=1;i<=m;i++) oc.lineTo(cr[path[i]][0],cr[path[i]][1]); oc.stroke(); }
    if(t>17.0){ const kk=eo((t-17.0)/0.8); for(let i=0;i<10;i++){ const an=i/10*6.283; const c=cr[i%14]; const L=260*kk; const g=oc.createLinearGradient(c[0],c[1],c[0]+Math.cos(an)*L,c[1]+Math.sin(an)*L); g.addColorStop(0,'rgba(255,255,255,0.95)'); g.addColorStop(1,'rgba(255,255,255,0)'); oc.strokeStyle=g; oc.lineWidth=6; oc.beginPath(); oc.moveTo(c[0],c[1]); oc.lineTo(c[0]+Math.cos(an)*L,c[1]+Math.sin(an)*L); oc.stroke(); } }
    oc.restore(); txt('☀ luce',170,660,'900 40px Inter','#ffe46a');
    if(t>19.0){ oc.globalAlpha=a*eo((t-19.0)/0.4); oc.fillStyle='rgba(8,10,18,0.75)'; oc.beginPath(); oc.roundRect(140,1450,800,130,24); oc.fill(); const cols=['#ff3b30','#ff9b2f','#f2e34a','#3fd16a','#22c3e6','#2f6bff','#7b3cff']; cols.forEach((c,i)=>{ oc.fillStyle=c; oc.beginPath(); oc.arc(200+i*42,1515,16,0,6.283); oc.fill(); }); txt('= BIANCO',700,1530,'900 48px Inter','#fff'); }
    oc.restore(); }
  function p3(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bgw(); oc.save(); clip(); oc.clip();
    for(let i=0;i<40;i++){ const x=120+hr(i)*840, y=720+hr(i+7)*520; flake(x,y,22+hr(i+3)*18,hr(i+9)*3+t*0.1,'rgba(235,248,255,0.9)',3); }
    oc.restore(); const k=eo((t-23.2)/1.0); oc.fillStyle='rgba(8,10,18,0.85)'; oc.beginPath(); oc.roundRect(110,1300,860,260,24); oc.fill();
    oc.fillStyle='#7fd0ff'; oc.beginPath(); oc.roundRect(160,1360,684*k+0.1,70,12); oc.fill(); oc.fillStyle='#ffffff'; oc.beginPath(); oc.roundRect(160+684*k,1360,76*k+0.1,70,12); oc.fill();
    if(k>0.8){ txt('90% aria 💨',502,1408,'900 40px Inter','#06223a'); txt('10% ghiaccio ❄',800,1500,'800 32px Inter','#fff'); }
    oc.restore(); }
  function p4(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#1b2a4a'); g.addColorStop(1,'#3a5578'); oc.fillStyle=g; clip(); oc.fill(); oc.save(); clip(); oc.clip();
    for(let i=0;i<50;i++){ const x=80+hr(i)*920, y=580+((hr(i+5)*1000+t*60)%900); oc.fillStyle='rgba(255,255,255,0.8)'; oc.beginPath(); oc.arc(x,y,3+hr(i+2)*4,0,6.283); oc.fill(); }
    oc.fillStyle='#eef6ff'; oc.fillRect(60,1400,960,220);
    oc.fillStyle='#f7fbff'; oc.beginPath(); oc.arc(540,1400,260,Math.PI,0); oc.fill(); oc.strokeStyle='rgba(140,170,210,0.7)'; oc.lineWidth=3; for(let r=1;r<5;r++){ oc.beginPath(); oc.arc(540,1400,260*r/5+52,Math.PI,0); oc.stroke(); } for(let i=1;i<8;i++){ const an=Math.PI+i*Math.PI/8; oc.beginPath(); oc.moveTo(540+Math.cos(an)*90,1400+Math.sin(an)*90); oc.lineTo(540+Math.cos(an)*260,1400+Math.sin(an)*260); oc.stroke(); }
    oc.fillStyle='#1d2433'; oc.beginPath(); oc.arc(540,1400,80,Math.PI,0); oc.fill(); const fg=oc.createRadialGradient(540,1370,0,540,1370,90); fg.addColorStop(0,'rgba(255,190,90,0.9)'); fg.addColorStop(1,'rgba(255,140,40,0)'); oc.fillStyle=fg; oc.beginPath(); oc.arc(540,1370,90,0,6.283); oc.fill();
    oc.restore(); txt('fuori: gelo ❄️',300,700,'900 40px Inter','#cfe8ff'); if(t>30.4){ oc.globalAlpha=a*eo((t-30.4)/0.4); txt('dentro: più caldo 🙂',740,1050,'900 40px Inter','#ffd48a'); } oc.globalAlpha=a; txt('🤫 la neve assorbe i suoni',540,1560,'800 34px Inter','#26405e');
    oc.restore(); }
  if(t<5.3){ const z=sm(t/5.3); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<11.65){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p1(eo((t-5.4)/0.4)*(1-cl((t-11.35)/0.3)),t); }); }
  else if(t<22.3){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p2(eo((t-11.7)/0.3)*(1-cl((t-22.0)/0.3)),t); }); }
  else if(t<28.05){ S.dim=0.3; ov.push(()=>{ p3(eo((t-22.4)/0.4)*(1-cl((t-27.75)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-33.3)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ p4(eo((t-28.15)/0.4)*(1-cl((t-33.3)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  NEVE'").replace("'Perché la Luna'","'Perché la neve'").replace("const s2='cambia forma?';","const s2='è bianca?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<5.1){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.8)/0.3));")
assert "NEVE" in tail2 and "tn<5.1" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('neve.html','w').write(out)
j=open('luna.js').read().replace('luna.html','neve.html').replace('lu_${t}','nv_${t}').replace('T=39.0','T=40.0')
assert 'T=40.0' in j
open('neve.js','w').write(j)
