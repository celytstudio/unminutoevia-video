// ===== Story 2: Nella mia città se sbadigli si addormentano tutti =====
const SEG=[[0,2.07,"Nella mia città, se qualcuno sbadiglia,"],[2.43,4.89,"tutte le persone intorno si addormentano all'istante."],[5.25,5.80,"Per questo,"],
[6.06,8.28,"sbadigliare è severamente vietato."],[8.62,9.57,"Il mese scorso,"],[9.78,10.70,"il signor Bruno"],[10.89,12.22,"ha sbadigliato al semaforo."],
[12.57,14.34,"Si è addormentato tutto l'incrocio."],[14.69,15.46,"Anche il vigile."],[15.81,17.69,"Mia sorella usa questo trucco a scuola."],
[18.04,20.67,"Quando arriva l'interrogazione, sbadiglia fortissimo."],[21.01,22.89,"E la maestra crolla sulla cattedra."],
[23.23,26.76,"Mio padre invece sbadiglia ogni volta che la mamma parla dei suoi parenti."],[27.11,28.72,"Lei si addormenta a metà frase."],
[29.06,30.25,"Lui dice che è un caso."],[30.61,33.13,"Ieri sera il sindaco ha fatto un discorso in piazza."],[33.48,34.23,"Lunghissimo."],
[34.57,35.57,"Al terzo minuto,"],[35.93,37.21,"ha sbadigliato lui stesso."],[37.57,39.32,"E si è addormentata tutta la città."],[39.65,40.00,"Tutti,"],
[40.32,40.76,"tranne me."],[41.11,42.72,"Perché ai discorsi del sindaco,"],[43.05,44.65,"io dormo già dal primo minuto."],[45.01,46.66,"Segui CeL per la seconda parte!"]];
const TOTAL=48.0,END_T=45.01,TITLE=['SE SBADIGLI','TUTTI DORMONO',2.43];
const WORDS=[];for(const [a,b,s] of SEG){const ws=s.split(' ');const tot=ws.reduce((q,w)=>q+w.length+1.5,0);let t=a;for(const w of ws){const d=(b-a)*(w.length+1.5)/tot;WORDS.push([t,t+d,w]);t+=d;}}
const KEY=new Set(['sbadiglia','addormentano','vietato','Bruno','semaforo','incrocio','vigile','sorella','trucco','fortissimo','cattedra','parenti','frase','caso','sindaco','Lunghissimo','stesso','città','me','dormo','primo','CeL']);

const fall=(t,t0,d=0.5)=>-Math.PI/2*ease((t-t0)/d);
const lieY=(t,t0,sc=1,d=0.5)=>0.23*sc*ease((t-t0)/d);
const yawnP=(t)=>({la:-2.6,ra:-2.6,lz:0.35,rz:0.35,hx:-0.25,bob:0});
const SISTER={hair:'#f0c419',hairStyle:'pig',shirt:'#f37fae',pants:'#7a4ac0',eye:'#2f8fe8',faceBase:{freck:true},sc:0.62};
const BRUNO={hair:'#8a8a8a',hairStyle:'bald',shirt:'#e0a33a',pants:'#5b4733',faceBase:{stache:'#6a5a4a'},eye:'#6b3e1f'};
const COP={hair:'#2a2a2a',hairStyle:'mop',shirt:'#24407a',sleeve:'#24407a',pants:'#1c2e57',eye:'#6b3e1f',extra:(R,Hc)=>{box(M4.mul(Hc,M4.T(0,0.42,0.02)),0.74,0.16,0.74,'#1c2e57');box(M4.mul(Hc,M4.T(0,0.36,0.4)),0.6,0.05,0.25,'#111');box(M4.mul(Hc,M4.T(0,0.42,0.39)),0.16,0.12,0.02,'#e8c032');}};
const EVE=['#2b2f74','#f6a05e'];
function sleeper(base,o,t,t0){const sc=o.sc||base.sc||1;character(C(base,Object.assign({},o,{rx:fall(t,t0),y:(o.y||0)+lieY(t,t0,sc),pose:t=>t<t0?idle(t):{lz:0.1,rz:0.1},face:t=>t<t0?{e:'shock',m:'o'}:{e:'happy',m:'o'}})),t);
 if(t>t0+0.3){const a=(o.ry||0);zzz(o.x,0.6*sc,o.z,t0+0.3,t);}}
