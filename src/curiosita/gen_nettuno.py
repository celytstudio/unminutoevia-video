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
  float lat=q.y; float w=fbm(vec3(q.x*2.,lat*14.,q.z*2.)+vec3(uTime*0.05,0,0));
  vec3 col=mix(vec3(0.10,0.22,0.62),vec3(0.22,0.42,0.85),0.5+0.5*sin(lat*11.+w*2.5));
  col=mix(col,vec3(0.75,0.85,1.0),smoothstep(0.62,0.7,w)*smoothstep(0.1,0.3,abs(lat+0.35))*0.5);
  vec3 sp=normalize(vec3(0.7,-0.35,0.62)); float ds=length((q-sp)*vec3(1.,1.8,1.)); col=mix(col,vec3(0.04,0.08,0.28),smoothstep(0.24,0.16,ds));
  return col; }
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ww=normalize(uCamTgt-uCamPos), uu=normalize(cross(ww,vec3(0,1,0))), vv=cross(uu,ww);
  vec3 rd=normalize(uv.x*uu+uv.y*vv+uFov*ww), ro=uCamPos;
  vec3 col=stars(rd);
  { vec3 oc=-ro; float bb=dot(oc,rd); float d=length(oc-rd*bb); if(bb>0.){ float g=smoothstep(JR+0.06,JR,d)*step(JR,d); vec3 pc=ro+rd*bb; col+=vec3(0.35,0.55,1.0)*g*0.5*clamp(dot(normalize(pc),L)+0.4,0.,1.); } }
  float tj=sph(ro,rd,vec3(0),JR), te=uE.w>0.?sph(ro,rd,uE.xyz,uE.w):-1.;
  if(tj>0. && (te<0.||tj<te)){ vec3 p=ro+rd*tj, n=normalize(p); vec3 alb=jtex(n);
    float dif=clamp(dot(n,L),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=alb*dif*0.55+alb*0.006+vec3(0.4,0.6,1.0)*fr*0.35*clamp(dot(n,L)+0.35,0.,1.); }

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
 {s:0.3,d:4.0,t:"Qual è il pianeta più ventoso del Sistema Solare?",k:['ventoso']},
 {s:4.6,d:9.18,t:"È Nettuno, il pianeta più lontano dal Sole: lassù i venti soffiano fino a duemila chilometri all'ora!",k:['Nettuno,','lontano','duemila']},
 {s:14.1,d:6.11,t:"È così lontano che la luce del Sole impiega più di quattro ore per arrivarci.",k:['luce','quattro','ore']},
 {s:20.5,d:5.24,t:"E per fare un solo giro intorno al Sole ci mette centosessantacinque anni.",k:['giro','centosessantacinque']},
 {s:26.05,d:6.97,t:"È stato scoperto prima con la matematica, e solo dopo con il telescopio, nel milleottocentoquarantasei!",k:['matematica,','telescopio,']},
 {s:33.67,d:5.05,t:"",k:[]}];
