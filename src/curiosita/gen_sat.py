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
uniform vec4 uEarth; uniform float uDim;
out vec4 o;
const vec3 L=normalize(vec3(1.0,0.35,0.45)); const float SR=0.5; const float RI=0.62, RO=1.18; const vec3 SC=vec3(1.,0.9,1.);
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float h3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0., a=0.5; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=0.5; } return s; }
float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h1(i),h1(i+1.),f); }
float sph(vec3 ro, vec3 rd, vec3 c, float r){ vec3 oc=ro-c; float b=dot(oc,rd); float h=b*b-dot(oc,oc)+r*r; if(h<0.) return -1.; return -b-sqrt(h); }
float ell(vec3 ro, vec3 rd){ vec3 o2=ro/SC, d2=rd/SC; float a=dot(d2,d2), b=dot(o2,d2), c=dot(o2,o2)-SR*SR; float h=b*b-a*c; if(h<0.) return -1.; return (-b-sqrt(h))/a; }
vec4 ringCol(float r){ float x=(r-RI)/(RO-RI); if(x<0.||x>1.) return vec4(0);
  float d=0.55+0.45*n1(x*60.)*n1(x*13.+3.); d*=smoothstep(0.,0.04,x)*smoothstep(1.,0.96,x);
  d*=1.-0.85*smoothstep(0.60,0.615,x)*smoothstep(0.66,0.645,x);
  d*=mix(0.45,1.,smoothstep(0.1,0.3,x));
  vec3 c=mix(vec3(0.62,0.55,0.45),vec3(0.85,0.78,0.65),n1(x*30.+7.));
  return vec4(c,clamp(d,0.,0.95)); }
vec3 stars(vec3 rd){ vec3 c=vec3(0.004,0.005,0.012); vec3 q=rd*180.; vec3 id=floor(q); float h=h3(id); vec3 f=fract(q)-0.5;
  if(h>0.985){ c+=vec3(0.8,0.85,1.0)*smoothstep(0.25,0.0,length(f))*(h-0.985)*70.; } return c; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  float ts=ell(ro,rd);
  float te=uEarth.w>0.?sph(ro,rd,uEarth.xyz,uEarth.w):-1.;
  if(te>0. && (ts<0.||te<ts)){ vec3 p=ro+rd*te, n=normalize(p-uEarth.xyz); float land=smoothstep(0.5,0.56,fbm(n*2.5+3.)); vec3 alb=mix(vec3(0.03,0.08,0.2),vec3(0.15,0.2,0.08),land); alb=mix(alb,vec3(0.9),smoothstep(0.55,0.75,fbm(n*4.))*0.7);
    col=alb*clamp(dot(n,L),0.,1.)*2.+vec3(0.2,0.4,1.)*pow(1.-clamp(dot(n,-rd),0.,1.),3.)*0.5; }
  else if(ts>0.){
    vec3 p=ro+rd*ts, n=normalize(p/(SC*SC));
    float lat=p.y/(SR*SC.y); float w=fbm(vec3(lat*9.,p.x*1.2+uTime*0.03,p.z*1.2))*0.5+n1(lat*14.)*0.5;
    vec3 alb=mix(vec3(0.78,0.66,0.45),vec3(0.95,0.86,0.66),w); alb=mix(alb,vec3(0.6,0.5,0.36),smoothstep(0.75,0.95,abs(lat))*0.6);
    float dif=clamp(dot(n,L),0.,1.);
    float tr=-p.y/L.y; if(tr>0.){ vec3 q=p+L*tr; vec4 rc=ringCol(length(q.xz)); dif*=1.-rc.a*0.8; }
    col=alb*dif*0.62+alb*0.012+vec3(0.9,0.8,0.6)*pow(1.-clamp(dot(n,-rd),0.,1.),4.)*0.15*dif;
  }
  float tp=-ro.y/rd.y;
  if(tp>0.){ vec3 q=ro+rd*tp; float r=length(q.xz); vec4 rc=ringCol(r);
    float tFront=(ts>0.)?ts:1e9; if(te>0.) tFront=min(tFront,te);
    if(rc.a>0. && tp<tFront){
      float sh=ell(q+L*0.002,L)>0.?0.12:1.;
      float sp=0.85+0.4*h3(floor(q*900.))*smoothstep(0.6,1.,h3(floor(q*300.)+2.));
      vec3 c=rc.rgb*(0.2+0.75*abs(L.y))*sh*sp;
      col=mix(col,c,rc.a);
    }
  }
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
  gl.uniform4fv(u('uEarth'),S.earth); gl.uniform1f(u('uDim'),S.dim);
  gl.drawArrays(gl.TRIANGLES,0,3); }