function sign(x,z){B(x,1.6,z,0.14,3.2,0.14,'#666b73');const st=canvasTex('vietato',512,384,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#d22';c.lineWidth=26;c.strokeRect(13,13,w-26,h-26);c.fillStyle='#d22';c.font='64px "Archivo Black"';c.textAlign='center';c.fillText('VIETATO',w/2,120);c.fillText('SBADIGLIARE',w/2,200);
  c.font='120px sans-serif';c.fillText('🥱',w/2,330);c.strokeStyle='#d22';c.lineWidth=16;c.beginPath();c.arc(w/2,292,62,0,7);c.moveTo(w/2-44,248);c.lineTo(w/2+44,336);c.stroke();});
 B(x,3.3,z+0.1,1.6,1.2,0.08,'#ffffff',{tex:st,edge:0.01});}
function semaforo(x,z,t){B(x,1.8,z,0.16,3.6,0.16,'#3a3d44');B(x,3.4,z+0.15,0.5,1.3,0.4,'#222428');B(x,3.8,z+0.36,0.28,0.28,0.04,'#ff3b30',{em:0.9});B(x,3.4,z+0.36,0.28,0.28,0.04,'#4a3a10');B(x,3.0,z+0.36,0.28,0.28,0.04,'#183a18');}
function strisce(x){for(let z=-2.6;z<=2.6;z+=0.9)B(x,0.045,z,3.0,0.02,0.5,'#ffffff',{edge:0.01});}
function podium(x,z){B(x,0.6,z,1.2,1.2,0.8,'#8a2a2a');B(x,1.25,z,1.3,0.1,0.9,'#6a1e1e');const t=canvasTex('stemma',128,128,(c)=>{c.fillStyle='#e8c032';c.beginPath();c.arc(64,64,50,0,7);c.fill();c.fillStyle='#8a2a2a';c.font='60px "Archivo Black"';c.textAlign='center';c.fillText('C',64,86);});B(x,0.7,z+0.41,0.5,0.5,0.02,'#e8c032',{tex:t});}
const CROWD=[[NEIGH,-1.8,0.5],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),-0.6,0.9],[BRUNO,0.7,0.6],[C(TEACH,{}),1.9,0.9],[C(DAD,{sc:1}),-1.2,2.0],[C(NEIGH,{shirt:'#3a7ad0',hair:'#e0b030'}),0.4,2.1],[C(SISTER,{}),1.5,2.0]];

