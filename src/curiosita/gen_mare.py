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
 {s:0.3,d:1.76,t:"Perché il mare è salato?",k:['salato?']},
 {s:2.36,d:5.04,t:"La pioggia scioglie, piano piano, i sali che si trovano nelle rocce.",k:['pioggia','sali','rocce.']},
 {s:7.7,d:8.85,t:"I fiumi li portano fino al mare, e lì restano: quando l'acqua evapora, il sale non se ne va.",k:['fiumi','mare,','evapora,','sale']},
 {s:16.85,d:3.85,t:"In ogni litro di mare ci sono circa trentacinque grammi di sale!",k:['litro','trentacinque']},
 {s:21.0,d:5.23,t:"E nel Mar Morto ce n'è così tanto che si galleggia senza fare nessuna fatica!",k:['Morto','galleggia']},
 {s:26.88,d:5.05,t:"",k:[]}];
const T_END=33.0, ENDT=26.58;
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
  function bg(top,bot){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,top); g.addColorStop(1,bot); oc.fillStyle=g; oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.fill(); }
  function hr(i){ const r=Math.sin(i*12.9898)*43758.5453; return r-Math.floor(r); }
  function scene(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bg('#6d8fb8','#b9d3ea'); oc.save(); oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.clip();
    // mountain
    oc.fillStyle='#6b5a4a'; oc.beginPath(); oc.moveTo(60,1450); oc.lineTo(260,820); oc.lineTo(420,1050); oc.lineTo(520,900); oc.lineTo(640,1450); oc.closePath(); oc.fill();
    oc.fillStyle='#8a7764'; oc.beginPath(); oc.moveTo(260,820); oc.lineTo(330,920); oc.lineTo(220,1000); oc.closePath(); oc.fill();
    // sea
    const sw=oc.createLinearGradient(0,1330,0,1620); sw.addColorStop(0,'#2a7fc0'); sw.addColorStop(1,'#0d3f75'); oc.fillStyle=sw; oc.fillRect(600,1330,420,290);
    // ground + river
    oc.fillStyle='#4f7d3a'; oc.fillRect(60,1450,560,170); const rk=cl((t-7.8)/1.2);
    oc.strokeStyle='#3a8fd0'; oc.lineWidth=26; oc.lineCap='round'; oc.beginPath(); oc.moveTo(330,1180); oc.quadraticCurveTo(360,1520,600+0*rk,1480); oc.stroke();
    // cloud + rain
    oc.fillStyle='rgba(240,244,250,0.95)'; [[230,700,70],[300,680,85],[380,705,65]].forEach(c=>{ oc.beginPath(); oc.arc(c[0],c[1],c[2],0,6.283); oc.fill(); });
    for(let i=0;i<26;i++){ const x=180+hr(i)*260, ph=((t*1.3+hr(i+40))%1); const y=760+ph*360; oc.strokeStyle='rgba(120,170,230,0.9)'; oc.lineWidth=4; oc.beginPath(); oc.moveTo(x,y); oc.lineTo(x-6,y+28); oc.stroke(); }
    // salt grains
    for(let i=0;i<22;i++){ const s0=2.6+hr(i+7)*3.5; const p=cl((t-s0)/7.0); let x,y; if(p<0.35){ const q=p/0.35; x=230+hr(i+9)*200; y=950+hr(i+3)*250+q*120; } else { const q=(p-0.35)/0.65; const u=q; x=(1-u)*(1-u)*330+2*(1-u)*u*360+u*u*(640+hr(i)*320); y=(1-u)*(1-u)*1180+2*(1-u)*u*1520+u*u*(1400+hr(i+2)*180); }
      if(t>s0){ oc.fillStyle='#ffffff'; oc.strokeStyle='#9aa'; oc.lineWidth=1; oc.fillRect(x-6,y-6,12,12); oc.strokeRect(x-6,y-6,12,12); } }
    // evaporation
    if(t>12.2){ const k=eo((t-12.2)/0.5); for(let i=0;i<6;i++){ const ph=((t-12.2)*0.6+i/6)%1; const x=680+i*55; oc.globalAlpha=a*k*(1-ph); arrowL(x,1340-ph*350,x,1300-ph*350-50,'#e6f3ff',6); } oc.globalAlpha=a*k; txt('l\'acqua evapora ↑',820,940,'900 40px Inter','#fff'); txt('il sale resta ✓',820,1000,'900 40px Inter','#ffd21a'); }
    oc.restore(); oc.globalAlpha=a; if(t<7.6&&t>3.2) txt('🧂 sali minerali',540,1560,'900 44px Inter','#fff'); if(t>8.4&&t<12.2) txt('il fiume li porta al mare',540,1560,'900 44px Inter','#fff');
    oc.restore(); }
  function bottle(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.9)'; oc.beginPath(); oc.roundRect(60,780,960,700,28); oc.fill();
    const bx=300,by=1020; oc.fillStyle='rgba(60,140,220,0.55)'; oc.strokeStyle='#cfe8ff'; oc.lineWidth=5; oc.beginPath(); oc.roundRect(bx-90,by-40,180,360,30); oc.fill(); oc.stroke(); oc.fillStyle='#cfe8ff'; oc.fillRect(bx-34,by-90,68,52);
    txt('1 litro',bx,by+400,'800 38px Inter','#fff');
    const k=eo((t-17.6)/0.8); oc.fillStyle='#f4f4f0'; oc.beginPath(); oc.moveTo(620,1300); oc.quadraticCurveTo(760,1300-200*k,900,1300); oc.closePath(); oc.fill();
    for(let i=0;i<30;i++){ oc.fillStyle='rgba(200,200,200,0.8)'; oc.fillRect(640+hr(i)*240,1300-hr(i+5)*160*k*Math.sin(hr(i)*Math.PI),5,5); }
    txt('= 35 g di sale',760,1390,'900 54px Inter','#ffd21a'); txt('➜',470,1200,'900 80px Inter','#fff');
    oc.restore(); }
  function deadsea(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; bg('#f2c57c','#e9a35b'); oc.save(); oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.clip();
    oc.fillStyle='#fff3c4'; oc.beginPath(); oc.arc(840,720,70,0,6.283); oc.fill();
    const wl=1180; const sw=oc.createLinearGradient(0,wl,0,1620); sw.addColorStop(0,'#3aa7b8'); sw.addColorStop(1,'#1d5f80'); oc.fillStyle=sw; oc.fillRect(60,wl,960,440);
    const bob=Math.sin(t*2)*6; oc.save(); oc.translate(540,wl-8+bob); oc.scale(1.7,1.7); oc.fillStyle='#e0a57a'; oc.beginPath(); oc.arc(-170,-8,30,0,6.283); oc.fill(); oc.fillStyle='#d23a3a'; oc.beginPath(); oc.roundRect(-140,-30,180,44,18); oc.fill(); oc.fillStyle='#e0a57a'; oc.beginPath(); oc.roundRect(40,-22,140,24,12); oc.fill(); oc.beginPath(); oc.roundRect(-40,-50,24,40,10); oc.fill(); oc.fillStyle='#111'; oc.fillRect(-110,-62,90,10); oc.restore();
    oc.strokeStyle='rgba(255,255,255,0.6)'; oc.lineWidth=4; oc.beginPath(); for(let x=60;x<1020;x+=8){ const y=wl+Math.sin(x*0.03+t*2)*5; if(x===60) oc.moveTo(x,y); else oc.lineTo(x,y);} oc.stroke();
    oc.restore(); txt('MAR MORTO',540,700,'900 60px Inter','#fff'); txt('circa 10 volte più salato',540,770,'800 38px Inter','#5a2a00');
    if(t>23.4){ oc.globalAlpha=a*eo((t-23.4)/0.4); txt('si galleggia da soli! 😎',540,1450,'900 46px Inter','#fff'); }
    oc.restore(); }
  if(t<2.36){ const z=sm(t/2.36); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<16.85){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ scene(eo((t-2.45)/0.4)*(1-cl((t-16.55)/0.3)),t); }); }
  else if(t<21.0){ S.dim=0.3; ov.push(()=>{ bottle(eo((t-16.95)/0.4)*(1-cl((t-20.7)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-26.2)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ deadsea(eo((t-21.1)/0.4)*(1-cl((t-26.2)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  MARE'").replace("'Perché la Luna'","'Perché il mare'").replace("const s2='cambia forma?';","const s2='è salato?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<2.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.0)/0.3));")
assert "MARE" in tail2 and "tn<2.3" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('mare.html','w').write(out)
j=open('luna.js').read().replace('luna.html','mare.html').replace('lu_${t}','ma_${t}').replace('T=39.0','T=33.0')
assert 'T=33.0' in j
open('mare.js','w').write(j)
