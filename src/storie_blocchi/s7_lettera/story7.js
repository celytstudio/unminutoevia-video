// ===== Story 7: La lettera dal futuro (2 minuti circa, stile v2) =====
const SEG=[[0.00,1.00,"Nella mia città,"],[1.20,2.60,"il giorno del tuo compleanno,"],[2.80,4.00,"ricevi una lettera."],[4.50,6.40,"Una lettera scritta da te stesso,"],[7.00,7.80,"10 anni nel futuro."],
[8.20,9.50,"Dentro ci sono dei consigli."],[10.00,10.80,"A volte utili."],[11.10,11.70,"A volte meno."],[12.20,14.00,"Mio padre, a 30 anni,"],[14.30,15.90,"ha ricevuto una lettera che diceva:"],
[16.20,17.90,"«non comprare la macchina gialla»."],[18.40,19.80,"Lui l'ha comprata lo stesso."],[20.20,21.50,"Si è rotta il giorno dopo."],[21.50,24.60,"Mia nonna, invece, riceve sempre la stessa lettera:"],
[25.10,26.10,"«goditi la torta»."],[26.60,27.50,"E lei se la gode."],[27.80,29.00,"Ogni anno. Tutta."],[29.50,32.50,"Il postino del futuro arriva sempre alle 8 in punto."],
[33.00,33.90,"Non l'ha mai visto nessuno."],[34.40,36.00,"Senti solo la cassetta che si chiude."],[36.10,36.50,"CLAC."],[37.00,38.10,"Ieri era il mio compleanno."],[38.60,39.60,"Compivo 10 anni."],
[40.00,43.20,"Alle 8 in punto ero già davanti alla cassetta della posta."],[43.50,44.00,"Le 8."],[44.20,44.90,"Le 9."],[45.20,46.20,"Mezzogiorno."],[46.70,47.30,"Niente."],
[47.80,49.10,"La cassetta era vuota."],[49.60,51.00,"Mia madre faceva finta di niente,"],[51.20,52.40,"ma ha bruciato la torta."],[52.90,55.70,"Mio padre ha controllato la cassetta 17 volte."],
[56.10,57.80,"A scuola, la maestra mi ha guardato,"],[58.20,59.50,"ed è diventata bianca come il gesso."],[60.60,63.20,"In città, nessuno sa cosa vuol dire,"],[63.70,65.40,"quando la lettera non arriva."],
[65.50,66.80,"O forse lo sanno tutti,"],[66.90,67.80,"e non lo dicono."],[68.30,69.80,"Quella notte non riuscivo a dormire."],[70.30,70.90,"Poi, alle 3,"],[71.50,72.70,"ho sentito un rumore."],
[73.20,73.50,"CLAC."],[74.10,75.40,"Sono corso giù, scalzo."],[75.90,77.30,"Nella cassetta c'era una busta."],[77.80,80.00,"Era bagnata, e strappata ai bordi."],[80.50,82.50,"La calligrafia era la mia."],
[83.00,83.60,"Ma tremava."],[84.10,85.40,"C'era scritta una frase sola:"],[85.90,87.50,"«non aprire la porta in più»."],[87.60,89.20,"Il problema è che io,"],[89.25,90.00,"quella porta,"],
[90.05,91.40,"l'avevo già aperta."],[91.90,92.60,"Segui CeL,"],[92.60,93.50,"per scoprire cosa succede."]];
const TOTAL=96.0,END_T=91.9,TITLE=['LA LETTERA','DAL FUTURO',4.4];const END_TXT='PARTE 2?';
const WORDS=[];
const KEY=new Set(['compleanno','lettera','stesso','futuro','consigli','utili','meno','gialla»','stesso','rotta','torta»','gode','Tutta','postino','8','nessuno','CLAC','10','cassetta','9','Mezzogiorno','Niente','vuota','bruciato','17','gesso','arriva','dicono','dormire','3','rumore','busta','strappata','mia','tremava','più»','aperta','CeL']);
const NIGHTSKY=['#0b1030','#26305e'],DUSK=['#e0905a','#ffd9a8'],NOON=['#3a9ae8','#d8f0ff'];
function mailbox(x,z,flagUp,open=0){B(x,0.6,z,0.12,1.2,0.12,'#6a4a2a');B(x,1.35,z,0.5,0.45,0.75,'#3a6ad0');B(x,1.6,z,0.5,0.12,0.75,'#3a6ad0');
 const P=M4.mul(M4.T(x,1.15,z+0.38),M4.Rx(open));box(M4.mul(P,M4.T(0,0.25,0.02)),0.48,0.5,0.04,'#2a5ac0');
 const F=M4.mul(M4.T(x+0.27,1.35,z),M4.Rz(flagUp?0:-1.5));box(M4.mul(F,M4.T(0,0.2,0)),0.04,0.4,0.06,'#e33');box(M4.mul(F,M4.T(0,0.42,0.08)),0.04,0.16,0.2,'#e33');}
