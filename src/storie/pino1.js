const LINES=[
 {s:0.3,d:3.46,t:"Pino era l'unico pinguino che sognava di volare.",k:[]},
 {s:4.46,d:6.56,t:"Ogni giorno guardava gli uccelli nel cielo... e sbatteva le ali, più forte che poteva.",k:[]},
 {s:11.72,d:4.47,t:"Micio il gatto rideva: i pinguini non volano, rassegnati!",k:[]},
 {s:16.89,d:4.91,t:"Ma Pino non si arrese. Si allenò tutta la notte, sotto le stelle.",k:[]},
 {s:22.5,d:4.51,t:"E la mattina dopo... i suoi piedi non toccavano più la neve!",k:[]},
 {s:28.0,d:2.95,t:"Come ha fatto? Segui CeL, per la parte due!",k:[]}];
const HOOK={d:2.6,l1:'IL PINGUINO CHE VOLEVA VOLARE',l2:'PARTE 1'};
const END={s:28.2,l1:'PARTE 2 su CeL 👀',l2:'come ha fatto a volare?'};
const PEN=[0.08,0.09,0.14], CAT=[0.95,0.55,0.2];
function spk(t,a,b){ return t>a&&t<b; }
function birds(t,n,y0){ oc.save(); oc.strokeStyle='rgba(30,40,60,0.85)'; oc.lineWidth=6; oc.lineCap='round';
  for(let i=0;i<n;i++){ const x=((t*90+i*230)%1300)-110, y=y0+Math.sin(t*1.3+i*2)*30+i*40, w=Math.sin(t*9+i)*14; oc.beginPath(); oc.moveTo(x-28,y-w); oc.quadraticCurveTo(x-12,y-16-w*0.3,x,y); oc.quadraticCurveTo(x+12,y-16-w*0.3,x+28,y-w); oc.stroke(); } oc.restore(); }
function stars(t){ oc.save(); for(let i=0;i<70;i++){ const x=(Math.sin(i*12.9)*43758.5%1+1)%1*1080, y=(Math.sin(i*78.2)*12345.6%1+1)%1*700; const a=0.4+0.6*Math.abs(Math.sin(t*2+i)); oc.fillStyle='rgba(255,255,255,'+a+')'; oc.beginPath(); oc.arc(x,y,2+(i%3),0,6.283); oc.fill(); } oc.restore(); }
function scene(t){
  const S={snow:1,night:0.15,wall:[0.45,0.68,0.98]};
  let pino=C({p:[-0.2,0.42,0.2],r:0.32,col:PEN,kind:5,smile:0.5,bl:blinkAt(t,0.4),lx:0.1,ly:0.6,yaw:0.2});
  let micio=C({p:[0.75,0.3,-0.2],r:0.28,col:CAT,kind:4,smile:0.4,bl:blinkAt(t,1.3),yaw:0.6,lx:-0.5});
  let cam=[0,1.2,3.4], tgt=[0,0.55,0], fov=1.7, flash=0, ov=[];
  if(t<4.46){ micio.p=[2.5,0.3,-1.5];
    cam=V([0.0,0.8,3.6],[0.0,0.9,2.9],sm(t/4.46)); tgt=[-0.1,0.75,0]; ov.push(()=>birds(t,4,260)); }
  else if(t<11.72){ micio.p=[2.5,0.3,-1.5];
    const f=t>7.5?1:0; pino.al=pino.ar=f?0.5+0.5*Math.sin(t*22):0.2; pino.p=[-0.2,0.42+0.05*hop(t,11)*f,0.2]; pino.ly=0.55; pino.smile=0.8; pino.br=f?0.4:0; pino.mo=f?0.3:0;
    const k=sm((t-4.46)/7.2); cam=V([0.4,0.75,2.0],[0.25,0.7,1.7],k); tgt=[-0.2,0.6,0.2]; ov.push(()=>birds(t,5,220)); }
  else if(t<16.89){
    micio.mo=talk(t,true)+0.3; micio.smile=1.0; micio.sq=0.12*hop(t,9); micio.ar=0.7; micio.lx=-0.4; micio.yaw=0.6; micio.p=[0.6,0.3,0.0];
    pino.smile=-0.5; pino.br=-0.3; pino.ly=-0.3; pino.lx=0.4; pino.al=pino.ar=0.1; pino.yaw=0.5;
    const k=sm((t-11.72)/5.2); cam=V([0.4,0.85,2.9],[0.45,0.8,2.6],k); tgt=[0.25,0.45,0.05]; }
  else if(t<22.5){
    S.night=1.0; S.wall=[0.08,0.12,0.3]; micio.p=[2.5,0.3,-1.5];
    pino.al=pino.ar=0.5+0.5*Math.sin(t*20); pino.p=[-0.2,0.42+0.1*hop(t,6),0.2]; pino.br=0.6; pino.smile=0.2; pino.mo=0.25; pino.ly=0.4; pino.sq=-0.06*hop(t,6);
    const k=sm((t-16.89)/5.6); cam=V([-0.4,1.1,2.8],[-0.3,1.0,2.4],k); tgt=[-0.2,0.6,0.2]; ov.push(()=>stars(t)); }
  else if(t<28.0){
    const k=eo((t-22.6)/3.5); pino.p=[-0.2,0.42+0.55*k+0.03*Math.sin(t*3),0.2]; pino.mo=0.8; pino.smile=0.3; pino.ly=-0.6; pino.lx=0; pino.al=pino.ar=0.9; pino.bl=0;
    micio.mo=0.9; micio.smile=-0.2; micio.pale=0.3; micio.lx=-0.8; micio.ly=0.5; micio.al=micio.ar=0.8; micio.p=[0.55,0.3,0.25]; micio.yaw=0.7;
    flash=(1-cl((t-22.5)/0.35))*0.6;
    const kk=sm((t-22.5)/5.5); cam=V([0.25,0.5,3.0],[0.2,0.45,2.7],kk); tgt=V([0.1,0.7,0],[0.05,0.9,0.1],kk); }
  else {
    pino.p=[-0.2,0.97+0.04*Math.sin(t*3),0.2]; pino.smile=0.95; pino.mo=talk(t,spk(t,28,29.5)); pino.ly=0.2; pino.al=pino.ar=0.6+0.3*Math.sin(t*4);
    micio.p=[0.55,0.3,0.25]; micio.yaw=0.7; micio.mo=0.8; micio.lx=-0.8; micio.ly=0.6;
    const kk=sm((t-28)/6); cam=V([0.15,0.85,3.2],[0.2,0.9,3.6],kk); tgt=[0.15,0.8,0.05]; }
  S.chars=[pino,micio];
  return {cam,tgt,fov,S,flash,ov};
}
