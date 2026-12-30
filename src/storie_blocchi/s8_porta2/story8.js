// ===== Story 8: La porta in più – Parte 2 (dopo la lettera) =====
const SEG=[[0.00,1.00,"Nella mia città,"],
[1.20,2.50,"dietro la porta in più,"],
[3.00,5.00,"finiscono tutte le cose dimenticate."],
[5.80,7.60,"La lettera dal futuro mi aveva avvertito:"],
[8.20,9.30,"«non aprirla»."],
[9.80,10.90,"Ma io l'avevo già aperta."],
[11.40,12.30,"Due settimane fa,"],
[12.30,13.60,"per salvare il mio amico Matteo."],
[14.10,16.90,"Quella notte, la porta si era chiusa dietro di noi."],
[17.40,18.70,"Eravamo rimasti al buio,"],
[19.20,20.90,"tra montagne di ombrelli e calzini spaiati."],
[21.60,22.40,"Matteo mi ha detto:"],
[22.80,24.40,"«l'unico modo per uscire,"],
[24.80,27.60,"è che qualcuno, fuori, si ricordi di te»."],
[28.10,29.10,"Così abbiamo aspettato."],
[29.60,30.20,"Un'ora."],
[30.70,31.40,"Due ore."],
[32.20,33.30,"Poi, la porta si è aperta."],
[33.90,34.60,"Era mia nonna."],
[35.40,37.60,"Lei non dimentica mai niente."],
[38.10,39.40,"Nemmeno dove ha messo la dentiera."],
[39.90,40.50,"Siamo usciti."],
[41.00,42.20,"Matteo è tornato a casa,"],
[42.70,44.80,"e sua madre l'ha abbracciato fortissimo."],
[44.80,45.80,"Sembrava tutto finito."],
[45.90,47.60,"Ma da quella sera, in casa,"],
[47.60,48.80,"succedono cose strane."],
[49.30,50.50,"Le chiavi spariscono."],
[51.00,52.60,"Il gatto non trova più la sua ciotola."],
[53.50,55.80,"E stamattina, mio padre mi ha guardato,"],
[56.20,56.80,"e mi ha chiamato:"],
[56.80,57.40,"«Marco»."],
[57.80,58.90,"Io non mi chiamo Marco."],
[59.40,60.30,"Ho capito subito."],
[60.80,62.90,"Quando esci dalla stanza delle cose dimenticate,"],
[62.90,65.00,"la stanza si prende qualcosa in cambio."],
[65.50,66.30,"E ha scelto me."],
[66.40,67.00,"Piano piano,"],
[67.30,69.10,"tutti si stanno dimenticando di me."],
[69.70,72.00,"Stasera, la mamma ha apparecchiato per tre."],
[72.50,73.70,"Ma noi siamo in quattro."],
[74.20,76.10,"Allora ho preso un pennarello,"],
[76.50,78.90,"e ho scritto il mio nome su tutti i muri di casa."],
[79.40,80.40,"Ma quando mi sono girato,"],
[80.90,82.70,"le scritte stavano già sparendo."],
[83.30,84.10,"E la porta in più,"],
[84.50,85.50,"si era aperta da sola."],
[86.24,86.82,"Segui."],
[87.68,88.00,"C."],
[88.87,89.09,"E."],
[89.91,90.33,"L."],
[90.85,91.64,"per la parte tre."]];
const TOTAL=93.5,END_T=1e9,TITLE=['LA PORTA IN PIÙ','PARTE 2',5.6];
const WORDS=[];
const KEY=new Set(['porta','più','dimenticate','aprirla»','aperta','Matteo','noi','buio','spaiati','te»','aspettato','ora','ore','nonna','niente','dentiera','usciti','fortissimo','finito','strane','spariscono','ciotola','«Marco»','Marco','subito','cambio','me','tre','quattro','pennarello','casa','sparendo','sola','C','E','L','tre']);
const NS=['#0b1030','#26305e'],DUSK=['#e0905a','#ffd9a8'];
const MATTEO={hair:'#2a1a12',hairStyle:'mop',shirt:'#7a4ac0',pants:'#2b3f73',eye:'#6b3e1f',sc:0.62};
const MAMMAM={hair:'#c0602a',hairStyle:'bob',shirt:'#3aa38a',pants:'#3a3a52',eye:'#3c8a3c'};
const DOORX=0.0;
function livingroom(open=0,glowIn=0){B(0,-0.05,0,30,0.1,30,'#b07a4a',{pat:2});B(0,3,-3,16,6,0.3,'#efdcb8',{pat:3});B(-6,3,0,0.3,6,12,'#e8d2a8');B(6,3,0,0.3,6,12,'#e8d2a8');
 B(0,0.08,-2.84,16,0.16,0.04,'#ffffff');
 // la porta
 B(DOORX,1.35,-2.83,1.7,2.85,0.08,'#f5efe0');B(DOORX,1.3,-2.86,1.36,2.6,0.06,glowIn?'#fff3c0':'#140c08',{em:glowIn});
 const P=M4.mul(M4.T(DOORX-0.66,0,-2.76),M4.Ry(open));box(M4.mul(P,M4.T(0.66,1.3,0)),1.3,2.58,0.1,'#2f5a46');box(M4.mul(P,M4.T(0.66,1.3,0.06)),1.0,0.9,0.02,'#2a5040');box(M4.mul(P,M4.T(0.66,0.5,0.06)),1.0,0.6,0.02,'#2a5040');box(M4.mul(P,M4.T(1.12,1.25,0.1)),0.12,0.12,0.12,'#e0b84a');
 // divano, tappeto, lampada, quadri, pianta
 B(-3.4,0.45,-1.6,3.0,0.5,1.2,'#c0504a');B(-3.4,0.95,-2.1,3.0,0.9,0.3,'#c0504a');B(-4.85,0.75,-1.6,0.3,0.6,1.2,'#a8443f');B(-1.95,0.75,-1.6,0.3,0.6,1.2,'#a8443f');
 B(-1,0.03,0.4,4.5,0.04,3,'#3a5a8a');B(-1,0.04,0.4,3.9,0.04,2.4,'#5a7ab0');
 B(3.2,1.4,-2.4,0.12,2.8,0.12,'#333');B(3.2,2.9,-2.4,0.7,0.5,0.7,'#ffe9b0',{em:0.8});
 B(-3.4,3.2,-2.82,1.0,0.8,0.05,'#7a4a2a');B(-3.4,3.2,-2.79,0.8,0.6,0.05,'#8fc7ea');B(2.2,3.4,-2.82,0.7,0.9,0.05,'#7a4a2a');B(2.2,3.4,-2.79,0.5,0.7,0.05,'#f2c96b');
 B(4.6,0.4,-2.2,0.6,0.8,0.6,'#b5523b');B(4.6,1.2,-2.2,0.9,0.9,0.9,'#3f9a3a');
 B(1.8,0.25,-0.6,1.2,0.5,0.8,'#8a5a32');}
