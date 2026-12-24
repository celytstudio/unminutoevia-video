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
 {s:0.3,d:6.19,t:"Le renne cambiano il colore degli occhi: d'estate sono dorati, d'inverno diventano blu!",k:['occhi:','dorati,','blu!']},
 {s:6.79,d:6.58,t:"Il blu le aiuta a catturare più luce, nelle lunghe notti buie dell'Artico.",k:['luce,','notti',"dell'Artico."]},
 {s:13.67,d:7.98,t:"E vedono la luce ultravioletta, che noi non vediamo: così trovano i licheni da mangiare, anche nella neve.",k:['ultravioletta,','licheni','neve.']},
 {s:21.95,d:6.97,t:"Il loro naso è pieno di piccoli vasi sanguigni, che lo scaldano e lo fanno diventare un po' rosso.",k:['naso','sanguigni,','rosso.']},
 {s:29.22,d:9.61,t:"E a Natale i maschi hanno già perso le corna... quindi le renne di Babbo Natale sono probabilmente femmine!",k:['maschi','corna...','femmine!']},
 {s:39.48,d:4.23,t:"",k:[]}];
const T_END=45.5, ENDT=39.18;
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
  function clip(){ oc.beginPath(); oc.roundRect(60,560,960,1060,28); }
  function hr(i){ const r=Math.sin(i*12.9898)*43758.5453; return r-Math.floor(r); }
  function pop(st){ const k=1+0.07*(1-eo((t-st)/0.35)); oc.translate(540,1090); oc.scale(k,k); oc.translate(-540,-1090); }
  function bg(top,bot){ const g=oc.createLinearGradient(0,560,0,1620); g.addColorStop(0,top); g.addColorStop(1,bot); oc.fillStyle=g; clip(); oc.fill(); }
  function snow(n,sp){ for(let i=0;i<n;i++){ const x=60+((hr(i)*960+Math.sin(t+i)*20)%960), y=560+((hr(i+40)*1060+t*sp*(0.5+hr(i+7)))%1060); oc.fillStyle='rgba(255,255,255,0.8)'; oc.beginPath(); oc.arc(x,y,2+hr(i+3)*3,0,6.283); oc.fill(); } }
  const BR='#8a5a34', BRD='#5e3a1e', FUR='#e9dcc6';
  function antler(side,s){ oc.save(); oc.scale(side,1); oc.strokeStyle='#d9c7a3'; oc.lineWidth=12*s; oc.lineCap='round';
    oc.beginPath(); oc.moveTo(40,-120); oc.quadraticCurveTo(110,-200,90,-320); oc.moveTo(70,-180); oc.lineTo(150,-210); oc.moveTo(85,-250); oc.lineTo(160,-290); oc.moveTo(92,-300); oc.lineTo(60,-360); oc.moveTo(60,-150); oc.lineTo(30,-220); oc.stroke(); oc.restore(); }
  function rhead(x,y,s,eyeCol,ant,nose,glow){ oc.save(); oc.translate(x,y); oc.scale(s,s);
    if(ant>0){ oc.globalAlpha*=ant; antler(1,1); antler(-1,1); oc.globalAlpha/=ant; }
    oc.fillStyle=BR; [[-1],[1]].forEach(q=>{ oc.save(); oc.scale(q[0],1); oc.beginPath(); oc.ellipse(120,-80,55,22,-0.5,0,6.283); oc.fill(); oc.restore(); });
    oc.fillStyle=BR; oc.beginPath(); oc.ellipse(0,-20,115,140,0,0,6.283); oc.fill(); oc.beginPath(); oc.ellipse(0,110,80,75,0,0,6.283); oc.fill();
    oc.fillStyle=FUR; oc.beginPath(); oc.ellipse(0,140,62,50,0,0,6.283); oc.fill();
    [[-58],[58]].forEach(e=>{ oc.fillStyle='#fff'; oc.beginPath(); oc.ellipse(e[0],-30,30,26,0,0,6.283); oc.fill(); if(glow){ oc.shadowColor=eyeCol; oc.shadowBlur=30; } oc.fillStyle=eyeCol; oc.beginPath(); oc.arc(e[0],-30,21,0,6.283); oc.fill(); oc.shadowBlur=0; oc.fillStyle='#111'; oc.beginPath(); oc.arc(e[0],-30,9,0,6.283); oc.fill(); oc.fillStyle='#fff'; oc.beginPath(); oc.arc(e[0]+7,-38,5,0,6.283); oc.fill(); });
    oc.fillStyle=nose||'#2a1a10'; if(nose&&nose!=='#2a1a10'){ oc.shadowColor=nose; oc.shadowBlur=40; } oc.beginPath(); oc.ellipse(0,165,40,28,0,0,6.283); oc.fill(); oc.shadowBlur=0; oc.restore(); }
  function rdeer(x,y,s,ant,t,fem){ oc.save(); oc.translate(x,y); oc.scale(s,s); oc.fillStyle=BRD; [[-90],[-55],[60],[95]].forEach(l=>{ oc.beginPath(); oc.roundRect(l[0]-11,-190,22,190,8); oc.fill(); });
    oc.fillStyle=BR; oc.beginPath(); oc.ellipse(0,-230,140,70,0,0,6.283); oc.fill(); oc.fillStyle=FUR; oc.beginPath(); oc.ellipse(110,-220,45,55,0,0,6.283); oc.fill();
    oc.fillStyle=BR; oc.beginPath(); oc.moveTo(90,-260); oc.lineTo(150,-380); oc.lineTo(200,-360); oc.lineTo(150,-220); oc.fill(); oc.restore();
    rhead(x+175*s,y-420*s,0.42*s,'#3a6bff',ant,null,false); }
  function p1(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; pop(0.5); const k=cl((t-3.6)/0.9);
    const c=[Math.round(232+(60-232)*k),Math.round(170+(120-170)*k),Math.round(40+(255-40)*k)]; bg('rgb('+Math.round(120-90*k)+','+Math.round(180-150*k)+','+Math.round(230-160*k)+')','rgb('+Math.round(240-200*k)+','+Math.round(210-170*k)+','+Math.round(150-80*k)+')');
    oc.save(); clip(); oc.clip(); if(k>0.3) snow(50,60); rhead(540,1250,1.3,'rgb('+c+')',1,null,true); oc.restore();
    oc.textBaseline='alphabetic'; txt(k<0.5?'ESTATE ☀️':'INVERNO ❄️',540,680,'900 64px Inter',k<0.5?'#ffd21a':'#9fc3ff');
    oc.fillStyle='rgba(8,10,18,0.78)'; oc.beginPath(); oc.roundRect(240,1490,600,90,22); oc.fill(); txt(k<0.5?'occhi DORATI':'occhi BLU',540,1552,'900 52px Inter',k<0.5?'#ffd21a':'#7fb0ff'); oc.restore(); }
  function p2(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; pop(6.79); bg('#050b20','#0f2040'); oc.save(); clip(); oc.clip();
    for(let i=0;i<3;i++){ oc.strokeStyle='rgba('+(60+i*30)+',255,170,0.28)'; oc.lineWidth=40; oc.beginPath(); for(let x=60;x<=1020;x+=20){ const y=700+i*50+Math.sin(x*0.008+t*1.2+i)*40; x===60?oc.moveTo(x,y):oc.lineTo(x,y); } oc.stroke(); }
    for(let i=0;i<40;i++){ oc.fillStyle='rgba(255,255,255,'+(0.4+0.6*hr(i+9))+')'; oc.beginPath(); oc.arc(80+hr(i)*920,580+hr(i+30)*500,2,0,6.283); oc.fill(); }
    const cx=540, cy=1150; for(let i=0;i<9;i++){ const ang=-2.4+i*0.18; const ph=((t*0.9+i*0.13)%1); const r=520*(1-ph); oc.fillStyle='rgba(255,245,180,'+(0.9*(1-ph))+')'; oc.beginPath(); oc.arc(cx+Math.cos(ang)*r*-1,cy+Math.sin(ang)*r,7,0,6.283); oc.fill(); }
    const pu=0.45+0.4*cl((t-7.5)/2); oc.fillStyle='#fff'; oc.beginPath(); oc.ellipse(cx,cy,230,150,0,0,6.283); oc.fill(); oc.shadowColor='#3a6bff'; oc.shadowBlur=40; oc.fillStyle='#2f5fe8'; oc.beginPath(); oc.arc(cx,cy,130,0,6.283); oc.fill(); oc.shadowBlur=0; oc.fillStyle='#050505'; oc.beginPath(); oc.arc(cx,cy,130*pu,0,6.283); oc.fill(); oc.fillStyle='#fff'; oc.beginPath(); oc.arc(cx+45,cy-50,20,0,6.283); oc.fill(); oc.restore();
    txt('notte artica 🌌',540,680,'900 60px Inter','#bfe8ff'); if(t>9.0){ oc.globalAlpha=a*eo((t-9.0)/0.4); txt('il blu cattura più luce',540,1520,'900 46px Inter','#ffe98c'); } oc.restore(); }
  function scene(x0,uv){ oc.save(); oc.beginPath(); oc.roundRect(x0,700,440,760,20); oc.clip(); oc.fillStyle=uv?'#c8d4ff':'#eef3f8'; oc.fillRect(x0,700,440,760);
    for(let i=0;i<14;i++){ const x=x0+30+hr(i)*380, y=1000+hr(i+5)*400; oc.fillStyle=uv?'#1a1440':'#dfe6d6'; oc.beginPath(); for(let j=0;j<6;j++){ const an=j*1.047+hr(i+j); oc.ellipse(x+Math.cos(an)*14,y+Math.sin(an)*10,14,9,an,0,6.283); } oc.fill(); }
    if(uv){ oc.fillStyle='rgba(140,90,255,0.18)'; oc.fillRect(x0,700,440,760); } oc.restore(); }
  function p3(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; pop(13.67); oc.fillStyle='rgba(8,10,18,0.92)'; clip(); oc.fill();
    scene(90,false); const k=eo((t-15.0)/0.5); oc.globalAlpha=a*k; scene(550,true); oc.globalAlpha=a;
    txt('NOI',310,780,'900 46px Inter','#1b2a44'); oc.globalAlpha=a*k; txt('RENNA (UV)',770,780,'900 46px Inter','#fff'); oc.globalAlpha=a;
    txt('vista ultravioletta 🟣',540,660,'900 54px Inter','#d7c2ff');
    if(t>17.6){ oc.globalAlpha=a*eo((t-17.6)/0.4); oc.fillStyle='rgba(8,10,18,0.85)'; oc.beginPath(); oc.roundRect(170,1490,740,100,22); oc.fill(); txt('i licheni diventano scuri: trovati!',540,1555,'900 38px Inter','#ffe98c'); } oc.restore(); }
  function p4(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; pop(21.95); bg('#1c2a45','#3a4f70'); oc.save(); clip(); oc.clip(); snow(40,50);
    const k=cl((t-23.0)/2.5); const nc='rgb('+Math.round(42+(230-42)*k)+','+Math.round(26+(40-26)*k)+','+Math.round(16+(50-16)*k)+')';
    rhead(540,830,2.0,'#3a6bff',0,nc,false);
    oc.strokeStyle='rgba(255,90,110,'+(0.9*k)+')'; oc.lineWidth=4; for(let i=0;i<14;i++){ const sx=540+(hr(i)-0.5)*120, sy=1160+(hr(i+3)-0.5)*70; oc.beginPath(); oc.moveTo(sx,sy); oc.quadraticCurveTo(sx+(hr(i+6)-0.5)*80,sy+(hr(i+8)-0.5)*60,sx+(hr(i+9)-0.5)*100,sy+(hr(i+11)-0.5)*60); oc.stroke(); } oc.restore();
    txt('naso caldo 🔴',540,680,'900 60px Inter','#fff');
    if(t>24.5){ oc.globalAlpha=a*eo((t-24.5)/0.4); oc.fillStyle='rgba(8,10,18,0.82)'; oc.beginPath(); oc.roundRect(190,1490,700,100,22); oc.fill(); txt('tanti vasi sanguigni',540,1555,'900 44px Inter','#ff9aa8'); } oc.restore(); }
  function p5(a,t){ if(a<=0) return; oc.save(); oc.globalAlpha=a; pop(29.22); bg('#0b1838','#2b3e66'); oc.save(); clip(); oc.clip(); snow(60,70); oc.fillStyle='#e8eef7'; oc.fillRect(60,1400,960,220);
    const fall=cl((t-30.6)/1.2); rdeer(170,1430,0.95,1-fall,t,false); if(fall>0&&fall<1){ oc.globalAlpha=a*(1-fall); oc.save(); oc.translate(340,1030+fall*370); oc.rotate(fall*1.5); oc.scale(0.4,0.4); antler(1,1); oc.restore(); oc.globalAlpha=a; }
    rdeer(560,1430,0.95,1,t,true); oc.restore();
    oc.fillStyle='rgba(8,10,18,0.8)'; oc.beginPath(); oc.roundRect(200,1480,260,130,20); oc.roundRect(600,1480,260,130,20); oc.fill(); txt('♂',330,1530,'900 54px Inter','#9fc3ff'); txt('niente corna',330,1590,'800 32px Inter','#fff'); txt('♀',730,1530,'900 54px Inter','#ffb3d0'); txt('con le corna',730,1590,'800 32px Inter','#fff');
    txt('a Natale… 🎄',540,680,'900 58px Inter','#fff');
    if(t>34.6) bigNum('FEMMINE!','le renne di Babbo Natale',a*eo((t-34.6)/0.4),830); oc.restore(); }
  if(t<6.79){ S.dim=0.3; ov.push(()=>{ p1(eo((t-0.5)/0.3)*(1-cl((t-6.49)/0.3)),t); }); }
  else if(t<13.67){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p2(eo((t-6.84)/0.25)*(1-cl((t-13.37)/0.3)),t); }); }
  else if(t<21.95){ S.dim=0.3; cam=[-0.6,0.65,1.6]; tgt=[-0.25,0.85,0]; ov.push(()=>{ p3(eo((t-13.72)/0.25)*(1-cl((t-21.65)/0.3)),t); }); }
  else if(t<29.22){ S.dim=0.3; ov.push(()=>{ p4(eo((t-22.0)/0.25)*(1-cl((t-28.92)/0.3)),t); }); }
  else { S.dim=0.3*(1-cl((t-38.83)/0.3)); if(t<ENDT+0.15) ov.push(()=>{ p5(eo((t-29.27)/0.25)*(1-cl((t-38.83)/0.3)),t); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  NATALE'").replace("'Perché la Luna'","'Le renne di'").replace("const s2='cambia forma?';","const s2='Babbo Natale';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<6.4){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-6.1)/0.3));")
assert "NATALE" in tail2 and "tn<6.4" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
out=out.replace("fillText('Un Minuto e Via',26,1)","fillText('CeL',26,1)")
assert "fillText('CeL',26,1)" in out
open('renne.html','w').write(out)
j=open('luna.js').read().replace('luna.html','renne.html').replace('lu_${t}','rn_${t}').replace('T=39.0','T=45.5')
assert 'T=45.5' in j
open('renne.js','w').write(j)
