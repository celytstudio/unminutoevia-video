// ===== Story 10: La porta in più – Parte 3 (stile v3: colori vivaci, teste grandi) =====
const SEG=[[0.10,0.90,"Nella mia città,"],
[1.10,2.80,"dietro la porta in più,"],
[3.20,5.00,"finiscono le cose dimenticate."],
[5.40,7.70,"E adesso, stavo finendo lì anch'io."],
[8.20,9.40,"La porta si era aperta da sola,"],
[9.90,11.50,"e dall'interno qualcuno mi chiamava."],
[11.90,12.50,"Era Matteo."],
[13.00,15.00,"Mi ha detto: «entra, svelto."],
[15.60,16.70,"Ho trovato un modo per salvarti»."],
[17.20,19.10,"Dentro, la stanza era cambiata."],
[19.60,21.10,"Le montagne di ombrelli erano sparite."],
[21.20,23.90,"Al loro posto c'erano migliaia di fotografie,"],
[24.10,26.60,"appese a dei fili, come panni stesi."],
[27.10,28.00,"Matteo mi ha spiegato:"],
[28.60,31.80,"«ogni foto è un ricordo che qualcuno ha perso."],
[32.30,34.20,"Se ritroviamo i ricordi della tua famiglia,"],
[34.40,35.60,"e li riportiamo a casa,"],
[35.80,36.80,"si ricorderanno di te»."],
[37.20,38.80,"Così abbiamo cercato."],
[39.20,39.70,"Per ore."],
[40.20,42.50,"Ho trovato la foto del mio primo compleanno."],
[42.60,44.70,"Quella di papà che mi insegna ad andare in bici."],
[45.30,47.30,"E quella della nonna che mi legge le favole."],
[47.80,49.60,"Ma mancava la più importante."],
[50.00,51.00,"La foto della mamma."],
[51.40,53.40,"Matteo l'ha trovata in fondo alla stanza,"],
[53.80,55.40,"dentro una scatola chiusa a chiave."],
[55.80,57.60,"Sulla scatola c'era scritto il mio nome."],
[58.00,59.00,"Quando l'abbiamo aperta,"],
[59.40,60.80,"dentro non c'era solo la foto."],
[61.30,62.10,"C'era una lettera."],
[62.20,64.20,"Scritta dalla mamma, tanti anni fa."],
[64.80,68.40,"Diceva: «se un giorno tutti dimenticheranno mio figlio,"],
[68.60,69.60,"io non lo farò mai»."],
[70.00,70.80,"Siamo corsi fuori."],
[71.30,73.20,"Ho appeso tutte le foto in salotto."],
[73.70,75.50,"E la mamma, appena le ha viste,"],
[76.10,77.20,"mi ha abbracciato fortissimo,"],
[77.80,78.70,"e ha detto il mio nome."],
[79.20,79.70,"Quello vero."],
[80.30,80.80,"Era finita."],
[81.60,82.60,"Ma quella notte,"],
[83.10,84.70,"Matteo non è tornato a casa sua."],
[84.80,86.30,"È rimasto davanti alla porta in più."],
[86.80,87.30,"E ha detto:"],
[87.80,90.10,"«ora tocca a me ricordare qualcuno»."],
[90.60,91.50,"Poi ha bussato."],
[92.00,92.90,"E dall'altra parte,"],
[93.30,94.70,"qualcuno ha risposto."],
[95.42,96.00,"Segui."],
[96.36,96.69,"C."],
[97.33,97.65,"E."],
[98.31,98.84,"L."],
[99.25,100.40,"per la parte 4."]];
const TOTAL=102.0,END_T=1e9,TITLE=['LA PORTA IN PIÙ','PARTE 3',5.2];
const WORDS=[];
const KEY=new Set(['porta','più','dimenticate','anch\'io','sola','Matteo','svelto','salvarti»','cambiata','sparite','fotografie','stesi','perso','famiglia','te»','cercato','ore','compleanno','bici','favole','importante','mamma','chiave','nome','lettera','fa','figlio','mai»','fuori','salotto','fortissimo','vero','finita','notte','sua','qualcuno»','bussato','risposto','C','E','L','4']);
const NS=['#0b1030','#26305e'],DAY=['#3aa0ff','#c8ecff'];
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

