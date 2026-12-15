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
  float lat=asin(clamp(q.y,-1.,1.));
  vec3 w=vec3(fbm(q*2.0+uTime*0.02),fbm(q*2.0+5.),fbm(q*2.0+9.));
  float c=fbm(vec3(q.x*3.+w.x*1.6, lat*6.+w.y*1.2, q.z*3.+w.z*1.6));
  float v=smoothstep(0.2,0.8,c);
  vec3 col=mix(vec3(0.78,0.62,0.36),vec3(0.98,0.9,0.7),v);
  col=mix(col,vec3(0.62,0.46,0.26),smoothstep(0.55,0.75,fbm(q*7.+2.))*0.35);
  return col*uSpot; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  float tj=sph(ro,rd,vec3(0),JR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(tj>0. && (te<0.||tj<te)){ vec3 p=ro+rd*tj, n=normalize(p); vec3 alb=jtex(n);
    float dif=clamp(dot(n,L),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=alb*dif*0.2+alb*0.006+vec3(1.0,0.85,0.55)*fr*0.12*clamp(dot(n,L)+0.3,0.,1.); }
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
 {s:0.3,d:2.51,t:"Qual è il pianeta più caldo del Sistema Solare?",k:['caldo']},
 {s:3.1,d:3.48,t:"Non è Mercurio, il più vicino al Sole... è Venere!",k:['Mercurio,','Venere!']},
 {s:6.9,d:7.95,t:"Sulla sua superficie ci sono circa quattrocentosessanta gradi: abbastanza per sciogliere il piombo.",k:['quattrocentosessanta','piombo.']},
 {s:15.2,d:6.91,t:"Colpa della sua atmosfera densissima di anidride carbonica, che intrappola il calore come una coperta.",k:['atmosfera','intrappola','coperta.']},
 {s:22.4,d:6.35,t:"E c'è di più: su Venere un giorno dura più di un anno, e il Sole sorge a ovest!",k:['giorno','anno,','ovest!']},
 {s:29.4,d:4.06,t:"",k:[]}];
const T_END=34.5, ENDT=29.1;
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
  const S={e:[0,0,0,0],rot:t*0.05,spot:1.0,dim:0};
  const ov=[];
  function thermo(a,t){ if(a<=0) return; const X=820,Y=560,H=760; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(10,10,14,0.85)'; oc.beginPath(); oc.roundRect(X-60,Y-40,150,H+160,40); oc.fill();
    oc.fillStyle='#333'; oc.beginPath(); oc.roundRect(X-14,Y,46,H,23); oc.fill(); const k=eo((t-8.0)/3.0); oc.fillStyle='#ff4a2a'; oc.beginPath(); oc.roundRect(X-6,Y+H-(H-20)*k,30,(H-20)*k,15); oc.fill(); oc.beginPath(); oc.arc(X+9,Y+H+40,44,0,6.283); oc.fill();
    oc.fillStyle='#fff'; oc.font='900 54px Inter'; oc.textAlign='right'; oc.textBaseline='middle'; oc.fillText(Math.round(465*k)+' °C',X-80,Y+H-(H-20)*k); oc.restore(); }
  function lead(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.textAlign='center'; oc.fillStyle='#ffd21a'; oc.font='800 38px Inter'; oc.fillText('il piombo fonde a 327 °C',380,1640); oc.restore(); }
  function greenhouse(cx,cy,R,a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.lineCap='round';
    for(let k=0;k<4;k++){ const x=cx-R*0.9+k*R*0.5; const f=((t*0.6+k*0.25)%1); const y0=200, y1=cy-R*0.55;
      oc.strokeStyle='#ffd21a'; oc.lineWidth=7; oc.shadowColor='#ffd21a'; oc.shadowBlur=14; oc.beginPath(); oc.moveTo(x,y0+(y1-y0)*Math.max(0,f-0.25)); oc.lineTo(x,y0+(y1-y0)*f); oc.stroke(); }
    for(let k=0;k<5;k++){ const ph=(t*0.9+k*0.2)%1; const ang=-2.6+k*0.55; const r0=R*0.55, r1=R*1.02; const r=r0+(r1-r0)*(ph<0.5?ph*2:2-ph*2); const x=cx+Math.cos(ang)*r, y=cy+Math.sin(ang)*r;
      oc.strokeStyle='#ff4a2a'; oc.shadowColor='#ff4a2a'; oc.fillStyle='#ff4a2a'; oc.beginPath(); oc.arc(x,y,12,0,6.283); oc.fill(); }
    oc.restore(); }
  function days(a,t){ if(a<=0) return; const X=90,Y=1130,W=900,H=470; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(10,10,16,0.87)'; oc.beginPath(); oc.roundRect(X,Y,W,H,28); oc.fill();
    oc.textBaseline='middle'; oc.fillStyle='#ffd21a'; oc.font='800 30px Inter'; oc.fillText('SU VENERE (in giorni terrestri)',X+40,Y+55);
    const R=[['1 giorno',243,23.4,'#ffd21a'],['1 anno',225,24.2,'rgba(255,255,255,0.45)']];
    R.forEach((r,i)=>{ const y=Y+160+i*110, k=eo((t-r[2])/0.6); oc.fillStyle='#fff'; oc.font='600 36px Inter'; oc.fillText(r[0],X+40,y); const bw=(r[1]/243)*460*k; oc.fillStyle=r[3]; oc.beginPath(); oc.roundRect(X+250,y-22,Math.max(bw,2),44,10); oc.fill(); oc.fillStyle='#eee'; oc.font='800 34px Inter'; if(k>0.6) oc.fillText(String(r[1]),X+270+bw,y); });
    if(t>26.0){ oc.globalAlpha=a*eo((t-26.1)/0.4); oc.fillStyle='#ffd21a'; oc.font='800 34px Inter'; oc.fillText('gira al contrario → il Sole sorge a ovest',X+40,Y+H-50); }
    oc.restore(); }
  if(t<6.9){ const z=sm(t/6.9); cam=[V([5.6],[4.8],z)[0]*0.55,0.3,V([5.6],[4.8],z)[0]*0.83]; tgt=[0.6,0.35,0]; fov=1.5;
    const k=eo((t-3.2)/0.5)*(1-cl((t-6.6)/0.3)); S.e=[1.15,1.05,-0.6,0.3*k];
    ov.push(()=>{ if(t>3.2){ const M=project(cam,tgt,fov,[1.15,1.05,-0.6]); label(Math.min(M[0]-120,700),M[1]+330,'MERCURIO','più vicino ma meno caldo',k,1,M[0],M[1]+40); }
      if(t>5.0) label(380,1620,'VENERE','',eo((t-5.1)/0.3)*(1-cl((t-6.6)/0.3)),1,380,1480); }); }
  else if(t<15.2){ S.dim=0.25*eo((t-7.0)/0.5)*(1-cl((t-14.9)/0.3)); const z=sm((t-6.9)/8.3); cam=[V([2.6],[2.2],z)[0],0.2,V([3.9],[3.4],z)[0]]; tgt=[-0.45,0,0]; fov=1.5;
    ov.push(()=>{ const a=eo((t-7.4)/0.4)*(1-cl((t-14.9)/0.3)); thermo(a,t); if(t>11.5) lead(eo((t-11.6)/0.4)*(1-cl((t-14.9)/0.3)),t); }); }
  else if(t<22.4){ const z=sm((t-15.2)/7.2); cam=[0.0,0.0,V([5.0],[4.6],z)[0]]; tgt=[0,0,0]; fov=1.5;
    ov.push(()=>{ const C=project(cam,tgt,fov,[0,0,0]), E=project(cam,tgt,fov,[1,0,0]); const R=Math.abs(E[0]-C[0]); const a=eo((t-16.0)/0.4)*(1-cl((t-22.1)/0.3));
      greenhouse(C[0],C[1],R,a,t); label(540,1640,'CO₂: UNA COPERTA DI GAS','il calore entra ma non esce',a,1,540,1500); }); }
  else { S.rot=-(t-22.4)*0.25; const z=sm((t-22.4)/6.7); cam=[V([0.6],[1.2],z)[0],V([0.4],[0.2],z)[0],V([5.0],[4.6],z)[0]]; tgt=[0,0.55,0]; fov=1.5;
    if(t<ENDT+0.15) ov.push(()=>{ days(eo((t-22.8)/0.4)*(1-cl((t-28.8)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  VENERE'").replace("'Perché la Luna'","'Il pianeta'").replace("const s2='cambia forma?';","const s2='più caldo?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.0){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.7)/0.3));")
assert "'•  VENERE'" in tail2 and "tn<3.0" in tail2 and "più caldo?" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('venere.html','w').write(out)
j=open('luna.js').read().replace('luna.html','venere.html').replace('lu_${t}','ve_${t}').replace('T=39.0','T=34.5')
assert 'T=34.5' in j
open('venere.js','w').write(j)