function letterTex(key,lines,shaky,torn){return canvasTex(key,512,384,(c,w,h)=>{c.fillStyle='#f6efdc';c.fillRect(0,0,w,h);if(torn){c.fillStyle='#000';for(let x=0;x<w;x+=18){c.beginPath();c.moveTo(x,0);c.lineTo(x+9,8+Math.random()*16);c.lineTo(x+18,0);c.fill();c.beginPath();c.moveTo(x,h);c.lineTo(x+9,h-8-Math.random()*16);c.lineTo(x+18,h);c.fill();}
  c.fillStyle='rgba(90,110,140,0.25)';for(let i=0;i<6;i++){c.beginPath();c.arc(Math.random()*w,Math.random()*h,20+Math.random()*50,0,7);c.fill();}}
 c.strokeStyle='rgba(120,150,200,0.35)';c.lineWidth=2;for(let y=70;y<h;y+=48){c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke();}
 c.fillStyle='#1a2a5a';c.font='bold 40px "Comic Relief", cursive';lines.forEach((l,i)=>{if(shaky){let x=40;for(const ch of l){c.save();c.translate(x,110+i*56+(Math.random()-0.5)*8);c.rotate((Math.random()-0.5)*0.25);c.fillText(ch,0,0);c.restore();x+=c.measureText(ch).width+1;}}else c.fillText(l,40,110+i*56);});});}
function letter(x,y,z,tex,o={}){B(x,y,z,1.2,0.9,0.02,'#f6efdc',{tex,em:0.15,ns:true,ry:o.ry||0,rx:o.rx||0,rz:o.rz||0});}
function yellowCar(x,z,t,broken){const P=M4.mul(M4.T(x,0,z),M4.Ry(Math.PI/2));B(0,0.6,0,1.8,0.6,3.6,'#f5c51a',{P});B(0,1.15,-0.2,1.6,0.6,1.9,'#f5c51a',{P});B(0,1.15,-0.2,1.62,0.45,1.5,'#8fd0ff',{P,em:0.2});
 for(const [a,b] of [[-0.95,1.1],[0.95,1.1],[-0.95,-1.1],[0.95,-1.1]]){if(broken&&a>0&&b>0)continue;B(a,0.35,b,0.25,0.7,0.7,'#222',{P});}
 if(broken){B(1.4,0.35,1.6,0.25,0.7,0.7,'#222',{P,rz:1.2});B(0,0.35,1.1,1.8,0.1,0.8,'#555',{P});}B(-0.6,0.7,1.81,0.3,0.2,0.02,'#fff8c0',{P,em:1});B(0.6,0.7,1.81,0.3,0.2,0.02,'#fff8c0',{P,em:1});}
