const LINES=[
 {s:0.3,d:5.08,t:"Quella notte, Mamma Arancia chiamò Mandarino in disparte.",k:[]},
 {s:5.68,d:5.23,t:"Tanti anni fa, anche io avevo uno spicchio d'oro, gli disse sottovoce.",k:[]},
 {s:11.21,d:6.70,t:"Ma una notte qualcuno me lo rubò... e da quel giorno, il cesto non ebbe più luce.",k:[]},
 {s:18.21,d:3.91,t:"Mandarino spalancò gli occhi. Chi è stato, mamma?",k:[]},
 {s:22.42,d:7.95,t:"In quel momento, dietro di loro, Limone sorrideva... e dietro la sua schiena brillava qualcosa.",k:[]},
 {s:30.67,d:7.43,t:"Era lo spicchio di Mamma Arancia! Segui CeL, per la parte tre!",k:[]}];
const HOOK={d:2.6,l1:'IL SEGRETO DI MANDARINO',l2:'PARTE 2'};
const END={s:34.2,l1:'PARTE 3 su CeL 👀',l2:'chi ha rubato la luce?'};
const OR=[1.0,0.36,0.02], ORM=[1.0,0.45,0.05], LEM=[1.0,0.86,0.15];
function spk(t,a,b){ return t>a&&t<b; }
function scene(t){
  const S={night:0.9,wall:[0.2,0.13,0.16],basket:[0,0,0,1.3],tree:[2.1,0,-2.0,0.55],tl:1.0,g:[2.1,2.25,-2.0,0.12],gi:0.9};
  let mand=C({p:[-0.45,0.36,0.3],r:0.28,col:OR,kind:0,smile:0.5,bl:blinkAt(t,0.3),yaw:-0.5,lx:0.4,ly:0.2});
  let mama=C({p:[0.25,0.5,-0.15],r:0.42,col:ORM,kind:0,smile:0.3,bl:blinkAt(t,1.1),yaw:0.45,lx:-0.4,ly:-0.2});
  let lemo=C({p:[0.95,0.49,-0.75],r:0.33,col:LEM,kind:1,smile:0.7,br:0.9,bl:blinkAt(t,2.0),lx:-0.2,ly:0,yaw:0.3});
  let cam=[0,1.6,4.2], tgt=[0,0.5,0], fov=1.7, flash=0, ov=[];
  if(t<5.68){
    const k=sm((t-1.2)/3); mand.p=[lerp(-0.95,-0.45,k),0.36+0.2*hop(t,7)*(k>0&&k<1?1:0),lerp(0.55,0.3,k)];
    mama.al=0.6+0.4*Math.sin(t*5)*(t<3?1:0); mama.mo=talk(t,spk(t,0.5,2.5)); mama.smile=0.4;
    lemo.p=[2.0,0.43,-1.5]; lemo.bl=1; lemo.smile=0.1; lemo.br=0;
    cam=V([0.3,1.9,4.6],[0.1,1.5,3.6],sm(t/5.68)); tgt=[0,0.55,-0.1]; }
  else if(t<11.21){
    mama.mo=talk(t,true)*0.7; mama.smile=0.15; mama.br=-0.2; mand.ly=0.45; mand.smile=0.3;
    lemo.p=[2.0,0.43,-1.5]; lemo.bl=1;
    const k=sm((t-5.68)/5.5); cam=V([-0.1,1.05,2.7],[0.0,0.98,2.35],k); tgt=[-0.08,0.5,0.05]; }
  else if(t<18.21){
    const k=cl((t-14.0)/0.7); S.night=1.0; S.tl=0; S.tree=[0,0,0,0];
    mama=C({p:[0,0.5,0],r:0.42,col:ORM,kind:0,glow:0.6*(1-k),smile:lerp(0.7,-0.6,cl((t-14.3)/0.6)),br:lerp(0,-0.4,k),bl:blinkAt(t,0.7),pale:0.25,ly:0.3,lx:lerp(0.3,-0.8,k),mo:k>0.3&&t<16?0.6:0});
    const gx=lerp(0.3,-3.5,eo((t-14.0)/0.8)); S.g=[gx,1.0+0.04*Math.sin(t*3),0.45,0.1]; S.gi=lerp(1.2,0.5,k);
    S.chars=[mama]; flash=t<11.5?(1-cl((t-11.21)/0.3))*0.8:0;
    ov.push(()=>{ if(t<17.9){ oc.save(); oc.globalAlpha=0.9*(1-cl((t-17.6)/0.3)); oc.fillStyle='rgba(60,35,10,0.25)'; oc.fillRect(0,0,1080,1920); txtS('TANTI ANNI FA...',540,330,58,'#FFE6A8','#000'); oc.restore(); } });
    cam=V([0.0,1.0,2.7],[0.0,0.95,2.15],sm((t-11.21)/7)); tgt=[0,0.62,0];
    return {cam,tgt,fov,S,flash,ov}; }
  else if(t<22.42){
    mand.bl=0; mand.smile=-0.2; mand.mo=spk(t,19.9,22.1)?talk(t,true)+0.2:0.35; mand.sq=-0.12*(1-eo((t-18.21)/0.3)); mand.br=-0.5; mand.ly=0.45; mand.lx=0.3; mand.al=0.9; mand.ar=0.9; mand.yaw=-0.2;
    mama.smile=-0.3;
    const k=sm((t-18.21)/4.2); cam=V([-0.55,1.0,1.6],[-0.5,0.92,1.35],k); tgt=[-0.45,0.42,0.3]; }
  else if(t<30.67){
    const k=sm((t-22.42)/8); S.g=[0.95,0.55,-1.0,0.11]; S.gi=0.8+0.3*Math.sin(t*4); S.tl=0.6;
    lemo.smile=0.85; lemo.br=1.0; lemo.lx=-0.4; lemo.ly=0.1;
    cam=V([0.2,1.5,3.2],[2.0,0.85,0.15],k); tgt=V([0.1,0.5,-0.2],[0.95,0.55,-0.75],k); }
  else {
    const k=eo((t-30.67)/0.5); lemo.ar=k; lemo.smile=0.9; lemo.br=1.0; lemo.lx=-0.3; lemo.yaw=0.1;
    S.g=V([0.95,0.55,-1.0],[1.25,0.68,-0.66],k).concat([0.11]); S.gi=1.4; S.tl=0.6;
    mand.yaw=-0.7; mand.mo=0.8; mand.smile=-0.3; mand.pale=0.3; mand.lx=0.6; mand.ly=0.2; mand.sq=-0.1*(1-eo((t-30.67)/0.3));
    mama.yaw=-0.5; mama.mo=0.7; mama.smile=-0.5; mama.pale=0.5; mama.lx=0.5; mama.ly=0.1; mama.al=0.8; mama.ar=0.8;
    flash=(1-cl((t-30.67)/0.35))*0.7;
    const kk=sm((t-30.67)/8); cam=V([0.9,1.5,3.5],[0.95,1.35,2.95],kk); tgt=[0.7,0.52,-0.4]; }
  S.chars=[mand,mama,lemo];
  return {cam,tgt,fov,S,flash,ov};
}