'''
lines=r'''// ---------- timeline ----------
const LINES=[
 {s:0.3,d:3.98,t:"Lo sapevi che Saturno potrebbe galleggiare nell'acqua?",k:['galleggiare']},
 {s:4.6,d:3.69,t:"È il pianeta meno denso di tutto il Sistema Solare!",k:['meno','denso']},
 {s:8.6,d:8.33,t:"È enorme, largo quasi dieci volte la Terra, ma è fatto soprattutto di gas leggerissimi: idrogeno ed elio.",k:['dieci','gas','leggerissimi:']},
 {s:17.3,d:3.68,t:"Così, a parità di volume, pesa meno dell'acqua.",k:['meno','dell\'acqua.']},
 {s:21.3,d:8.38,t:"E i suoi anelli? Sono miliardi di pezzi di ghiaccio e roccia, grandi da un granello di sabbia fino a una casa.",k:['anelli?','ghiaccio','roccia,']},
 {s:30.0,d:5.61,t:"Certo, una vasca così grande non esiste... ma l'idea è fantastica!",k:['vasca','fantastica!']},
 {s:36.3,d:4.74,t:"",k:[]}];
const T_END=42.0, ENDT=36.0;
'''
draw=r'''
function seg2(A,B,col,w,a,dash){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.strokeStyle=col; oc.lineWidth=w; oc.lineCap='round'; oc.shadowColor=col; oc.shadowBlur=12; if(dash) oc.setLineDash(dash); oc.beginPath(); oc.moveTo(A[0],A[1]); oc.lineTo(B[0],B[1]); oc.stroke(); oc.restore(); }
function dens(a,t){ if(a<=0) return; const X=100,Y=1120,W=880,H=480; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(10,12,20,0.87)'; oc.beginPath(); oc.roundRect(X,Y,W,H,28); oc.fill();
  oc.fillStyle='#ffd21a'; oc.font='800 30px Inter'; oc.textBaseline='middle'; oc.fillText('DENSITÀ (g/cm³)',X+40,Y+55);
  const R=[['Terra',5.51,17.6,'rgba(255,255,255,0.35)'],['Acqua',1.00,18.1,'#5fb4ff'],['Saturno',0.69,18.6,'#ffd21a']];
  R.forEach((r,i)=>{ const y=Y+160+i*110, k=eo((t-r[2])/0.5); oc.fillStyle='#fff'; oc.font='600 36px Inter'; oc.fillText(r[0],X+40,y);
    const bw=(r[1]/5.51)*470*k; oc.fillStyle=r[3]; oc.beginPath(); oc.roundRect(X+240,y-22,Math.max(bw,3),44,10); oc.fill();
    oc.fillStyle='#eee'; oc.font='800 34px Inter'; if(k>0.6) oc.fillText(r[1].toFixed(2).replace('.',','),X+260+Math.max(bw,3),y); });
  if(t>19.4){ oc.globalAlpha=a*eo((t-19.5)/0.4); oc.fillStyle='#ffd21a'; oc.font='800 32px Inter'; oc.fillText('Saturno < acqua → galleggia!',X+40,Y+H-45); }
  oc.restore(); }
