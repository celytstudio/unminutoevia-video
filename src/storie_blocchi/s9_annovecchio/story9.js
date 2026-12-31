// ===== Story 9: L'anno vecchio non vuole andarsene (Capodanno) =====
const SEG=[[0.00,1.00,"Nella mia città,"],
[1.20,3.00,"l'anno vecchio è una persona."],
[3.50,4.80,"Un signore anziano,"],
[5.00,8.00,"con un cappotto grigio e un orologio enorme al collo."],
[8.60,11.70,"Ogni 31 dicembre cammina per le strade,"],
[12.10,13.00,"saluta tutti,"],
[13.50,16.10,"e a mezzanotte in punto esce dalla città,"],
[16.60,18.60,"dal grande cancello in fondo al viale."],
[19.10,23.20,"Subito dopo, dal cancello entra un bambino piccolissimo."],
[23.70,24.40,"L'anno nuovo."],
[24.50,25.70,"Tutti festeggiano,"],
[26.00,27.00,"e la vita ricomincia."],
[27.50,29.90,"Quest'anno però, alle 11 di sera,"],
[30.40,32.30,"qualcuno ha bussato alla nostra porta."],
[32.80,33.30,"Era lui."],
[33.80,34.60,"L'anno vecchio."],
[35.10,37.20,"Tremava, e mi ha detto sottovoce:"],
[37.90,39.10,"«nascondimi, ti prego."],
[39.70,40.40,"Non posso andarmene."],
[41.00,42.50,"Ho dimenticato una cosa importante»."],
[43.00,44.20,"Io non sapevo cosa fare,"],
[44.20,46.30,"così l'ho nascosto nell'armadio."],
[46.40,48.90,"Alle 11 e mezza, in tutta la città,"],
[49.10,51.00,"gli orologi hanno cominciato a impazzire."],
[51.50,53.40,"Le lancette giravano all'indietro."],
[53.60,55.00,"La neve cadeva verso l'alto."],
[55.50,57.10,"Mia nonna ha guardato il calendario e ha detto:"],
[57.70,59.20,"«se l'anno vecchio non esce,"],
[59.60,61.70,"domani torna il primo gennaio di un anno fa»."],
[62.20,62.80,"Tutto da capo."],
[63.30,64.30,"Gli stessi compiti."],
[64.70,65.70,"Le stesse verifiche."],
[66.20,67.40,"Lo stesso raffreddore."],
[67.50,69.10,"Sono corso all'armadio e gli ho chiesto:"],
[69.40,70.30,"«cosa hai dimenticato?»"],
[70.80,72.90,"Lui ha tirato fuori un foglietto spiegazzato."],
[73.50,74.30,"C'era una lista."],
[74.80,77.80,"Tutte le promesse che la gente aveva fatto un anno fa."],
[78.40,79.50,"Andare in palestra."],
[79.80,80.60,"Studiare di più."],
[80.60,81.60,"Chiamare la nonna."],
[82.00,84.10,"Nessuno ne aveva mantenuta una."],
[84.60,86.50,"Mancavano 2 minuti a mezzanotte."],
[86.60,88.20,"Allora ho preso il telefono,"],
[88.50,89.50,"e ho chiamato la nonna."],
[90.00,91.60,"Anche se era nella stanza accanto."],
[92.20,93.30,"L'anno vecchio ha sorriso,"],
[93.70,94.90,"e ha cancellato una riga."],
[95.40,97.30,"Poi è uscito di corsa verso il cancello."],
[98.00,100.10,"Ma quando le campane hanno suonato mezzanotte,"],
[100.60,102.50,"dal cancello non è entrato nessun bambino."],
[103.00,104.50,"È entrata una ragazza alta,"],
[104.90,106.60,"con un orologio rotto in mano."],
[106.60,107.20,"E ha detto:"],
[107.70,110.40,"«io sono l'anno che avete saltato»."],
[111.17,111.65,"Segui."],
[112.35,112.72,"C."],
[113.77,114.19,"E."],
[115.43,115.98,"L."],
[116.60,117.60,"E buon anno!"]];
const TOTAL=119.0,END_T=1e9,TITLE=["L'ANNO VECCHIO",'NON VUOLE ANDARSENE',5.0];
const WORDS=[];
const KEY=new Set(['persona','anziano','orologio','mezzanotte','cancello','piccolissimo','nuovo','festeggiano','11','porta','lui','vecchio','prego','andarmene','importante»','armadio','impazzire','indietro','alto','fa»','capo','compiti','verifiche','raffreddore','dimenticato?»','spiegazzato','lista','promesse','palestra','più','nonna','una','2','telefono','accanto','sorriso','riga','bambino','alta','rotto','saltato»','C','E','L','anno!']);
const NS=['#0b1030','#26305e'],DUSK=['#e0905a','#ffd9a8'];function label(r,txt){r.label=txt;return r;}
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

