// ===== Story 6: La porta in più (stile v2, più avvincente) =====
const SEG=[[0,1.23,"Nella mia città,"],[1.64,2.55,"ogni casa ha"],[2.98,4.31,"una porta in più."],[4.71,5.48,"Una porta"],[5.92,7.80,"che non porta da nessuna parte."],
[8.24,8.93,"Nessuno"],[9.19,9.77,"la apre."],[10.10,10.42,"Mai."],[10.79,14.03,"Mia nonna dice che dietro c'è la stanza delle cose dimenticate."],
[14.47,16.70,"Quando dimentichi qualcosa, finisce lì dentro."],[17.02,17.52,"Le chiavi."],[17.95,18.60,"Gli ombrelli."],[19.03,19.78,"I compleanni."],
[20.20,20.75,"Un giorno,"],[20.96,22.83,"il mio amico Matteo non è venuto a scuola."],[23.25,24.85,"Né quel giorno, né quello dopo."],[25.28,26.63,"Allora sono andato a casa sua."],
[27.06,28.79,"Sua madre mi ha aperto e mi ha chiesto:"],[29.16,29.68,"«Matteo?"],[30.12,30.79,"E chi è Matteo?»"],[31.20,33.00,"Si era dimenticata di avere un figlio."],
[33.35,34.27,"E anche la maestra."],[34.67,35.90,"E anche tutti gli altri."],[36.32,37.09,"Tutti, tranne me."],[37.52,40.33,"Così stanotte, mentre tutti dormivano, sono sceso in salotto."],
[40.78,41.67,"Davanti alla porta."],[42.09,43.11,"Ho girato la maniglia."],[43.55,45.43,"Dentro c'era una stanza enorme,"],[45.65,48.01,"piena di ombrelli, chiavi e calzini spaiati."],
[48.45,50.95,"E in fondo, seduto su una montagna di cappelli,"],[51.32,52.01,"c'era Matteo."],[52.45,53.16,"Mi ha guardato,"],[53.59,54.40,"e ha sussurrato:"],
[54.85,56.97,"«sapevo che tu non mi avresti dimenticato.»"],[57.41,58.85,"Poi la porta, dietro di me,"],[59.12,59.68,"si è chiusa."],[60.10,61.98,"Segui CeL per la seconda parte."]];
const TOTAL=63.3,END_T=60.1,TITLE=['LA PORTA','IN PIÙ',4.7];
const WORDS=[];
const KEY=new Set(['porta','più','nessuna','Nessuno','Mai','dimenticate','dimentichi','chiavi','ombrelli','compleanni','Matteo','scuola','dopo','Matteo?','figlio','maestra','altri','me','stanotte','salotto','maniglia','enorme','spaiati','cappelli','sussurrato','dimenticato','chiusa','CeL']);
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