function water(a,t){ if(a<=0) return; const lvl=1920-a*780; oc.save(); oc.globalAlpha=0.72; const g=oc.createLinearGradient(0,lvl,0,1920); g.addColorStop(0,'rgba(80,170,255,0.75)'); g.addColorStop(1,'rgba(10,50,120,0.95)');
  oc.fillStyle=g; oc.beginPath(); oc.moveTo(0,1920); for(let x=0;x<=1080;x+=20){ oc.lineTo(x,lvl+Math.sin(x*0.02+t*3)*12+Math.sin(x*0.045-t*2)*7); } oc.lineTo(1080,1920); oc.fill();
  oc.globalAlpha=0.9; oc.strokeStyle='rgba(220,240,255,0.9)'; oc.lineWidth=4; oc.beginPath(); for(let x=0;x<=1080;x+=20){ const y=lvl+Math.sin(x*0.02+t*3)*12+Math.sin(x*0.045-t*2)*7; if(x===0) oc.moveTo(x,y); else oc.lineTo(x,y); } oc.stroke(); oc.restore(); }
window.draw=function(tn){ const t=tn;
  let cam,tgt,fov=1.5; window.DOF=[1000,2000,0.0];
  const S={earth:[0,0,0,0],dim:0};
  const ov=[]; const orb=(az,el,d)=>[Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d];
  if(t<8.6){ const z=sm(t/8.6); cam=orb(0.5+0.25*z,0.32-0.08*z,V([5.0],[4.0],z)[0]); tgt=[0,0,0]; fov=1.5;
    ov.push(()=>{ label(540,1560,'IL PIANETA MENO DENSO','',eo((t-5.4)/0.4)*(1-cl((t-8.3)/0.3)),1,540,1420); }); }
  else if(t<17.3){ const k=eo((t-9.6)/0.8); S.earth=[0.15,-0.78,0.75,0.053*k]; const z=sm((t-8.6)/8.7); cam=orb(0.75+0.15*z,0.24,V([3.9],[4.2],z)[0]); tgt=[0.05,-0.2,0.1]; fov=1.5;
    ov.push(()=>{ const E=project(cam,tgt,fov,[0.15,-0.78,0.75]); label(E[0]+60,E[1]-230,'TERRA','',eo((t-10.2)/0.4)*(1-cl((t-17.0)/0.3)),1,E[0],E[1]-12);
      if(t>11.6){ label(540,1640,'SATURNO ≈ 9,4 TERRE DI LARGHEZZA','',eo((t-11.7)/0.4)*(1-cl((t-17.0)/0.3)),1,540,1540); }
      if(t>14.0){ label(540,560,'IDROGENO + ELIO','',eo((t-14.1)/0.4)*(1-cl((t-17.0)/0.3)),1,540,680); } }); }
  else if(t<21.3){ S.dim=eo((t-17.4)/0.5)*(1-cl((t-21.0)/0.3))*0.55; cam=orb(0.9,0.24,4.2); tgt=[0.05,-0.2,0.1]; fov=1.5;
    ov.push(()=>{ dens(eo((t-17.4)/0.4)*(1-cl((t-21.0)/0.3)),t); }); }
  else if(t<30.0){ const z=sm((t-21.3)/8.7); cam=orb(V([0.9],[1.35],z)[0],V([0.24],[0.08],z)[0],V([4.2],[2.0],z)[0]); tgt=V([0.05,-0.2,0.1],[0.6,0,0.6],z); fov=1.5;
    ov.push(()=>{ label(540,1560,'GHIACCIO E ROCCIA','dal granello alla casa',eo((t-23.4)/0.4)*(1-cl((t-29.7)/0.3)),1,540,1420); }); }
  else { const z=sm((t-30.0)/2.0); cam=orb(0.6,0.16,V([3.4],[4.4],z)[0]); tgt=[0,0.25,0]; fov=1.5;
    if(t<ENDT+0.15) ov.push(()=>{ water(eo((t-30.6)/1.2)*(1-cl((t-35.7)/0.3)),t); label(540,520,'UNA VASCA GIGANTE?','',eo((t-31.8)/0.4)*(1-cl((t-35.7)/0.3)),1,540,640); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  SATURNO'").replace("'Perché la Luna'","'Saturno può'").replace("const s2='cambia forma?';","const s2='galleggiare?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<4.5){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.2)/0.3));")
assert "'•  SATURNO'" in tail2 and "tn<4.5" in tail2 and "galleggiare?" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('saturno.html','w').write(out)
j=open('luna.js').read().replace('luna.html','saturno.html').replace('lu_${t}','sa_${t}').replace('T=39.0','T=42.0')
assert 'T=42.0' in j
open('saturno.js','w').write(j)