function cake(x,y,z,s=1,candles=0,burnt=false){B(x,y+0.2*s,z,0.9*s,0.4*s,0.9*s,burnt?'#3a2a20':'#f3a8b8');B(x,y+0.42*s,z,0.92*s,0.06*s,0.92*s,burnt?'#2a1a10':'#ffffff');
 for(let i=0;i<candles;i++){const a=i/candles*6.28;B(x+Math.cos(a)*0.28*s,y+0.55*s,z+Math.sin(a)*0.28*s,0.05,0.2,0.05,'#5ad');B(x+Math.cos(a)*0.28*s,y+0.68*s,z+Math.sin(a)*0.28*s,0.05,0.07,0.05,'#ffd24a',{em:1});}}
function partyHat(R){}
const KIDH=C(KID,{extra:(R,Hc)=>{box(M4.mul(Hc,M4.T(0,0.6,0)),0.3,0.4,0.3,'#e94b4b');box(M4.mul(Hc,M4.T(0,0.84,0)),0.12,0.1,0.12,'#ffe14a');}});
const L1=()=>letterTex('l_car',['Caro me,','NON comprare','la macchina gialla!'],false,false);
const L2=()=>letterTex('l_torta',['Cara me,','goditi la torta.','Tutta.'],false,false);
const L3=()=>letterTex('l_porta',['','NON APRIRE','LA PORTA IN PIÙ'],true,true);
const LG=()=>letterTex('l_gen',['Caro me,','tra 10 anni...',''],false,false);
function label(r,txt){r.label=txt;return r;}