function armchair(x,z,ry){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));B(0,0.4,0,1.2,0.5,1.1,'#6a8a4a',{P});B(0,1.0,-0.45,1.2,1.0,0.25,'#6a8a4a',{P});B(-0.55,0.7,0,0.2,0.5,1.1,'#5a7a3a',{P});B(0.55,0.7,0,0.2,0.5,1.1,'#5a7a3a',{P});}
const sitChair=()=>({ll:-1.5,rl:-1.5,la:-0.6,ra:-0.6,lz:0.1,rz:0.1});
function bigroom(){B(0,-0.05,0,60,0.1,60,'#3a3048');B(0,8,-14,40,16,0.3,'#2e2840');B(-12,8,0,0.3,16,40,'#2a2438');B(12,8,0,0.3,16,40,'#2a2438');
 const cols=['#e94b4b','#3d8fe0','#f2c51b','#4bb04b','#c060e0','#ff8a3a','#ffffff'];let s=7;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280;};
 for(let i=0;i<140;i++){const x=(rnd()-0.5)*20,z=-2-rnd()*11;const h=rnd();const pile=Math.max(0,2.2-Math.hypot(x*0.6,(z+8)*0.7)*0.35);const y=rnd()*pile*1.4;
  if(h<0.35){B(x,y+0.6,z,0.12,1.2,0.12,'#333');B(x,y+1.25,z,0.9,0.25,0.9,cols[i%7],{ry:i});}
  else if(h<0.6){B(x,y+0.1,z,0.35,0.06,0.18,'#e8c032',{ry:i,em:0.3});}
  else if(h<0.85){B(x,y+0.15,z,0.25,0.5,0.15,cols[(i+3)%7],{ry:i,rz:0.6});}
  else{B(x,y+0.2,z,0.5,0.4,0.5,cols[(i+1)%7],{ry:i});}}
 // montagna di cappelli in fondo
 for(let i=0;i<45;i++){const a=rnd()*6.28,r=rnd()*2.4;const y=Math.max(0,1.8-r*0.7)+rnd()*0.3;B(Math.cos(a)*r,y,-10+Math.sin(a)*r*0.7,0.7,0.35,0.7,['#222','#7a4a2a','#c02a2a','#2a4a9a'][i%4],{ry:a});B(Math.cos(a)*r,y-0.15,-10+Math.sin(a)*r*0.7,1.0,0.06,1.0,['#222','#7a4a2a','#c02a2a','#2a4a9a'][i%4],{ry:a});}
 for(const x of [-6,0,6])B(x,10,-6,0.6,0.4,0.6,'#fff0b0',{em:1,ns:true});}