const SHOTS=[
 [0,4.71,t=>{livingroom(0,0);return Object.assign(cam(t,0,4.71,[1.5,2.4,6.5],[0.8,2.0,4.6],[0,1.6,-2.8],[0,1.5,-2.8],0.85),{focus:[0.5,0.45]});}],
 [4.71,10.10,t=>{livingroom(0,0);return Object.assign(cam(t,4.71,10.10,[0.2,1.6,2.4],[0.05,1.45,0.6],[0,1.4,-2.8],[0,1.35,-2.8],0.85),{focus:[0.5,0.48],focusR:0.45});}],
 [10.10,10.79,t=>{livingroom(0,0);const r=cam(t,10.10,10.79,[0.0,1.4,0.2],[0.0,1.4,0.0],[0,1.3,-2.8],[0,1.3,-2.8],0.7);r.night=0.4;r.sky=['#0b1030','#26305e'];return r;}],
 [10.79,14.47,t=>{livingroom(0,0);armchair(-1.6,-0.2,0.6);character(C(NONNA,{x:-1.6,y:-0.45,z:-0.15,ry:0.6,pose:sitChair,face:t=>({e:'neutral',m:talkM(t,[[10.79,14.03]],'smile')})}),t);
   character(C(KID,{x:0.6,y:-0.55,z:0.6,ry:-0.9,pose:sitChair,face:()=>({e:'shock',m:'o',look:-6})}),t);
   return Object.assign(cam(t,10.79,14.47,[1.8,1.6,3.6],[1.4,1.5,3.0],[-0.6,1.1,-0.2],[-0.7,1.1,-0.2],0.85),{focus:[0.42,0.45]});}],
 [14.47,20.20,t=>{livingroom(0.35+0.05*Math.sin(t*3),0.7);flying(t,14.6,'key',0);flying(t,15.3,'key',2);flying(t,16.9,'key',1);flying(t,17.7,'umb',3);flying(t,18.9,'cake',1);flying(t,19.2,'umb',0);
   return Object.assign(cam(t,14.47,20.20,[2.6,1.8,3.2],[2.2,1.7,2.4],[-0.2,1.3,-1.6],[-0.1,1.3,-2.0],0.9),{focus:[0.45,0.45],focusR:0.5});}],
 [20.20,25.28,t=>{classroom();[[-1.5,1.0,'#e7c21e','#3aa35a','mop'],[1.5,1.0,'#6b3d1f','#f2a43a','pig'],[0.8,2.8,'#1c1c1c','#e94b4b','spiky']].forEach(([x,z,h,s,hs],i)=>{character(C(KID,{x,y:-0.3,z,ry:Math.PI,hair:h,shirt:s,stripe:null,hairStyle:hs,pose:t=>idle(t,i),face:()=>({e:'neutral',m:'smile'})}),t);B(x,0.55,z-0.55,1.4,0.1,0.9,'#c58f55');});
   B(0,0.55,0.45,1.4,0.1,0.9,'#c58f55');B(0,0.3,1.4,0.8,0.6,0.08,'#9a6a3a');B(0,0.3,1.0,0.8,0.08,0.8,'#9a6a3a');
   return t<23.25?Object.assign(cam(t,20.20,23.25,[0.3,3.3,-1.9],[0.2,3.0,-1.6],[0,0.5,2.2],[0,0.5,2.0],1.0),{focus:[0.5,0.55]}):Object.assign(cam(t,23.25,25.28,[1.1,1.7,-0.9],[0.9,1.6,-0.7],[0,0.6,0.7],[0,0.6,0.7],0.8),{focus:[0.5,0.55]});}],
 [25.28,27.06,t=>{street();const x=-2+(t-25.28)*1.1;character(C(KID,{x,z:-4.4,ry:Math.PI/2,pose:t=>walkP(t,6),face:()=>({e:'sad',m:'flat'})}),t);
   const r=Object.assign(cam(t,25.28,27.06,[x+1.5,1.4,-1.2],[x+1.8,1.4,-1.5],[x,0.9,-4.4],[x+0.3,0.9,-4.4],0.85),{focus:[0.45,0.5]});r.sky=['#e0905a','#ffd9a8'];return r;}],
 [27.06,33.35,t=>{street();character(C(MAMMAM,{x:-0.4,z:-8.4,ry:0,pose:t=>idle(t),face:t=>({e:t<31.2?'neutral':'happy',m:talkM(t,[[27.06,28.79],[29.16,29.68],[30.12,30.79]],'smile')})}),t);
   character(C(KID,{x:0.4,z:-6.9,ry:Math.PI-0.3,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);
   const r=t<31.2?Object.assign(cam(t,27.06,31.2,[1.6,1.7,-5.2],[1.3,1.9,-5.8],[-0.4,1.9,-8.4],[-0.4,2.0,-8.4],0.85),{focus:[0.42,0.4]}):Object.assign(cam(t,31.2,33.35,[-0.2,2.1,-6.6],[-0.3,2.1,-7.0],[-0.4,2.1,-8.4],[-0.4,2.1,-8.4],0.8),{focus:[0.5,0.4]});r.sky=['#e0905a','#ffd9a8'];return r;}],
 [33.35,34.67,t=>{classroom();character(C(TEACH,{x:0,z:-3.4,ry:0,pose:t=>idle(t),face:()=>({e:'happy',m:'smile'})}),t);
   return Object.assign(cam(t,33.35,34.67,[0.2,2.1,-1.4],[0.1,2.1,-1.8],[0,2.1,-3.4],[0,2.1,-3.4],0.8),{focus:[0.5,0.42]});}],
 [34.67,37.52,t=>{street();[[NEIGH,-3,0],[BRUNO,2.5,1],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),-1.5,2],[TEACH,3.5,3]].forEach(([b,x0,i])=>{const x=x0+(i%2?-1:1)*(t-34.67)*0.8;character(C(b,{x,z:-4.2+(i%2)*0.6,ry:i%2?-Math.PI/2:Math.PI/2,pose:t=>walkP(t+i,5),face:()=>({e:'happy',m:'smile'})}),t);});
   character(C(KID,{x:0,z:-3.6,ry:0,pose:t=>idle(t),face:()=>({e:'sad',m:'sad'})}),t);
   const r=Object.assign(cam(t,34.67,37.52,[0,1.3,-1.4],[0,3.2,3.0],[0,0.9,-3.6],[0,0.8,-3.8],0.85),{focus:[0.5,0.52]});r.sky=['#e0905a','#ffd9a8'];return r;}],
 [37.52,40.78,t=>{livingroom(0,0);const x=3.5-(t-37.52)*1.0;character(C(KID,{x,z:-0.6,ry:-Math.PI/2,pose:t=>Object.assign(walkP(t,4),{ra:-1.3,rz:0}),face:()=>({e:'shock',m:'flat'})}),t);glow(x-0.6,0.75,-0.3,1.2,'255,250,200');B(x-0.4,0.75,-0.3,0.18,0.18,0.3,'#fff27a',{em:1});glow(3.2,2.9,-2.4,0.8);
   const r=Object.assign(cam(t,37.52,40.78,[x-0.8,1.4,2.6],[x-1.2,1.4,2.2],[x-0.5,0.9,-0.6],[x-0.9,0.9,-0.6],0.85),{focus:[0.5,0.5]});r.night=0.55;r.sky=['#0b1030','#26305e'];return r;}],
 [40.78,43.55,t=>{const op=t<42.4?0:-1.2*ease((t-42.4)/1.0);livingroom(op,t>42.4?1:0);character(C(KID,{x:0.5,z:-1.6,ry:Math.PI,pose:()=>({ra:-1.4,rz:0.05}),face:()=>({e:'shock',m:'o'})}),t);if(t>42.4)glow(0,1.4,-2.8,2.4,'255,240,170');
   const r=t<42.1?Object.assign(cam(t,40.78,42.1,[1.6,1.6,1.2],[1.4,1.5,0.6],[0.2,1.2,-2.7],[0.3,1.2,-2.7],0.85),{focus:[0.55,0.45]}):Object.assign(cam(t,42.1,43.55,[1.5,1.6,0.6],[1.3,1.5,0.2],[0.1,1.3,-2.6],[0.1,1.3,-2.6],0.85),{focus:[0.4,0.48]});r.night=0.55;r.sky=['#0b1030','#26305e'];return r;}],
 [43.55,48.45,t=>{bigroom();character(C(KID,{x:0,z:3,ry:Math.PI,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);
   const r=Object.assign(cam(t,43.55,48.45,[-3,2.0,5.5],[3,2.6,4.5],[-1,1.2,-4],[1,1.2,-5],0.95),{focus:[0.5,0.5],focusR:0.6});r.sky=['#1a1428','#2a2040'];return r;}],
 [48.45,52.45,t=>{bigroom();character(C(MATTEO,{x:0,y:1.55,z:-10,ry:0,pose:sitChair,face:()=>({e:'neutral',m:'flat'})}),t);
   const r=Object.assign(cam(t,48.45,52.45,[0,2.4,-1.0],[0,2.3,-5.5],[0,2.0,-10],[0,2.0,-10],0.8),{focus:[0.5,0.45]});r.sky=['#1a1428','#2a2040'];return r;}],
 [52.45,57.41,t=>{bigroom();character(C(MATTEO,{x:0,y:1.55,z:-10,ry:0,pose:t=>Object.assign(sitChair(),{la:-0.15,ra:-0.15,hx:Math.sin(t)*0.05}),face:t=>({e:t<54.0?'neutral':'smug',m:speaking(t,[[54.85,56.97]])?(Math.floor(t*6)%2?'o':'flat'):'smirk'})}),t);
   const r=Object.assign(cam(t,52.45,57.41,[0,2.7,-8.2],[0,2.65,-8.7],[0,2.65,-10],[0,2.65,-10],0.75),{focus:[0.5,0.42],focusR:0.4});r.sky=['#1a1428','#2a2040'];return r;}],
 [57.41,TOTAL,t=>{bigroom();const op=-1.2*(1-ease((t-58.9)/0.35));const P=M4.mul(M4.T(-0.66,0,4.2),M4.Ry(op));box(M4.mul(P,M4.T(0.66,1.3,0)),1.3,2.58,0.1,'#2f5a46');B(0,2.75,4.2,1.7,0.3,0.12,'#f5efe0');
   character(C(KID,{x:0,z:3,ry:t<58.9?0:Math.PI*0.95,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);
   const r=Object.assign(cam(t,57.41,TOTAL,[0.4,1.5,-0.8],[0.3,1.4,-0.4],[0,1.2,3.5],[0,1.2,3.5],0.85),{focus:[0.5,0.5]});r.sky=['#1a1428','#2a2040'];r.fade=t<59.1?0:Math.min(0.75,(t-59.1)*1.5);return r;}],
];
