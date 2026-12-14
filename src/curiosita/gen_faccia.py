txt=open('luna.html').read()
head=txt[:txt.index('<script id="fs"')]
js_start=txt.index('</script>\n<script>')+len('</script>\n<script>')
glsetup=txt[js_start:txt.index('\nfunction render(')]
proj=txt[txt.index('function project('):txt.index('// ---------- timeline')]
helpers=txt[txt.index('LINES.forEach'):txt.index('const tmpC')]
postfn=txt[txt.index('const tmpC'):txt.index('function arrow(')]
arrowfns=txt[txt.index('function arrow('):txt.index('\nfunction seg2(')]
tail=txt[txt.index('  render(cam,tgt,fov,S,t);'):]
txt2=open('luna.html').read()
fs=txt2[txt2.index('<script id="fs"'):txt2.index('</script>\n<script>')+len('</script>')]
fs=fs.replace("uniform vec4 uMoon; uniform float uErot;","uniform vec4 uMoon; uniform float uErot; uniform float uMrot;")
fs=fs.replace("    vec3 q=n*3.;","    vec3 n2=n; n2.xz=rot(uMrot)*n2.xz; vec3 q=n2*3.;")
assert 'uMrot)*n2' in fs
fs=fs.replace("vec3 c1=alb*dif*1.25*sh","vec3 c1=alb*dif*0.95*sh")
render=r'''
function render(cam,tgt,fov,S,t){
  gl.viewport(0,0,glc.width,glc.height); gl.uniform2f(u('uRes'),glc.width,glc.height);
  gl.uniform3fv(u('uCamPos'),cam); gl.uniform3fv(u('uCamTgt'),tgt); gl.uniform1f(u('uFov'),fov); gl.uniform1f(u('uTime'),t);
  gl.uniform4fv(u('uMoon'),S.moon); gl.uniform1f(u('uErot'),S.erot); gl.uniform1f(u('uMrot'),S.mrot);
  gl.drawArrays(gl.TRIANGLES,0,3); }
'''
lines=r'''// ---------- timeline ----------
const LINES=[
 {s:0.3,d:3.77,t:"Perché dalla Terra vediamo sempre la stessa faccia della Luna?",k:['stessa','faccia']},
 {s:4.4,d:2.12,t:"Non è perché la Luna sta ferma!",k:['ferma!']},
 {s:6.8,d:8.78,t:"La Luna ruota su sé stessa, ma ci mette lo stesso tempo che impiega a girare intorno alla Terra: circa ventisette giorni.",k:['ruota','stesso','ventisette']},
 {s:15.9,d:4.81,t:"Così, mentre ci gira intorno, ci mostra sempre lo stesso lato.",k:['sempre','lato.']},
 {s:21.0,d:7.00,t:"Si chiama rotazione sincrona: è stata la gravità della Terra a frenarla così, in miliardi di anni.",k:['sincrona:','gravità']},
 {s:28.3,d:9.06,t:"E il lato nascosto? L'abbiamo visto per la prima volta solo nel 1959, grazie a una sonda spaziale!",k:['nascosto?','1959,','sonda']},
 {s:38.0,d:4.47,t:"",k:[]}];
const T_END=43.5, ENDT=37.7;
'''
draw=r'''
function seg2(A,B,col,w,a,dash){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.strokeStyle=col; oc.lineWidth=w; oc.lineCap='round'; oc.shadowColor=col; oc.shadowBlur=12; if(dash) oc.setLineDash(dash); oc.beginPath(); oc.moveTo(A[0],A[1]); oc.lineTo(B[0],B[1]); oc.stroke(); oc.restore(); }
function orbitC(cam,tgt,fov,R,a){ if(a<=0) return; oc.save(); oc.globalAlpha=a; oc.strokeStyle='rgba(255,255,255,0.3)'; oc.lineWidth=3; oc.setLineDash([14,12]); oc.beginPath();
  for(let i=0;i<=72;i++){ const an=i/72*6.2832; const P=project(cam,tgt,fov,[Math.cos(an)*R,0,-Math.sin(an)*R]); if(i===0) oc.moveTo(P[0],P[1]); else oc.lineTo(P[0],P[1]); } oc.stroke(); oc.restore(); }
function flag(cam,tgt,fov,M,dir,r,a){ if(a<=0) return; const P=project(cam,tgt,fov,[M[0]+dir[0]*r,M[1]+dir[1]*r,M[2]+dir[2]*r]); const Q=project(cam,tgt,fov,[M[0]+dir[0]*r*2.3,M[1]+dir[1]*r*2.3,M[2]+dir[2]*r*2.3]);
  oc.save(); oc.globalAlpha=a; oc.strokeStyle='#ff4a3a'; oc.fillStyle='#ff4a3a'; oc.lineWidth=7; oc.lineCap='round'; oc.shadowColor='#ff4a3a'; oc.shadowBlur=14;
  oc.beginPath(); oc.moveTo(P[0],P[1]); oc.lineTo(Q[0],Q[1]); oc.stroke(); oc.beginPath(); oc.arc(P[0],P[1],11,0,6.283); oc.fill(); oc.restore(); }
window.draw=function(tn){ const t=tn;
  let cam,tgt,fov=1.5; window.DOF=[1000,2000,0.0];
  const MR=1.3, mr=0.14; const mpos=(th)=>[Math.cos(th)*MR,0.0,-Math.sin(th)*MR];
  let th=Math.PI; const S={moon:[...mpos(th),mr],erot:t*0.15,mrot:-th};
  const ov=[];
  if(t<4.4){ th=Math.PI*0.78; const M=mpos(th); S.moon=[...M,mr]; S.mrot=-th; cam=[-0.55,0.05,0.0]; tgt=M; fov=V([1.35],[1.15],sm(t/4.4))[0]; }
  else if(t<6.8){ th=Math.PI*0.78+(t-4.4)*0.9; const M=mpos(th); S.moon=[...M,mr]; S.mrot=-Math.PI; const z=sm((t-4.4)/1.2); cam=V([-0.55,0.05,0.0],[0.0,6.0,1.0],z); tgt=V(mpos(Math.PI*0.78),[0,0,0],z); fov=V([1.15],[1.5],z)[0];
    ov.push(()=>{ if(t>5.0){ orbitC(cam,tgt,fov,MR,eo((t-5.0)/0.4)); flag(cam,tgt,fov,M,[-1,0,0],mr,eo((t-5.2)/0.3)); label(540,1760,'SE NON GIRASSE...','vedremmo tutti i lati',eo((t-5.3)/0.3)*(1-cl((t-6.5)/0.3)),1,540,1660); } }); }
  else if(t<15.9){ th=Math.PI+2.16+(t-6.8)*0.9; const M=mpos(th); S.moon=[...M,mr]; S.mrot=-th; cam=[0.0,6.0,1.0]; tgt=[0,0,0]; fov=1.5;
    const dir=[-Math.cos(th),0,Math.sin(th)];
    ov.push(()=>{ orbitC(cam,tgt,fov,MR,1); flag(cam,tgt,fov,M,dir,mr,1); label(540,1760,'1 GIRO SU SÉ STESSA','= 1 GIRO INTORNO ALLA TERRA',eo((t-7.6)/0.4)*(1-cl((t-15.6)/0.3)),1,540,1660);
      if(t>12.6){ oc.save(); oc.globalAlpha=eo((t-12.7)/0.4)*(1-cl((t-15.6)/0.3)); oc.fillStyle='#ffd21a'; oc.font='900 80px Inter'; oc.textAlign='center'; oc.fillText('≈ 27 giorni',540,600); oc.restore(); } }); }
  else if(t<21.0){ th=Math.PI*0.72+(t-15.9)*0.05; const M=mpos(th); S.moon=[...M,mr]; S.mrot=-th; const d=[M[0]/MR,0,M[2]/MR]; cam=[d[0]*0.55,0.05,d[2]*0.55]; tgt=M; fov=1.25;
    ov.push(()=>{ label(540,1560,'SEMPRE LO STESSO LATO','',eo((t-17.0)/0.4)*(1-cl((t-20.7)/0.3)),1,540,1440); }); }
  else if(t<28.2){ th=Math.PI*1.35+(t-21)*0.06; const M=mpos(th); S.moon=[...M,mr]; S.mrot=-th; cam=[0.0,6.0,1.0]; tgt=[0,0,0]; fov=1.5;
    ov.push(()=>{ const E=project(cam,tgt,fov,[0,0,0]), Mp=project(cam,tgt,fov,M); const a=eo((t-21.8)/0.4)*(1-cl((t-27.9)/0.3));
      for(let k=0;k<3;k++){ const f=((t*0.7+k/3)%1); const x=E[0]+(Mp[0]-E[0])*(0.25+0.6*f), y=E[1]+(Mp[1]-E[1])*(0.25+0.6*f); oc.save(); oc.globalAlpha=a*(1-Math.abs(f-0.5)*1.6); oc.fillStyle='#ffd21a'; oc.beginPath(); oc.arc(x,y,9,0,6.283); oc.fill(); oc.restore(); }
      seg2(E,Mp,'rgba(255,210,26,0.6)',4,a,[16,12]); label(540,1760,'ROTAZIONE SINCRONA','colpa della gravità terrestre',a,1,540,1660); }); }
  else { th=0.0+(t-28.3)*0.03; const M=mpos(th); S.moon=[...M,mr]; S.mrot=-th; const z=sm((t-28.3)/3.0); cam=V([0.0,6.0,1.0],[M[0]+1.0,0.35,M[2]+0.45],z); tgt=V([0,0,0],M,z); fov=1.6;
    if(t<ENDT+0.15) ov.push(()=>{ label(540,1700,'LATO NASCOSTO','fotografato nel 1959',eo((t-30.6)/0.4)*(1-cl((t-37.4)/0.3)),1,540,1600); }); }
'''
tail2=tail.replace("'•  LUNA'","'•  LUNA'").replace("'Perché la Luna'","'Perché la Luna'").replace("const s2='cambia forma?';","const s2='ha una faccia sola?';").replace("if(tn<3.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-3.0)/0.3));","if(tn<4.3){ const a=eo((tn-0.15)/0.4)*(1-cl((tn-4.0)/0.3));")
assert "tn<4.3" in tail2 and "faccia sola?" in tail2
out=head+fs+'\n<script>'+glsetup+'\n'+render+proj+lines+helpers+postfn+arrowfns+draw+tail2
open('faccia.html','w').write(out)
j=open('luna.js').read().replace('luna.html','faccia.html').replace('lu_${t}','fa_${t}').replace('T=39.0','T=43.5')
assert 'T=43.5' in j
open('faccia.js','w').write(j)