function flying(t,t0,kind,i){const k=(t-t0);if(k<0||k>1.6)return;const e=k/1.6;const x=-1.8+i*0.4+e*(DOORX+0.2-(-1.8+i*0.4)),y=1.0+Math.sin(e*Math.PI)*1.2,z=1.5+e*(-4.3);const r=k*6;
 if(kind==='key')B(x,y,z,0.35,0.08,0.15,'#e8c032',{ry:r,rz:r*0.5,em:0.3});else if(kind==='umb'){B(x,y,z,0.9,0.25,0.9,'#3d8fe0',{rz:r*0.3});B(x,y-0.5,z,0.08,1.0,0.08,'#333',{rz:r*0.3});}
 else{B(x,y,z,0.7,0.4,0.7,'#f3a8b8',{ry:r});B(x,y+0.3,z,0.08,0.25,0.08,'#fff27a',{em:1});}}

function letterTex(key,lines,shaky,torn){return canvasTex(key,512,384,(c,w,h)=>{c.fillStyle='#f6efdc';c.fillRect(0,0,w,h);if(torn){c.fillStyle='#000';for(let x=0;x<w;x+=18){c.beginPath();c.moveTo(x,0);c.lineTo(x+9,8+Math.random()*16);c.lineTo(x+18,0);c.fill();c.beginPath();c.moveTo(x,h);c.lineTo(x+9,h-8-Math.random()*16);c.lineTo(x+18,h);c.fill();}
  c.fillStyle='rgba(90,110,140,0.25)';for(let i=0;i<6;i++){c.beginPath();c.arc(Math.random()*w,Math.random()*h,20+Math.random()*50,0,7);c.fill();}}
 c.strokeStyle='rgba(120,150,200,0.35)';c.lineWidth=2;for(let y=70;y<h;y+=48){c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke();}
 c.fillStyle='#1a2a5a';c.font='bold 40px "Comic Relief", cursive';lines.forEach((l,i)=>{if(shaky){let x=40;for(const ch of l){c.save();c.translate(x,110+i*56+(Math.random()-0.5)*8);c.rotate((Math.random()-0.5)*0.25);c.fillText(ch,0,0);c.restore();x+=c.measureText(ch).width+1;}}else c.fillText(l,40,110+i*56);});});}
function letter(x,y,z,tex,o={}){B(x,y,z,1.2,0.9,0.02,'#f6efdc',{tex,em:0.15,ns:true,ry:o.ry||0,rx:o.rx||0,rz:o.rz||0});}

const L3=()=>letterTex('l_porta',['','NON APRIRE','LA PORTA IN PIÙ'],true,true);
function wallText(key,txt,x,y,z,w,h,alpha,ry=0){const q=Math.round(alpha*8)/8;const tex=canvasTex(key+'_'+q,512,256,(c,W,H)=>{c.fillStyle='#efdcb8';c.fillRect(0,0,W,H);c.globalAlpha=q;c.fillStyle='#c0202a';c.font='bold 120px "Comic Relief", cursive';c.textAlign='center';c.save();c.translate(W/2,H/2+40);c.rotate(-0.06);c.fillText(txt,0,0);c.restore();});
 B(x,y,z,w,h,0.02,'#efdcb8',{tex,ry,pat:3,edge:0.001});}
