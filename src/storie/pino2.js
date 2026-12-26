const LINES=[
 {s:0.3,d:3.08,t:"Pino volava davvero! Ma come aveva fatto?",k:[]},
 {s:4.08,d:5.44,t:"Micio guardò in alto... e vide tre uccellini che lo tenevano per le ali!",k:[]},
 {s:10.22,d:5.56,t:"Erano gli uccellini che Pino aveva sfamato tutto l'inverno, quando faceva tanto freddo.",k:[]},
 {s:16.48,d:3.85,t:"E ora volevano ringraziarlo, insegnandogli a volare.",k:[]},
 {s:21.03,d:3.95,t:"Micio diventò rosso d'invidia: anch'io voglio volare!",k:[]},
 {s:25.68,d:6.86,t:"Ma quando provò a saltare... successe un disastro! Segui CeL, per la parte tre!",k:[]}];
const HOOK={d:2.5,l1:'IL PINGUINO CHE VOLEVA VOLARE',l2:'PARTE 2'};
const END={s:29.6,l1:'PARTE 3 su CeL 👀',l2:'cosa è successo a Micio?'};
const PEN=[0.08,0.09,0.14], CAT=[0.95,0.55,0.2], BL=[0.25,0.55,1.0];
function spk(t,a,b){ return t>a&&t<b; }
function stars(t){ oc.save(); for(let i=0;i<70;i++){ const x=(Math.sin(i*12.9)*43758.5%1+1)%1*1080, y=(Math.sin(i*78.2)*12345.6%1+1)%1*700; const a=0.4+0.6*Math.abs(Math.sin(t*2+i)); oc.fillStyle='rgba(255,255,255,'+a+')'; oc.beginPath(); oc.arc(x,y,2+(i%3),0,6.283); oc.fill(); } oc.restore(); }
function bird(p,t,seed){ return C({p:p,r:0.09,col:BL,kind:3,smile:0.8,bl:blinkAt(t,seed),al:0.5+0.5*Math.sin(t*26+seed),ar:0.5+0.5*Math.sin(t*26+seed),lx:0,ly:-0.3}); }
function trio(pp,t){ return [bird([pp[0]-0.3,pp[1]+0.42+0.03*Math.sin(t*5),pp[2]],t,1),bird([pp[0]+0.3,pp[1]+0.42+0.03*Math.sin(t*5+1),pp[2]],t,2),bird([pp[0],pp[1]+0.55+0.03*Math.sin(t*5+2),pp[2]-0.12],t,3)]; }
function scene(t){
  const S={snow:1,night:0.15,wall:[0.45,0.68,0.98]};
  let pp=[-0.2,0.97+0.04*Math.sin(t*3),0.2];
  let pino=C({p:pp,r:0.32,col:PEN,kind:5,smile:0.9,bl:blinkAt(t,0.4),lx:0,ly:0.3,al:0.7,ar:0.7});
  let micio=C({p:[0.55,0.3,0.25],r:0.28,col:CAT,kind:4,smile:-0.1,bl:blinkAt(t,1.3),yaw:0.7,lx:-0.8,ly:0.6,mo:0.5});
  let extra=[]; let cam=[0,1.2,3.4], tgt=[0,0.55,0], fov=1.7, flash=0, ov=[];
  if(t<4.08){ extra=trio(pp,t);
    const k=sm(t/4.08); cam=V([0.3,0.5,3.4],[0.25,0.55,3.0],k); tgt=[0.1,0.85,0.1]; }
  else if(t<10.22){ extra=trio(pp,t); micio.mo=t>5.5?0.8:0.4; micio.ly=0.8;
    const k=sm((t-4.08)/6); cam=V([-0.2,1.0,2.2],[-0.2,1.15,1.7],k); tgt=V([-0.2,1.1,0.2],[-0.2,1.4,0.15],k); }
  else if(t<16.48){ // flashback: pino feeding birds at night
    S.night=1.0; S.wall=[0.08,0.12,0.3];
    pino=C({p:[-0.1,0.42,0.1],r:0.32,col:PEN,kind:5,smile:0.8,bl:blinkAt(t,0.4),lx:0.3,ly:-0.4,ar:0.5+0.2*Math.sin(t*3),yaw:-0.3});
    extra=[bird([0.35,0.12+0.06*hop(t,5),0.3],t,1),bird([0.55,0.12+0.06*hop(t,6),0.05],t,2),bird([0.25,0.12+0.06*hop(t,7),-0.15],t,3)];
    extra.forEach(b=>{ b.al=b.ar=0.2; b.ly=0.4; b.lx=-0.5; b.p[1]=0.13+0.05*hop(t,5+b.bl); });
    micio.p=[3,0.3,-2];
    ov.push(()=>{ stars(t); oc.save(); oc.fillStyle='rgba(60,35,10,0.18)'; oc.fillRect(0,0,1080,1920); if(t<15.9) txtS('QUALCHE SETTIMANA PRIMA...',540,330,54,'#FFE6A8','#000'); oc.restore(); });
    flash=(1-cl((t-10.22)/0.3))*0.7;
    const k=sm((t-10.22)/6.2); cam=V([0.35,0.85,2.7],[0.3,0.8,2.35],k); tgt=[0.2,0.35,0.05]; }
  else if(t<21.03){ // flying together across the sky
    const k=sm((t-16.48)/4.5); pp=[lerp(-0.6,0.6,k),lerp(0.9,1.3,k)+0.05*Math.sin(t*4),0.2]; pino.p=pp; pino.al=pino.ar=0.5+0.5*Math.sin(t*12); pino.mo=0.4; pino.smile=1;
    extra=trio(pp,t); micio.p=[3,0.3,-2];
    cam=V([-0.4,1.0,2.9],[0.6,1.25,2.9],k); tgt=[pp[0],pp[1]+0.15,0.2]; }
  else if(t<25.68){ // micio jealous
    micio.p=[0.3,0.3,0.4]; micio.col=[1.0,0.35,0.15]; micio.br=0.9; micio.smile=-0.6; micio.mo=talk(t,spk(t,22.8,24.9))+0.1; micio.lx=-0.2; micio.ly=0.5; micio.yaw=0.3; micio.al=micio.ar=0.7; micio.sq=0.08*hop(t,7);
    extra=trio([-0.6,1.2,-0.4],t); pino.p=[-0.6,1.2,-0.4];
    const k=sm((t-21.03)/4.6); cam=V([0.5,0.65,2.1],[0.45,0.6,1.85],k); tgt=[0.3,0.42,0.4]; }
  else { // micio jumps... disaster
    const tj=t-26.6; let y=0.3;
    if(tj>0){ y=0.3+Math.max(0,1.6*tj-3.2*tj*tj); }
    micio.p=[0.3,y,0.4]; micio.col=[1.0,0.45,0.18]; micio.al=micio.ar=tj>0?0.5+0.5*Math.sin(t*25):0.3; micio.br=0.5; micio.smile=tj>0.5?-0.7:0.2; micio.mo=tj>0.5?0.9:0.3; micio.yaw=0.3; micio.lx=0; micio.ly=tj>0.5?-0.5:0.6;
    const land=cl((tj-0.5)/0.08); micio.sq=tj>0.5?-0.35*land*(1-cl((tj-0.9)/0.6)):-0.1*cl(-tj*3);
    if(tj>0.5){ micio.p=[0.3,0.3-0.07*land,0.4]; micio.pale=0.2; micio.bl=0; }
    flash=tj>0.5?(1-cl((tj-0.5)/0.3))*0.5:0;
    extra=trio([-0.6,1.2,-0.4],t); pino.p=[-0.6,1.2,-0.4]; pino.mo=tj>0.5?0.8:0; pino.lx=0.5; pino.ly=-0.5;
    const k=sm((t-25.68)/7); cam=V([0.45,0.75,2.2],[0.4,0.85,2.6],k); tgt=[0.15,0.5,0.2]; }
  S.chars=[pino,micio].concat(extra);
  return {cam,tgt,fov,S,flash,ov};
}
