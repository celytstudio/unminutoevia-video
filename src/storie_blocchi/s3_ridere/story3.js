// ===== Story 3: Nella mia città se ridi voli via =====
const SEG=[[0,0.84,"Nella mia città,"],[1.20,2.25,"quando qualcuno ride,"],[2.61,3.61,"si alza da terra"],[3.80,5.36,"e vola via come un palloncino."],
[5.72,6.26,"Per questo,"],[6.62,8.20,"tutti indossano scarpe di piombo."],[8.56,10.95,"Una volta il nonno ha sentito una barzelletta,"],[11.30,12.07,"senza scarpe."],
[12.42,13.78,"È atterrato tre giorni dopo,"],[14.09,14.74,"in Svizzera."],[15.08,15.62,"A scuola,"],[15.98,17.44,"quando il professore inciampa,"],
[17.80,19.73,"mezza classe finisce sul soffitto."],[20.09,22.03,"Mio fratello è il comico della famiglia."],[22.38,22.83,"A cena,"],
[23.18,24.87,"la mamma ci deve legare alle sedie."],[25.23,26.99,"Il signor Bruno invece non ride mai."],[27.35,28.99,"È l'uomo più serio della città."],
[29.34,30.88,"Ieri ho provato a farlo ridere,"],[31.24,32.92,"con le facce più buffe del mondo."],[33.28,33.70,"Niente."],[34.04,34.46,"Poi però"],
[34.72,36.68,"sono scivolato su una buccia di banana."],[37.03,37.45,"E lui"],[37.81,38.81,"è scoppiato a ridere."],[39.18,39.98,"Così tanto,"],
[40.33,41.30,"che adesso è lassù,"],[41.65,42.49,"sopra le nuvole."],[42.85,44.60,"E indovinate chi lo deve riportare giù?"],[44.97,46.92,"Segui CeL per la seconda parte!"]];
const TOTAL=48.3,END_T=44.97,TITLE=['SE RIDI','VOLI VIA!',3.8];
const WORDS=[];for(const [a,b,s] of SEG){const ws=s.split(' ');const tot=ws.reduce((q,w)=>q+w.length+1.5,0);let t=a;for(const w of ws){const d=(b-a)*(w.length+1.5)/tot;WORDS.push([t,t+d,w]);t+=d;}}
const KEY=new Set(['ride','vola','palloncino','piombo','nonno','barzelletta','Svizzera','soffitto','fratello','comico','sedie','Bruno','mai','serio','buffe','Niente','banana','ridere','lassù','nuvole','giù?','CeL']);

