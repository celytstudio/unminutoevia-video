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
 {s:0.3,d:1.85,t:"Perché il cielo è azzurro?",k:['azzurro?']},
 {s:2.45,d:5.73,t:"La luce del Sole sembra bianca, ma dentro contiene tutti i colori dell'arcobaleno.",k:['bianca,','colori','arcobaleno.']},
 {s:8.5,d:7.91,t:"Quando attraversa l'aria, le minuscole molecole sparpagliano soprattutto la luce blu, in tutte le direzioni.",k:['molecole','blu,','direzioni.']},
 {s:16.7,d:5.11,t:"Così, ovunque guardi, ti arriva luce azzurra.",k:['ovunque','azzurra.']},
 {s:22.1,d:9.18,t:"Al tramonto, invece, la luce fa molta più strada nell'aria: il blu si perde per via, e restano il rosso e l'arancione!",k:['tramonto,','strada','rosso','arancione!']},
 {s:31.93,d:5.05,t:"",k:[]}];
const T_END=38.0, ENDT=31.63;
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
  const ov=[]; const RB=['#ff3b30','#ff9b2f','#f2e34a','#3fd16a','#22c3e6','#2f6bff','#7b3cff'];
  function arrowL(x0,y0,x1,y1,c,w){ oc.strokeStyle=c; oc.fillStyle=c; oc.lineWidth=w; oc.beginPath(); oc.moveTo(x0,y0); oc.lineTo(x1,y1); oc.stroke(); const an=Math.atan2(y1-y0,x1-x0); oc.beginPath(); oc.moveTo(x1+Math.cos(an)*w*2.2,y1+Math.sin(an)*w*2.2); oc.lineTo(x1+Math.cos(an+2.4)*w*2.2,y1+Math.sin(an+2.4)*w*2.2); oc.lineTo(x1+Math.cos(an-2.4)*w*2.2,y1+Math.sin(an-2.4)*w*2.2); oc.fill(); }
  function panel(a){ oc.fillStyle='rgba(8,10,18,0.88)'; oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.fill(); }
  function spectrum(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; panel();
    const sg=oc.createRadialGradient(200,900,0,200,900,110); sg.addColorStop(0,'#fffbe8'); sg.addColorStop(0.45,'#ffd36a'); sg.addColorStop(1,'rgba(255,190,60,0)'); oc.fillStyle=sg; oc.beginPath(); oc.arc(200,900,110,0,6.283); oc.fill();
    const k=eo((t-4.6)/0.8); const sx=520, sy=1000;
    oc.strokeStyle='#ffffff'; oc.lineWidth=18; oc.shadowColor='#fff'; oc.shadowBlur=20; oc.beginPath(); oc.moveTo(270,930); oc.lineTo(sx,sy); oc.stroke(); oc.shadowBlur=0;
    RB.forEach((c,i)=>{ const ang=-0.35+i*0.11; const L=420*k; oc.strokeStyle=c; oc.lineWidth=14; oc.beginPath(); oc.moveTo(sx,sy); oc.lineTo(sx+Math.cos(ang)*L,sy+Math.sin(ang)*L+120*k*0); oc.stroke(); });
    oc.fillStyle='#fff'; oc.font='800 40px Inter'; oc.textAlign='center'; oc.fillText('luce "bianca"',330,1150); if(k>0.6){ oc.fillStyle='#ffd21a'; oc.fillText('= tutti i colori!',780,1350); }
    oc.restore(); }
  function scatter(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; panel();
    const y=1060; const k=cl((t-8.8)/2.0); const xe=100+880*k;
    RB.slice(0,4).forEach((c,i)=>{ oc.strokeStyle=c; oc.lineWidth=6; oc.beginPath(); oc.moveTo(100,y-21+i*6); oc.lineTo(xe,y-21+i*6); oc.stroke(); });
    const mols=[[260,1020],[420,1110],[560,990],[700,1090],[840,1030]];
    mols.forEach((m,j)=>{ if(xe<m[0]) return; const ph=((t-9)*1.2+j*0.37)%1; for(let d=0;d<8;d++){ const an=d/8*6.283+j; const r0=26, r1=26+110*ph; oc.globalAlpha=a*(1-ph); arrowL(m[0]+Math.cos(an)*r0,m[1]+Math.sin(an)*r0,m[0]+Math.cos(an)*r1,m[1]+Math.sin(an)*r1,'#3d8bff',6); } oc.globalAlpha=a;
      oc.fillStyle='#e8f0ff'; oc.beginPath(); oc.arc(m[0],m[1],16,0,6.283); oc.fill(); });
    RB.slice(4).forEach((c,i)=>{ oc.strokeStyle=c; oc.lineWidth=6; oc.globalAlpha=a*0.5; oc.beginPath(); oc.moveTo(100,y+3+i*6); oc.lineTo(Math.min(xe,280),y+3+i*6); oc.stroke(); }); oc.globalAlpha=a;
    oc.fillStyle='#fff'; oc.font='800 38px Inter'; oc.textAlign='center'; oc.fillText('molecole d\'aria',540,1330); oc.fillStyle='#6aa8ff'; oc.font='900 46px Inter'; oc.fillText('il BLU rimbalza ovunque',540,1420); oc.fillStyle='#ffcf7a'; oc.font='700 32px Inter'; oc.fillText('rosso e giallo vanno quasi dritti',540,1480);
    oc.restore(); }
  function observer(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,'#1e5fd0'); g.addColorStop(1,'#8cc4ff'); oc.fillStyle=g; oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.fill();
    oc.fillStyle='#2f7d3a'; oc.fillRect(60,1450,960,170); const px=540, py=1450;
    oc.fillStyle='#1a1a1a'; oc.beginPath(); oc.arc(px,py-150,30,0,6.283); oc.fill(); oc.fillRect(px-20,py-118,40,80); oc.fillRect(px-20,py-40,14,40); oc.fillRect(px+6,py-40,14,40);
    for(let i=0;i<9;i++){ const an=-Math.PI+0.15+i*(Math.PI-0.3)/8; const ph=((t-16.7)*0.8+i*0.13)%1; const R0=560*(1-ph)+60, R1=R0-90; oc.globalAlpha=a*Math.min(1,ph*4); arrowL(px+Math.cos(an)*R0,py-150+Math.sin(an)*R0,px+Math.cos(an)*R1,py-150+Math.sin(an)*R1,'#ffffff',7); }
    oc.globalAlpha=a; oc.fillStyle='#fff'; oc.font='900 54px Inter'; oc.textAlign='center'; oc.fillText('blu da tutte le parti',540,700);
    oc.restore(); }
  function sunset(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; const sk=cl((t-27.0)/2.0); const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,sk>0?'rgb('+Math.round(30+60*sk)+','+Math.round(60-20*sk)+','+Math.round(130-60*sk)+')':'#1e3c80'); g.addColorStop(1,'rgb('+Math.round(40+215*sk)+','+Math.round(60+70*sk)+','+Math.round(140-100*sk)+')'); oc.fillStyle=g; oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.fill();
    oc.save(); oc.beginPath(); oc.roundRect(60,560,960,1060,28); oc.clip();
    const cx=540, cy=2350, R=1000; oc.fillStyle='rgba(90,170,255,0.25)'; oc.beginPath(); oc.arc(cx,cy,R+260,0,6.283); oc.fill(); oc.fillStyle='#1f5a2a'; oc.beginPath(); oc.arc(cx,cy,R,0,6.283); oc.fill();
    const ox=540, oy=cy-R; oc.fillStyle='#111'; oc.beginPath(); oc.arc(ox,oy-26,12,0,6.283); oc.fill(); oc.fillRect(ox-7,oy-14,14,14);
    const k1=eo((t-22.4)/0.5), k2=eo((t-24.8)/0.6);
    if(k1>0){ oc.globalAlpha=a*k1*(1-0.6*k2); oc.fillStyle='#fff2b0'; oc.beginPath(); oc.arc(540,640,44,0,6.283); oc.fill(); arrowL(540,690,540,oy-60,'#fffbe8',10); oc.fillStyle='#fff'; oc.font='800 34px Inter'; oc.textAlign='left'; oc.fillText('mezzogiorno: poca aria',570,860); }
    if(k2>0){ oc.globalAlpha=a*k2; const sx=110, sy=oy-40; const gr=oc.createLinearGradient(sx,sy,ox,oy); gr.addColorStop(0,'#fffbe8'); gr.addColorStop(0.5,'#ffb347'); gr.addColorStop(1,'#ff4a2a'); oc.fillStyle='#ff8a3a'; oc.beginPath(); oc.arc(sx,sy,46,0,6.283); oc.fill(); oc.strokeStyle=gr; oc.lineWidth=12; oc.beginPath(); oc.moveTo(sx+50,sy); oc.lineTo(ox-50,oy-30); oc.stroke();
      for(let i=0;i<5;i++){ const x=sx+90+i*70, y=sy-4-i*0; const ph=((t-25)*1.0+i*0.2)%1; oc.globalAlpha=a*k2*(1-ph); arrowL(x,y,x+(i%2?40:-30)*ph*2,y-80*ph-20,'#3d8bff',5); } oc.globalAlpha=a*k2;
      oc.fillStyle='#fff'; oc.font='800 34px Inter'; oc.textAlign='left'; oc.fillText('tramonto: tanta aria!',120,1180); oc.fillStyle='#9cc4ff'; oc.font='700 30px Inter'; oc.fillText('il blu si perde per strada',120,1230); }
    oc.restore(); oc.restore(); }
  if(t<2.45){ const z=sm(t/2.45); cam=[-0.6,V([0.75],[0.65],z)[0],V([1.8],[1.6],z)[0]]; tgt=[-0.25,0.85,0]; }
  else if(t<8.5){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ spectrum(eo((t-2.6)/0.4)*(1-cl((t-8.2)/0.3)),t); }); }
  else if(t<16.7){ S.dim=0.3; cam=[-0.45,0.8,1.5]; ov.push(()=>{ scatter(eo((t-8.6)/0.4)*(1-cl((t-16.4)/0.3)),t); }); }
  else if(t<22.1){ S.dim=0.3; ov.push(()=>{ observer(eo((t-16.8)/0.4)*(1-cl((t-21.8)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-31.3)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ sunset(eo((t-22.2)/0.4)*(1-cl((t-31.3)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  CIELO'").replace("'Perché la Luna'","'Perché il cielo'").replace("const s2='cambia forma?';","const s2='è azzurro?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<2.4){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-2.1)/0.3));")
assert "CIELO" in tail2 and "tn<2.4" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('cielo.html','w').write(out)
j=open('luna.js').read().replace('luna.html','cielo.html').replace('lu_${t}','cb_${t}').replace('T=39.0','T=38.0')
assert 'T=38.0' in j
open('cielo.js','w').write(j)
