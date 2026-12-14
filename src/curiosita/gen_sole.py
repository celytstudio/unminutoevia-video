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
uniform vec4 uE; uniform float uDim;
out vec4 o;
const float SR=1.0;
float h3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0., a=0.5; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=0.5; } return s; }
float vor(vec3 p){ vec3 i=floor(p), f=fract(p); float d=1.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z); vec3 r=g+vec3(h3(i+g),h3(i+g+7.),h3(i+g+13.))-f; d=min(d,dot(r,r)); } return sqrt(d); }
float sph(vec3 ro, vec3 rd, vec3 c, float r){ vec3 oc=ro-c; float b=dot(oc,rd); float h=b*b-dot(oc,oc)+r*r; if(h<0.) return -1.; return -b-sqrt(h); }
vec3 stars(vec3 rd){ vec3 c=vec3(0.004,0.005,0.012); vec3 q=rd*180.; vec3 id=floor(q); float h=h3(id); vec3 f=fract(q)-0.5;
  if(h>0.985){ c+=vec3(0.8,0.85,1.0)*smoothstep(0.25,0.0,length(f))*(h-0.985)*70.; } return c; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  { float b=dot(-ro,rd); vec3 pc=ro+rd*b; float d=length(pc); if(b>0. && d>SR){ float x=d-SR; float an=atan(pc.y,pc.x);
      float cor=exp(-x*3.)*0.55+exp(-x*14.)*1.1; cor*=0.75+0.5*fbm(vec3(an*3.,x*4.-uTime*0.2,1.));
      float prom=smoothstep(0.55,0.8,fbm(vec3(an*6.,uTime*0.1,2.)))*exp(-x*18.)*2.0;
      col+=(vec3(1.0,0.55,0.18)*cor+vec3(1.0,0.35,0.1)*prom)*0.32; } }
  float ts=sph(ro,rd,vec3(0),SR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(ts>0. && (te<0.||ts<te)){ vec3 p=ro+rd*ts, n=normalize(p);
    float g=vor(n*28.+vec3(0,uTime*0.05,0)); float gran=smoothstep(0.0,0.65,g);
    float big=fbm(n*4.+vec3(uTime*0.03));
    float spot=smoothstep(0.72,0.78,fbm(n*2.3+9.));
    float mu=clamp(dot(n,-rd),0.,1.); float limb=0.35+0.65*pow(mu,0.6);
    vec3 c=mix(vec3(2.6,1.7,0.7),vec3(1.5,0.65,0.15),gran*0.75)*(0.85+0.3*big);
    c=mix(c,vec3(0.15,0.05,0.01),spot);
    col=c*limb*0.33; }
  if(te>0. && (ts<0.||te<ts)){ vec3 p=ro+rd*te, n=normalize(p-uE.xyz); vec3 L=normalize(-uE.xyz);
    float land=smoothstep(0.5,0.56,fbm(n*2.5+3.)); vec3 alb=mix(vec3(0.03,0.08,0.2),vec3(0.15,0.2,0.08),land); alb=mix(alb,vec3(0.9),smoothstep(0.55,0.75,fbm(n*4.))*0.7);
    col=alb*clamp(dot(n,L),0.,1.)*2.2+vec3(0.2,0.4,1.)*pow(1.-clamp(dot(n,-rd),0.,1.),3.)*0.6; }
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
  gl.uniform4fv(u('uE'),S.e); gl.uniform1f(u('uDim'),S.dim);
  gl.drawArrays(gl.TRIANGLES,0,3); }
'''
lines=r'''// ---------- timeline ----------
const LINES=[
 {s:0.3,d:3.04,t:"Quanto è grande il Sole, davvero?",k:['grande']},
 {s:3.6,d:2.70,t:"Preparati, perché è gigantesco!",k:['gigantesco!']},
 {s:6.6,d:4.72,t:"Il suo diametro è circa centonove volte quello della Terra.",k:['centonove']},
 {s:11.6,d:3.45,t:"E dentro ci starebbero più di un milione di Terre!",k:['milione']},
 {s:15.4,d:9.83,t:"Ed è lontanissimo: circa centocinquanta milioni di chilometri. La sua luce, per arrivare fino a noi, impiega poco più di otto minuti.",k:['centocinquanta','luce,','otto']},
 {s:25.5,d:4.69,t:"Quindi il Sole che vedi in cielo... è quello di otto minuti fa!",k:['otto','fa!']},
 {s:30.9,d:4.50,t:"",k:[]}];
const T_END=36.5, ENDT=30.6;
'''
draw=r'''
function seg2(A,B,col,w,a,dash){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.strokeStyle=col; oc.lineWidth=w; oc.lineCap='round'; oc.shadowColor=col; oc.shadowBlur=12; if(dash) oc.setLineDash(dash); oc.beginPath(); oc.moveTo(A[0],A[1]); oc.lineTo(B[0],B[1]); oc.stroke(); oc.restore(); }
function fmt(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
function bigNum(txt,sub,a){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.textAlign='center'; oc.textBaseline='middle'; oc.shadowColor='rgba(0,0,0,0.8)'; oc.shadowBlur=24;
  oc.fillStyle='#ffd21a'; oc.font='900 120px Inter'; oc.fillText(txt,540,1480); oc.fillStyle='#fff'; oc.font='800 40px Inter'; oc.fillText(sub,540,1580); oc.restore(); }
function travel(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(6,8,16,0.9)'; oc.fillRect(0,0,1080,1920);
  const sx=540, sy=620, ex=540, ey=1500; const rg=oc.createRadialGradient(sx,sy,10,sx,sy,190); rg.addColorStop(0,'#fff6c8'); rg.addColorStop(0.45,'#ffb52e'); rg.addColorStop(1,'rgba(255,120,20,0)'); oc.fillStyle=rg; oc.beginPath(); oc.arc(sx,sy,190,0,6.283); oc.fill();
  oc.fillStyle='#3a86ff'; oc.beginPath(); oc.arc(ex,ey,16,0,6.283); oc.fill(); oc.fillStyle='#fff'; oc.font='800 30px Inter'; oc.textAlign='left'; oc.fillText('TERRA',ex+34,ey+10); oc.fillText('SOLE',sx+150,sy-120);
  oc.setLineDash([16,14]); oc.strokeStyle='rgba(255,255,255,0.35)'; oc.lineWidth=3; oc.beginPath(); oc.moveTo(sx,sy+110); oc.lineTo(ex,ey-30); oc.stroke(); oc.setLineDash([]);
  oc.textAlign='right'; oc.fillStyle='#8fd3ff'; oc.font='800 34px Inter'; oc.fillText('150 milioni di km',sx-30,(sy+ey)/2);
  const k=cl((t-19.0)/5.0); const by=sy+110+(ey-30-sy-110)*k; if(t>19.0){ oc.strokeStyle='#ffe57a'; oc.lineWidth=10; oc.shadowColor='#ffd21a'; oc.shadowBlur=30; oc.beginPath(); oc.moveTo(sx,Math.max(sy+110,by-160)); oc.lineTo(sx,by); oc.stroke(); oc.shadowBlur=0; }
  const sec=500*k; const mm=Math.floor(sec/60), ss=Math.floor(sec%60); oc.textAlign='center'; oc.fillStyle='#ffd21a'; oc.font='900 96px Inter'; oc.fillText(`${mm}:${ss.toString().padStart(2,'0')}`,540,1700);
  oc.fillStyle='#fff'; oc.font='700 32px Inter'; oc.fillText('minuti di viaggio della luce',540,1780); oc.restore(); }
window.draw=function(tn){ const t=tn;
  let cam,tgt,fov=1.5; window.DOF=[1000,2000,0.0];
  const S={e:[0,0,0,0],dim:0};
  const ov=[];
  if(t<6.6){ const z=sm(t/6.6); cam=[V([0.5],[0.2],z)[0],V([0.55],[0.0],z)[0],V([1.55],[5.2],z)[0]]; tgt=V([0.3,0.45,0],[0,0,0],z); fov=1.5; }
  else if(t<15.4){ const er=1/109; S.e=[1.25,0.0,0.0,er*eo((t-7.0)/0.5)]; cam=[0.25,0,5.8]; tgt=[0.25,0,0]; fov=1.5;
    if(t>11.5) { cam=[0,0,5.8]; tgt=[0,0,0]; }
    ov.push(()=>{ if(t<11.6){ const E=project(cam,tgt,fov,[1.25,0,0]); label(E[0]-40,E[1]-300,'TERRA','',eo((t-7.4)/0.4)*(1-cl((t-11.3)/0.3)),1,E[0],E[1]-6);
        const A=project(cam,tgt,fov,[-1,0,0]), B=project(cam,tgt,fov,[1,0,0]); const n=Math.floor(109*cl((t-8.6)/2.2)); const step=(B[0]-A[0])/109;
        oc.save(); oc.fillStyle='#3a86ff'; oc.strokeStyle='rgba(255,255,255,0.8)'; oc.lineWidth=1; for(let i=0;i<n;i++){ oc.beginPath(); oc.arc(A[0]+step*(i+0.5),A[1],step*0.48,0,6.283); oc.fill(); } oc.restore();
        if(t>8.6) bigNum(`${Math.min(109,n)}`,'TERRE IN FILA',eo((t-8.7)/0.3)*(1-cl((t-11.3)/0.3))); }
      else { const n=1300000*sm((t-11.8)/2.6); bigNum(fmt(n),'TERRE DENTRO IL SOLE',eo((t-11.7)/0.3)*(1-cl((t-15.1)/0.3))); } }); }
  else if(t<25.5){ cam=[0,0,5.2]; tgt=[0,0,0]; fov=1.5; ov.push(()=>{ travel(eo((t-15.5)/0.5)*(1-cl((t-25.2)/0.3)),t); }); }
  else { const z=sm((t-25.5)/5); cam=[0,V([0.2],[0.0],z)[0],V([4.6],[3.6],z)[0]]; tgt=[0,0,0]; fov=1.5;
    if(t<ENDT+0.15) ov.push(()=>{ label(540,1580,'QUELLO DI 8 MINUTI FA!','',eo((t-27.6)/0.4),1,540,1440); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  SOLE'").replace("'Perché la Luna'","'Quanto è grande'").replace("const s2='cambia forma?';","const s2='il Sole?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.5){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.2)/0.3));")
assert "'•  SOLE'" in tail2 and "tn<3.5" in tail2 and "il Sole?" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('sole.html','w').write(out)
j=open('luna.js').read().replace('luna.html','sole.html').replace('lu_${t}','so_${t}').replace('T=39.0','T=36.5')
assert 'T=36.5' in j
open('sole.js','w').write(j)