const T_END=39.7, ENDT=33.37;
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
  let cam=[0,0.6,7.5],tgt=[0,0,0],fov=1.5; window.DOF=[1000,2000,0.0];
  const S={e:[0,0,0,0],rot:t*0.35,spot:0.49,dim:0};
  const ov=[];
  function txt(s,x,y,f,c,al){ oc.font=f; oc.fillStyle=c; oc.textAlign=al||'center'; oc.fillText(s,x,y); }
  function panel(y,h){ oc.fillStyle='rgba(8,10,18,0.88)'; oc.beginPath(); oc.roundRect(60,y,960,h,28); oc.fill(); }
  function winds(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; panel(1160,460);
    const rows=[['🚗 auto in autostrada',130,'#9fb4c8'],['✈ aereo di linea',900,'#cfe0ff'],['💨 venti di Nettuno',2000,'#ffd21a']];
    rows.forEach((r,i)=>{ const k=eo((t-8.0-i*0.9)/0.8); const y=1250+i*120; txt(r[0],100,y,'800 34px Inter','#fff','left'); oc.fillStyle=r[2]; oc.beginPath(); oc.roundRect(100,y+16,800*r[1]/2000*k,40,10); oc.fill(); if(k>0.9){ if(r[1]>1500) txt('2.000 km/h',880,y+48,'900 32px Inter','#111','right'); else txt(r[1].toLocaleString('it-IT')+' km/h',110+800*r[1]/2000,y+48,'900 32px Inter',r[2],'left'); } });
    oc.restore(); }
  function light(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; panel(1100,520);
    const y=1300; oc.strokeStyle='rgba(255,255,255,0.25)'; oc.lineWidth=3; oc.beginPath(); oc.moveTo(150,y); oc.lineTo(940,y); oc.stroke();
    const sg=oc.createRadialGradient(150,y,0,150,y,60); sg.addColorStop(0,'#fff6c8'); sg.addColorStop(0.5,'#ffc23a'); sg.addColorStop(1,'rgba(255,160,40,0)'); oc.fillStyle=sg; oc.beginPath(); oc.arc(150,y,60,0,6.283); oc.fill();
    oc.fillStyle='#3a86ff'; oc.beginPath(); oc.arc(215,y,12,0,6.283); oc.fill(); txt('Terra',215,y+50,'800 28px Inter','#8ec5ff'); txt('8 min',215,y-30,'800 28px Inter','#8ec5ff');
    oc.fillStyle='#3b5fd8'; oc.beginPath(); oc.arc(920,y,24,0,6.283); oc.fill(); txt('Nettuno',920,y+60,'800 30px Inter','#9fb8ff');
    const k=cl((t-14.6)/4.0); const x=150+770*k; oc.fillStyle='#fff8d0'; oc.shadowColor='#ffe9a0'; oc.shadowBlur=24; oc.beginPath(); oc.arc(x,y,10,0,6.283); oc.fill(); oc.shadowBlur=0;
    txt('⏱ '+(k*4.1).toFixed(1).replace('.',',')+' ore',540,1180,'900 52px Inter','#ffd21a'); txt('4,5 miliardi di km',540,1480,'800 36px Inter','#fff');
    oc.restore(); }
  function orbit(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; panel(1060,560);
    const cx=540, cy=1350; oc.strokeStyle='rgba(255,255,255,0.3)'; oc.setLineDash([12,10]); oc.lineWidth=3; oc.beginPath(); oc.ellipse(cx,cy,380,150,0,0,6.283); oc.stroke(); oc.setLineDash([]);
    oc.fillStyle='#ffc23a'; oc.beginPath(); oc.arc(cx,cy,26,0,6.283); oc.fill();
    const k=cl((t-20.8)/4.4); const an=Math.PI/2+k*6.283; oc.fillStyle='#3b5fd8'; oc.beginPath(); oc.arc(cx+Math.cos(an)*380,cy+Math.sin(an)*150,22,0,6.283); oc.fill();
    txt(Math.round(165*k)+' anni',540,1135,'900 60px Inter','#ffd21a'); txt('un anno di Nettuno = 165 anni terrestri',540,1560,'800 32px Inter','#fff');
    oc.restore(); }
  function discovery(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; panel(1080,540);
    oc.save(); oc.translate(300,1360); oc.rotate(-0.06); oc.fillStyle='#f3ead2'; oc.fillRect(-170,-150,340,300); oc.fillStyle='#4a3a20'; oc.font='italic 700 30px Inter'; oc.textAlign='left'; ['F = G·m₁m₂/r²','x = 36,15 UA','λ = 326°'].forEach((s,i)=>oc.fillText(s,-145,-80+i*70)); oc.restore();
    const k=eo((t-29.0)/0.5); if(k>0){ oc.globalAlpha=a*k; oc.save(); oc.translate(760,1330); oc.rotate(-0.6); oc.fillStyle='#c9a46a'; oc.fillRect(-130,-28,260,56); oc.fillStyle='#222'; oc.beginPath(); oc.arc(130,0,26,0,6.283); oc.fill(); oc.restore(); }
    oc.globalAlpha=a; txt('✍ prima i calcoli',300,1170,'800 34px Inter','#fff'); if(k>0){ oc.globalAlpha=a*k; txt('🔭 poi il telescopio',760,1170,'800 34px Inter','#fff'); }
    if(t>30.6){ oc.globalAlpha=a*eo((t-30.6)/0.4); txt('1846',760,1560,'900 90px Inter','#ffd21a'); }
    oc.restore(); }
  if(t<4.6){ const z=sm(t/4.6); cam=[0,0.6,V([12],[7.5],z)[0]]; }
  else if(t<14.1){ const z=sm((t-4.6)/9.5); cam=[V([0],[1.0],z)[0],0.9,V([7.5],[8.5],z)[0]]; tgt=[0,0.9,0]; ov.push(()=>{ winds(eo((t-7.6)/0.4)*(1-cl((t-13.8)/0.3)),t); }); }
  else if(t<20.5){ cam=[1.0,0.9,8.5]; tgt=[0,0.9,0]; S.dim=0.3; ov.push(()=>{ light(eo((t-14.2)/0.4)*(1-cl((t-20.2)/0.3)),t); }); }
  else if(t<26.05){ cam=[1.0,0.9,8.5]; tgt=[0,0.9,0]; S.dim=0.3; ov.push(()=>{ orbit(eo((t-20.6)/0.4)*(1-cl((t-25.75)/0.3)),t); }); }
  else { cam=[1.0,0.9,8.5]; tgt=[0,0.9,0]; S.dim=0.3*(1-cl((t-33.0)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ discovery(eo((t-26.15)/0.4)*(1-cl((t-33.0)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  NETTUNO'").replace("'Perché la Luna'","'Il pianeta più'").replace("const s2='cambia forma?';","const s2='ventoso';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<4.4){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.1)/0.3));")
assert "NETTUNO" in tail2 and "tn<4.4" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('nettuno.html','w').write(out)
j=open('luna.js').read().replace('luna.html','nettuno.html').replace('lu_${t}','ne_${t}').replace('T=39.0','T=39.7')
assert 'T=39.7' in j
open('nettuno.js','w').write(j)
