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
vec3 pframe(vec3 n){ vec3 q=n; q.xy=rot(uSpot)*q.xy; q.xz=rot(uRot)*q.xz; return q; }
vec3 jtex(vec3 n){ vec3 q=pframe(n);
  float f=fbm(q*4.); vec3 col=vec3(0.52,0.49,0.46)*(0.75+0.45*f);
  for(int i=0;i<14;i++){ vec3 c=normalize(vec3(h3(vec3(i,1,2))-0.5,h3(vec3(i,3,4))-0.5,h3(vec3(i,5,6))-0.5)); float r=0.06+0.12*h3(vec3(i,7,8)); float d=acos(clamp(dot(q,c),-1.,1.));
    col*=1.-0.35*smoothstep(r,r*0.7,d)+0.25*smoothstep(r*0.15,0.,abs(d-r)); }
  return col; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  { vec3 oc=-ro; float bb=dot(oc,rd); float d=length(oc-rd*bb); if(bb>0.){ float g=smoothstep(JR+0.06,JR,d)*step(JR,d); vec3 pc=ro+rd*bb; col+=vec3(0.4,0.85,0.95)*g*0.0*clamp(dot(normalize(pc),L)+0.4,0.,1.); } }
  float tj=sph(ro,rd,vec3(0),JR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(tj>0. && (te<0.||tj<te)){ vec3 p=ro+rd*tj, n=normalize(p); vec3 alb=jtex(n);
    float dif=clamp(dot(n,L),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=alb*dif*0.3+alb*0.004+vec3(0.5,0.5,0.5)*fr*0.0*clamp(dot(n,L)+0.35,0.,1.); }

  if(te>0. && (tj<0.||te<tj)){ vec3 p=ro+rd*te, n=normalize(p-uE.xyz);
    vec3 alb=vec3(0.45,0.43,0.41)*(0.7+0.5*fbm(n*6.));
    col=alb*clamp(dot(n,L),0.,1.)*0.4+vec3(0.2,0.4,1.)*pow(1.-clamp(dot(n,-rd),0.,1.),3.)*0.0; }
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
 {s:0.3,d:2.15,t:"Qual è il pianeta più vicino al Sole?",k:['Sole?']},
 {s:2.75,d:6.77,t:"È Mercurio, il più piccolo del Sistema Solare: è solo un po' più grande della nostra Luna.",k:['Mercurio,','piccolo','Luna.']},
 {s:9.8,d:6.05,t:"Fa un giro intorno al Sole in soli ottantotto giorni: un anno, là, dura meno di tre mesi!",k:['ottantotto','mesi!']},
 {s:16.15,d:8.72,t:"Non ha quasi atmosfera, così di giorno arriva a quattrocentotrenta gradi, e di notte scende a meno centottanta.",k:['atmosfera,','quattrocentotrenta','centottanta.']},
 {s:25.15,d:7.42,t:"E da un'alba all'altra passano centosettantasei giorni terrestri: più di due dei suoi anni!",k:['alba','centosettantasei','anni!']},
 {s:33.22,d:5.05,t:"",k:[]}];
const T_END=39.3, ENDT=32.92;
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
  let cam=[0,0.4,6.5],tgt=[0,0,0],fov=1.5; window.DOF=[1000,2000,0.0];
  const S={e:[0,0,0,0],rot:t*0.06,spot:0.0,dim:0};
  const ov=[];
  function txt(s,x,y,f,c,al){ oc.font=f; oc.fillStyle=c; oc.textAlign=al||'center'; oc.fillText(s,x,y); }
  function orbit(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.9)'; oc.beginPath(); oc.roundRect(60,560,960,1080,28); oc.fill();
    const cx=540, cy=1080; oc.strokeStyle='rgba(255,255,255,0.3)'; oc.lineWidth=3; oc.setLineDash([12,10]); [170,390].forEach(r=>{ oc.beginPath(); oc.ellipse(cx,cy,r,r*0.62,0,0,6.283); oc.stroke(); }); oc.setLineDash([]);
    const sg=oc.createRadialGradient(cx,cy,0,cx,cy,70); sg.addColorStop(0,'#fff6c8'); sg.addColorStop(0.5,'#ffc23a'); sg.addColorStop(1,'rgba(255,160,40,0)'); oc.fillStyle=sg; oc.beginPath(); oc.arc(cx,cy,70,0,6.283); oc.fill();
    const days=Math.max(0,(t-10.2))*40; const am=-Math.PI/2+days/88*6.283, ae=-Math.PI/2+days/365*6.283;
    oc.fillStyle='#b8aea4'; oc.beginPath(); oc.arc(cx+Math.cos(am)*170,cy+Math.sin(am)*170*0.62,16,0,6.283); oc.fill();
    oc.fillStyle='#3a86ff'; oc.beginPath(); oc.arc(cx+Math.cos(ae)*390,cy+Math.sin(ae)*390*0.62,22,0,6.283); oc.fill();
    txt('giorni passati: '+Math.min(365,Math.round(days)),540,700,'800 40px Inter','#fff');
    txt('MERCURIO: un anno = 88 giorni',540,1460,'900 44px Inter','#ffd21a'); txt('TERRA: un anno = 365 giorni',540,1530,'800 36px Inter','#8ec5ff');
    oc.restore(); }
  function temps(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const k1=eo((t-18.2)/0.5), k2=eo((t-21.6)/0.5);
    if(k1>0){ oc.globalAlpha=a*k1; oc.fillStyle='rgba(120,20,10,0.75)'; oc.beginPath(); oc.roundRect(600,1380,400,180,24); oc.fill(); txt('GIORNO',800,1440,'800 34px Inter','#ffd0b0'); txt('+430 °C',800,1520,'900 70px Inter','#ff7a4a'); }
    if(k2>0){ oc.globalAlpha=a*k2; oc.fillStyle='rgba(10,30,90,0.75)'; oc.beginPath(); oc.roundRect(80,1380,400,180,24); oc.fill(); txt('NOTTE',280,1440,'800 34px Inter','#cfe0ff'); txt('−180 °C',280,1520,'900 70px Inter','#6aa8ff'); }
    oc.restore(); }
  function solarday(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.88)'; oc.beginPath(); oc.roundRect(60,1080,960,520,28); oc.fill();
    const k=cl((t-25.4)/3.5); const hx=140+800*k; oc.fillStyle='#3a3530'; oc.fillRect(100,1300,880,8);
    const sy=1300-Math.sin(k*Math.PI)*170; const sg=oc.createRadialGradient(hx,sy,0,hx,sy,50); sg.addColorStop(0,'#fff6c8'); sg.addColorStop(0.5,'#ffc23a'); sg.addColorStop(1,'rgba(255,160,40,0)'); oc.save(); oc.beginPath(); oc.rect(60,1080,960,222); oc.clip(); oc.fillStyle=sg; oc.beginPath(); oc.arc(hx,sy,50,0,6.283); oc.fill(); oc.restore();
    txt('alba → alba',540,1150,'800 36px Inter','#fff'); txt(Math.round(176*cl((t-25.4)/4))+' giorni terrestri',540,1400,'900 60px Inter','#ffd21a');
    if(t>29.8){ oc.globalAlpha=a*eo((t-29.8)/0.4); txt('= 2 anni di Mercurio!',540,1500,'800 44px Inter','#fff'); }
    oc.restore(); }
  if(t<2.75){ const z=sm(t/2.75); cam=[0,0.4,V([11],[6.5],z)[0]]; }
  else if(t<9.8){ const z=sm((t-2.75)/1.2); cam=[V([0],[1.3],z)[0],0.4,V([6.5],[13.0],z)[0]]; tgt=[V([0],[1.3],z)[0],0,0]; S.e=[2.6,0,0,0.71*cl((t-4.6)/0.01)];
    ov.push(()=>{ const a=eo((t-4.8)/0.4)*(1-cl((t-9.5)/0.3)); if(a<=0) return; oc.save(); oc.globalAlpha=a; const M=project(cam,tgt,fov,[0,-1.25,0]), L2=project(cam,tgt,fov,[2.6,-1.25,0]); txt('MERCURIO',M[0],M[1]+30,'900 44px Inter','#ffd21a'); txt('4 879 km',M[0],M[1]+80,'700 32px Inter','#fff'); txt('LUNA',L2[0],L2[1]-30,'900 44px Inter','#cfe8ff'); txt('3 475 km',L2[0],L2[1]+20,'700 32px Inter','#fff'); oc.restore(); }); }
  else if(t<16.15){ cam=[0,0.4,6.5]; S.dim=0.45; ov.push(()=>{ orbit(eo((t-9.9)/0.4)*(1-cl((t-15.85)/0.3)),t); }); }
  else if(t<25.15){ const z=sm((t-16.15)/8); cam=[V([-1.2],[-0.6],z)[0],0.3,V([5.6],[5.2],z)[0]]; tgt=[0.4,0.3,0]; ov.push(()=>{ temps(1-cl((t-24.85)/0.3),t); }); }
  else { cam=[0,0.6,7.0]; tgt=[0,1.0,0]; S.dim=0.2*(1-cl((t-32.6)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ solarday(eo((t-25.25)/0.4)*(1-cl((t-32.6)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  MERCURIO'").replace("'Perché la Luna'","'Il pianeta più'").replace("const s2='cambia forma?';","const s2='vicino al Sole';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<2.6){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.3)/0.3));")
assert "MERCURIO" in tail2 and "tn<2.6" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('mercurio.html','w').write(out)
j=open('luna.js').read().replace('luna.html','mercurio.html').replace('lu_${t}','me_${t}').replace('T=39.0','T=39.3')
assert 'T=39.3' in j
open('mercurio.js','w').write(j)
