const LINES=[
 {s:0.3,d:4.65,t:"Micio era finito a testa in giù nella neve, tutto ammaccato.",k:[]},
 {s:5.55,d:4.10,t:"Pino poteva ridere di lui, come lui aveva fatto tante volte.",k:[]},
 {s:10.25,d:4.86,t:"Invece scese giù, gli tese l'ala e disse: dai, vieni con noi.",k:[]},
 {s:15.71,d:6.28,t:"Gli uccellini presero anche Micio, e per la prima volta, un gatto volò sopra la neve.",k:[]},
 {s:22.59,d:6.26,t:"Micio sorrise e sussurrò: scusa Pino... grazie per non esserti arreso.",k:[]},
 {s:29.45,d:6.11,t:"Fine! Quale animale vuoi nella prossima storia? Scrivilo nei commenti, e segui CeL!",k:[]}];
const HOOK={d:2.5,l1:'IL PINGUINO CHE VOLEVA VOLARE',l2:'PARTE 3 · FINALE'};
const END={s:29.6,l1:'FINE 🐧🐱💙',l2:'quale animale vuoi? scrivilo!'};
const PEN=[0.08,0.09,0.14], CAT=[0.95,0.55,0.2], BL=[0.25,0.55,1.0];
function spk(t,a,b){ return t>a&&t<b; }
function bird(p,t,seed){ return C({p:p,r:0.09,col:BL,kind:3,smile:0.8,bl:blinkAt(t,seed),al:0.5+0.5*Math.sin(t*26+seed),ar:0.5+0.5*Math.sin(t*26+seed),lx:0,ly:-0.3}); }
function dizzy(t){ oc.save(); for(let i=0;i<3;i++){ const a=t*3+i*2.094; txtS('⭐',700+Math.cos(a)*90,1150+Math.sin(a)*25,46,'#FFD21A','#000'); } oc.restore(); }
function scene(t){
  const S={snow:1,night:0.15,wall:[0.45,0.68,0.98]};
  let pp=[-0.5,1.2+0.04*Math.sin(t*3),-0.3];
  let pino=C({p:pp,r:0.32,col:PEN,kind:5,smile:0.4,bl:blinkAt(t,0.4),lx:0.5,ly:-0.6,al:0.6,ar:0.6});
  let micio=C({p:[0.3,0.23,0.4],r:0.28,col:CAT,kind:4,smile:-0.6,bl:0.5,yaw:0.2,lx:0,ly:-0.2,sq:-0.3,pale:0.25,mo:0.3,br:-0.4});
  let birds=[bird([pp[0]-0.3,pp[1]+0.42,pp[2]],t,1),bird([pp[0]+0.3,pp[1]+0.42,pp[2]],t,2),bird([pp[0],pp[1]+0.55,pp[2]-0.12],t,3)];
  let cam=[0,1.2,3.4], tgt=[0,0.55,0], fov=1.7, flash=0, ov=[];
  if(t<5.55){
    const k=sm(t/5.55); cam=V([0.65,0.8,2.6],[0.6,0.75,2.3],k); tgt=[0.3,0.3,0.4]; ov.push(()=>dizzy(t)); }
  else if(t<10.25){
    pino.smile=lerp(0.4,-0.1,sm((t-6.5)/2)); pino.br=-0.2;
    const k=sm((t-5.55)/4.7); cam=V([-0.3,1.15,1.9],[-0.35,1.2,1.6],k); tgt=V([-0.45,1.25,-0.3],[-0.4,1.15,-0.2],k); }
  else if(t<15.71){
    const k=sm((t-10.25)/2.2); pp=[lerp(-0.5,-0.15,k),lerp(1.2,0.42,k),lerp(-0.3,0.25,k)]; pino.p=pp; pino.smile=0.7; pino.ar=lerp(0.6,0.95,k); pino.al=0.3; pino.yaw=-0.6; pino.lx=0.5; pino.ly=-0.2; pino.mo=talk(t,spk(t,13.2,15.0));
    birds=[bird([pp[0]-0.3,pp[1]+0.45,pp[2]],t,1),bird([pp[0]+0.3,pp[1]+0.45,pp[2]],t,2),bird([pp[0],pp[1]+0.58,pp[2]-0.12],t,3)];
    const u=sm((t-12)/1.5); micio.sq=lerp(-0.3,0,u); micio.p=[0.3,lerp(0.23,0.3,u),0.4]; micio.bl=lerp(0.5,0,u); micio.lx=-0.6; micio.ly=0.3; micio.yaw=0.6; micio.smile=lerp(-0.6,-0.1,u); micio.pale=0.15;
    const kk=sm((t-10.25)/5.4); cam=V([0.15,0.85,3.0],[0.15,0.8,2.65],kk); tgt=[0.05,0.5,0.3]; }
  else if(t<22.59){
    const k=eo((t-16.5)/4.5); const mp=[0.3,0.3+0.9*k+0.03*Math.sin(t*3),0.4]; pp=[-0.15,0.42+0.9*k+0.03*Math.sin(t*3+1),0.25];
    micio.p=mp; micio.sq=0; micio.pale=0; micio.bl=blinkAt(t,1.3); micio.mo=lerp(0.9,0.2,k); micio.smile=lerp(-0.2,0.8,k); micio.al=micio.ar=0.8; micio.yaw=0.4; micio.lx=-0.3; micio.ly=-0.5; micio.br=0;
    pino.p=pp; pino.smile=0.95; pino.yaw=-0.4; pino.lx=0.4; pino.ly=0; pino.al=pino.ar=0.5+0.5*Math.sin(t*12);
    birds=[bird([mp[0]-0.22,mp[1]+0.38,mp[2]],t,1),bird([mp[0]+0.22,mp[1]+0.38,mp[2]],t,2),bird([pp[0],pp[1]+0.5,pp[2]-0.1],t,3)];
    const kk=sm((t-15.71)/6.9); cam=V([0.15,0.8,3.2],[0.2,1.35,3.2],kk); tgt=V([0.1,0.55,0.3],[0.1,1.25,0.3],kk); }
  else {
    const fl=0.03*Math.sin(t*3); const mp=[0.35,1.2+fl,0.4]; pp=[-0.3,1.32+fl,0.25];
    micio.p=mp; micio.sq=0; micio.pale=0; micio.bl=blinkAt(t,1.3); micio.smile=0.9; micio.br=-0.2; micio.yaw=0.6; micio.lx=-0.5; micio.ly=0.1; micio.al=micio.ar=0.7; micio.mo=talk(t,spk(t,24.4,28.7))*0.7;
    pino.p=pp; pino.smile=1; pino.yaw=-0.5; pino.lx=0.5; pino.al=pino.ar=0.6+0.3*Math.sin(t*6); pino.mo=0;
    birds=[bird([mp[0]-0.22,mp[1]+0.38,mp[2]],t,1),bird([mp[0]+0.22,mp[1]+0.38,mp[2]],t,2),bird([pp[0],pp[1]+0.5,pp[2]-0.1],t,3)];
    if(t<29.45){ const kk=sm((t-22.59)/6.8); cam=V([0.3,1.5,2.7],[0.25,1.5,2.35],kk); tgt=[0.05,1.32,0.32]; }
    else { const kk=sm((t-29.45)/8); cam=V([0.25,1.5,2.8],[0.45,2.0,4.2],kk); tgt=[0.05,1.4,0.3]; } }
  S.chars=[pino,micio].concat(birds);
  return {cam,tgt,fov,S,flash,ov};
}