const SHOTS=[
 [0,2.43,t=>{street();character(C(NEIGH,{x:0,z:-4.5,ry:0.1,pose:t=>t>0.8?yawnP(t):idle(t),face:t=>t>0.8?{e:'happy',m:'yawn'}:{e:'neutral',m:'smile'}}),t);
   character(C(BRUNO,{x:-1.6,z:-4.0,ry:0.5,sc:0.95,pose:t=>idle(t,1)}),t);character(C(MOM,{hairStyle:'bob',hair:'#7a3a1a',x:1.6,z:-4.1,ry:-0.5,pose:t=>idle(t,2)}),t);
   return cam(t,0,2.43,[0.5,2.2,3.2],[0.3,2.0,2.2],[0,1.6,-4.5],[0,1.6,-4.5],0.85);}],
 [2.43,5.25,t=>{street();character(C(NEIGH,{x:0,z:-4.5,ry:0.1,rx:fall(t,3.9),y:lieY(t,3.9),pose:t=>t<3.9?yawnP(t):{},face:t=>t<3.9?{e:'happy',m:'yawn'}:{e:'happy',m:'o'}}),t);if(t>4.2)zzz(0,0.6,-4.5,4.2,t);
   sleeper(BRUNO,{x:-1.6,z:-4.0,ry:0.5,sc:0.95},t,2.9);sleeper(C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),{x:1.6,z:-4.1,ry:-0.5},t,3.3);
   return cam(t,2.43,5.25,[0.5,2.4,2.8],[0.4,3.4,1.8],[0,1.2,-4.5],[0,0.6,-4.4],0.85);}],
 [5.25,8.62,t=>{street();sign(0.5,-5.6);character(C(KID,{x:-0.9,z:-4.6,ry:0.4,pose:t=>Object.assign(idle(t),{ra:-0.9,rz:0.4}),face:()=>({e:'neutral',m:'flat',look:5})}),t);
   return cam(t,5.25,8.62,[0.2,2.2,0.0],[0.4,3.0,-2.2],[0.3,2.4,-5.6],[0.5,3.2,-5.6],0.85);}],
 [8.62,10.89,t=>{street();semaforo(-3.2,-3.4);strisce(0);character(C(BRUNO,{x:-2.2,z:-3.6,ry:0.6,pose:t=>idle(t),face:()=>({e:'neutral',m:'smile'})}),t);character(C(NEIGH,{x:-3.2,z:-4.4,ry:0.4,pose:t=>idle(t,1)}),t);
   character(C(COP,{x:0.6,z:0.5,ry:-0.4,pose:t=>Object.assign(idle(t),{ra:-1.6+Math.sin(t*5)*0.3,rz:0.2})}),t);
   return cam(t,8.62,10.89,[4,3.5,7],[3,3,6],[-1,1.5,-2],[-1.2,1.5,-2.5],0.85);}],
 [10.89,12.57,t=>{street();semaforo(-3.2,-3.4);character(C(BRUNO,{x:-2.2,z:-3.6,ry:0.3,pose:t=>t>11.2?yawnP(t):idle(t),face:t=>t>11.2?{e:'happy',m:'yawn'}:{e:'neutral',m:'smile'}}),t);
   return cam(t,10.89,12.57,[-0.8,2.3,0.1],[-1.0,2.25,-0.3],[-2.2,2.0,-3.6],[-2.2,2.0,-3.6],0.8);}],
 [12.57,15.81,t=>{street();semaforo(-3.2,-3.4);strisce(0);sleeper(BRUNO,{x:-2.2,z:-3.6,ry:0.3},t,12.6);sleeper(NEIGH,{x:-3.2,z:-4.4,ry:0.4},t,12.9);sleeper(C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),{x:-0.4,z:-4.6,ry:0.2},t,13.2);
   sleeper(C(NEIGH,{shirt:'#3a7ad0',hair:'#e0b030'}),{x:2.5,z:-4.3,ry:-0.3},t,13.5);
   character(C(COP,{x:0.6,z:0.5,ry:-0.4,rx:fall(t,14.9),y:lieY(t,14.9),pose:t=>t<14.9?Object.assign(idle(t),{ra:-1.6+Math.sin(t*5)*0.3,rz:0.2}):{},face:t=>t<14.6?{e:'shock',m:'o'}:{e:'happy',m:'o'}}),t);if(t>15.2)zzz(0.6,0.5,0.5,15.2,t);
   return cam(t,12.57,15.81,[3,5.5,7],[2,6.5,6],[-0.6,0.6,-1.6],[-0.4,0.5,-1.4],0.9);}],
 [15.81,18.04,t=>{classroom();character(C(SISTER,{x:0,y:-0.3,z:0.6,ry:0,pose:t=>idle(t),face:()=>({e:'smug',m:'smirk'})}),t);B(0,0.55,1.15,1.4,0.1,0.9,'#c58f55');B(0,0.3,1.55,1.4,0.5,0.06,'#a5733f');
   return cam(t,15.81,18.04,[0.3,1.75,3.6],[0.2,1.7,3.0],[0,1.3,0.6],[0,1.3,0.6],0.8);}],
 [18.04,19.6,t=>{classroom();character(C(TEACH,{x:0,z:-3.4,ry:0,pose:t=>Object.assign(idle(t),{ra:-1.4,rz:0.3}),face:t=>({e:'happy',m:talkM(t,[[18.04,19.5]],'grin')})}),t);
   return cam(t,18.04,19.6,[0.6,2.0,1.2],[0.5,2.0,0.6],[0,1.8,-3.4],[0,1.8,-3.4],0.85);}],
 [19.6,21.01,t=>{classroom();const yw=t>19.85;character(C(SISTER,{x:0,y:-0.3,z:0.6,ry:0,pose:t=>yw?yawnP(t):idle(t),face:()=>yw?{e:'happy',m:'yawn'}:{e:'smug',m:'smirk'}}),t);B(0,0.55,1.15,1.4,0.1,0.9,'#c58f55');B(0,0.3,1.55,1.4,0.5,0.06,'#a5733f');
   return cam(t,19.6,21.01,[0.2,1.7,2.9],[0.1,1.7,2.6],[0,1.4,0.6],[0,1.4,0.6],0.8);}],
 [21.01,23.23,t=>{classroom();character(C(TEACH,{x:0,z:-3.2,ry:0,rx:0.85*ease((t-21.3)/0.35),pose:t=>t<21.3?idle(t):{la:-0.6,ra:-0.6},face:t=>t<21.3?{e:'shock',m:'o'}:{e:'happy',m:'o'}}),t);if(t>21.6)zzz(0,1.4,-2.6,21.6,t);
   return cam(t,21.01,23.23,[0.8,2.4,1.6],[0.6,2.2,1.0],[0,1.2,-2.7],[0,1.1,-2.7],0.8);}],
 [23.23,27.11,t=>{kitchen();character(C(MOM,{x:-1.2,z:0,ry:0.6,pose:t=>Object.assign(idle(t),{ra:-1.3+Math.sin(t*2)*0.25,rz:0.1}),face:t=>({e:'happy',m:talkM(t,[[23.23,27.0]],'grin')})}),t);
   const yw=t>25.4;character(C(DAD,{x:1.6,z:0.3,ry:-0.7,pose:t=>yw?yawnP(t):idle(t,1),face:t=>yw?{e:'happy',m:'yawn'}:{e:'sad',m:'flat'}}),t);
   return cam(t,23.23,27.11,[0.3,2.2,8.0],[0.1,2.1,6.8],[0.2,1.7,0],[0.2,1.8,0],0.85);}],
 [27.11,29.06,t=>{kitchen();const k=ease((t-27.9)/0.4);character(C(MOM,{x:0,z:0,ry:0,rx:0.12*k,pose:t=>t<27.9?Object.assign(idle(t),{ra:-1.2,rz:0.1}):{hx:0.45,la:0,ra:0},face:t=>t<27.9?{e:'happy',m:talkM(t,[[27.11,27.9]],'grin')}:{e:'happy',m:'o'}}),t);if(t>28.1)zzz(0.2,2.3,0,28.1,t);
   return cam(t,27.11,29.06,[0.3,2.2,3.6],[0.1,2.1,3.0],[0,2.0,0],[0,1.95,0],0.8);}],
 [29.06,30.61,t=>{kitchen();character(C(DAD,{x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{la:-0.3,lz:0.9,ra:-0.3,rz:0.9}),face:()=>({e:'smug',m:'smirk',look:-6})}),t);
   return cam(t,29.06,30.61,[0.2,2.4,4.0],[0.1,2.35,3.4],[0,2.1,0],[0,2.15,0],0.8);}],
 [30.61,34.57,t=>{const s={holes:[]};street();podium(0,-3.6);character(C(MAYOR,{x:0,z:-4.3,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.2+Math.sin(t*3)*0.3,rz:0.3}),face:t=>({e:'happy',m:talkM(t,[[30.61,34.4]],'grin')})}),t);
   CROWD.forEach(([b,x,z],i)=>character(C(b,{x,z,ry:Math.PI,pose:t=>idle(t,i),face:()=>({e:'sus',m:'flat'})}),t));
   const r=cam(t,30.61,34.57,[0.6,4.2,7.5],[0.4,3.9,6.6],[0,1.8,-4],[0,1.9,-4],0.85);r.sky=EVE;return r;}],
 [34.57,37.57,t=>{street();podium(0,-3.6);const yw=t>36.0;character(C(MAYOR,{x:0,z:-4.3,ry:0,pose:t=>yw?yawnP(t):Object.assign(idle(t),{ra:-2.2+Math.sin(t*3)*0.3,rz:0.3}),face:t=>yw?{e:'happy',m:'yawn'}:{e:'happy',m:talkM(t,[[34.57,35.57]],'grin')}}),t);
   const r=cam(t,34.57,37.57,[0.4,2.3,-0.9],[0.3,2.25,-1.4],[0,2.0,-4.3],[0,2.05,-4.3],0.8);r.sky=EVE;return r;}],
 [37.57,39.65,t=>{street();podium(0,-3.6);sleeper(MAYOR,{x:0,z:-4.6,ry:0},t,37.6);CROWD.forEach(([b,x,z],i)=>sleeper(b,{x,z,ry:Math.PI},t,37.7+i*0.12));
   sleeper(NEIGH,{x:-5,z:-4.6,ry:0.3},t,38.2);sleeper(BRUNO,{x:4.5,z:-4.4,ry:-0.4},t,38.4);sleeper(COP,{x:3.5,z:2.0,ry:-0.8},t,38.6);
   const r=cam(t,37.57,39.65,[2,6,8],[1,9,9],[0,0.5,-1],[0,0.4,-1],0.9);r.sky=EVE;return r;}],
 [39.65,41.11,t=>{street();CROWD.forEach(([b,x,z],i)=>{if(i!==2)sleeper(b,{x,z,ry:Math.PI},t,30);});
   character(C(KID,{sc:0.62,x:0.7,z:0.8,ry:0,pose:t=>Object.assign(idle(t),{hy:Math.sin(t*3)*0.6}),face:()=>({e:'neutral',m:'smile'})}),t);
   const r=cam(t,39.65,41.11,[0.9,1.6,4.0],[0.8,1.4,3.4],[0.6,0.9,0.5],[0.6,0.9,0.6],0.85);r.sky=EVE;return r;}],
 [41.11,44.65,t=>{street();const aw=t>44.0;character(C(KID,{sc:0.62,x:0,z:-4.5,ry:0,rx:aw?0:0.06,pose:t=>aw?idle(t):{hx:0.3,la:0,ra:0,bob:Math.sin(t*1.5)*0.01},face:t=>aw?{e:'smug',m:'smirk'}:{e:'happy',m:'o'}}),t);if(!aw)zzz(0.2,1.5,-4.5,41.3,t);
   const r=cam(t,41.11,44.65,[0,1.4,-1.8],[0,1.35,-2.3],[0,1.25,-4.5],[0,1.25,-4.5],0.8);r.sky=EVE;return r;}],
 [44.65,TOTAL,t=>{street();character(C(KID,{sc:1,x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.7+Math.sin(t*8)*0.35,rz:0.35}),face:()=>({e:'happy',m:'grin'})}),t);
   const r=cam(t,44.65,TOTAL,[0.3,2.0,0.2],[0.2,2.0,-0.6],[0,1.9,-4.5],[0,1.9,-4.5],0.85);r.sky=EVE;return r;}],
];