const S=(t,a,b,p,l,fov=0.85,extra={})=>Object.assign(cam(t,a,b,p,[p[0]+0.05,p[1],p[2]-0.08],l,l,fov),extra);
function photoTex(kind){return canvasTex('ph_'+kind,256,320,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#bfe3ff';c.fillRect(14,14,W-28,230);c.fillStyle='#7ccf6a';c.fillRect(14,190,W-28,54);
 const fig=(x,y,s,col,hair)=>{c.fillStyle=col;c.fillRect(x-14*s,y,28*s,36*s);c.fillStyle='#f3d3b0';c.fillRect(x-14*s,y-30*s,28*s,28*s);c.fillStyle=hair;c.fillRect(x-15*s,y-34*s,30*s,9*s);c.fillStyle='#222';c.fillRect(x-7*s,y-20*s,4*s,5*s);c.fillRect(x+3*s,y-20*s,4*s,5*s);};
 if(kind==='bday'){c.fillStyle='#f3a8b8';c.fillRect(70,150,110,50);c.fillStyle='#fff';c.fillRect(70,145,110,10);c.fillStyle='#ffd24a';c.fillRect(122,120,8,24);fig(128,96,1.2,'#2f7fe0','#e77a1e');}
 else if(kind==='bike'){c.strokeStyle='#333';c.lineWidth=6;c.beginPath();c.arc(90,200,26,0,7);c.arc(170,200,26,0,7);c.stroke();c.beginPath();c.moveTo(90,200);c.lineTo(130,170);c.lineTo(170,200);c.stroke();fig(130,130,1,'#2f7fe0','#e77a1e');fig(200,120,1.4,'#d8322f','#1c1c1c');}
 else if(kind==='nonna'){fig(90,120,1.4,'#e86fa0','#d9d9d9');fig(170,140,1,'#2f7fe0','#e77a1e');c.fillStyle='#c0402a';c.fillRect(110,160,50,30);}
 else if(kind==='mamma'){fig(110,110,1.5,'#f37fae','#b23bd6');fig(160,140,1,'#2f7fe0','#e77a1e');c.fillStyle='#ff6f8a';c.font='40px sans-serif';c.fillText('♥',120,80);}
 else{const cols=['#e94b4b','#3d8fe0','#f2c51b','#4bb04b','#c060e0'];const k=kind.charCodeAt(1)%5;c.fillStyle=cols[k];c.fillRect(40,60,176,120);fig(128,120,1.2,cols[(k+2)%5],'#333');}
 c.fillStyle='#333';c.font='bold 22px "Comic Relief"';c.fillText(kind==='bday'?'1 anno':kind==='bike'?'prima bici':kind==='nonna'?'favole':kind==='mamma'?'io e la mamma':'',30,290);});}
function photoRoom(t){B(0,-0.05,0,60,0.1,60,'#4a3e60');B(0,8,-14,40,16,0.3,'#3a3052');B(-12,8,0,0.3,16,40,'#352c4a');B(12,8,0,0.3,16,40,'#352c4a');
 let s=11;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};
 for(let row=0;row<7;row++){const z=1-row*1.8,y=2.4+row*0.25;B(0,y+0.25,z,22,0.03,0.03,'#ddd',{ns:true});for(let i=0;i<14;i++){const x=-10+i*1.5+r()*0.6;const sw=Math.sin(t*1.3+i+row)*0.08;B(x,y,z,0.55,0.7,0.02,'#fff',{tex:photoTex('p'+String.fromCharCode(65+((i*7+row*3)%26))),rz:sw,ns:true});}}
 for(const x of [-6,0,6])B(x,10,-6,0.6,0.4,0.6,'#fff0b0',{em:1,ns:true});}
