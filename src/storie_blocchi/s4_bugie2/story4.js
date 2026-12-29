// ===== Story 4: Le bugie - Parte 2 =====
const SEG=[[0,0.87,"Nella mia città,"],[1.11,3.96,"gli adulti che dicono una bugia diventano più bassi."],[4.31,5.33,"I bambini, invece,"],[5.60,6.16,"crescono."],
[6.52,10.17,"Dopo la bugia sui compiti, sono arrivato a 2 metri e 60."],[10.52,12.97,"Stamattina non passavo più dalla porta di casa."],
[13.31,15.07,"A scuola mi hanno messo in ultima fila."],[15.42,15.80,"Anzi,"],[16.17,16.90,"in cortile."],[17.25,19.31,"La maestra mi interroga col megafono."],
[19.68,20.85,"Allora ho avuto un'idea."],[21.20,22.62,"Se le bugie fanno crescere,"],[22.81,24.89,"la verità forse fa rimpicciolire."],[25.25,25.54,"Così"],
[25.76,26.89,"ho confessato tutto."],[27.23,29.05,"Che il vaso della nonna l'ho rotto io."],[29.40,31.61,"Che il gatto non ha mai mangiato i miei compiti."],
[31.89,33.02,"E che il caffè del papà,"],[33.28,34.79,"a volte, lo bevo io."],[35.14,35.74,"PUFF!"],[36.02,37.52,"Sono tornato normale."],[37.87,38.45,"Peccato che"],
[38.65,39.32,"il papà"],[39.51,40.80,"abbia sentito tutto."],[41.16,42.72,"E adesso sono in punizione,"],[42.91,44.67,"finché lui non torna alto."],[45.01,46.96,"Segui CeL per la parte tre!"]];
const END_TXT='PARTE 3?';const TOTAL=48.3,END_T=45.01,TITLE=['LE BUGIE','PARTE 2',4.31];
const WORDS=[];for(const [a,b,s] of SEG){const ws=s.split(' ');const tot=ws.reduce((q,w)=>q+w.length+1.5,0);let t=a;for(const w of ws){const d=(b-a)*(w.length+1.5)/tot;WORDS.push([t,t+d,w]);t+=d;}}
const KEY=new Set(['bugia','bassi','crescono','2','60','porta','fila','cortile','megafono','idea','verità','rimpicciolire','confessato','vaso','nonna','gatto','compiti','caffè','PUFF!','normale','papà','punizione','alto','CeL']);
const BIG=1.35;
const KIDB=C(KID,{sc:BIG});
const sitP=()=>({ll:-1.5,rl:-1.5,la:-0.5,ra:-0.5,lz:0.1,rz:0.1});
function bulb(x,y,z,t,t0){if(t<t0)return;const s=0.35*ease((t-t0)/0.2);B(x,y,z,s,s*1.2,s,'#fff27a',{em:0.9,ns:true});B(x,y-s*0.75,z,s*0.6,s*0.3,s*0.6,'#9a9a9a',{ns:true});}
function vasePieces(x,z){[[0,0,0.3],[0.4,0.2,0.2],[-0.3,0.3,0.25],[0.2,-0.3,0.18],[-0.1,0.5,0.15]].forEach(([a,b,s],i)=>B(x+a,s/2,z+b,s,s,s*0.6,'#3a7ad0',{ry:i}));B(x-0.6,0.1,z-0.2,0.4,0.2,0.3,'#5a3a1a');}
const megaP=t=>Object.assign(idle(t),{ra:-1.5,rz:0.1});
function megaphone(x,z,ry){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));B(0.64,1.55,0.75,0.3,0.3,0.6,'#e94b4b',{P});B(0.64,1.55,1.1,0.5,0.5,0.15,'#f2f2f2',{P});}