function clockTex(ang,broken){const q=Math.round(((ang%(6.283))+6.283)%6.283/0.2618);return canvasTex('clk_'+q+(broken?'b':''),256,256,(c,W,H)=>{c.fillStyle='#e8c032';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.fillStyle='#fff8e0';c.beginPath();c.arc(128,128,104,0,7);c.fill();
 c.fillStyle='#333';for(let i=0;i<12;i++){const a=i/12*6.283;c.fillRect(128+Math.sin(a)*88-4,128-Math.cos(a)*88-4,8,8);}
 const a=q*0.2618;c.strokeStyle='#222';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(a)*80,128-Math.cos(a)*80);c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.sin(a/12)*55,128-Math.cos(a/12)*55);c.stroke();
 if(broken){c.strokeStyle='#555';c.lineWidth=4;c.beginPath();c.moveTo(60,40);c.lineTo(120,120);c.lineTo(100,200);c.moveTo(120,120);c.lineTo(210,150);c.stroke();}});}
const OLD={hair:'#e8e8e8',hairStyle:'bald',shirt:'#6a6e78',sleeve:'#6a6e78',pants:'#4a4e58',shoes:'#2a2a2a',faceBase:{stache:'#f0f0f0'},eye:'#6b7e9f',
 extra:(R,Hc,t)=>{box(M4.mul(R,M4.T(0,1.35,0.25)),0.62,0.62,0.06,'#ffffff',{tex:clockTex(t*1.0,false)});box(M4.mul(Hc,M4.T(0,-0.38,0.2)),0.6,0.3,0.25,'#f0f0f0');box(M4.mul(Hc,M4.T(0,0.42,0)),0.8,0.08,0.8,'#3a3a40');box(M4.mul(Hc,M4.T(0,0.6,0)),0.55,0.35,0.55,'#3a3a40');}};
const BABY={hair:'#f0d060',hairStyle:'spiky',shirt:'#ffffff',pants:'#ffffff',shoes:'#ffffff',eye:'#3a8ee8',sc:0.38};
const GIRL={hair:'#2a2a3a',hairStyle:'bob',shirt:'#3a3a5a',sleeve:'#3a3a5a',pants:'#22223a',eye:'#9a6aff',sc:1.1,
 extra:(R,Hc,t)=>{box(M4.mul(R,M4.T(0.75,0.85,0.25)),0.5,0.5,0.06,'#ffffff',{tex:clockTex(2.1,true)});}};
function gate(gx){const P=M4.mul(M4.T(gx,0,0),M4.Ry(Math.PI/2));const z=0;for(const x of [-3.2,3.2]){B(x,2.6,z,0.9,5.2,0.9,'#9a9aa8',{P});B(x,5.4,z,1.1,0.4,1.1,'#7a7a88',{P});}
 for(let i=-5;i<=5;i++)B(i*0.5,2.2,z,0.08,4.4,0.08,'#2a2a30',{P});B(0,4.5,z,6.4,0.25,0.25,'#2a2a30',{P});B(0,1.0,z,6.4,0.18,0.18,'#2a2a30',{P});
 const tx=canvasTex('gatesign',512,160,(c,W,H)=>{c.fillStyle='#2a2a30';c.fillRect(0,0,W,H);c.fillStyle='#ffd24a';c.font='96px "Archivo Black"';c.textAlign='center';c.fillText('2026',W/2,120);});B(0,5.3,z+0.1,2.6,0.8,0.1,'#2a2a30',{P,tex:tx,em:0.6});}
