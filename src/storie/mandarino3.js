const LINES=[
 {s:0.3,d:5.67,t:"Limone aveva rubato lo spicchio di Mamma Arancia. Ma perché?",k:[]},
 {s:6.27,d:4.18,t:"Mandarino lo affrontò, coraggioso: ridallo alla mamma!",k:[]},
 {s:10.75,d:6.79,t:"Limone abbassò lo sguardo. Io sono aspro, nessuno mi vuole mai... volevo solo brillare anch'io.",k:[]},
 {s:17.84,d:5.36,t:"Allora Mandarino ebbe un'idea: prese un pezzetto della sua luce, e lo regalò a Limone.",k:[]},
 {s:23.5,d:7.59,t:"E Limone, per la prima volta, si illuminò. Da quella notte, il cesto non fu più al buio.",k:[]},
 {s:31.39,d:5.09,t:"Fine! La prossima storia? Scrivila nei commenti, e segui CeL!",k:[]}];
const HOOK={d:2.6,l1:'IL SEGRETO DI MANDARINO',l2:'PARTE 3 · FINALE'};
const END={s:31.6,l1:'FINE 🍊💛',l2:'la prossima storia? scrivila!'};
const OR=[1.0,0.36,0.02], ORM=[1.0,0.45,0.05], LEM=[1.0,0.86,0.15];
function spk(t,a,b){ return t>a&&t<b; }
function scene(t){
  const S={night:0.9,wall:[0.2,0.13,0.16],basket:[0,0,0,1.3],tree:[2.1,0,-2.0,0.55],tl:0.15,g:[0,0,0,0],gi:0};
  let mand=C({p:[-0.45,0.36,0.3],r:0.28,col:OR,kind:0,smile:0.2,bl:blinkAt(t,0.3),yaw:-0.6,lx:0.6,ly:0.15});
  let mama=C({p:[-0.15,0.5,-0.45],r:0.42,col:ORM,kind:0,smile:-0.3,bl:blinkAt(t,1.1),yaw:-0.4,lx:0.5,ly:0});
  let lemo=C({p:[0.6,0.49,0.0],r:0.33,col:LEM,kind:1,smile:0.6,br:0.8,bl:blinkAt(t,2.0),lx:-0.5,ly:0,yaw:0.5,ar:1});
  const hand=[0.5,0.78,0.3];
  let cam=[0,1.6,4.2], tgt=[0,0.5,0], fov=1.7, flash=0, ov=[];
  if(t<6.27){ // limone holds stolen gold
    S.g=[...hand,0.1]; S.gi=1.0;
    cam=V([0.2,1.8,4.2],[0.15,1.4,3.3],sm(t/6.27)); tgt=[0.1,0.5,-0.05]; }
  else if(t<10.75){ // mandarino brave
    S.g=[...hand,0.1]; S.gi=1.0;
    mand.br=0.7; mand.smile=-0.2; mand.mo=talk(t,spk(t,8.2,10.4)); mand.al=0.4+0.5*hop(t,4); mand.sq=-0.1*hop(t,8)*(t>8.2&&t<10.4?1:0); mand.p=[-0.3,0.36+0.06*hop(t,5),0.3]; mand.yaw=-0.9;
    const k=sm((t-6.27)/4.5); cam=V([-0.85,1.15,2.3],[-0.8,1.05,2.0],k); tgt=[-0.25,0.45,0.2]; }
  else if(t<17.84){ // limone sad confession
    const k=sm((t-11.5)/2); lemo.smile=lerp(0.6,-0.6,k); lemo.br=lerp(0.8,-0.5,k); lemo.ly=lerp(0,-0.6,k); lemo.lx=lerp(-0.5,-0.2,k); lemo.ar=lerp(1,0.35,k); lemo.mo=talk(t,spk(t,13.0,17.4))*0.8;
    S.g=[...V(hand,[0.6+0.25,0.49-0.05,0.08],k),0.1]; S.gi=0.8;
    const kk=sm((t-10.75)/7); cam=V([0.9,0.95,1.7],[0.85,0.9,1.35],kk); tgt=[0.6,0.5,0.0]; }
  else if(t<23.5){ // mandarino shares his light
    const k=eo((t-19.5)/2.0); mand.glow=0.7; mand.smile=0.7; mand.br=0; mand.ar=0.8; mand.p=[-0.15,0.36,0.25]; mand.yaw=-1.0; mand.lx=0.7; mand.ly=0.1;
    lemo.smile=-0.3; lemo.br=-0.4; lemo.ly=lerp(-0.5,0,k); lemo.lx=-0.6; lemo.ar=0.3;
    S.g=[...V([-0.15+0.3,0.36+0.25,0.3],[0.48,0.62,0.12],k),0.07]; S.gi=1.3;
    const kk=sm((t-17.84)/5.6); cam=V([0.3,1.3,2.7],[0.3,1.2,2.4],kk); tgt=[0.25,0.48,0.12]; }
  else if(t<31.39){ // limone glows, tree lights, everyone happy
    const k=eo((t-23.6)/0.8); lemo.glow=0.9*k; lemo.smile=lerp(-0.3,0.95,k); lemo.br=lerp(-0.4,-0.2,k); lemo.ly=0.2; lemo.lx=0; lemo.al=0.9*k; lemo.ar=0.9*k; lemo.p=[0.6,0.49+0.12*hop(t,6)*k,0.0]; lemo.yaw=0.1;
    const k2=cl((t-27)/1.0); S.tl=lerp(0.15,1.0,k2); S.night=lerp(0.9,0.65,k2); S.g=[2.1,2.25,-2.0,0.12]; S.gi=k2;
    mand.smile=0.9; mand.p=[-0.35,0.36+0.1*hop(t,7)*k2,0.3]; mand.al=0.9*k2; mand.ar=0.9*k2; mand.yaw=-0.4; mand.lx=0.4;
    mama.smile=lerp(-0.3,0.9,k); mama.yaw=-0.1; mama.lx=0.3; mama.al=0.6*k2;
    flash=(1-cl((t-23.5)/0.35))*0.6;
    const kk=sm((t-23.5)/7.9); cam=V([0.6,1.0,1.9],[0.3,1.6,3.9],kk); tgt=V([0.6,0.5,0],[0.3,0.75,-0.4],kk); }
  else { // finale group shot
    S.tl=1.0; S.night=0.65; S.g=[2.1,2.25,-2.0,0.12]; S.gi=1.0;
    lemo.glow=0.9; lemo.smile=0.95; lemo.br=-0.2; lemo.al=0.9; lemo.ar=0.9; lemo.p=[0.6,0.49+0.1*hop(t,6),0.0]; lemo.yaw=0.1; lemo.ly=0.1;
    mand.smile=0.9; mand.glow=0.5; mand.p=[-0.35,0.36+0.1*hop(t,7),0.3]; mand.al=0.9; mand.ar=0.9; mand.yaw=-0.2; mand.mo=talk(t,spk(t,31.4,32.2));
    mama.smile=0.9; mama.yaw=-0.1; mama.al=0.7; mama.ar=0.7; mama.lx=0;
    const kk=sm((t-31.39)/7); cam=V([0.3,1.6,3.9],[0.6,1.9,4.6],kk); tgt=[0.4,0.8,-0.6]; }
  S.chars=[mand,mama,lemo];
  return {cam,tgt,fov,S,flash,ov};
}