function photo(x,y,z,fade){const q=Math.round(fade*8)/8;const tex=canvasTex('photo_'+q,512,384,(c,W,H)=>{c.fillStyle='#bfe3ff';c.fillRect(0,0,W,H);c.fillStyle='#7ccf6a';c.fillRect(0,260,W,124);
  const fig=(x,col,hair,h,a)=>{c.globalAlpha=a;c.fillStyle=col;c.fillRect(x-30,300-h,60,h*0.55);c.fillStyle='#f3d3b0';c.fillRect(x-24,300-h-48,48,48);c.fillStyle=hair;c.fillRect(x-26,300-h-56,52,16);c.fillStyle='#2c4a8a';c.fillRect(x-28,300-h*0.45,56,h*0.45);c.globalAlpha=1;};
  fig(110,'#d8322f','#1c1c1c',200,1);fig(210,'#f37fae','#7a3a1a',180,1);fig(310,'#e86fa0','#d9d9d9',170,1);fig(400,'#2f7fe0','#e77a1e',130,1-q);});
 B(x,y,z,1.5,1.15,0.06,'#7a4a2a');B(x,y,z+0.035,1.3,0.95,0.02,'#ffffff',{tex});}
function bedroomDoorFrame(){}
const S=(t,a,b,p,l,fov=0.85,extra={})=>Object.assign(cam(t,a,b,p,[p[0]+0.05,p[1],p[2]-0.08],l,l,fov),extra);