function lockBox(x,z,open){B(x,0.35,z,1.0,0.7,0.7,'#7a4a2a');B(x,0.72+(open?0.25:0),z-(open?0.3:0),1.04,0.08,0.74,'#8a5a32',{rx:open?-1.0:0});if(!open)B(x,0.5,z+0.36,0.16,0.2,0.04,'#e0b84a',{em:0.3});
 const lt=canvasTex('lbl_luca',256,96,(c,W,H)=>{c.fillStyle='#f6efdc';c.fillRect(0,0,W,H);c.fillStyle='#c0202a';c.font='bold 64px "Comic Relief"';c.textAlign='center';c.fillText('LUCA',W/2,72);});B(x,0.32,z+0.355,0.6,0.22,0.02,'#f6efdc',{tex:lt});}
const LM=()=>letterTex('l_mamma',['Se un giorno tutti','dimenticheranno mio','figlio, io non lo farò mai.'],false,false);
function wallPhotos(){[['bday',-2.6,3.0],['bike',-1.6,3.4],['nonna',1.6,3.2],['mamma',2.6,3.0]].forEach(([k,x,y])=>B(x,y,-2.82,0.6,0.75,0.03,'#fff',{tex:photoTex(k)}));}
const PRS={sky:['#2a2040','#3a3056']};

