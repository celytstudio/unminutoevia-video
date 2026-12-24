const LINES=[{s:0.3,d:3,t:"Prova del motore storie",k:[]}];
const HOOK={d:2,l1:'IL SEGRETO DI MANDARINO',l2:'PARTE 1'}; const END={s:99,l1:'',l2:''};
function scene(t){
  const S={night:0.7,wall:[0.5,0.28,0.2],basket:[0,0,0,1.05],g:[0.0,1.25,0.6,0.12],gi:1.0,tree:[1.9,0,-1.6,0.55],tl:1.0};
  S.chars=[C({p:[-0.3,0.62,0.15],r:0.42,col:[1.0,0.38,0.02],kind:0,mo:talk(t,true),smile:0.7,bl:blinkAt(t,0.2),lx:0.3,glow:0.4,ar:0.8}),
           C({p:[0.45,0.85,-0.1],r:0.42,col:[1.0,0.85,0.15],kind:1,smile:-0.5,br:0.8,yaw:-0.4,bl:blinkAt(t,0.9),lx:-0.5}),
           C({p:[-0.1,0.62,-0.55],r:0.4,col:[0.85,0.1,0.1],kind:2,smile:0.4,bl:blinkAt(t,1.6)})];
  return t<2?{cam:[0.3,2.0,5.2],tgt:[0.3,0.9,0],fov:1.7,S}:{cam:[-0.2,1.1,2.2],tgt:[-0.2,0.75,0],fov:1.7,S};
}
