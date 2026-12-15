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
const float LAT0=-0.38;
vec3 jtex(vec3 n){
  float lat=asin(clamp(n.y,-1.,1.)), lon=atan(n.z,n.x)+uRot;
  float dl=mod(lon+3.14159,6.28318)-3.14159;
  vec2 loc=vec2(dl*cos(lat), lat-LAT0);
  vec2 ab=vec2(0.13,0.075)*uSpot; float e=length(loc/ab);
  float sw=(1.-smoothstep(0.,2.2,e)); vec2 l2=rot(sw*(4.0+uTime*0.6))*loc;
  vec2 uv=vec2(dl+ (l2.x-loc.x)/max(cos(lat),0.2), lat+(l2.y-loc.y));
  float w=fbm(vec3(uv.x*3.,uv.y*14.,uTime*0.03))*0.6;
  float b=sin(uv.y*16.+w*2.6)*0.5+0.5; float b2=sin(uv.y*41.+w*4.)*0.5+0.5;
  vec3 col=mix(vec3(0.93,0.86,0.73),vec3(0.72,0.52,0.36),smoothstep(0.35,0.75,b));
  col=mix(col,vec3(0.52,0.34,0.22),smoothstep(0.7,0.95,b2)*0.5);
  col*=0.85+0.3*fbm(vec3(uv*vec2(10.,40.),2.));
  float spot=1.-smoothstep(0.75,1.0,e); float rim=smoothstep(0.7,0.95,e)*(1.-smoothstep(0.95,1.25,e));
  vec3 sc=mix(vec3(0.78,0.28,0.12),vec3(0.9,0.48,0.25),fbm(vec3(l2*30.,1.)));
  col=mix(col,sc,spot); col=mix(col,vec3(0.98,0.92,0.82),rim*0.6);
  col=mix(col,col*0.8,smoothstep(1.2,1.5,abs(lat)));
  return col; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  float tj=sph(ro,rd,vec3(0),JR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(tj>0. && (te<0.||tj<te)){ vec3 p=ro+rd*tj, n=normalize(p); vec3 alb=jtex(n);
    float dif=clamp(dot(n,L),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=alb*dif*0.42+alb*0.01+vec3(0.9,0.8,0.6)*fr*0.08*dif; }
  if(te>0. && (tj<0.||te<tj)){ vec3 p=ro+rd*te, n=normalize(p-uE.xyz);
    float land=smoothstep(0.5,0.56,fbm(n*2.5+3.)); vec3 alb=mix(vec3(0.03,0.08,0.2),vec3(0.15,0.2,0.08),land); alb=mix(alb,vec3(0.9),smoothstep(0.55,0.75,fbm(n*4.))*0.7);
    col=alb*clamp(dot(n,L),0.,1.)*1.4+vec3(0.2,0.4,1.)*pow(1.-clamp(dot(n,-rd),0.,1.),3.)*0.5; }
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
 {s:0.3,d:2.59,t:"Cos'è quella macchia rossa su Giove?",k:['macchia','rossa']},
 {s:3.2,d:1.94,t:"È una tempesta gigantesca!",k:['tempesta']},
 {s:5.4,d:6.70,t:"È più grande di tutta la Terra, e i suoi venti superano i quattrocento chilometri all'ora.",k:['grande','quattrocento']},
 {s:12.4,d:5.31,t:"E non si ferma mai: gli astronomi la osservano da quasi duecento anni!",k:['mai:','duecento']},
 {s:18.0,d:7.74,t:"Del resto Giove è il pianeta più grande del Sistema Solare: dentro ci starebbero più di mille Terre.",k:['più','grande','mille']},
 {s:26.0,d:7.05,t:"E pensa: la tempesta si sta lentamente rimpicciolendo, e nessuno sa se un giorno sparirà!",k:['rimpicciolendo,','sparirà!']},
 {s:33.7,d:4.75,t:"",k:[]}];
const T_END=39.5, ENDT=33.4;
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
  const S={e:[0,0,0,0],rot:0.0,spot:1.0,dim:0};
  const lat0=-0.38; const spotN=[Math.cos(lat0),Math.sin(lat0),0]; const SP=[spotN[0],spotN[1],spotN[2]];
  const ov=[]; const camAt=(d,off)=>[SP[0]*d+(off||[0,0,0])[0],SP[1]*d+(off||[0,0,0])[1],SP[2]*d+(off||[0,0,0])[2]];
  // spot faces +x at rot such that lon=0 at x axis: lon=atan(z,x)+rot -> rot=0 keeps spot at +x
  S.rot=0.04*Math.sin(t*0.1);
  if(t<3.2){ const z=sm(t/3.2); S.rot=-1.4+1.4*z; cam=[4.2*Math.cos(0.55),0.25,4.2*Math.sin(0.55)]; tgt=[0,0,0]; fov=1.5; }
  else if(t<5.4){ const z=sm((t-3.2)/2.2); cam=V([4.2*Math.cos(0.55),0.25,4.2*Math.sin(0.55)],camAt(1.9,[0,0,0.35]),z); tgt=V([0,0,0],SP,z); fov=1.5;
    ov.push(()=>{ const P=project(cam,tgt,fov,SP); label(540,1600,'UNA TEMPESTA!','',eo((t-3.6)/0.3)*(1-cl((t-5.1)/0.3)),1,P[0],P[1]+120); }); }
  else if(t<12.4){ const k=eo((t-6.2)/0.6); cam=camAt(1.9,[0,0,0.35]); tgt=SP; fov=1.5;
    ov.push(()=>{ const P=project(cam,tgt,fov,SP), Q=project(cam,tgt,fov,[SP[0],SP[1],0.13]); const sw=Math.abs(Q[0]-P[0])*2; const er=sw/1.45/2; const ea=k*(1-cl((t-8.6)/0.3))*0.92; const ex=P[0], ey=P[1];
      if(ea>0){ oc.save(); oc.globalAlpha=ea; const g=oc.createRadialGradient(ex-er*0.35,ey-er*0.35,er*0.1,ex,ey,er); g.addColorStop(0,'#6fb6ff'); g.addColorStop(0.6,'#1f5fbf'); g.addColorStop(1,'#0b2550'); oc.fillStyle=g; oc.beginPath(); oc.arc(ex,ey,er,0,6.283); oc.fill(); oc.fillStyle='rgba(80,150,70,0.85)'; oc.beginPath(); oc.ellipse(ex-er*0.2,ey+er*0.1,er*0.35,er*0.25,0.6,0,6.283); oc.fill(); oc.restore(); }
      label(ex,ey+sw*0.62+120,'LA TERRA CI STA DENTRO!','',ea,1,ex,ey+er);
      if(t>8.8){ swirl(P[0],P[1],290,170,eo((t-8.9)/0.4)*(1-cl((t-12.1)/0.3)),t); bigNum('400+ km/h','VENTI',eo((t-9.2)/0.4)*(1-cl((t-12.1)/0.3)),1520); } }); }
  else if(t<18.0){ const z=sm((t-12.4)/5.6); cam=V(camAt(1.9,[0,0,0.35]),camAt(2.6,[0,0.3,0.6]),z); tgt=V(SP,[0.5,-0.1,0],z); fov=1.5;
    ov.push(()=>{ bigNum('≈ 200 ANNI','DI OSSERVAZIONI',eo((t-13.6)/0.4)*(1-cl((t-17.7)/0.3)),1520); }); }
  else if(t<26.0){ const k=eo((t-18.6)/0.6); S.e=[0.75,-0.62,1.4,0.089*k]; const z=sm((t-18.0)/2.0); cam=V(camAt(2.6,[0,0.3,0.6]),[1.9,0.6,4.6],z); tgt=V([0.5,-0.1,0],[0.15,0.15,0],z); fov=1.5;
    ov.push(()=>{ const E=project(cam,tgt,fov,[0.75,-0.62,1.4]); label(E[0]-60,E[1]+230,'TERRA','',eo((t-19.0)/0.4)*(1-cl((t-25.7)/0.3)),1,E[0],E[1]-30);
      if(t>21.5) bigNum('> 1.000','TERRE DENTRO GIOVE',eo((t-21.6)/0.4)*(1-cl((t-25.7)/0.3)),560); }); }
  else { S.spot=1.25-0.3*sm((t-27.0)/5.0); const z=sm((t-26.0)/2.0); cam=V([1.9,0.6,4.6],camAt(2.1,[0,0,0.4]),z); tgt=V([0.15,0.15,0],SP,z); fov=1.5;
    if(t<ENDT+0.15) ov.push(()=>{ const P=project(cam,tgt,fov,SP); label(540,1600,'SI STA RIMPICCIOLENDO','',eo((t-28.0)/0.4),1,P[0],P[1]+140); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  GIOVE'").replace("'Perché la Luna'","'La macchia rossa'").replace("const s2='cambia forma?';","const s2='di Giove';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.2){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.9)/0.3));")
assert "'•  GIOVE'" in tail2 and "tn<3.2" in tail2 and "di Giove" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('giove.html','w').write(out)
j=open('luna.js').read().replace('luna.html','giove.html').replace('lu_${t}','gv_${t}').replace('T=39.0','T=39.5')
assert 'T=39.5' in j
open('giove.js','w').write(j)