const SHOTS=[
 [0,4.31,t=>{street();character(C(DAD,{sc:0.55,x:-1+(t)*0.4,z:-4.5,ry:Math.PI/2,pose:t=>walkP(t,6),face:()=>({e:'sad',m:'flat'})}),t);character(C(TEACH,{sc:0.4,x:1.5,z:-4.2,ry:-0.4,pose:t=>idle(t),face:()=>({e:'sad',m:'flat'})}),t);
   character(C(NEIGH,{sc:0.5,x:-2.4,z:-4.0,ry:0.6,pose:t=>idle(t,2)}),t);
   return cam(t,0,4.31,[0.5,1.4,1.0],[0.3,1.2,0.2],[0,0.7,-4.4],[0.3,0.6,-4.4],0.85);}],
 [4.31,6.52,t=>{street();const s=t<5.6?0.62:shrink(t,5.6,0.62,BIG,0.5);character(C(KID,{sc:s,x:0,z:-4.5,ry:0,pose:t=>idle(t),face:t=>t<5.6?{e:'neutral',m:'smile'}:{e:'happy',m:'grin'}}),t);puff(0,1.0,-4.5,5.6,t,1.0);
   character(C(SISTER,{x:1.3,z:-4.0,ry:-0.5,pose:t=>idle(t,1),face:()=>({e:'shock',m:'o',look:-6})}),t);
   return cam(t,4.31,6.52,[0.4,1.4,0.6],[0.4,1.9,1.6],[0,1.0,-4.5],[0,1.7,-4.5],0.9);}],
 [6.52,10.52,t=>{street();character(C(KIDB,{x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{la:-0.2,lz:0.5,ra:-0.2,rz:0.5}),face:()=>({e:'smug',m:'smirk'})}),t);
   character(C(DAD,{sc:0.55,x:1.4,z:-4.0,ry:-0.4,pose:t=>idle(t,1),face:()=>({e:'sad',m:'flat'})}),t);
   return cam(t,6.52,10.52,[0.6,0.4,0.0],[0.8,1.2,2.6],[0.2,2.6,-4.5],[0.4,2.2,-4.5],0.95);}],
 [10.52,13.31,t=>{street();const bump=Math.max(0,Math.sin((t-10.52)*5))*0.25;character(C(KIDB,{x:-0.4,z:-7.6-bump,ry:Math.PI,pose:t=>walkP(t,5),face:()=>({e:'shock',m:'o'})}),t);
   return cam(t,10.52,13.31,[4.2,2.6,-5.8],[3.8,2.5,-6.2],[-0.4,2.3,-8.2],[-0.4,2.3,-8.2],0.85);}],
 [13.31,15.42,t=>{classroom();[[-1.6,1.0,'#e7c21e','#3aa35a','mop'],[1.6,1.0,'#6b3d1f','#f2a43a','bob']].forEach(([x,z,h,s,hs],i)=>{character(C(KID,{x,y:-0.3,z,ry:Math.PI,hair:h,shirt:s,stripe:null,hairStyle:hs,pose:t=>idle(t,i),face:()=>({e:'neutral',m:'smile'})}),t);B(x,0.55,z-0.55,1.4,0.1,0.9,'#c58f55');});
   character(C(KIDB,{x:0,y:-1.0,z:3.4,ry:Math.PI,pose:sitP,face:()=>({e:'sad',m:'flat'})}),t);
   return cam(t,13.31,15.42,[0.5,2.0,-3.0],[0.4,2.3,-3.4],[0,1.4,1.6],[0,1.6,1.6],0.95);}],
 [15.42,17.25,t=>{street();character(C(KIDB,{x:0,y:-0.85,z:-5.3,ry:0,pose:sitP,face:()=>({e:'sad',m:'sad'})}),t);
   return cam(t,15.42,17.25,[1.2,1.6,-0.8],[0.9,1.8,-1.6],[0,1.3,-5.3],[0,1.4,-5.3],0.85);}],
 [17.25,19.68,t=>{street();character(C(TEACH,{x:1.0,z:-3.6,ry:-1.0,pose:megaP,face:t=>({e:'happy',m:talkM(t,[[17.25,19.3]],'grin')})}),t);megaphone(1.0,-3.6,-1.0);
   character(C(KIDB,{x:-2.2,y:-0.85,z:-5.0,ry:0.9,pose:sitP,face:()=>({e:'shock',m:'o'})}),t);
   return cam(t,17.25,19.68,[2.8,2.4,3.6],[2.4,2.3,2.8],[-0.6,1.5,-4.3],[-0.6,1.5,-4.3],0.85);}],
 [19.68,25.25,t=>{street();character(C(KIDB,{x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.2,rz:0.2,hy:Math.sin(t*1.5)*0.3}),face:t=>({e:t<21?'shock':'smug',m:t<21?'o':'smirk',look:Math.sin(t*1.5)*8})}),t);bulb(0,3.9,-4.5,t,19.9);
   return cam(t,19.68,25.25,[0,3.3,-0.2],[0,3.35,-0.8],[0,3.25,-4.5],[0,3.3,-4.5],0.85);}],
 [25.25,29.40,t=>{kitchen();vasePieces(-0.6,1.2);character(C(NONNA,{sc:1.6,x:-1.8,z:-0.2,ry:0.6,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);
   character(C(KIDB,{x:1.5,z:0.4,ry:-0.6,pose:t=>Object.assign(idle(t),{la:-0.3,ra:-0.3}),face:t=>({e:'sad',m:talkM(t,[[25.25,29.05]],'flat')})}),t);
   return cam(t,25.25,29.40,[0,2.6,8.6],[0,2.6,7.6],[0,2.0,0],[0,2.1,0],0.9);}],
 [29.40,31.89,t=>{kitchen();cat(-0.8,0.6,0.5,t,1.2,false);character(C(KIDB,{x:1.2,z:0.2,ry:-0.7,pose:t=>Object.assign(idle(t),{la:-0.3,ra:-0.3}),face:t=>({e:'sad',m:talkM(t,[[29.40,31.6]],'flat')})}),t);
   return cam(t,29.40,31.89,[0.0,2.3,6.8],[0.0,2.3,6.2],[0.2,1.5,0.3],[0.2,1.6,0.3],0.9);}],
 [31.89,35.14,t=>{kitchen();B(2.2,1.1,0.9,0.18,0.2,0.18,'#ffffff');B(2.2,1.21,0.9,0.14,0.02,0.14,'#4a2a10');character(C(DAD,{sc:0.55,x:2.8,z:0.9,ry:-0.6,pose:t=>idle(t),face:()=>({e:'neutral',m:'smile'})}),t);
   character(C(KIDB,{x:0.3,z:0.2,ry:0.4,pose:t=>Object.assign(idle(t),{la:-0.3,ra:-0.3}),face:t=>({e:'sad',m:talkM(t,[[31.89,34.79]],'flat')})}),t);
   return cam(t,31.89,35.14,[1.6,2.4,7.8],[1.6,2.3,7.0],[1.6,1.5,0.5],[1.6,1.4,0.5],0.9);}],
 [35.14,37.87,t=>{kitchen();const s=shrink(t,35.2,BIG,0.62,0.4);character(C(KID,{sc:s,x:0,z:0,ry:0,pose:t=>t<35.6?idle(t):Object.assign(idle(t),{la:-2.6,ra:-2.6,lz:0.3,rz:0.3}),face:t=>t<35.2?{e:'shock',m:'o'}:{e:'happy',m:'grin'}}),t);puff(0,1.3,0,35.2,t,1.4);
   return cam(t,35.14,37.87,[0.2,1.8,5.4],[0.1,1.3,4.0],[0,1.6,0],[0,0.9,0],0.85);}],
 [37.87,41.16,t=>{kitchen();character(C(DAD,{sc:0.55,x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{la:-0.4,lz:0.9,ra:-0.4,rz:0.9}),face:t=>t<39.5?{e:'shock',m:'o'}:{e:'sus',m:'flat'}}),t);
   return cam(t,37.87,41.16,[0.2,1.15,2.6],[0.1,1.1,1.9],[0,1.15,0],[0,1.15,0],0.8);}],
 [41.16,45.01,t=>{kitchen();character(C(KID,{x:-4.2,y:-0.55,z:-1.8,ry:0.8,pose:sitP,face:()=>({e:'sad',m:'sad'})}),t);
   character(C(DAD,{sc:0.55,x:-5.0,z:-0.4,ry:2.6,pose:t=>Object.assign(idle(t),{ra:-1.6+Math.sin(t*6)*0.2,rz:0.1}),face:t=>({e:'sus',m:'flat'})}),t);
   return cam(t,41.16,45.01,[-1.6,1.6,2.6],[-2.0,1.4,1.6],[-3.6,0.7,-1.4],[-3.6,0.7,-1.4],0.85);}],
 [45.01,TOTAL,t=>{street();character(C(KID,{sc:1,x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.7+Math.sin(t*8)*0.35,rz:0.35}),face:()=>({e:'happy',m:'grin'})}),t);
   return cam(t,45.01,TOTAL,[0.3,2.0,0.2],[0.2,2.0,-0.6],[0,1.9,-4.5],[0,1.9,-4.5],0.85);}],
];