function avenue(gx=-22){street();gate(gx);}
function snow(t,up,cx=0,cz=-4,n=60){let s=5;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};for(let i=0;i<n;i++){const x=cx+(r()-0.5)*12,z=cz+(r()-0.5)*8,sp=0.6+r()*0.6;let y=((r()*8+(up?1:-1)*t*sp)%8+8)%8;B(x+Math.sin(t+i)*0.2,y,z,0.08,0.08,0.08,'#ffffff',{em:0.8,ns:true});}}
function fireworks(t,t0,cx=0,ax='x'){if(t<t0)return;const cols=['255,80,80','80,200,255','255,220,80','180,120,255'];for(let k=0;k<4;k++){const tk=(t-t0-k*0.6);if(tk<0)continue;const ph=tk%2.4;if(ph>1.6)continue;const o=(k-1.5)*6,y=14+k%2*3;const r=ph*3;const X=ax=='x'?cx+o:cx,Z=ax=='x'?-30:o;
 for(let i=0;i<14;i++){const a=i/14*6.283;B(ax=='x'?X+Math.cos(a)*r:X,y+Math.sin(a)*r-ph*ph*0.4,ax=='x'?Z:Z+Math.cos(a)*r,0.3,0.3,0.3,'#fff',{em:1,ns:true});}glow(X,y,Z,6*(1-ph/1.6),cols[k]);}}
function wardrobe(x,z,open=0){B(x,1.6,z,2.0,3.2,1.0,'#8a5a32');const P=M4.mul(M4.T(x-0.98,0,z+0.5),M4.Ry(open));box(M4.mul(P,M4.T(0.48,1.6,0.03)),0.96,3.0,0.06,'#a06a3a');box(M4.mul(P,M4.T(0.85,1.6,0.08)),0.08,0.3,0.08,'#e0b84a');
 B(x+0.49,1.6,z+0.53,0.96,3.0,0.06,'#a06a3a');B(x+0.12,1.6,z+0.58,0.08,0.3,0.08,'#e0b84a');}
function wallClock(x,y,z,ang){B(x,y,z,0.9,0.9,0.08,'#ffffff',{tex:clockTex(ang,false)});}
function listTex(n){return canvasTex('lista'+n,512,384,(c,W,H)=>{c.fillStyle='#f6efdc';c.fillRect(0,0,W,H);c.fillStyle='#1a2a5a';c.font='bold 40px "Comic Relief", cursive';
 ['PROMESSE '+'2026:','- andare in palestra','- studiare di più','- chiamare la nonna'].forEach((l,i)=>{c.fillText(l,30,70+i*80);});if(n>0){c.strokeStyle='#c02020';c.lineWidth=8;c.beginPath();c.moveTo(30,295);c.lineTo(450,285);c.stroke();}});}
function phone(R){}
const S=(t,a,b,p,l,fov=0.85,extra={})=>Object.assign(cam(t,a,b,p,[p[0]+0.05,p[1],p[2]-0.08],l,l,fov),extra);
const OLDW=(x,z,ry,t,o={})=>character(C(OLD,Object.assign({x,z,ry,pose:t=>walkP(t,4),face:()=>({e:'happy',m:'smile'})},o)),t);