const SHOTS=[
 [0,4.5,t=>{street();mailbox(1.6,-5.9,false);const x=-2+(t)*0.6;character(C(KIDH,{x,z:-4.5,ry:Math.PI/2,pose:t=>walkP(t,5),face:()=>({e:'happy',m:'grin'})}),t);
   return Object.assign(cam(t,0,4.5,[2.8,1.8,-0.6],[2.2,1.5,-1.6],[0.5,1.0,-5.2],[1.0,1.1,-5.4],0.85),{focus:[0.5,0.5]});}],
 [4.5,8.2,t=>{street();mailbox(1.6,-5.9,true,-1.2);letter(1.6,1.5+(t-4.5)*0.25,-5.2+(t-4.5)*0.15,LG(),{ry:Math.sin(t*2)*0.15,rx:-0.2});glow(1.6,1.6,-5.2,1.0);
   const r=Object.assign(cam(t,4.5,8.2,[1.8,1.9,-3.4],[1.7,2.2,-3.9],[1.6,1.6,-5.4],[1.6,2.0,-5.0],0.8),{focus:[0.5,0.45]});return r;}],
 [8.2,12.2,t=>{kitchen();B(1.5,0.45,1.0,4.2,0.9,1.4,'#c98b52');
   [[DAD,0.2],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),1.7],[NONNA,3.1]].forEach(([b,x],i)=>{character(C(b,{x,z:0,ry:0,pose:t=>Object.assign(idle(t,i),{la:-1.3,ra:-1.3,lz:-0.2,rz:-0.2}),face:()=>({e:i===1?'happy':'neutral',m:'smile'})}),t);letter(x,1.45,0.55,LG(),{rx:-0.5});});
   return Object.assign(cam(t,8.2,12.2,[1.6,2.4,6.8],[1.6,2.2,5.8],[1.6,1.5,0],[1.6,1.5,0],0.85),{focus:[0.5,0.48]});}],
 [12.2,16.2,t=>{kitchen();character(C(DAD,{x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{la:-1.3,ra:-1.3,lz:-0.2,rz:-0.2}),face:()=>({e:t>14.5?'shock':'neutral',m:t>14.5?'o':'smile',look:0})}),t);letter(0,1.55,0.55,L1(),{rx:-0.4});
   return Object.assign(cam(t,12.2,16.2,[0.3,2.4,3.0],[0.2,2.3,2.4],[0,2.0,0],[0,2.0,0],0.8),{focus:[0.5,0.42]});}],
 [16.2,18.4,t=>{kitchen();letter(0,1.5,0,L1(),{});return Object.assign(cam(t,16.2,18.4,[0,1.5,1.3],[0,1.5,1.05],[0,1.5,0],[0,1.5,0],0.8),{focus:[0.5,0.5],focusR:0.6});}],
 [18.4,21.5,t=>{street();const br=t>20.3;yellowCar(0,-3.0,t,br);if(br){puff(0.8,0.6,-1.9,20.3,t,1.2);puff(0,1.6,-3,20.5,t,1.0);}
   character(C(DAD,{x:2.4,z:-4.6,ry:-0.5,pose:t=>br?{la:-2.5,ra:-2.5,lz:0.5,rz:0.5}:Object.assign(idle(t),{ra:-0.3,rz:1.4}),face:()=>br?{e:'shock',m:'o'}:{e:'happy',m:'grin'}}),t);
   return Object.assign(cam(t,18.4,21.5,[3.5,2.2,3.8],[3.0,2.0,3.0],[0.8,1.0,-3.2],[0.8,1.0,-3.2],0.9),{focus:[0.5,0.5],focusR:0.5});}],
 [21.5,25.1,t=>{kitchen();character(C(NONNA,{x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{la:-1.3,ra:-1.3,lz:-0.2,rz:-0.2}),face:()=>({e:'happy',m:'smile'})}),t);letter(0,1.5,0.55,L2(),{rx:-0.4});
   return Object.assign(cam(t,21.5,25.1,[0.3,2.3,3.0],[0.2,2.2,2.4],[0,1.9,0],[0,1.9,0],0.8),{focus:[0.5,0.45]});}],
 [25.1,26.6,t=>{kitchen();letter(0,1.5,0,L2(),{});return Object.assign(cam(t,25.1,26.6,[0,1.5,1.3],[0,1.5,1.05],[0,1.5,0],[0,1.5,0],0.8),{focus:[0.5,0.5],focusR:0.6});}],
 [26.6,29.5,t=>{kitchen();B(0,0.45,0.9,2.2,0.9,1.2,'#c98b52');const s=Math.max(0.15,1-(t-26.6)/3);cake(0,0.9,0.9,s,0);character(C(NONNA,{x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{ra:-1.6+Math.sin(t*9)*0.4,rz:0.1}),face:t=>({e:'happy',m:Math.floor(t*5)%2?'open':'grin'})}),t);
   return Object.assign(cam(t,26.6,29.5,[0.6,2.3,3.6],[0.4,2.2,3.0],[0,1.6,0.4],[0,1.6,0.4],0.85),{focus:[0.5,0.45]});}],
 [29.5,37.0,t=>{street();mailbox(1.6,-5.9,t>36.1,t>36.1?0:-1.0);if(t>36.1)puff(1.6,1.3,-5.5,36.1,t,0.5);
   const r=t<33?cam(t,29.5,33,[-2,3.5,4],[0,2.5,2],[1.6,1.3,-5.9],[1.6,1.3,-5.9],0.85):cam(t,33,37,[1.9,1.6,-3.6],[1.8,1.5,-4.0],[1.6,1.35,-5.9],[1.6,1.35,-5.9],0.8);
   r.sky=['#f0a070','#ffe0c0'];r.focus=[0.5,0.5];return label(r,t<33?'8:00':null);}],
 [37.0,40.0,t=>{kitchen();B(0.9,0.45,0.9,1.6,0.9,1.2,'#c98b52');cake(0.9,0.9,0.9,0.8,10);character(C(KIDH,{x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{la:-2.6,ra:-2.6,lz:0.3,rz:0.3}),face:()=>({e:'happy',m:'grin'})}),t);glow(0.9,1.5,0.9,0.8);
   return Object.assign(cam(t,37,40,[0.5,2.6,3.8],[0.4,2.5,3.2],[0,1.6,0.2],[0,1.6,0.2],0.85),{focus:[0.5,0.48]});}],
 [40.0,47.8,t=>{street();mailbox(1.6,-5.9,false);character(C(KIDH,{x:0.7,y:-0.5,z:-5.0,ry:0.5,pose:()=>({ll:-1.5,rl:-1.5,la:-0.5,ra:-0.5}),face:()=>({e:t<45?'neutral':'sad',m:t<45?'smile':'sad'})}),t);
   const sky=t<43.5?['#f0a070','#ffe0c0']:t<45.2?['#5aaae8','#e0f2ff']:NOON;const r=Object.assign(cam(t,40,47.8,[2.4,1.6,-2.2],[2.1,1.5,-2.6],[1.0,1.0,-5.4],[1.0,1.0,-5.4],0.85),{focus:[0.5,0.5],sky});
   return label(r,t<43.5?'8:00':t<45.2?'9:00':'12:00');}],
 [47.8,49.6,t=>{street();mailbox(1.6,-5.9,false,-1.4);return Object.assign(cam(t,47.8,49.6,[1.9,1.8,-3.7],[1.8,1.7,-4.0],[1.6,1.35,-5.9],[1.6,1.35,-5.9],0.8),{focus:[0.5,0.5]});}],
 [49.6,52.9,t=>{kitchen();B(-1,1.31,-2.4,0.1,0.1,0.1,'#333');cake(-1,1.31,-2.4,1,0,t>51.2);if(t>51.2)for(let i=0;i<3;i++)puff(-1,1.9+i*0.4,-2.4,51.2+i*0.5,t,0.6);
   character(C(MOM,{hairStyle:'bob',hair:'#7a3a1a',x:0.4,z:-0.6,ry:-0.2,pose:t=>idle(t),face:()=>({e:'happy',m:'teeth',sweat:t>51.2})}),t);
   return Object.assign(cam(t,49.6,52.9,[1.6,2.2,3.0],[1.3,2.1,2.4],[-0.2,1.7,-1.2],[-0.3,1.6,-1.4],0.85),{focus:[0.5,0.45]});}],
 [52.9,56.1,t=>{street();const k=((t-52.9)%1.1)/1.1;mailbox(1.6,-5.9,false,k>0.45&&k<0.8?-1.2:0);character(C(DAD,{x:1.6+0.9-Math.sin(k*Math.PI)*0.5,z:-5.2,ry:-Math.PI/2,pose:t=>({ra:-1.4,rz:0}),face:()=>({e:'sus',m:'flat'})}),t);
   return label(Object.assign(cam(t,52.9,56.1,[5.0,2.4,-1.0],[4.8,2.3,-1.4],[2.0,1.4,-5.4],[2.0,1.4,-5.4],0.85),{focus:[0.5,0.48]}),'x'+Math.min(17,1+Math.floor((t-52.9)*5.3)));}],
 [56.1,60.6,t=>{classroom();const k=ease((t-58.2)/1.0);const skin=mixv(hex('#f3d3b0'),[0.97,0.97,0.97],k);character(C(TEACH,{x:0,z:-3.4,ry:0,skin,pose:t=>idle(t),face:()=>({e:k>0.2?'shock':'neutral',m:k>0.2?'o':'smile',skin:'#f0f0f0'})}),t);
   return Object.assign(cam(t,56.1,60.6,[0.3,2.1,-1.2],[0.1,2.1,-1.8],[0,2.1,-3.4],[0,2.1,-3.4],0.8),{focus:[0.5,0.42]});}],
 [60.6,68.3,t=>{street();[[NEIGH,-2.6,-3.6,0.6],[BRUNO,-1.8,-3.2,-0.8],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),2.4,-3.4,-0.6],[TEACH,3.2,-3.9,0.9]].forEach(([b,x,z,ry],i)=>character(C(b,{x,z,ry,pose:t=>Object.assign(idle(t,i),{hx:0.2}),face:()=>({e:'sus',m:Math.floor(t*4+i)%3===0?'o':'flat',look:i%2?8:-8})}),t));
   character(C(KID,{x:0.3,z:-4.8,ry:0,pose:t=>idle(t),face:()=>({e:'sad',m:'flat'})}),t);
   return Object.assign(cam(t,60.6,68.3,[0.3,1.3,-3.0],[0.3,3.4,2.4],[0.3,0.9,-4.8],[0.3,0.9,-4.6],0.9),{focus:[0.5,0.52],sky:DUSK});}],
 [68.3,71.5,t=>{kitchen();B(0,0.35,0,2.0,0.7,3.0,'#8a5a32');B(0,0.75,0,1.9,0.2,2.9,'#ffffff');B(0,0.86,0.4,1.95,0.14,2.0,'#4a6fd0');B(0,1.0,-1.55,2.0,2.0,0.15,'#8a5a32');
   character(C(KID,{x:0,y:0.9,z:1.0,ry:0,rx:-Math.PI/2,pose:()=>({}),face:()=>({e:'neutral',m:'flat',look:Math.sin(t)*8})}),t);
   return Object.assign(cam(t,68.3,71.5,[0.6,3.2,2.0],[0.4,3.0,1.6],[0,1.0,-0.6],[0,1.0,-0.6],0.8),{focus:[0.5,0.5],night:0.55,sky:NIGHTSKY});}],
 [71.5,74.1,t=>{street();for(let i=-6;i<=6;i+=2)glow(i*10+5,4.3,-5.0,1.4);mailbox(1.6,-5.9,t>73.2,t>73.2?0:-0.9);if(t>73.2)puff(1.6,1.3,-5.5,73.2,t,0.5);
   return Object.assign(cam(t,71.5,74.1,[2.0,1.6,-3.6],[1.9,1.5,-4.1],[1.6,1.35,-5.9],[1.6,1.35,-5.9],0.8),{focus:[0.5,0.5],night:0.6,sky:NIGHTSKY});}],
 [74.1,77.8,t=>{street();for(let i=-6;i<=6;i+=2)glow(i*10+5,4.3,-5.0,1.4);const x=Math.min(1.0,-2.5+(t-74.1)*2.2);mailbox(1.6,-5.9,true,t>76?-1.2:0);
   character(C(KID,{x,z:-5.2,ry:x<1?Math.PI/2:Math.PI,shoes:'#f3d3b0',pose:t=>x<1?walkP(t,9):{ra:-1.5,rz:0},face:()=>({e:'shock',m:'o'})}),t);
   return Object.assign(cam(t,74.1,77.8,[x+2.5,1.6,-2.4],[x+2.2,1.5,-2.8],[x+0.3,1.1,-5.4],[x+0.3,1.2,-5.5],0.85),{focus:[0.5,0.5],night:0.6,sky:NIGHTSKY});}],
 [77.8,84.1,t=>{street();const j=t>80.5?0.02:0;letter(0+Math.sin(t*37)*j,1.5+Math.sin(t*41)*j,-4.5,L3(),{rz:Math.sin(t*29)*j*2});glow(0,1.5,-4.4,1.0,'200,220,255');
   return Object.assign(cam(t,77.8,84.1,[0.1,1.5,-2.1],[0,1.5,-2.5],[0,1.5,-4.5],[0,1.5,-4.5],0.8),{focus:[0.5,0.5],focusR:0.55,night:0.45,sky:NIGHTSKY});}],
 [84.1,87.6,t=>{street();const j=0.02;letter(Math.sin(t*37)*j,1.5+Math.sin(t*41)*j,-4.5,L3(),{rz:Math.sin(t*29)*j*2});glow(0,1.5,-4.4,1.0,'200,220,255');
   return Object.assign(cam(t,84.1,87.6,[0,1.45,-2.6],[0,1.45,-2.9],[0,1.45,-4.5],[0,1.45,-4.5],0.8),{focus:[0.5,0.5],focusR:0.6,night:0.4,sky:NIGHTSKY});}],
 [87.6,TOTAL,t=>{livingroom(-0.45,1);glow(0,1.4,-2.8,2.2,'255,240,170');
   const r=Object.assign(cam(t,87.6,TOTAL,[0.6,1.7,4.2],[0.2,1.5,1.8],[0,1.4,-2.8],[0,1.35,-2.8],0.85),{focus:[0.5,0.47],night:0.55,sky:NIGHTSKY});r.fade=t>93.5?Math.min(0.6,(t-93.5)*0.4):0;return r;}],
];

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
