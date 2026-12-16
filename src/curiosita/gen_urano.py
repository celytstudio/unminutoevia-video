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
  float lat=q.y; float bands=0.5+0.5*sin(lat*9.+fbm(q*3.)*1.2);
  vec3 col=mix(vec3(0.42,0.78,0.86),vec3(0.55,0.86,0.9),bands*0.35);
  col=mix(col,vec3(0.7,0.92,0.95),smoothstep(0.75,0.95,lat)*0.4);
  return col*(0.92+0.12*fbm(q*5.)); }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  { vec3 oc=-ro; float bb=dot(oc,rd); float d=length(oc-rd*bb); if(bb>0.){ float g=smoothstep(JR+0.06,JR,d)*step(JR,d); vec3 pc=ro+rd*bb; col+=vec3(0.4,0.85,0.95)*g*0.5*clamp(dot(normalize(pc),L)+0.4,0.,1.); } }
  float tj=sph(ro,rd,vec3(0),JR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(tj>0. && (te<0.||tj<te)){ vec3 p=ro+rd*tj, n=normalize(p); vec3 alb=jtex(n);
    float dif=clamp(dot(n,L),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=alb*dif*0.28+alb*0.006+vec3(0.5,0.9,1.0)*fr*0.35*clamp(dot(n,L)+0.35,0.,1.); }
  { vec3 A=vec3(-sin(uSpot),cos(uSpot),0.); float dn=dot(rd,A); if(abs(dn)>1e-4){ float tr=-dot(ro,A)/dn; if(tr>0. && (tj<0.||tr<tj)){ vec3 p=ro+rd*tr; float r=length(p); float ring=smoothstep(0.012,0.,abs(r-1.95))*0.9+smoothstep(0.02,0.,abs(r-1.75))*0.35+smoothstep(0.015,0.,abs(r-1.62))*0.3; float sh=sph(p,L,vec3(0),JR)>0.?0.25:1.; col+=vec3(0.75,0.8,0.85)*ring*0.5*sh; } } }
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
 {s:0.3,d:3.12,t:"Sai qual è il pianeta che gira rotolando su un fianco?",k:['fianco?']},
 {s:3.7,d:7.91,t:"È Urano! Il suo asse è inclinato di quasi novanta gradi, così gira su se stesso come una palla che rotola.",k:['Urano!','novanta','rotola.']},
 {s:11.9,d:6.87,t:"Per questo ogni polo ha circa quarantadue anni di luce, e poi quarantadue anni di buio.",k:['quarantadue','luce,','buio.']},
 {s:19.1,d:6.19,t:"Il suo colore azzurro viene dal metano, un gas che assorbe la luce rossa.",k:['azzurro','metano,','rossa.']},
 {s:25.6,d:6.0,t:"Ed è stato il primo pianeta scoperto con un telescopio, nel millesettecentottantuno!",k:['primo','telescopio,']},
 {s:32.25,d:5.05,t:"",k:[]}];
const T_END=38.3, ENDT=31.95;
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
  let cam=[0,0.4,5.2],tgt=[0,0,0],fov=1.5; window.DOF=[1000,2000,0.0];
  const S={e:[0,0,0,0],rot:t*0.5,spot:1.71,dim:0};
  const ov=[];
  function axis(tilt,a,col,txt){ if(a<=0) return; const A=[-Math.sin(tilt),Math.cos(tilt),0]; const P=project(cam,tgt,fov,[A[0]*1.6,A[1]*1.6,0]), Q=project(cam,tgt,fov,[-A[0]*1.6,-A[1]*1.6,0]);
    oc.save(); oc.globalAlpha=a; oc.strokeStyle=col; oc.lineWidth=6; oc.setLineDash([22,14]); oc.beginPath(); oc.moveTo(Q[0],Q[1]); oc.lineTo(P[0],P[1]); oc.stroke(); oc.setLineDash([]);
    if(txt){ oc.fillStyle=col; oc.font='900 54px Inter'; oc.textAlign='center'; oc.shadowColor='rgba(0,0,0,0.8)'; oc.shadowBlur=18; oc.fillText(txt,540,1520); } oc.restore(); }
  function orbit(a,t){ if(a<=0) return; const cx=540,cy=1080,R=380; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.88)'; oc.beginPath(); oc.roundRect(60,560,960,1080,28); oc.fill();
    oc.strokeStyle='rgba(255,255,255,0.3)'; oc.lineWidth=3; oc.setLineDash([12,10]); oc.beginPath(); oc.ellipse(cx,cy,R,R*0.6,0,0,6.283); oc.stroke(); oc.setLineDash([]);
    const sg=oc.createRadialGradient(cx,cy,0,cx,cy,60); sg.addColorStop(0,'#fff6c8'); sg.addColorStop(0.5,'#ffc23a'); sg.addColorStop(1,'rgba(255,160,40,0)'); oc.fillStyle=sg; oc.beginPath(); oc.arc(cx,cy,60,0,6.283); oc.fill();
    const an=Math.PI+(t-12.2)*0.46; const pts=[0,Math.PI].map(o=>an+o); const lab=['polo nord: LUCE','polo nord: BUIO'];
    [an].forEach(q=>{ const x=cx+Math.cos(q)*R, y=cy+Math.sin(q)*R*0.6; const dx=cx-x, dy=cy-y; const dl=Math.hypot(dx,dy);
      oc.save(); oc.translate(x,y); oc.fillStyle='#1d3a40'; oc.beginPath(); oc.arc(0,0,40,0,6.283); oc.fill();
      oc.save(); oc.beginPath(); oc.arc(0,0,40,0,6.283); oc.clip(); oc.fillStyle='#8fe3ee'; oc.beginPath(); oc.arc(dx/dl*40,dy/dl*40,62,0,6.283); oc.fill(); oc.restore();
      oc.strokeStyle='#ffd21a'; oc.lineWidth=5; oc.beginPath(); oc.moveTo(-62,0); oc.lineTo(62,0); oc.stroke(); oc.fillStyle='#ffd21a'; oc.beginPath(); oc.moveTo(72,0); oc.lineTo(56,-10); oc.lineTo(56,10); oc.fill();
      oc.restore(); const lit=dx>0; oc.fillStyle=lit?'#ffd21a':'#9fb4c8'; oc.font='800 34px Inter'; oc.textAlign='center'; oc.font='900 44px Inter'; oc.fillText(lit?'polo nord ☀ 42 anni di LUCE':'polo nord ☾ 42 anni di BUIO',540,700); });
    oc.fillStyle='#fff'; oc.font='800 36px Inter'; oc.textAlign='center'; oc.fillText('SOLE',cx,cy+100); oc.fillStyle='#cfe8ff'; oc.fillText('un giro intorno al Sole = 84 anni',540,1560);
    oc.restore(); }
  function spectrum(a,t){ if(a<=0) return; const X=110,Y=1180,W=860; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.86)'; oc.beginPath(); oc.roundRect(X-40,Y-80,W+80,480,28); oc.fill();
    const cols=['#7b3cff','#2f6bff','#22c3e6','#3fd16a','#f2e34a','#ff9b2f','#ff3b30']; const bw=W/7; oc.font='800 34px Inter'; oc.textAlign='center';
    oc.fillStyle='#fff'; oc.fillText('luce del Sole',X+W/2,Y-25);
    cols.forEach((c,i)=>{ oc.fillStyle=c; oc.fillRect(X+i*bw,Y,bw-6,70); });
    const k=eo((t-21.5)/0.6); cols.forEach((c,i)=>{ const keep=i<4?1:(1-k*(i===4?0.4:0.9)); oc.globalAlpha=a*keep; oc.fillStyle=c; oc.fillRect(X+i*bw,Y+200,bw-6,70); }); oc.globalAlpha=a;
    oc.fillStyle='#8fe3ee'; oc.fillText('⬇  metano (CH₄)  ⬇',X+W/2,Y+150);
    if(k>0.3){ oc.fillStyle='#ff6b5f'; oc.fillText('il rosso viene assorbito',X+W*0.78,Y+330); oc.fillStyle='#8fe3ee'; oc.fillText('torna l\'azzurro',X+W*0.24,Y+330); }
    oc.restore(); }
  function herschel(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.fillStyle='rgba(8,10,18,0.86)'; oc.beginPath(); oc.roundRect(90,1050,900,560,28); oc.fill();
    oc.save(); oc.translate(330,1360); oc.rotate(-0.6); oc.fillStyle='#c9a46a'; oc.fillRect(-150,-34,300,68); oc.fillStyle='#8a6a3a'; oc.fillRect(140,-44,30,88); oc.fillStyle='#222'; oc.beginPath(); oc.arc(170,0,30,0,6.283); oc.fill(); oc.restore();
    oc.strokeStyle='#8a6a3a'; oc.lineWidth=10; oc.beginPath(); oc.moveTo(300,1390); oc.lineTo(230,1540); oc.moveTo(300,1390); oc.lineTo(380,1540); oc.stroke();
    const k=eo((t-27.0)/0.5); oc.textAlign='left'; oc.fillStyle='#ffd21a'; oc.font='900 120px Inter'; oc.fillText('1781',560,1300); oc.globalAlpha=a*k; oc.fillStyle='#fff'; oc.font='800 36px Inter'; oc.fillText('William Herschel',560,1370); oc.fillStyle='#cfe8ff'; oc.font='700 32px Inter'; oc.fillText('primo pianeta scoperto',560,1440); oc.fillText('con un telescopio',560,1485);
    oc.restore(); }
  if(t<3.7){ const z=sm(t/3.7); cam=[0,0.6,V([13.0],[9.5],z)[0]]; S.spot=1.71; }
  else if(t<11.9){ cam=[0,0.5,9.5]; const k=sm((t-6.0)/1.6); S.spot=0.41+(1.71-0.41)*k;
    ov.push(()=>{ const a=eo((t-4.0)/0.4)*(1-cl((t-11.6)/0.3)); axis(S.spot,a*1,k<0.5?'#7fd0ff':'#ffd21a',k<0.05?'Terra: 23°':(k>0.95?'Urano: 98°':Math.round(23+75*k)+'°')); }); }
  else if(t<19.1){ cam=[0,0.5,9.5]; S.dim=0.4; ov.push(()=>{ orbit(eo((t-12.0)/0.4)*(1-cl((t-18.8)/0.3)),t); }); }
  else if(t<25.6){ const z=sm((t-19.1)/6.5); cam=[V([1.5],[2.5],z)[0],1.0,V([8.5],[7.8],z)[0]]; tgt=[0,1.1,0]; ov.push(()=>{ spectrum(eo((t-19.4)/0.4)*(1-cl((t-25.3)/0.3)),t); }); }
  else { cam=[2.5,1.0,7.8]; tgt=[0,1.1,0]; S.dim=0.25*(1-cl((t-31.6)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ herschel(eo((t-25.7)/0.4)*(1-cl((t-31.6)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  URANO'").replace("'Perché la Luna'","'Il pianeta che'").replace("const s2='cambia forma?';","const s2='rotola sul fianco';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<3.4){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.1)/0.3));")
assert "URANO" in tail2 and "tn<3.4" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('urano.html','w').write(out)
j=open('luna.js').read().replace('luna.html','urano.html').replace('lu_${t}','ur_${t}').replace('T=39.0','T=38.3')
assert 'T=38.3' in j
open('urano.js','w').write(j)