const SHOTS=[
 [0,5.0,t=>{avenue();OLDW(-1+t*0.3,-4.6,Math.PI/2,t);snow(t,false);return S(t,0,5,[2.5,1.8,-0.5],[0,1.6,-4.6],0.85,{focus:[0.5,0.45],sky:DUSK});}],
 [5.0,8.6,t=>{avenue();OLDW(0,-4.6,0,t,{pose:t=>idle(t)});snow(t,false);return S(t,5,8.6,[0.2,1.85,-2.2],[0,1.65,-4.6],0.8,{focus:[0.5,0.45],sky:DUSK});}],
 [8.6,13.5,t=>{avenue();OLDW(-3+(t-8.6)*0.6,-4.4,Math.PI/2,t,{pose:t=>Object.assign(walkP(t,4),{ra:-2.6+Math.sin(t*6)*0.3,rz:0.3})});character(C(NEIGH,{x:1.5,z:-4.0,ry:-0.6,pose:t=>Object.assign(idle(t),{ra:-2.4,rz:0.3}),face:()=>({e:'happy',m:'grin'})}),t);
   character(C(BRUNO,{x:2.6,z:-4.6,ry:-0.8,pose:t=>idle(t,1),face:()=>({e:'happy',m:'smile'})}),t);snow(t,false);return S(t,8.6,13.5,[0,2.0,3.2],[0,1.4,-4.4],0.85,{focus:[0.5,0.48],sky:DUSK});}],
 [13.5,19.1,t=>{avenue();OLDW(-13-(t-13.5)*0.9,0,-Math.PI/2,t);for(let i=-6;i<=6;i+=2)glow(i*10+5,4.3,-5.0,1.4);snow(t,false,-16,0);
   return S(t,13.5,19.1,[-8,2.0,0.8],[-22,2.5,0],0.85,{focus:[0.5,0.42],night:0.5,sky:NS});}],
 [19.1,23.7,t=>{avenue();character(C(BABY,{x:-21+(t-19.1)*0.5,z:0,ry:Math.PI/2,pose:t=>walkP(t,8),face:()=>({e:'happy',m:'grin'})}),t);glow(-22.3,2,0,3,'255,240,170');
   return S(t,19.1,23.7,[-16.5,0.9,0.3],[-20,0.6,0],0.8,{focus:[0.5,0.52],night:0.5,sky:NS});}],
 [23.7,27.5,t=>{street();fireworks(t,23.8);[[NEIGH,-2.4],[C(MOM,{hairStyle:'bob',hair:'#7a3a1a'}),-0.8],[TEACH,0.8],[BRUNO,2.4]].forEach(([b,x],i)=>character(C(b,{x,z:-4.4,ry:0,pose:t=>Object.assign(idle(t,i),{la:-2.7+Math.sin(t*8+i)*0.3,ra:-2.7-Math.sin(t*8+i)*0.3,lz:0.3,rz:0.3,bob:Math.abs(Math.sin(t*6+i))*0.08}),face:()=>({e:'happy',m:'grin'})}),t));
   return S(t,23.7,27.5,[0,1.8,2.6],[0,2.6,-4.4],0.9,{focus:[0.5,0.5],night:0.45,sky:NS});}],
 [27.5,32.8,t=>{livingroom(0,0);wallClock(2.2,3.4,-2.78,-0.4);character(C(KID,{x:0.6,y:-0.55,z:0.6,ry:-0.3,pose:()=>({ll:-1.5,rl:-1.5,la:-0.6,ra:-0.6}),face:t=>t<30.4?{e:'happy',m:'smile'}:{e:'shock',m:'o',look:-8}}),t);
   const r=S(t,27.5,32.8,[1.8,2.2,4.0],[0.6,1.8,-1.4],0.85,{focus:[0.5,0.45],night:0.35,sky:NS});if(t<29.9)r.label='23:00';return r;}],
 [32.8,37.9,t=>{street();character(C(OLD,{x:-0.4,z:-7.9,ry:0,pose:t=>Object.assign(idle(t),{bob:Math.sin(t*25)*0.008,hx:0.2}),face:()=>({e:'sad',m:'flat'})}),t);snow(t,false,0,-7);glow(-0.4,2.3,-8.6,1.5,'255,230,150');
   return S(t,32.8,37.9,[0.2,1.9,-5.2],[-0.4,1.9,-7.9],0.8,{focus:[0.45,0.42],night:0.5,sky:NS});}],
 [37.9,43.0,t=>{livingroom(0,0);character(C(OLD,{x:0,z:-0.6,ry:0,pose:t=>Object.assign(idle(t),{bob:Math.sin(t*25)*0.008,hx:0.15,la:-0.8,ra:-0.8,lz:-0.3,rz:-0.3}),face:t=>({e:'sad',m:talkM(t,[[37.9,42.5]],'flat')})}),t);
   return S(t,37.9,43,[0.2,2.3,2.0],[0,2.2,-0.6],0.8,{focus:[0.5,0.42],night:0.35,sky:NS});}],
 [43.0,46.4,t=>{livingroom(0,0);const op=t<45.2?-1.4:-1.4*(1-ease((t-45.2)/0.4));wardrobe(3.6,-2.3,op);if(t<45.2)character(C(OLD,{x:3.5,z:-1.6,ry:Math.PI,pose:t=>walkP(t,3),face:()=>({e:'sad',m:'flat'})}),t);
   character(C(KID,{x:1.8,z:-0.6,ry:-1.0,pose:t=>idle(t),face:()=>({e:'shock',m:'flat'})}),t);return S(t,43,46.4,[0.6,1.8,2.8],[2.8,1.4,-1.6],0.85,{focus:[0.6,0.47],night:0.35,sky:NS});}],
 [46.4,51.5,t=>{livingroom(0,0);wallClock(2.2,3.4,-2.78,-(t-46.4)*4);wallClock(-3.4,3.2,-2.78,-(t-46.4)*6);return label(S(t,46.4,51.5,[0.6,3.2,1.6],[0.6,3.2,-2.8],0.9,{focus:[0.5,0.5],focusR:0.6,night:0.3,sky:NS}),t<48.4?'23:30':null);}],
 [51.5,55.5,t=>{street();for(let i=-6;i<=6;i+=2)glow(i*10+5,4.3,-5.0,1.4);B(5,6,-5.6,0.0,0,0,'#000');snow(t,t>53.4,0,-4,90);B(-1.5,2.4,-5.5,0.9,0.9,0.08,'#ffffff',{tex:clockTex(-(t-51.5)*5,false),em:0.4});
   return S(t,51.5,55.5,[0,1.8,0.6],[0,2.4,-4.5],0.85,{focus:[0.5,0.45],night:0.45,sky:NS});}],
 [55.5,62.2,t=>{livingroom(0,0);B(-1,2.8,-2.78,0.8,1.0,0.05,'#ffffff');const ct=canvasTex('cal',256,320,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#d22';c.fillRect(0,0,W,90);c.fillStyle='#fff';c.font='54px "Archivo Black"';c.textAlign='center';c.fillText('DIC',W/2,66);c.fillStyle='#222';c.font='150px "Archivo Black"';c.fillText('31',W/2,250);});
   B(-1,2.8,-2.75,0.7,0.9,0.02,'#ffffff',{tex:ct});character(C(NONNA,{x:-0.4,z:-1.3,ry:0.2,pose:t=>Object.assign(idle(t),{ra:-1.9,rz:0.1}),face:t=>({e:t<57.6?'neutral':'sus',m:talkM(t,[[57.7,61.7]],'flat')})}),t);
   return S(t,55.5,62.2,[0.6,2.3,1.9],[-0.6,2.3,-1.6],0.85,{focus:[0.45,0.42],night:0.3,sky:NS});}],
 [62.2,67.5,t=>{const k=t<63.3?0:t<64.7?1:t<66.2?2:3;if(k<=1){classroom();character(C(KID,{x:0,y:-0.3,z:0.6,ry:0,pose:t=>idle(t),face:()=>({e:'sad',m:'sad'})}),t);B(0,0.55,1.15,1.4,0.1,0.9,'#c58f55');return S(t,62.2,64.7,[0.2,1.7,3.0],[0,1.3,0.6],0.8,{focus:[0.5,0.45]});}
   if(k==2){classroom();character(C(TEACH,{x:0,z:-3.4,ry:0,pose:t=>Object.assign(idle(t),{ra:-1.4,rz:0.3}),face:()=>({e:'happy',m:'grin'})}),t);return S(t,64.7,66.2,[0.3,2.1,-1.4],[0,2.1,-3.4],0.8,{focus:[0.5,0.42]});}
   kitchen();character(C(KID,{x:0,z:0,ry:0,pose:t=>Object.assign(idle(t),{hx:t%1<0.15?0.4:0}),face:t=>({e:t%1<0.15?'happy':'sad',m:t%1<0.15?'o':'flat'})}),t);return S(t,66.2,67.5,[0.2,1.35,2.2],[0,1.25,0],0.8,{focus:[0.5,0.45]});}],
 [67.5,70.8,t=>{livingroom(0,0);wardrobe(3.6,-2.3,t>68.6?-1.4*ease((t-68.6)/0.4):0);if(t>68.6)character(C(OLD,{x:3.5,z:-2.2,ry:0,pose:t=>idle(t),face:()=>({e:'sad',m:'flat'})}),t);character(C(KID,{x:2.4,z:-0.6,ry:0.8,pose:t=>idle(t),face:()=>({e:'shock',m:talkM(t,[[69.4,70.3]],'o')})}),t);
   return S(t,67.5,70.8,[0.6,1.9,2.6],[3.0,1.4,-1.8],0.85,{focus:[0.62,0.45],night:0.35,sky:NS});}],
 [70.8,74.8,t=>{livingroom(0,0);character(C(OLD,{x:0,z:-0.6,ry:0,pose:t=>Object.assign(idle(t),{la:-1.3,ra:-1.3,lz:-0.2,rz:-0.2}),face:()=>({e:'sad',m:'flat'})}),t);letter(0,1.5,-0.05,listTex(0),{rx:-0.3});
   return S(t,70.8,74.8,[0.2,2.0,2.2],[0,1.75,-0.6],0.8,{focus:[0.5,0.47],night:0.35,sky:NS});}],
 [74.8,84.6,t=>{livingroom(0,0);letter(0,1.5,0,listTex(0),{});const r=S(t,74.8,84.6,[0,1.5,1.75],[0,1.5,0],0.8,{focus:[0.5,0.5],focusR:0.6,night:0.25,sky:NS});return r;}],
 [84.6,88.5,t=>{livingroom(0,0);wallClock(-0.8,3.4,-2.78,-0.17);const r=S(t,84.6,88.5,[-0.6,3.1,-0.3],[-0.8,3.3,-2.8],0.8,{focus:[0.5,0.45],night:0.3,sky:NS});r.label='23:58';return r;}],
 [88.5,92.2,t=>{livingroom(0,0);character(C(KID,{x:-1,z:-0.3,ry:0.6,pose:()=>({ra:-2.7,rz:-0.4,hz:0.2}),face:t=>({e:'happy',m:talkM(t,[[88.9,89.5]],'grin')})}),t);B(-0.65,2.25,-0.15,0.1,0.35,0.18,'#222');
   if(t>90)character(C(NONNA,{x:3.2,z:-1.8,ry:-0.7,pose:()=>({la:-2.7,lz:0.4}),face:()=>({e:'happy',m:'grin'})}),t);
   return S(t,88.5,92.2,[0.2,2.0,3.4],[-0.4,1.6,-0.4],0.85,{focus:[0.5,0.45],night:0.3,sky:NS});}],
 [92.2,95.4,t=>{livingroom(0,0);character(C(OLD,{x:0,z:-0.6,ry:0,pose:t=>Object.assign(idle(t),{la:-1.3,ra:-1.3,lz:-0.2,rz:-0.2}),face:()=>({e:'happy',m:'grin'})}),t);letter(0,1.5,-0.05,listTex(t>93.9?1:0),{rx:-0.3});
   return S(t,92.2,95.4,[0.2,2.0,2.2],[0,1.75,-0.6],0.8,{focus:[0.5,0.47],night:0.35,sky:NS});}],
 [95.4,98.0,t=>{avenue();OLDW(-13-(t-95.4)*2.6,0,-Math.PI/2,t,{pose:t=>walkP(t,9)});snow(t,false,-16,0);for(let i=-6;i<=6;i+=2)glow(i*10+5,4.3,-5.0,1.4);
   return S(t,95.4,98,[-9,1.8,0.8],[-22,1.6,0],0.85,{focus:[0.5,0.47],night:0.5,sky:NS});}],
 [98.0,103.0,t=>{avenue();fireworks(t,98.2,-34,'z');glow(-22.3,2,0,3,'255,240,170');snow(t,false,-18,0);return S(t,98,103,[-15.5,1.6,0.3],[-22,3.4,0],0.85,{focus:[0.5,0.47],night:0.5,sky:NS});}],
 [103.0,107.7,t=>{avenue();glow(-22.3,2,0,3,'200,190,255');character(C(GIRL,{x:-21+(t-103)*0.5,z:0,ry:Math.PI/2,pose:t=>walkP(t,3),face:()=>({e:'neutral',m:'flat'})}),t);snow(t,true,-18,0);
   return S(t,103,107.7,[-15.5,1.6,0.3],[-20,1.4,0],0.85,{focus:[0.5,0.47],night:0.55,sky:NS});}],
 [107.7,TOTAL,t=>{avenue();character(C(GIRL,{x:-19,z:0,ry:Math.PI/2,pose:t=>idle(t),face:t=>({e:'sus',m:talkM(t,[[107.7,110.4]],'smirk')})}),t);glow(-22.3,2,0,3,'200,190,255');snow(t,true,-18,0);
   const r=S(t,107.7,TOTAL,[-16.8,2.5,0],[-19,2.45,0],0.8,{focus:[0.5,0.42],night:0.5,sky:NS,fade:t>110.9?0.45:0});if(t>111.1)r.label=t<112.3?'SEGUI':t<113.7?'C':t<115.4?'C  E':'C  E  L';return r;}],
];