const SHOTS=[
 [0,5.4,t=>{livingroom(-0.9,1);glow(0,1.4,-2.8,2.2,'255,240,170');return S(t,0,5.4,[0.6,1.9,4.4],[0,1.5,-2.8],0.85,{focus:[0.5,0.46],night:0.5,sky:NS});}],
 [5.4,8.2,t=>{livingroom(-0.9,1);glow(0,1.4,-2.8,2.2,'255,240,170');character(C(KID,{x:0.9,z:0.4,ry:0.3,pose:t=>idle(t),face:()=>({e:'sad',m:'flat'})}),t);
   return S(t,5.4,8.2,[0.6,1.5,3.2],[0.5,1.2,-1.2],0.85,{focus:[0.5,0.5],night:0.5,sky:NS});}],
 [8.2,11.9,t=>{livingroom(-1.2,1);glow(0,1.4,-2.8,2.4,'255,240,170');character(C(KID,{x:0.9,z:0.2,ry:Math.PI-0.6,pose:t=>idle(t),face:()=>({e:'shock',m:'o',look:-8})}),t);
   return S(t,8.2,11.9,[-0.6,1.5,2.8],[0.8,1.1,0.0],0.85,{focus:[0.45,0.45],night:0.45,sky:NS});}],
 [11.9,17.2,t=>{livingroom(-1.2,1);character(C(MATTEO,{x:0,z:-2.3,ry:0,pose:t=>Object.assign(idle(t),{ra:-1.8+Math.sin(t*5)*0.4,rz:0.2}),face:t=>({e:'happy',m:talkM(t,[[13.0,16.7]],'grin')})}),t);glow(0,1.4,-2.9,2.0,'255,240,170');
   return S(t,11.9,17.2,[0.2,1.5,0.4],[0,1.35,-2.3],0.8,{focus:[0.5,0.42],night:0.4,sky:NS});}],
 [17.2,21.2,t=>{photoRoom(t);character(C(KID,{x:-0.5,z:3,ry:0.2,pose:t=>idle(t),face:()=>({e:'shock',m:'o'})}),t);character(C(MATTEO,{x:0.6,z:2.8,ry:-0.3,pose:t=>idle(t,1),face:()=>({e:'happy',m:'smile'})}),t);
   return S(t,17.2,21.2,[0.2,1.5,6.0],[0,1.4,2.8],0.85,Object.assign({focus:[0.5,0.48]},PRS));}],
 [21.2,27.1,t=>{photoRoom(t);return S(t,21.2,27.1,[-1,2.6,3.2],[1,2.7,-4],0.95,Object.assign({focus:[0.5,0.45],focusR:0.6},PRS));}],
 [27.1,37.2,t=>{photoRoom(t);const mt=t<35.8||t>36.8;character(C(MATTEO,{x:0.6,z:2.8,ry:-0.5,pose:t=>Object.assign(idle(t),{ra:-1.4+Math.sin(t*3)*0.3,rz:0.2}),face:t=>({e:'neutral',m:talkM(t,[[28.6,36.8]],'smile')})}),t);character(C(KID,{x:-0.6,z:3,ry:0.5,pose:t=>idle(t),face:()=>({e:'neutral',m:'flat',look:8})}),t);
   return t<32.3?S(t,27.1,32.3,[1.0,1.55,5.0],[0.6,1.45,2.8],0.8,Object.assign({focus:[0.55,0.45]},PRS)):S(t,32.3,37.2,[-0.2,1.5,5.2],[0,1.35,2.9],0.85,Object.assign({focus:[0.5,0.45]},PRS));}],
 [37.2,40.2,t=>{photoRoom(t);const x=-3+(t-37.2)*1.2;character(C(KID,{x,z:1.6,ry:Math.PI/2,pose:t=>walkP(t,5),face:()=>({e:'neutral',m:'flat',look:-6})}),t);character(C(MATTEO,{x:x-1.6,z:-0.2,ry:Math.PI/2,pose:t=>walkP(t+1,5),face:()=>({e:'neutral',m:'flat'})}),t);
   return S(t,37.2,40.2,[x+1.6,1.7,5.0],[x,1.5,1.0],0.85,Object.assign({focus:[0.5,0.48]},PRS));}],
 [40.2,42.6,t=>{photoRoom(t);B(0,1.5,3.5,0.9,1.15,0.02,'#fff',{tex:photoTex('bday'),em:0.3,ns:true});return S(t,40.2,42.6,[0,1.5,4.9],[0,1.5,3.5],0.8,Object.assign({focus:[0.5,0.5],focusR:0.6},PRS));}],
 [42.6,45.3,t=>{photoRoom(t);B(0,1.5,3.5,0.9,1.15,0.02,'#fff',{tex:photoTex('bike'),em:0.3,ns:true});return S(t,42.6,45.3,[0,1.5,4.9],[0,1.5,3.5],0.8,Object.assign({focus:[0.5,0.5],focusR:0.6},PRS));}],
 [45.3,47.8,t=>{photoRoom(t);B(0,1.5,3.5,0.9,1.15,0.02,'#fff',{tex:photoTex('nonna'),em:0.3,ns:true});return S(t,45.3,47.8,[0,1.5,4.9],[0,1.5,3.5],0.8,Object.assign({focus:[0.5,0.5],focusR:0.6},PRS));}],
 [47.8,51.4,t=>{photoRoom(t);character(C(KID,{x:0,z:3,ry:0,pose:t=>idle(t),face:()=>({e:'sad',m:'sad'})}),t);return S(t,47.8,51.4,[0.2,1.45,5.2],[0,1.35,3],0.8,Object.assign({focus:[0.5,0.42]},PRS));}],
 [51.4,58.0,t=>{photoRoom(t);lockBox(0,-8.5,false);character(C(MATTEO,{x:-1.2,z:-7.8,ry:0.7,pose:()=>({ra:-1.2,rz:0.3}),face:()=>({e:'shock',m:'o'})}),t);
   return t<55.8?S(t,51.4,55.8,[1.4,1.8,-4.8],[-0.4,0.8,-8.2],0.85,Object.assign({focus:[0.45,0.5]},PRS)):S(t,55.8,58,[0.2,0.8,-6.9],[0,0.4,-8.5],0.8,Object.assign({focus:[0.5,0.5]},PRS));}],
 [58.0,62.2,t=>{photoRoom(t);const op=t>58.6;lockBox(0,-8.5,op);if(op){B(0,0.85,-8.5,0.7,0.02,0.5,'#f6efdc',{em:0.4});glow(0,1.0,-8.5,1.2,'255,240,190');}character(C(KID,{x:0.9,z:-7.6,ry:-0.7,pose:()=>({ra:-1.0,rz:0.2}),face:()=>({e:'shock',m:'o'})}),t);
   return S(t,58,62.2,[1.2,1.9,-5.2],[0,0.7,-8.4],0.85,Object.assign({focus:[0.5,0.52]},PRS));}],
 [62.2,70.0,t=>{photoRoom(t);letter(0,1.5,3.5,LM(),{});return S(t,62.2,70,[0,1.5,5.15],[0,1.5,3.5],0.8,Object.assign({focus:[0.5,0.5],focusR:0.6},PRS));}],
 [70.0,73.7,t=>{livingroom(-1.2,1);wallPhotos();const x=Math.min(1.4,-0.6+(t-70)*1.4);character(C(KID,{x,z:-1.2,ry:t<71.5?Math.PI/2:Math.PI,pose:t=>t<71.5?walkP(t,7):{ra:-2.6,rz:0.2},face:()=>({e:'happy',m:'grin'})}),t);
   return S(t,70,73.7,[0.4,2.3,3.4],[0.4,2.2,-2.6],0.85,{focus:[0.5,0.45],sky:DAY});}],
 [73.7,80.3,t=>{livingroom(0,0);wallPhotos();const hug=t>76;character(C(MOM,{hairStyle:'bob',hair:'#7a3a1a',apron:null,x:-0.4,z:-0.6,ry:hug?0.9:0.3,pose:t=>hug?{la:-1.5,ra:-1.5,lz:-0.6,rz:-0.6}:idle(t),face:t=>({e:hug?'happy':'shock',m:hug?talkM(t,[[77.8,79.7]],'grin'):'o'})}),t);
   character(C(KID,{x:hug?0.3:0.9,z:hug?-0.2:0.2,ry:hug?-2.3:-1.9,pose:t=>hug?{la:-1.4,ra:-1.4,lz:-0.5,rz:-0.5}:idle(t),face:()=>({e:'happy',m:'grin'})}),t);
   return S(t,73.7,80.3,[1.8,2.0,3.0],[0.1,1.5,-0.4],0.85,{focus:[0.5,0.45],sky:DAY});}],
 [80.3,81.6,t=>{livingroom(0,0);wallPhotos();return S(t,80.3,81.6,[0,3.1,0.8],[0,3.1,-2.8],0.85,{focus:[0.5,0.5],focusR:0.6,sky:DAY});}],
 [81.6,90.6,t=>{livingroom(0,0);character(C(MATTEO,{x:0.2,z:-1.6,ry:t<86.8?Math.PI:-0.7,pose:t=>idle(t),face:t=>({e:'neutral',m:talkM(t,[[87.8,90.1]],'flat')})}),t);
   return t<86.8?S(t,81.6,86.8,[1.2,1.6,2.8],[0.1,1.2,-2.0],0.85,{focus:[0.5,0.47],night:0.5,sky:NS}):S(t,86.8,90.6,[-1.5,1.4,0.4],[0.2,1.2,-1.6],0.8,{focus:[0.5,0.42],night:0.45,sky:NS});}],
 [90.6,TOTAL,t=>{livingroom(0,0);character(C(MATTEO,{x:0.2,z:-2.1,ry:Math.PI,pose:t=>t<91.6?{ra:-2.0+Math.abs(Math.sin(t*14))*0.4,rz:0.1}:idle(t),face:()=>({e:'shock',m:'o'})}),t);if(t>93.3)glow(0,1.2,-2.75,1.0+Math.sin(t*6)*0.2,'200,190,255');
   const r=S(t,90.6,TOTAL,[0.9,1.7,1.8],[0,1.4,-2.8],0.85,{focus:[0.5,0.47],night:0.55,sky:NS,fade:t>95.2?0.45:0});if(t>95.4)r.label=t<96.3?'SEGUI':t<97.3?'C':t<98.3?'C  E':'C  E  L';return r;}],
];
