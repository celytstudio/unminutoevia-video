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
 {s:0.3,d:2.30,t:"Le stelle cadenti sono davvero stelle?",k:['stelle?']},
 {s:2.9,d:7.48,t:"No! Sono granelli di polvere spaziale, spesso più piccoli di un chicco di riso.",k:['No!','granelli','riso.']},
 {s:10.7,d:7.73,t:"Entrano nell'atmosfera a decine di chilometri al secondo, e l'aria li scalda così tanto che si illuminano.",k:['decine','illuminano.']},
 {s:18.7,d:4.68,t:"Bruciano a circa cento chilometri di altezza, in meno di un secondo.",k:['cento','secondo.']},
 {s:23.7,d:9.16,t:"E ad agosto la Terra attraversa la scia di una cometa: ecco le Perseidi, le stelle cadenti di San Lorenzo!",k:['cometa:','Perseidi,','Lorenzo!']},
 {s:33.5,d:5.05,t:"",k:[]}];
const T_END=39.5, ENDT=33.2;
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
  let cam,tgt,fov=1.5; window.DOF=[1000,2000,0.0];
  const S={e:[0,0,0,0],rot:t*0.03,spot:1.0,dim:0};
  const ov=[];
  function streak(x0,y0,ang,len,f,a){ if(a<=0||f<=0||f>=1) return; const hx=x0+Math.cos(ang)*len*f, hy=y0+Math.sin(ang)*len*f; const tl=len*0.35*Math.sin(f*Math.PI);
    const g=oc.createLinearGradient(hx,hy,hx-Math.cos(ang)*tl,hy-Math.sin(ang)*tl); g.addColorStop(0,'rgba(255,255,235,'+a+')'); g.addColorStop(0.3,'rgba(255,200,120,'+(a*0.7)+')'); g.addColorStop(1,'rgba(255,120,60,0)');
    oc.save(); oc.strokeStyle=g; oc.lineWidth=5; oc.lineCap='round'; oc.shadowColor='#ffd9a0'; oc.shadowBlur=18; oc.beginPath(); oc.moveTo(hx,hy); oc.lineTo(hx-Math.cos(ang)*tl,hy-Math.sin(ang)*tl); oc.stroke();
    oc.fillStyle='rgba(255,255,240,'+a+')'; oc.beginPath(); oc.arc(hx,hy,5,0,6.283); oc.fill(); oc.restore(); }
  function shower(t,a,n,seed){ for(let i=0;i<n;i++){ const r1=Math.sin((i+seed)*12.9898)*43758.5453, r2=Math.sin((i+seed)*78.233)*12345.678; const fx=r1-Math.floor(r1), fy=r2-Math.floor(r2); const per=1.6+fx*1.2; const f=((t+fx*7)%per)/0.9; streak(80+fx*900,120+fy*700,0.9+fy*0.3,420,f,a); } }
  function grain(a,t){ if(a<=0) return; const X=110,Y=1080,W=860,H=520; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.88)'; oc.beginPath(); oc.roundRect(X,Y,W,H,28); oc.fill();
    oc.save(); oc.translate(X+260,Y+250); oc.rotate(-0.4); const g=oc.createLinearGradient(-110,0,110,0); g.addColorStop(0,'#e8e2d0'); g.addColorStop(0.5,'#fffaf0'); g.addColorStop(1,'#d8d0bc'); oc.fillStyle=g; oc.beginPath(); oc.ellipse(0,0,120,46,0,0,6.283); oc.fill(); oc.restore();
    const k=eo((t-6.2)/0.5); oc.fillStyle='#8a7a68'; oc.beginPath(); for(let i=0;i<9;i++){ const an=i/9*6.283, r=(22+8*Math.sin(i*2.7))*k; const x=X+640+Math.cos(an)*r, y=Y+250+Math.sin(an)*r; if(i===0) oc.moveTo(x,y); else oc.lineTo(x,y); } oc.closePath(); oc.fill();
    oc.textAlign='center'; oc.textBaseline='middle'; oc.fillStyle='#fff'; oc.font='800 34px Inter'; oc.fillText('chicco di riso',X+260,Y+420); if(k>0.3){ oc.fillStyle='#ffd21a'; oc.fillText('granello spaziale',X+640,Y+420); }
    oc.restore(); }
  function altitude(a,t){ if(a<=0) return; const X=160, Y0=1700, Y1=520; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.82)'; oc.beginPath(); oc.roundRect(70,440,940,1340,28); oc.fill();
    const g=oc.createLinearGradient(0,Y0,0,Y1); g.addColorStop(0,'rgba(90,160,255,0.55)'); g.addColorStop(1,'rgba(20,30,70,0.05)'); oc.fillStyle=g; oc.fillRect(X,Y1,760,Y0-Y1);
    const yk=(km)=>Y0-(Y0-Y1)*km/120; oc.strokeStyle='rgba(255,255,255,0.5)'; oc.lineWidth=3; oc.beginPath(); oc.moveTo(X,Y1); oc.lineTo(X,Y0); oc.stroke();
    oc.font='700 30px Inter'; oc.fillStyle='#fff'; oc.textAlign='right'; [0,20,40,60,80,100,120].forEach(k=>{ oc.fillText(k+' km',X-14,yk(k)+10); });
    oc.textAlign='left'; oc.fillStyle='#ddd'; oc.fillText('✈ aerei ~10 km',X+40,yk(10)+10); oc.fillText('▲ Everest 8,8 km',X+40,yk(8.8)+50);
    const k=eo((t-19.6)/0.5); oc.strokeStyle='#ffd21a'; oc.setLineDash([16,12]); oc.beginPath(); oc.moveTo(X,yk(100)); oc.lineTo(X+760*k,yk(100)); oc.stroke(); oc.setLineDash([]);
    if(k>0.5){ oc.fillStyle='#ffd21a'; oc.font='800 40px Inter'; oc.fillText('QUI BRUCIANO ☄',X+300,yk(100)-30); }
    streak(X+380,Y1+20,1.2,300,((t-20)%1.4)/0.9,a); oc.restore(); }
  function comet(a,t){ if(a<=0) return; const cx=540, cy=1150; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.85)'; oc.beginPath(); oc.roundRect(60,520,960,1180,28); oc.fill();
    oc.fillStyle='#ffcf5a'; oc.beginPath(); oc.arc(cx,cy,34,0,6.283); oc.fill();
    oc.strokeStyle='rgba(255,255,255,0.35)'; oc.lineWidth=3; oc.setLineDash([12,10]); oc.beginPath(); oc.arc(cx,cy,300,0,6.283); oc.stroke(); oc.setLineDash([]);
    const g=oc.createLinearGradient(cx-80,cy-520,cx+420,cy+420); g.addColorStop(0,'rgba(180,220,255,0)'); g.addColorStop(0.5,'rgba(180,220,255,0.35)'); g.addColorStop(1,'rgba(180,220,255,0)');
    oc.strokeStyle=g; oc.lineWidth=70; oc.beginPath(); oc.moveTo(cx-120,cy-520); oc.quadraticCurveTo(cx+420,cy-200,cx+380,cy+460); oc.stroke();
    for(let i=0;i<60;i++){ const r1=Math.sin(i*12.9898)*43758.5453; const f=r1-Math.floor(r1); const s=(f+t*0.02)%1; const x=(1-s)*(1-s)*(cx-120)+2*(1-s)*s*(cx+420)+s*s*(cx+380), y=(1-s)*(1-s)*(cy-520)+2*(1-s)*s*(cy-200)+s*s*(cy+460); oc.fillStyle='rgba(220,235,255,0.7)'; oc.beginPath(); oc.arc(x+Math.sin(i)*20,y+Math.cos(i*1.7)*20,2.5,0,6.283); oc.fill(); }
    const an=-1.2+(t-24.0)*0.12; const ex=cx+Math.cos(an)*300, ey=cy+Math.sin(an)*300; oc.fillStyle='#3a86ff'; oc.beginPath(); oc.arc(ex,ey,18,0,6.283); oc.fill();
    oc.fillStyle='#fff'; oc.font='800 30px Inter'; oc.textAlign='left'; oc.fillText('TERRA',ex+28,ey+10); oc.fillText('SOLE',cx-36,cy+80); oc.fillStyle='#bfe0ff'; oc.fillText('scia della cometa',cx+120,cy-330);
    if(t>27.5){ oc.globalAlpha=a*eo((t-27.6)/0.4); oc.textAlign='center'; oc.fillStyle='#ffd21a'; oc.font='900 64px Inter'; oc.fillText('PERSEIDI',540,1560); oc.fillStyle='#fff'; oc.font='800 34px Inter'; oc.fillText('notte di San Lorenzo, 10 agosto',540,1625); }
    oc.restore(); }
  if(t<10.7){ const z=sm(t/10.7); cam=[-0.6,V([0.75],[0.6],z)[0],V([1.75],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; fov=1.5;
    ov.push(()=>{ shower(t,1-cl((t-5.6)/0.4)*0.7,6,1); grain(eo((t-5.0)/0.4)*(1-cl((t-10.4)/0.3)),t); }); }
  else if(t<18.7){ const z=sm((t-10.7)/8); cam=[-0.3,V([0.6],[0.9],z)[0],V([1.6],[1.45],z)[0]]; tgt=[-0.05,1.0,0]; fov=1.5;
    ov.push(()=>{ shower(t,1,9,7); const a=eo((t-12.0)/0.4)*(1-cl((t-18.4)/0.3)); if(a>0){ oc.save(); oc.globalAlpha=a; oc.textAlign='center'; oc.shadowColor='rgba(0,0,0,0.85)'; oc.shadowBlur=24; oc.fillStyle='#ffd21a'; oc.font='900 96px Inter'; oc.fillText('11–72 km/s',540,1500); oc.fillStyle='#fff'; oc.font='800 38px Inter'; oc.fillText('velocità di ingresso',540,1590); oc.restore(); } }); }
  else if(t<23.7){ cam=[-0.3,0.9,1.45]; tgt=[-0.05,1.0,0]; fov=1.5; S.dim=0.3; ov.push(()=>{ altitude(eo((t-18.8)/0.4)*(1-cl((t-23.4)/0.3)),t); }); }
  else { cam=[-0.3,0.9,1.45]; tgt=[-0.05,1.0,0]; fov=1.5; S.dim=0.3*(1-cl((t-32.9)/0.3));
    if(t<ENDT+0.15) ov.push(()=>{ comet(eo((t-23.8)/0.4)*(1-cl((t-32.9)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  STELLE CADENTI'").replace("'Perché la Luna'","'Le stelle cadenti'").replace("const s2='cambia forma?';","const s2='sono stelle?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<2.8){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.5)/0.3));")
assert "STELLE CADENTI" in tail2 and "tn<2.8" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('cadenti.html','w').write(out)
j=open('luna.js').read().replace('luna.html','cadenti.html').replace('lu_${t}','sc_${t}').replace('T=39.0','T=39.5')
assert 'T=39.5' in j
open('cadenti.js','w').write(j)