const SHOTS=[
 [0,5.8,t=>{livingroom(0,0);return S(t,0,5.8,[0.8,1.9,4.6],[0,1.5,-2.8],0.85,{focus:[0.5,0.46],night:0.55,sky:NS});}],
 [5.8,9.8,t=>{street();const j=0.015;letter(Math.sin(t*37)*j,1.5+Math.sin(t*41)*j,-4.5,L3(),{rz:Math.sin(t*29)*j*2});glow(0,1.5,-4.4,1.0,'200,220,255');
   return S(t,5.8,9.8,[0,1.45,-2.7],[0,1.45,-4.5],0.8,{focus:[0.5,0.5],focusR:0.6,night:0.45,sky:NS});}],
 [9.8,14.1,t=>{bigroom();character(C(KID,{x:-0.6,z:2.6,ry:0.3,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);character(C(MATTEO,{x:0.7,z:2.4,ry:-0.4,pose:t=>idle(t,1),face:()=>({e:'happy',m:'smile'})}),t);
   return S(t,9.8,14.1,[0.2,1.3,6.0],[0,0.9,2.4],0.85,{focus:[0.5,0.52],sky:['#1a1428','#2a2040']});}],
 [14.1,17.4,t=>{bigroom();const op=-1.2*(1-ease((t-15.2)/0.35));const P=M4.mul(M4.T(-0.66,0,4.2),M4.Ry(op));box(M4.mul(P,M4.T(0.66,1.3,0)),1.3,2.58,0.1,'#2f5a46');B(0,2.75,4.2,1.7,0.3,0.12,'#f5efe0');
   character(C(KID,{x:-0.4,z:3,ry:Math.PI*0.95,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);character(C(MATTEO,{x:0.5,z:2.8,ry:Math.PI*1.05,pose:t=>idle(t,1),face:()=>({e:'shock',m:'o'})}),t);
   return S(t,14.1,17.4,[0.3,1.3,-0.6],[0,1.2,3.5],0.85,{focus:[0.5,0.5],sky:['#1a1428','#2a2040'],fade:t>15.4?Math.min(0.5,(t-15.4)*0.6):0});}],
 [17.4,21.6,t=>{bigroom();character(C(KID,{x:-0.5,y:-0.3,z:1.5,ry:0.2,pose:sitChair,face:()=>({e:'sad',m:'flat'})}),t);character(C(MATTEO,{x:0.6,y:-0.3,z:1.4,ry:-0.2,pose:sitChair,face:()=>({e:'neutral',m:'flat'})}),t);
   return S(t,17.4,21.6,[0.8,1.5,5.4],[0,0.7,1.4],0.85,{focus:[0.48,0.52],sky:['#1a1428','#2a2040'],fade:0.35});}],
 [21.6,28.1,t=>{bigroom();const mt=t<26.5;character(C(MATTEO,{x:0.6,y:-0.3,z:1.4,ry:-0.2,pose:sitChair,face:t=>({e:'neutral',m:talkM(t,[[21.6,27.6]],'flat')})}),t);character(C(KID,{x:-0.5,y:-0.3,z:1.5,ry:0.2,pose:sitChair,face:()=>({e:'shock',m:'o'})}),t);
   return mt?S(t,21.6,26.5,[0.5,1.25,3.0],[0.6,1.05,1.4],0.8,{focus:[0.55,0.45],sky:['#1a1428','#2a2040'],fade:0.3}):S(t,26.5,28.1,[-0.6,1.25,3.1],[-0.5,1.05,1.5],0.8,{focus:[0.5,0.45],sky:['#1a1428','#2a2040'],fade:0.3});}],
 [28.1,32.2,t=>{bigroom();character(C(KID,{x:-0.5,y:-0.3,z:1.5,ry:0.2,pose:t=>Object.assign(sitChair(),{hx:0.3}),face:()=>({e:'sad',m:'flat'})}),t);character(C(MATTEO,{x:0.6,y:-0.3,z:1.4,ry:-0.2,pose:t=>Object.assign(sitChair(),{hz:0.3}),face:()=>({e:'happy',m:'o'})}),t);
   const r=S(t,28.1,32.2,[0.8,1.5,5.4],[0,0.7,1.4],0.85,{focus:[0.48,0.52],sky:['#1a1428','#2a2040'],fade:0.35});r.label=t<30.6?'1 ORA':'2 ORE';return r;}],
 [32.2,35.4,t=>{bigroom();const op=t<32.4?0:-1.2*ease((t-32.4)/0.5);const P=M4.mul(M4.T(-0.66,0,4.2),M4.Ry(op));box(M4.mul(P,M4.T(0.66,1.3,0)),1.3,2.58,0.1,'#2f5a46');B(0,2.75,4.2,1.7,0.3,0.12,'#f5efe0');
   B(0,1.3,4.32,1.36,2.6,0.05,'#fff3c0',{em:1,ns:true});if(t>33.6)character(C(NONNA,{x:0,z:3.9,ry:Math.PI,pose:t=>idle(t),face:()=>({e:'happy',m:'smile'})}),t);
   return S(t,32.2,35.4,[0.2,1.4,-1.0],[0,1.4,4.2],0.85,{focus:[0.5,0.48],sky:['#1a1428','#2a2040']});}],
 [35.4,39.9,t=>{livingroom(-1.2,0);character(C(NONNA,{x:0.3,z:-1.2,ry:0.1,pose:t=>Object.assign(idle(t),{ra:-2.5,rz:0.3}),face:t=>({e:'happy',m:t>38.1?'teeth':'grin'})}),t);
   return S(t,35.4,39.9,[0.6,2.1,0.9],[0.3,2.05,-1.2],0.8,{focus:[0.5,0.42],night:0.35,sky:NS});}],
 [39.9,45.8,t=>{street();const hug=t>42.7;character(C(MAMMAM,{x:-0.4,z:-8.3,ry:0,pose:t=>hug?{la:-1.5,ra:-1.5,lz:-0.6,rz:-0.6}:idle(t),face:()=>({e:'happy',m:hug?'grin':'o'})}),t);
   character(C(MATTEO,{x:hug?-0.4:(-0.4+Math.max(0,42.7-t)*0.8),z:hug?-7.7:-7.4,ry:Math.PI,pose:t=>hug?{la:-1.4,ra:-1.4,lz:-0.5,rz:-0.5}:walkP(t,5),face:()=>({e:'happy',m:'grin'})}),t);
   character(C(KID,{x:1.8,z:-6.4,ry:Math.PI-0.5,pose:t=>idle(t),face:()=>({e:'happy',m:'smile'})}),t);
   return S(t,39.9,45.8,[2.8,1.8,-3.6],[0.2,1.3,-7.8],0.85,{focus:[0.42,0.48],sky:DUSK});}],
 [45.8,49.3,t=>{kitchen();B(2.2,1.08,0.9,0.4,0.06,0.15,'#e8c032',{em:t>47.8?0:0.3});if(t>48.4)B(2.2,-5,0.9,0.1,0.1,0.1,'#000');if(t>48.2)puff(2.2,1.1,0.9,48.2,t,0.3);
   return S(t,45.8,49.3,[2.6,1.7,2.4],[2.2,1.05,0.9],0.8,{focus:[0.5,0.55],night:0.4,sky:NS});}],
 [49.3,53.5,t=>{kitchen();cat(-1.2+Math.sin(t*0.8)*1.2,0.6,Math.PI/2+Math.cos(t*0.8)*0.9,t,1.1);B(-2.6,0.03,0.9,0.5,0.06,0.5,'#d0d0d0');
   return S(t,49.3,53.5,[-0.6,1.4,3.6],[-1.4,0.6,0.6],0.85,{focus:[0.45,0.55],night:0.4,sky:NS});}],
 [53.5,59.4,t=>{kitchen();const k=t<57.8;character(C(DAD,{x:0,z:0,ry:0,pose:t=>idle(t),face:t=>({e:'neutral',m:talkM(t,[[56.2,57.4]],'smile')})}),t);
   return k?S(t,53.5,57.8,[0.3,2.4,3.0],[0,2.2,0],0.8,{focus:[0.5,0.42],night:0.3,sky:NS}):(character(C(KID,{x:0,z:3.5,ry:Math.PI,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t),S(t,57.8,59.4,[0.1,1.3,1.7],[0,1.3,3.5],0.8,{focus:[0.5,0.45],night:0.3,sky:NS}));}],
 [59.4,66.4,t=>{livingroom(0,0);character(C(KID,{x:0.6,z:-0.5,ry:-0.4,pose:t=>idle(t),face:()=>({e:'sad',m:'flat',look:-8})}),t);
   return S(t,59.4,66.4,[2.6,1.5,2.4],[0.2,1.2,-1.6],0.85,{focus:[0.55,0.45],night:0.45,sky:NS});}],
 [66.4,69.7,t=>{livingroom(0,0);photo(-3.4,3.0,-2.75,ease((t-66.8)/2.6));return S(t,66.4,69.7,[-3.4,3.0,-1.2],[-3.4,3.0,-2.75],0.8,{focus:[0.5,0.5],focusR:0.6,night:0.3,sky:NS});}],
 [69.7,74.2,t=>{kitchen();B(1.5,0.45,1.0,3.2,0.9,1.4,'#c98b52');for(const x of [0.6,1.5,2.4])B(x,0.92,1.2,0.45,0.04,0.45,'#ffffff');
   [[DAD,0.6],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),1.5],[NONNA,2.4]].forEach(([b,x],i)=>character(C(b,{x,z:0.2,ry:0,pose:t=>idle(t,i),face:()=>({e:'happy',m:'smile'})}),t));
   character(C(KID,{x:-1.3,z:0.8,ry:0.4,pose:t=>idle(t),face:()=>({e:'sad',m:'sad'})}),t);
   return S(t,69.7,74.2,[0.2,2.3,7.6],[0.4,1.3,0.5],0.85,{focus:[0.45,0.48],night:0.25,sky:NS});}],
 [74.2,79.4,t=>{livingroom(0,0);const n=Math.min(4,Math.floor((t-74.6)/1.0)+1);[[2.2,2.4],[-2.0,2.1],[3.6,3.6],[-1.0,3.8]].slice(0,n).forEach(([x,y],i)=>wallText('w'+i,'LUCA',x,y,-2.84,1.4,0.7,1));
   const k=((t-74.2)*1.0)%1;character(C(KID,{x:2.2+(n-1)*0.0,z:-2.1,ry:Math.PI,pose:()=>({ra:-2.2+Math.sin(t*10)*0.2,rz:0.1}),face:()=>({e:'sus',m:'flat'})}),t);
   return S(t,74.2,79.4,[0.6,2.2,3.8],[0.6,2.2,-2.8],0.9,{focus:[0.5,0.42],night:0.35,sky:NS});}],
 [79.4,83.3,t=>{livingroom(0,0);const a=t<80.9?1:1-ease((t-80.9)/1.8);[[2.2,2.4],[-2.0,2.1],[3.6,3.6],[-1.0,3.8]].forEach(([x,y],i)=>wallText('w'+i,'LUCA',x,y,-2.84,1.4,0.7,a));
   character(C(KID,{x:0.4,z:0.6,ry:t<80.5?Math.PI:0.2,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);
   return S(t,79.4,83.3,[0.6,2.2,4.2],[0.6,2.2,-2.8],0.9,{focus:[0.5,0.42],night:0.35,sky:NS});}],
 [83.3,86.2,t=>{const op=-1.0*ease((t-83.6)/1.6);livingroom(op,t>83.6?1:0);if(t>83.6)glow(0,1.4,-2.8,2.4,'255,240,170');
   return S(t,83.3,86.2,[0.2,1.5,2.4],[0,1.35,-2.8],0.85,{focus:[0.5,0.47],night:0.55,sky:NS});}],
 [86.2,TOTAL,t=>{livingroom(-1.0,1);glow(0,1.4,-2.8,2.4,'255,240,170');const r=S(t,86.2,TOTAL,[0.2,1.5,2.4],[0,1.35,-2.8],0.85,{focus:[0.5,0.47],night:0.55,sky:NS,fade:0.45});
   r.label=t<87.6?'SEGUI':t<88.8?'C':t<89.85?'C  E':'C  E  L';return r;}],
];