const flyY=(t,t0)=>t<t0?0:Math.pow(t-t0,1.5)*1.6;
const flail=(t)=>({la:-2.6+Math.sin(t*9)*0.5,ra:-2.6-Math.sin(t*9)*0.5,lz:0.4,rz:0.4,ll:Math.sin(t*7)*0.4,rl:-Math.sin(t*7)*0.4,hx:-0.15});
const laugh=(t)=>({e:'happy',m:Math.floor(t*6)%2?'grin':'open'});
const NONNO={hair:'#eeeeee',hairStyle:'bald',shirt:'#8a6a4a',pants:'#5a5a5a',shoes:'#4a3020',faceBase:{glasses:true,stache:'#e0e0e0'},eye:'#6b3e1f'};
const BRO={hair:'#1c1c1c',hairStyle:'spiky',shirt:'#3aa35a',pants:'#3b3b46',eye:'#6b3e1f',sc:0.62};
const PROF={hair:'#5a3a20',hairStyle:'mop',shirt:'#7a8a9a',pants:'#3a3a52',tie:'#2a4a8a',collar:'#fff',faceBase:{glasses:true},eye:'#3b6fb5'};
const LEAD='#4a4d55';
function cloud(x,y,z,s=1){B(x,y,z,4*s,1.2*s,2*s,'#ffffff',{em:0.35,ns:true});B(x-1.2*s,y+0.6*s,z,1.8*s,1.2*s,1.6*s,'#ffffff',{em:0.35,ns:true});B(x+0.9*s,y+0.8*s,z,2*s,1.4*s,1.6*s,'#ffffff',{em:0.35,ns:true});}
function clouds(){cloud(-8,16,-20,2);cloud(10,20,-25,2.5);cloud(2,26,-15,1.8);cloud(-12,30,-10,2);cloud(9,34,-8,1.6);cloud(-3,40,-12,2.2);cloud(6,46,-5,1.8);cloud(-7,52,-9,2);}
function banana(x,z){B(x,0.22,z,0.5,0.1,0.18,'#f5d02a',{rz:0.15});B(x+0.3,0.2,z+0.05,0.32,0.08,0.14,'#f5d02a',{ry:0.7});B(x-0.3,0.2,z+0.05,0.32,0.08,0.14,'#f5d02a',{ry:-0.7});B(x-0.05,0.25,z,0.12,0.1,0.12,'#6a4a1a');}
function svizzera(){B(0,-0.05,0,300,0.1,300,'#f4f8ff');
 for(const [x,z,s] of [[-14,-30,14],[6,-36,18],[22,-28,12],[-30,-26,11],[34,-40,16]]){B(x,0,z,s,s,s*0.8,'#8d97a8',{rz:Math.PI/4});B(x,s*0.42,z+0.1,s*0.42,s*0.42,s*0.82,'#ffffff',{rz:Math.PI/4});}
 const fl=canvasTex('swiss',256,256,(c,w,h)=>{c.fillStyle='#e01e25';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(104,48,48,160);c.fillRect(48,104,160,48);});
 B(2.5,2,-3,0.12,4,0.12,'#999');B(3.25,3.4,-3,1.4,1.2,0.06,'#e01e25',{tex:fl});
 const sg=canvasTex('svz',512,192,(c,w,h)=>{c.fillStyle='#2a6a3a';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=10;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#fff';c.font='84px "Archivo Black"';c.textAlign='center';c.fillText('SVIZZERA',w/2,128);});
 B(-2.5,1.3,-3.2,0.14,2.6,0.14,'#777');B(-2.5,2.4,-3.1,2.4,0.9,0.08,'#2a6a3a',{tex:sg});
 for(const [x,z] of [[-6,-6],[6,-7],[-9,-2],[9,-3]]){B(x,0.6,z,0.3,1.2,0.3,'#6a4a2a');B(x,1.8,z,1.6,1.6,1.6,'#2f7a3a');B(x,2.8,z,1.0,0.9,1.0,'#ffffff');}}
function ropeBand(x,y,z,sc){B(x,y,z,0.98*sc,0.16*sc,0.6*sc,'#a07040');B(x,y-0.35*sc,z,0.98*sc,0.16*sc,0.6*sc,'#a07040');}

const SHOTS=[
 [0,2.61,t=>{street();character(C(NEIGH,{x:0,z:-4.5,ry:0.1,pose:t=>idle(t),face:t=>t>1.2?laugh(t):{e:'neutral',m:'smile'}}),t);character(C(BRUNO,{x:-1.6,z:-4.0,ry:0.5,sc:0.95,pose:t=>Object.assign(idle(t,1),{ra:-1.2,rz:0.2}),face:t=>({e:'happy',m:talkM(t,[[0,1.2]],'grin')})}),t);
   return cam(t,0,2.61,[0.4,2.0,2.6],[0.3,1.9,1.9],[0,1.7,-4.5],[0,1.7,-4.5],0.85);}],
 [2.61,5.72,t=>{street();const y=flyY(t,2.8);character(C(NEIGH,{x:0,y,z:-4.5,ry:0.1,pose:flail,face:laugh}),t);character(C(BRUNO,{x:-1.6,z:-4.0,ry:0.5,sc:0.95,pose:t=>Object.assign(idle(t,1),{hx:-0.6}),face:()=>({e:'shock',m:'o'})}),t);
   return cam(t,2.61,5.72,[0.4,1.8,3.2],[0.3,2.6,4.2],[0,1.8+y*0.6,-4.5],[0,2.4+y*0.8,-4.5],0.9);}],
 [5.72,8.56,t=>{street();for(const [b,x,z,p] of [[NEIGH,-3,-4.6,0],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),-0.8,-4.2,1],[TEACH,1.6,-4.6,2]]){const xx=x+(t-5.72)*0.6;character(C(b,{x:xx,z,ry:Math.PI/2,shoes:LEAD,pose:t=>walkP(t+p,4)}),t);}
   const r=cam(t,5.72,8.56,[-0.3,0.7,0.8],[0.8,0.7,0.6],[-0.3,0.5,-4.4],[0.8,0.55,-4.4],0.8);return r;}],
 [8.56,12.42,t=>{street();const y=flyY(t,11.0);character(C(NONNO,{x:0,y,z:-4.5,ry:0.15,shoes:'#f3d3b0',pose:t=>t<11?idle(t):flail(t),face:t=>t<9.9?{e:'neutral',m:'smile'}:laugh(t)}),t);
   character(C(BRO,{x:1.2,z:-4.0,ry:-0.5,pose:t=>Object.assign(idle(t),{ra:-1.6+Math.sin(t*6)*0.4,rz:0.3}),face:t=>({e:'happy',m:talkM(t,[[8.56,10.0]],'grin')})}),t);
   return cam(t,8.56,12.42,[0.6,1.7,1.6],[0.6,2.5,2.4],[0.3,1.7+y*0.7,-4.5],[0.3,2.2+y*0.8,-4.5],0.85);}],
 [12.42,15.08,t=>{svizzera();const y=Math.max(0,(13.6-t)*9);character(C(NONNO,{x:0,y,z:-2.5,ry:0.1,shoes:'#f3d3b0',rx:t>13.6?-Math.PI/2*ease((t-13.6)/0.25):0,pose:t=>t<13.6?flail(t):{},face:t=>t<13.6?laugh(t):{e:'shock',m:'o'}}),t);if(t>13.6)puff(0,0.4,-2.5,13.6,t,1.4);
   const r=cam(t,12.42,15.08,[-0.5,2.2,4.5],[-0.6,2.0,4.0],[-0.4,1.4,-3],[-0.4,1.1,-3],0.9);r.sky=['#3a8ee8','#dff2ff'];return r;}],
 [15.08,20.09,t=>{classroom();character(C(PROF,{x:-0.8+Math.min(t-15.08,1.5)*0.5,z:-1.5,ry:Math.PI/2,rx:t>16.6?0.9*ease((t-16.6)/0.3):0,pose:t=>t<16.6?walkP(t,5):{la:-2.5,ra:-2.5},face:t=>t<16.6?{e:'neutral',m:'smile'}:{e:'shock',m:'o'}}),t);
   [[-2.4,1.0,'#e7c21e','#3aa35a','mop',17.9],[0,1.3,'#1c1c1c','#e94b4b','spiky',18.2],[2.4,1.0,'#6b3d1f','#f2a43a','pig',18.5]].forEach(([x,z,h,s,hs,t0],i)=>{const y=-0.3+flyY(t,t0)*0.9;character(C(KID,{x,y,z,ry:Math.PI,sc:0.62,hair:h,shirt:s,stripe:null,hairStyle:hs,pose:t=>t>t0?flail(t):idle(t,i),face:t=>t>17.2?laugh(t):{e:'neutral',m:'smile'}}),t);B(x,0.55,z-0.55,1.4,0.1,0.9,'#c58f55');});
   return t<17.6?cam(t,15.08,17.6,[5.8,2.2,0.6],[5.5,2.0,0.3],[0.3,1.2,-1.6],[0.6,0.9,-1.6],0.85):cam(t,17.6,20.09,[0.5,1.5,-3.8],[0.4,2.0,-4.1],[0,1.4,1.0],[0,2.4,1.0],0.95);}],
 [20.09,22.38,t=>{kitchen();character(C(BRO,{x:0,z:0,ry:0,sc:0.62,pose:t=>Object.assign(idle(t),{ra:-1.8+Math.sin(t*7)*0.5,rz:0.3,la:-1.0,lz:0.3}),face:t=>({e:'happy',m:Math.floor(t*5)%2?'teeth':'grin'})}),t);
   return cam(t,20.09,22.38,[0.2,1.45,2.6],[0.1,1.4,2.1],[0,1.25,0],[0,1.25,0],0.8);}],
 [22.38,25.23,t=>{kitchen();B(1.5,0.45,1.0,4.2,0.9,1.4,'#c98b52');
   [[DAD,0.0,1.0],[C(MOM,{}),1.5,1.0],[BRO,3.0,0.62],[KID,-1.3,0.62]].forEach(([b,x,s],i)=>{const tug=(Math.sin(t*7+i)*0.5+0.5)*0.12;character(C(b,{x,y:tug,z:0,ry:0,sc:s,pose:t=>({la:-0.2,ra:-0.2,lz:0.1,rz:0.1,bob:0}),face:laugh}),t);ropeBand(x,1.5*s+tug,0,s);
    B(x,0.95*s,-0.45*s,0.9*s,1.9*s,0.12,'#8a5a32');});
   return cam(t,22.38,25.23,[0.85,2.4,9.6],[0.85,2.3,8.8],[0.85,1.2,0],[0.85,1.2,0],0.85);}],
 [25.23,29.34,t=>{street();character(C(BRUNO,{x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{la:-0.15,ra:-0.15}),face:()=>({e:'sus',m:'flat'})}),t);
   character(C(NEIGH,{x:-1.6,z:-4.0,ry:0.6,pose:t=>Object.assign(idle(t),{ra:-1.4+Math.sin(t*6)*0.3,rz:0.3}),face:laugh,y:Math.sin(t*3)*0.05+0.15}),t);
   return cam(t,25.23,29.34,[0.6,1.9,1.2],[0.4,2.05,-0.6],[-0.3,1.9,-4.5],[0,2.05,-4.5],0.85);}],
 [29.34,34.04,t=>{street();const f=Math.floor((t-29.34)/0.7)%3;const faces=[{e:'shock',m:'teeth'},{e:'sus',m:'yawn'},{e:'happy',m:'open',look:10}];
   character(C(KID,{x:0.9,z:-3.9,ry:-0.7,pose:t=>({la:-2.8+Math.sin(t*8)*0.4,ra:-2.8-Math.sin(t*8)*0.4,lz:0.6,rz:0.6,hz:Math.sin(t*5)*0.3,bob:Math.abs(Math.sin(t*6))*0.08}),face:()=>faces[f]}),t);
   character(C(BRUNO,{x:-0.7,z:-4.5,ry:0.5,pose:t=>Object.assign(idle(t),{la:-0.15,ra:-0.15}),face:()=>({e:'sus',m:'flat'})}),t);
   return cam(t,29.34,34.04,[1.6,1.5,0.2],[1.4,1.45,-0.6],[0.5,1.3,-4.1],[0.5,1.3,-4.1],0.85);}],
 [34.04,37.03,t=>{street();banana(0.6,-4.0);const fallT=35.6;character(C(KID,{x:t<fallT?-1.4+(t-34.04)*1.3:0.63,z:-4.0,ry:Math.PI/2,rx:t>fallT?-Math.PI/2*ease((t-fallT)/0.25):0,y:t>fallT?0.15*Math.sin(cl((t-fallT)/0.25)*Math.PI)+0.14*ease((t-fallT)/0.25):0,pose:t=>t<fallT?walkP(t,7):{la:-2.6,ra:-2.6,ll:-0.6,rl:-0.9},face:t=>t<fallT?{e:'neutral',m:'smile'}:{e:'shock',m:'o'}}),t);if(t>fallT)puff(0.6,0.3,-4.0,fallT,t,0.8);
   character(C(BRUNO,{x:-1.2,z:-5.0,ry:0.4,pose:t=>idle(t),face:()=>({e:'sus',m:'flat'})}),t);
   return cam(t,34.04,37.03,[0.4,1.7,1.8],[0.4,1.5,1.2],[0,0.8,-4.2],[0.3,0.6,-4.2],0.85);}],
 [37.03,39.18,t=>{street();const y=flyY(t,38.0);character(C(BRUNO,{x:0,y,z:-4.5,ry:0,pose:t=>t<38?Object.assign(idle(t),{la:-0.4,lz:0.5,ra:-0.4,rz:0.5}):flail(t),face:laugh}),t);
   return cam(t,37.03,39.18,[0.3,2.2,-1.6],[0.3,2.4,-0.2],[0,2.1+y*0.7,-4.5],[0,2.3+y*0.9,-4.5],0.85);}],
 [39.18,42.85,t=>{street();clouds();const y=6+(t-39.18)*9;character(C(BRUNO,{x:0,y,z:-4.5,ry:0,pose:flail,face:laugh}),t);
   const r=cam(t,39.18,42.85,[0,y+0.5,6],[0,y-2,10],[0,y+2,-4.5],[0,y+1.5,-4.5],0.9);return r;}],
 [42.85,TOTAL,t=>{street();banana(1.6,-4.2);B(0.65,3,-4.1,0.05,6,0.05,'#a07040');character(C(KID,{x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.9,rz:0.15,hx:-0.35}),face:t=>t<44.9?{e:'sad',m:'sad',look:0}:{e:'happy',m:'grin'}}),t);
   return cam(t,42.85,TOTAL,[0.4,1.6,-1.2],[0.3,1.7,-1.6],[0,1.6,-4.5],[0,1.8,-4.5],0.85);}],
];
