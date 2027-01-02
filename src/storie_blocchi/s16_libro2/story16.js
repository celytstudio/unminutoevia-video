// ===== Story 16: Il libro blu - Parte 2 (stile v4 cinematico, personaggi tondi) =====
const SEG=[[0.0, 1.7, "Mi sono girato piano piano."], [2.2, 3.8, "Dietro di me c'era la signora Emma."], [4.2, 5.4, "Ma non sorrideva più."], [5.8, 6.5, "E il gatto nero,"], [6.5, 7.0, "ai suoi piedi,"], [7.0, 8.7, "mi fissava con gli occhi gialli."], [9.2, 9.9, "«Non avere paura,"], [9.9, 11.1, "Nico», ha detto."], [11.6, 12.5, "«Io non scrivo i libri."], [13.0, 14.0, "Li custodisco»."], [14.5, 15.4, "Poi mi ha spiegato tutto."], [15.9, 18.0, "Ogni bambino della città ha un libro blu."], [18.7, 20.2, "Il libro scrive quello che fai,"], [20.3, 21.4, "giorno dopo giorno."], [21.5, 23.8, "Ma a volte, a qualcuno,"], [24.1, 26.2, "il libro comincia a scrivere il futuro."], [26.7, 27.5, "E quando succede,"], [27.5, 29.4, "vuol dire che quel bambino ha un compito."], [30.0, 31.3, "«Il tuo libro ti ha portato qui»,"], [31.3, 33.8, "ha detto, «perché uno dei libri è sparito»."], [34.2, 35.5, "Mi ha indicato uno scaffale."], [36.0, 37.7, "Tra tutti i libri blu,"], [38.2, 39.0, "c'era un buco."], [39.4, 40.3, "Un posto vuoto."], [40.8, 42.0, "Sull'etichetta c'era scritto:"], [42.4, 43.1, "Marta."], [43.2, 44.8, "Marta è la mia compagna di banco."], [45.0, 46.6, "Da tre giorni non viene a scuola."], [47.1, 48.5, "Tutti dicono che ha l'influenza."], [48.9, 50.9, "Ma la signora Emma ha scosso la testa."], [51.4, 52.5, "«Senza il suo libro,"], [52.5, 54.6, "Marta sta dimenticando le sue giornate."], [54.9, 55.8, "Prima i giorni,"], [55.8, 56.6, "poi le persone."], [57.3, 58.7, "Se non lo troviamo entro domenica,"], [58.7, 59.8, "dimenticherà tutto»."], [60.2, 61.9, "Ho stretto il mio libro blu contro il petto."], [62.0, 64.6, "Ed è stato allora che si è aperto da solo."], [65.2, 67.9, "La penna d'oro è volata via dal leggio,"], [68.2, 69.4, "si è posata sulla pagina,"], [69.7, 71.1, "e ha scritto tre parole:"], [71.6, 73.5, "«Cerca sotto l'orologio»."], [74.0, 74.7, "Il gatto nero ha miagolato,"], [75.3, 76.8, "ed è corso verso la porta."], [77.2, 78.2, "E io, senza pensarci,"], [78.2, 78.7, "l'ho seguito."], [79.51, 80.3, "Segui."], [81.24, 81.6, "C."], [83.0, 83.3, "E."], [84.49, 84.9, "L."], [86.09, 87.6, "Per la parte 3."]];
const TOTAL=88.5,END_T=1e9,TITLE=['IL LIBRO BLU','PARTE 2',4.2];
const WORDS=[];
const KEY=new Set(['Emma','più','nero','gialli','paura,','libri','custodisco»','tutto','blu','fai,','giorno','futuro','compito','qui»,','sparito»','scaffale','buco','vuoto','Marta','banco','scuola','l\'influenza','testa','libro,','giornate','persone','domenica,','tutto»','petto','solo','d\'oro','pagina','parole','l\'orologio»','miagolato,','porta','seguito','C','E','L','3']);
const DOORX=0.0;
const NIGHT={sky:['#060a1a','#1d2b4a'],night:0.22,sunC:[0.55,0.68,1.0],sunI:0.8,amb:0.95,sun:[-0.45,0.7,0.55]};
const FROZ=Object.assign({},NIGHT,{desat:0.5,sky:['#0a0f1c','#2a3346']});
const INSIDE={sky:['#050508','#0e0c12'],night:0.22,sunC:[1,0.72,0.45],sunI:0.0,amb:0.95};
const MORN={sky:['#86a9cc','#f2d7ae'],sunC:[1,0.84,0.62],sunI:1.45,amb:0.85,sun:[-0.75,0.5,0.45]};
const E=(o,x)=>Object.assign({},o,x);
function lbl(r,txt){r.label=txt;return r;}

const LEO={hair:'#4a2c1a',hairStyle:'mop',shirt:'#2d3f5a',sleeve:'#2d3f5a',pants:'#3a3430',shoes:'#2a2420',eye:'#5a3a1f',faceBase:{freck:true},sc:0.62,
 extra:(R,Hc,t)=>{box(M4.mul(R,M4.T(0,1.72,0)),0.98,0.18,0.56,'#a83a2e');box(M4.mul(R,M4.T(0.25,1.45,0.25)),0.2,0.5,0.06,'#a83a2e');box(M4.mul(Hc,M4.T(0,0.38,0)),0.72,0.2,0.68,'#a83a2e');box(M4.mul(Hc,M4.T(0,0.52,0)),0.2,0.14,0.2,'#e8e0d0');}};
const VEC={hair:'#e8e8e8',hairStyle:'bald',shirt:'#5a4636',sleeve:'#5a4636',pants:'#3a3030',shoes:'#221a16',eye:'#6b7e9f',faceBase:{stache:'#eeeeee'},
 extra:(R,Hc,t)=>{box(M4.mul(R,M4.T(0,1.72,0)),0.96,0.16,0.54,'#7a6a4a');box(M4.mul(Hc,M4.T(0,0.36,0)),0.92,0.06,0.9,'#2a2420');box(M4.mul(Hc,M4.T(0,0.55,0)),0.62,0.34,0.62,'#2a2420');box(M4.mul(Hc,M4.T(0,0.42,0)),0.64,0.08,0.64,'#6a2a22');}};
const NONNA2=Object.assign({},NONNA,{shirt:'#8a5a6a',pants:'#5a4048'});
const COATS=['#4a3a32','#2f4052','#6a2f2a','#3e4a3a','#5a5048','#2a2a30','#7a5a3a','#44384e'];
const HAIRS=['#2a1a12','#5a3a22','#1a1a1a','#8a6a3a','#d9d9d9','#6a3a1a'];
const ST=['mop','bob','spiky','bun','mop','bald'];

function clockFace(h,m){const key='cf_'+h+'_'+m;return canvasTex(key,512,512,(c,w,hh)=>{c.fillStyle='#3a2e22';c.fillRect(0,0,512,512);const g=c.createRadialGradient(256,256,40,256,256,250);g.addColorStop(0,'#f4ead0');g.addColorStop(1,'#cdbb90');c.fillStyle='#3a2e22';c.beginPath();c.arc(256,256,254,0,7);c.fill();c.fillStyle=g;c.beginPath();c.arc(256,256,228,0,7);c.fill();
 c.strokeStyle='#5a4a32';c.lineWidth=4;c.beginPath();c.arc(256,256,200,0,7);c.stroke();const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];c.fillStyle='#2a2218';c.font='bold 38px serif';c.textAlign='center';c.textBaseline='middle';
 R.forEach((s,i)=>{const a=i/12*6.283;c.save();c.translate(256+Math.sin(a)*172,256-Math.cos(a)*172);c.rotate(a);c.fillText(s,0,0);c.restore();});
 for(let i=0;i<60;i++){const a=i/60*6.283;c.fillRect(256+Math.sin(a)*208-2,256-Math.cos(a)*208-2,4,4);}
 c.fillStyle='rgba(90,70,40,0.25)';for(let i=0;i<14;i++){c.beginPath();c.arc(80+((i*137)%360),80+((i*211)%360),10+i%5*8,0,7);c.fill();}
 const hand=(a,L,wd)=>{c.save();c.translate(256,256);c.rotate(a);c.fillStyle='#15110c';c.beginPath();c.moveTo(-wd,20);c.lineTo(wd,20);c.lineTo(wd*0.6,-L*0.75);c.lineTo(wd*1.8,-L*0.82);c.lineTo(0,-L);c.lineTo(-wd*1.8,-L*0.82);c.lineTo(-wd*0.6,-L*0.75);c.closePath();c.fill();c.restore();};
 hand((h%12+m/60)/12*6.283,120,9);hand(m/60*6.283,175,6);c.fillStyle='#15110c';c.beginPath();c.arc(256,256,14,0,7);c.fill();});}
function clockBack(){return canvasTex('cback',512,512,(c,w,h)=>{c.translate(512,0);c.scale(-1,1);const g=c.createRadialGradient(256,256,20,256,256,240);g.addColorStop(0,'#fff2c8');g.addColorStop(1,'#d8a850');c.fillStyle='#1a140e';c.fillRect(0,0,512,512);c.fillStyle=g;c.beginPath();c.arc(256,256,230,0,7);c.fill();
 c.fillStyle='rgba(40,25,10,0.8)';c.font='bold 40px serif';c.textAlign='center';c.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((s,i)=>{const a=i/12*6.283;c.fillText(s,256+Math.sin(a)*172,256-Math.cos(a)*172);});
 c.strokeStyle='#1a140e';c.lineWidth=14;for(let i=0;i<4;i++){c.beginPath();c.moveTo(256,256);c.lineTo(256+Math.cos(i*1.571)*240,256+Math.sin(i*1.571)*240);c.stroke();}});}
function keyTex(){return canvasTex('keytex',512,256,(c,w,h)=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,w,h);for(let i=0;i<260;i++){c.fillStyle=`rgba(${120+Math.random()*60|0},${60+Math.random()*30|0},20,${Math.random()*0.5})`;c.beginPath();c.arc(Math.random()*w,Math.random()*h,2+Math.random()*10,0,7);c.fill();}
 c.font='bold 150px serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(20,12,6,0.85)';c.fillText('LEO',w/2+4,h/2+6);c.fillStyle='#d8b878';c.fillText('LEO',w/2,h/2);});}
function portraitTex(){return canvasTex('portrait',256,320,(c,w,h)=>{c.fillStyle='#e8dcc0';c.fillRect(0,0,w,h);c.fillStyle='#b8a07a';c.fillRect(16,16,w-32,250);const fig=(x,y,s)=>{c.fillStyle='#5a4636';c.fillRect(x-40*s,y+40*s,80*s,110*s);c.fillStyle='#d8c0a0';c.fillRect(x-38*s,y-38*s,76*s,76*s);c.fillStyle='#2a2018';c.fillRect(x-50*s,y-44*s,100*s,10*s);c.fillRect(x-32*s,y-80*s,64*s,40*s);
 c.fillStyle='#f0f0f0';c.fillRect(x-24*s,y+12*s,48*s,12*s);c.fillStyle='#1a1410';c.fillRect(x-20*s,y-14*s,10*s,12*s);c.fillRect(x+10*s,y-14*s,10*s,12*s);};fig(128,120,1.1);
 c.fillStyle='rgba(80,50,20,0.25)';c.fillRect(16,16,w-32,250);c.fillStyle='#3a2a1a';c.font='bold 30px "Comic Relief"';c.textAlign='center';c.fillText('Capodanno 1926',w/2,300);});}

function palazzo(x,z,ry,w,h,col,seed){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));B(0,h/2,0,w,h,6,col,{P,pat:3});B(0,h+0.15,0.2,w+0.4,0.3,6.4,'#e8e4dc',{P});B(0,h-0.6,3.05,w,0.25,0.15,'#d8cfc0',{P});
 let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};
 B(0,1.5,3.02,w,3,0.06,'#3a3430',{P});for(let ax=-w/2+1.2;ax<w/2-0.5;ax+=2.2)B(ax,1.4,3.08,1.5,2.5,0.06,r()<0.5?'#ffc977':'#1a1a20',{P,em:r()<0.5?0.75:0});
 for(let fl=0;fl<Math.floor((h-3.5)/2.2);fl++)for(let wx=-w/2+1.1;wx<w/2-0.6;wx+=1.6){const lit=r()<0.45;const y=4.2+fl*2.2;B(wx,y,3.02,0.9,1.3,0.06,lit?'#ffc26a':'#1c2130',{P,em:lit?0.7:0});B(wx-0.62,y,3.06,0.3,1.35,0.06,'#3e5a42',{P});B(wx+0.62,y,3.06,0.3,1.35,0.06,'#3e5a42',{P});B(wx,y-0.75,3.1,1.1,0.1,0.2,'#d8cfc0',{P});
   if(lit&&typeof GLOW!=='undefined')glow(...M4apply(P,[wx,y,3.3]),0.9,'255,180,100');}}
function M4apply(M,p){return [M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12],M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13],M[2]*p[0]+M[6]*p[1]+M[10]*p[2]+M[14]];}
function lampione(x,z){B(x,2.3,z,0.16,4.6,0.16,'#1a1a1c');B(x,0.2,z,0.4,0.4,0.4,'#1a1a1c');B(x,4.75,z,0.5,0.6,0.5,'#ffd89a',{em:0.9});B(x,5.12,z,0.62,0.12,0.62,'#1a1a1c');glow(x,4.75,z,2.6,'255,190,110');}
function xtree(x,z){B(x,0.4,z,0.5,0.8,0.5,'#4a3020');[[2.6,1.2],[2.1,2.2],[1.6,3.1],[1.1,3.9],[0.6,4.6]].forEach(([s,y])=>B(x,y,z,s,1.0,s,'#23402a'));
 const cols=['#ff5a4a','#ffd24a','#5ab0ff','#ff9a3a'];for(let i=0;i<22;i++){const y=1.0+i*0.17,a=i*2.4,r=1.3-i*0.055;B(x+Math.cos(a)*r,y,z+Math.sin(a)*r,0.14,0.14,0.14,cols[i%4],{em:1,ns:true});}B(x,5.3,z,0.4,0.4,0.1,'#ffe07a',{em:1});glow(x,5.3,z,2.2,'255,220,120');glow(x,2.5,z,3,'255,170,90');}
function bench(x,z,ry=0){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));B(0,0.5,0,2.4,0.1,0.7,'#5a3a22',{P});B(0,0.95,-0.32,2.4,0.5,0.08,'#5a3a22',{P});for(const bx of [-1.05,1.05]){B(bx,0.25,0,0.1,0.5,0.6,'#1a1a1c',{P});B(bx,0.75,-0.32,0.1,0.6,0.1,'#1a1a1c',{P});}B(0,0.56,0.02,2.4,0.03,0.66,'#e8ecf0',{P});}
function tower(h,m,glowF=0.45){const z=-14;B(0,9,z,5,18,5,'#8a7a66',{pat:6});B(0,0.4,z,5.6,0.8,5.6,'#6e6254');B(0,18.2,z,5.6,0.5,5.6,'#6e6254');
 B(0,1.5,z+2.52,1.7,3.0,0.08,'#3a2818');B(0,3.15,z+2.52,2.1,0.35,0.1,'#6e6254');
 B(0,12.6,z+2.53,3.6,3.6,0.1,'#3a2e22');B(0,12.6,z+2.6,3.3,3.3,0.06,'#fff',{tex:clockFace(h,m),em:glowF});glow(0,12.6,z+2.8,2.6,'255,215,150');
 for(const y of [6.5,10.2,15.2])B(0,y,z+2.53,5.2,0.25,0.15,'#6e6254');
 for(const sx of [-1,1])B(sx*1.2,16.6,z+2.52,0.9,2.0,0.1,'#15120e');
 [[4.6,0.6,18.7],[3.8,0.8,19.4],[2.8,1.0,20.3],[1.7,1.2,21.4],[0.7,1.4,22.7]].forEach(([s,hh,y])=>B(0,y,z,s,hh,s,'#4a3c34'));B(0,23.8,z,0.12,1.2,0.12,'#2a2a2a');
 B(0,18.5,z+0.4,5.0,0.12,4.2,'#e8ecf0');}
function piazza(){B(0,-0.05,0,140,0.1,140,'#8a847a',{pat:5});
 palazzo(-16,-4,Math.PI/2,26,13,'#b8866a',3);palazzo(16,-4,-Math.PI/2,26,13,'#c9ad84',7);palazzo(-10,-21,0,14,14,'#a86a52',11);palazzo(10,-21,0,14,12,'#d2c3a4',13);palazzo(0,-24,0,8,16,'#9a8a78',17);
 lampione(-4,-7);lampione(4,-7);lampione(-6,1);lampione(6,1);xtree(-7.5,-9);bench(5.5,-2.2,-0.35);}
function snowF(t,up,cx=0,cz=-2,n=90,spread=14){let s=5;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};for(let i=0;i<n;i++){const x=cx+(r()-0.5)*spread,z=cz+(r()-0.5)*spread*0.7,sp=0.5+r()*0.5;let y=((r()*10-t*sp)%10+10)%10;B(x+Math.sin(t*0.7+i)*0.25,y,z,0.07,0.07,0.07,'#ffffff',{em:0.9,ns:true});}}
function fw(t,frozen,t0=0){const cols=['255,90,70','90,190,255','255,215,90','200,120,255','120,255,160'];const bursts=[[-9,19,-34,0],[0,25,-38,1],[8,20,-34,2],[-3,15,-30,3],[5,28,-40,4]];
 bursts.forEach(([x,y,z,k],j)=>{let ph;if(frozen)ph=0.55+0.1*j%0.3;else{const tk=t-t0-j*0.45;if(tk<0)return;ph=(tk%2.2);if(ph>1.5)return;ph/=1.5;}
  const r=(0.6+3.4*Math.sqrt(ph))*1.2;const c=cols[k];const hx='#'+c.split(',').map(v=>(+v).toString(16).padStart(2,'0')).join('');
  for(let i=0;i<22;i++){const a=i/22*6.283,b=(i%3-1)*0.5;B(x+Math.cos(a)*r*Math.cos(b),y+Math.sin(a)*r*Math.cos(b)-ph*ph*1.2,z+Math.sin(b)*r,0.32,0.32,0.32,hx,{em:1,ns:true});
   if(frozen)for(let q=1;q<4;q++)B(x+Math.cos(a)*r*(1-q*0.12)*Math.cos(b),y+Math.sin(a)*r*(1-q*0.12)*Math.cos(b),z,0.16,0.16,0.16,hx,{em:0.8,ns:true});}
  glow(x,y,z,9*(frozen?1:(1-ph*0.7)),c);});}
function crowd(t,frozen,fT=18.1,skip=-1){let s=21;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};const out=[];
 for(let i=0;i<18;i++){const x=(r()-0.5)*13,z=-9+r()*9.5;const coat=COATS[i%8],hr=HAIRS[(i*5)%6],st=ST[(i*7)%6];const sc=0.62+r()*0.5;const ph=r()*6;const up=r()<0.75;
  if(Math.hypot(x-5.5,z+2.2)<2||Math.hypot(x+7.5,z+9)<2||i===skip)continue;
  const tt=frozen?fT:t;const arms=up?{la:-2.7+Math.sin(tt*5+ph)*0.15,ra:-2.6+Math.cos(tt*5+ph)*0.15,lz:0.35,rz:0.35,bob:Math.abs(Math.sin(tt*5+ph))*0.05}:Object.assign(idle(tt,ph),{});
  character({hair:hr,hairStyle:st,shirt:coat,sleeve:coat,pants:'#2a2a30',shoes:'#1a1a1a',eye:'#5a3a1f',sc,x,z,ry:Math.PI+(r()-0.5)*0.6,pose:()=>arms,face:()=>({e:'happy',m:up?'grin':'smile'})},tt);out.push([x,z]);}
 return out;}
function gear(x,y,z,R,ang,col='#9a7a3a',ry=0){const P=M4.mul(M4.T(x,y,z),M4.mul(M4.Ry(ry),M4.Rz(ang)));const n=Math.max(8,Math.round(R*9));
 box(P,R*1.5,R*1.5,0.22,col);box(M4.mul(P,M4.Rz(Math.PI/4)),R*1.5,R*1.5,0.22,col);box(P,R*0.45,R*0.45,0.4,'#4a3a22');
 for(let i=0;i<n;i++){const a=i/n*6.283;box(M4.mul(P,M4.mul(M4.Rz(a),M4.T(0,R,0))),R*0.22,R*0.3,0.22,col);}
 box(M4.mul(P,M4.T(0,0,0.02)),R*1.0,R*1.0,0.24,'#6a5228');}
function towerIn(t,spin=0.2,cut=false){B(0,-0.05,0,20,0.1,20,'#2e2a26');for(const [x,z,ry] of (cut?[[0,-3,0],[-3,0,Math.PI/2],[3,0,Math.PI/2]]:[[0,-3,0],[-3,0,Math.PI/2],[3,0,Math.PI/2],[0,3.2,0]]))B(x,14,z,ry?0.4:6.4,28,ry?6.4:0.4,'#4a4038',{pat:6});
 B(0,14,0,0.8,28,0.8,'#5a5048');for(let i=0;i<120;i++){const a=i*0.42,y=i*0.22;B(Math.cos(a)*1.55,y+0.1,Math.sin(a)*1.55,1.6,0.16,0.7,'#6a5a4a',{ry:-a});}
 gear(-2.2,5.5,-2.5,1.6,t*spin,'#8a6a32');gear(-0.2,6.9,-2.55,0.9,-t*spin*1.8+0.2);gear(1.9,5.2,-2.5,1.3,t*spin*1.2,'#7a6232');gear(-2.0,11,-2.5,2.0,-t*spin*0.8);gear(1.6,13,-2.5,1.2,t*spin*1.4);
 for(const [x,y,z] of [[-2.6,2.4,1.5],[2.6,8,-1.2],[-2.6,13,1.0]]){B(x,y,z,0.3,0.45,0.3,'#ffc870',{em:1,ns:true});glow(x,y,z,2.4,'255,170,80');}}
function bell(t,hit){const sw=hit?Math.sin((t)*7)*0.35:0;const P=M4.mul(M4.T(0,6,0),M4.Rx(sw));box(M4.mul(P,M4.T(0,-0.3,0)),1.2,0.6,1.2,'#8a6a2a');box(M4.mul(P,M4.T(0,-1.0,0)),1.7,0.9,1.7,'#9a7a32');box(M4.mul(P,M4.T(0,-1.7,0)),2.3,0.6,2.3,'#a8842e');box(M4.mul(P,M4.T(0,-2.1,0)),0.3,0.5,0.3,'#3a2a12');
 B(0,6.2,0,4,0.3,0.3,'#3a2a1a');B(-2,3,0,0.4,6.4,0.4,'#3a2a1a');B(2,3,0,0.4,6.4,0.4,'#3a2a1a');B(0,-0.05,0,20,0.1,20,'#2a2622');B(0,3,-3,12,8,0.3,'#3a322c',{pat:6});B(0,2,-2.8,2.2,3.5,0.1,'#0c1020',{em:0.3});}
function keyObj(P,ang){const K=M4.mul(P,M4.Rz(ang));box(M4.mul(K,M4.T(0,0,0.35)),0.09,0.09,0.75,'#7a5a3a');box(M4.mul(K,M4.T(0.08,-0.04,0.68)),0.1,0.14,0.1,'#6a4a2a');
 box(M4.mul(K,M4.T(0,0.0,-0.06)),0.5,0.5,0.08,'#6a4a2e');box(M4.mul(K,M4.T(0,0.0,-0.1)),0.32,0.32,0.08,'#2a1a10');}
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
function letterTex(key,lines,shaky,torn){return canvasTex(key,512,384,(c,w,h)=>{c.fillStyle='#f6efdc';c.fillRect(0,0,w,h);if(torn){c.fillStyle='#000';for(let x=0;x<w;x+=18){c.beginPath();c.moveTo(x,0);c.lineTo(x+9,8+Math.random()*16);c.lineTo(x+18,0);c.fill();c.beginPath();c.moveTo(x,h);c.lineTo(x+9,h-8-Math.random()*16);c.lineTo(x+18,h);c.fill();}
  c.fillStyle='rgba(90,110,140,0.25)';for(let i=0;i<6;i++){c.beginPath();c.arc(Math.random()*w,Math.random()*h,20+Math.random()*50,0,7);c.fill();}}
 c.strokeStyle='rgba(120,150,200,0.35)';c.lineWidth=2;for(let y=70;y<h;y+=48){c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke();}
 c.fillStyle='#1a2a5a';c.font='bold 40px "Comic Relief", cursive';lines.forEach((l,i)=>{if(shaky){let x=40;for(const ch of l){c.save();c.translate(x,110+i*56+(Math.random()-0.5)*8);c.rotate((Math.random()-0.5)*0.25);c.fillText(ch,0,0);c.restore();x+=c.measureText(ch).width+1;}}else c.fillText(l,40,110+i*56);});});}
function letter(x,y,z,tex,o={}){B(x,y,z,1.2,0.9,0.02,'#f6efdc',{tex,em:0.15,ns:true,ry:o.ry||0,rx:o.rx||0,rz:o.rz||0});}

const S=(t,a,b,p,l,fov=0.85,extra={})=>Object.assign(cam(t,a,b,p,[p[0]+0.05,p[1],p[2]-0.08],l,l,fov),extra);
const DAY={sky:['#5f93cc','#e9d6b4'],sunC:[1,0.9,0.74],sunI:1.5,amb:0.9,sun:[-0.55,0.72,0.42]};
const GSUN={sky:['#5f93cc','#e9d6b4'],sunC:[1,0.9,0.74],sunI:1.5,amb:0.9,sun:[-0.3,0.5,0.6]};
const ROOM={sky:['#0a0806','#1a140e'],night:0.12,sunC:[1,0.86,0.6],sunI:1.2,amb:0.75,sun:[-0.5,0.8,0.3]};
const KIT={sky:['#86a9cc','#f2d7ae'],sunC:[1,0.84,0.62],sunI:1.5,amb:0.8,sun:[-0.45,0.65,0.6]};
const TEO={hair:'#2a1a12',hairStyle:'spiky',shirt:'#c8632f',sleeve:'#c8632f',pants:'#3a4a62',shoes:'#2a2420',eye:'#4a3020',faceBase:{freck:true},sc:0.62};
const braids=(R,Hc,t)=>{for(const sx of [-1,1]){box(M4.mul(Hc,M4.T(sx*0.36,-0.15,-0.05)),0.16,0.5,0.16,'#3a2216');box(M4.mul(Hc,M4.T(sx*0.36,-0.45,-0.05)),0.2,0.12,0.2,'#c84a4a');}};
const GIRLG={hair:'#3a2216',hairStyle:'bob',shirt:'#6a7fa8',sleeve:'#6a7fa8',pants:'#6a7fa8',shoes:'#2a2a2a',eye:'#4a3020',sc:0.58,extra:braids};
const LUCIA={hair:'#3a2216',hairStyle:'bob',shirt:'#8a5a4a',sleeve:'#8a5a4a',pants:'#4a3a40',shoes:'#2a2020',eye:'#4a3020',sc:1.0};
const TEOc=(x,z,ry,t,o={})=>character(C(TEO,Object.assign({x,z,ry,pose:t=>idle(t),face:()=>({e:'neutral',m:'flat'})},o)),t);
function ghost(x,z,ry,t,pose){SO=1;character(C(GIRLG,{x,z,ry,pose:pose||(t=>idle(t)),face:()=>({e:'neutral',m:'flat'})}),t);SO=0;}
function fontana(x,z,t){for(const [dx,dz,w,d] of [[0,1.6,3.4,0.2],[0,-1.6,3.4,0.2],[1.6,0,0.2,3.4],[-1.6,0,0.2,3.4]])B(x+dx,0.35,z+dz,w,0.7,d,'#b9ae9c');B(x,0.3,z,3.0,0.6,3.0,'#3a5a6a');for(const [dx,dz,w,d] of [[0,1.6,3.6,0.4],[0,-1.6,3.6,0.4],[1.6,0,0.4,3.6],[-1.6,0,0.4,3.6]])B(x+dx,0.74,z+dz,w,0.08,d,'#cfc4b0');B(x,0.6,z,3.0,0.02,3.0,'#5a9ab8',{em:0.25});
 for(let i=0;i<12;i++){const a=i*2.1,r=0.3+(i%4)*0.3;B(x+Math.cos(a)*r,0.66,z+Math.sin(a)*r,0.12,0.03,0.12,'#d8b04a',{em:0.3});}
 B(x,1.1,z,0.5,1.0,0.5,'#b9ae9c');B(x,1.65,z,1.2,0.15,1.2,'#cfc4b0');B(x,2.0,z,0.25,0.6,0.25,'#b9ae9c');
 for(let i=0;i<8;i++){const a=i/8*6.283,ph=(t*1.5+i*0.13)%1;B(x+Math.cos(a)*(0.2+ph*0.5),2.3-ph*ph*1.6,z+Math.sin(a)*(0.2+ph*0.5),0.06,0.12,0.06,'#cfe8f5',{em:0.6,ns:true});}}
function keyS(P){box(M4.mul(P,M4.T(0,0,0)),0.05,0.02,0.3,'#d8dde2');box(M4.mul(P,M4.T(0,0,-0.2)),0.14,0.02,0.14,'#d8dde2');box(M4.mul(P,M4.T(0.04,0,0.12)),0.06,0.02,0.05,'#d8dde2');}
function tagTex(){return canvasTex('tagteo',256,160,(c,w,h)=>{c.fillStyle='#efe4c8';c.fillRect(0,0,w,h);c.fillStyle='#c8b890';c.beginPath();c.arc(30,80,12,0,7);c.fill();c.fillStyle='#2a3a6a';c.font='bold 64px "Comic Relief"';c.textAlign='center';c.textBaseline='middle';c.fillText('per Teo',w/2+14,h/2);});}
function twinsTex(){return canvasTex('twins',320,300,(c,w,h)=>{c.fillStyle='#e6d8b8';c.fillRect(0,0,w,h);c.fillStyle='#b8a07a';c.fillRect(14,14,w-28,220);
 const g=(x)=>{c.fillStyle='#5a4a6a';c.fillRect(x-34,140,68,94);c.fillStyle='#dcc4a4';c.fillRect(x-32,72,64,64);c.fillStyle='#3a2216';c.fillRect(x-36,62,72,18);c.fillRect(x-44,72,12,70);c.fillRect(x+32,72,12,70);c.fillStyle='#c84a4a';c.fillRect(x-46,138,16,8);c.fillRect(x+30,138,16,8);
  c.fillStyle='#1a1410';c.fillRect(x-16,96,8,10);c.fillRect(x+8,96,8,10);c.fillRect(x-10,118,20,4);};g(110);g(210);
 c.fillStyle='rgba(90,60,20,0.28)';c.fillRect(14,14,w-28,220);c.fillStyle='#3a2a1a';c.font='bold 30px "Comic Relief"';c.textAlign='center';c.fillText('Sara e Lucia, 1986',w/2,272);});}
function carillon(x,y,z,lid,wind){B(x,y+0.18,z,0.9,0.36,0.6,'#6a3a22');B(x,y+0.37,z,0.92,0.04,0.62,'#c8a050');
 if(lid<1.5){const L=M4.mul(M4.T(x,y+0.38,z-0.3),M4.Rx(-lid));box(M4.mul(L,M4.T(0,0.02,0.3)),0.9,0.04,0.6,'#6a3a22');}else{B(x,y+0.68,z-0.33,0.9,0.6,0.04,'#6a3a22');B(x,y+0.68,z-0.305,0.72,0.54,0.01,'#fff',{tex:twinsTex()});}
 B(x+0.3,y+0.42,z+0.15,0.05,0.1,0.05,'#e8d8b0');B(x+0.3,y+0.5,z+0.15,0.09,0.07,0.09,'#e85a7a');const W=M4.mul(M4.T(x+0.5,y+0.18,z),M4.Rx(wind));box(W,0.06,0.2,0.04,'#c8a050');}
function roomIn(t){B(0,-0.05,0,14,0.1,14,'#5a4634');for(let i=-6;i<7;i++)B(i*0.5,0.002,0,0.02,0.01,14,'#3e2f22',{ns:true});B(0,3,-3,10,6,0.3,'#6a5a48');B(-3.5,3,0,0.3,6,10,'#6a5a48');B(3.5,3,0,0.3,6,10,'#6a5a48');
 B(0,0.8,0,1.6,0.08,1.0,'#5a3a22');for(const [a,b] of [[-0.7,-0.4],[0.7,-0.4],[-0.7,0.4],[0.7,0.4]])B(a,0.4,b,0.08,0.8,0.08,'#4a2e1a');
 B(-2.2,0.7,-2,1.4,1.4,1.0,'#e8e4da');B(2.3,1.0,-2.2,1.2,2.0,0.8,'#e0dcd2');B(-2.6,1.8,-2.85,1.0,1.4,0.06,'#d8c8a0',{em:0.6});
 let s=3;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};for(let i=0;i<40;i++){const x=-2.4+r()*3.2+Math.sin(t*0.3+i)*0.1,y=0.5+((r()*2.5+t*0.05)%2.5),z=-2.5+r()*2.8;B(x,y,z,0.03,0.03,0.03,'#fff2c8',{em:1,ns:true});}glow(-1,1.4,-1,2.8,'255,220,160');}
function notes(x,y,z,t){for(let i=0;i<5;i++){const ph=(t*0.5+i*0.2)%1;B(x+Math.sin(ph*6+i)*0.3,y+ph*1.2,z,0.08,0.12,0.02,'#ffe8a0',{em:1,ns:true});}}
function muroGiallo(){B(12.9,1.6,-1,0.1,3.2,14,'#d9c49a');}
const fl=(t,t0,d=0.25)=>t>=t0&&t<t0+d?0.9*(1-(t-t0)/d):0;
const LIB={sky:['#1a140e','#2a2016'],night:0.15,sunC:[1,0.82,0.58],sunI:1.1,amb:0.8,sun:[-0.5,0.8,0.35]};
const NITE={sky:['#05080f','#10182a'],night:0.3,sunC:[0.55,0.68,1.0],sunI:0.5,amb:0.7,sun:[-0.4,0.7,0.5]};
const MORNB={sky:['#86a9cc','#f2d7ae'],sunC:[1,0.86,0.66],sunI:1.4,amb:0.85,sun:[-0.6,0.6,0.5]};
const NICO={hair:'#6a3a1a',hairStyle:'mop',shirt:'#3a6a4a',sleeve:'#3a6a4a',pants:'#2f3a50',shoes:'#2a2420',eye:'#4a3020',faceBase:{freck:true},sc:0.62};
const EMMA={hair:'#cfcfcf',hairStyle:'bun',shirt:'#5a3a5a',sleeve:'#5a3a5a',pants:'#3a2a3a',shoes:'#1a1414',eye:'#3a5a3a',sc:1.0};
const NICOc=(x,z,ry,t,o={})=>character(C(NICO,Object.assign({x,z,ry,pose:t=>idle(t),face:()=>({e:'neutral',m:'flat'})},o)),t);
const EMMAc=(x,z,ry,t,o={})=>character(C(EMMA,Object.assign({x,z,ry,pose:t=>idle(t),face:()=>({e:'smug',m:'smirk'})},o)),t);
function cat(x,y,z,ry,t,eyeGlow=0.6){const P=M4.mul(M4.T(x,y,z),M4.Ry(ry));const k='#18181c';box(M4.mul(P,M4.T(0,0.18,0)),0.26,0.26,0.5,k,{rd:1});box(M4.mul(P,M4.T(0,0.38,0.26)),0.26,0.24,0.24,k,{rd:1});
 for(const sx of [-1,1]){box(M4.mul(P,M4.T(sx*0.08,0.53,0.26)),0.07,0.09,0.05,k);box(M4.mul(P,M4.T(sx*0.06,0.4,0.385)),0.05,0.04,0.02,'#f2d23a',{em:eyeGlow});box(M4.mul(P,M4.T(sx*0.08,0.04,0.18)),0.07,0.1,0.07,k);box(M4.mul(P,M4.T(sx*0.08,0.04,-0.18)),0.07,0.1,0.07,k);}
 box(M4.mul(P,M4.mul(M4.T(0,0.3,-0.3),M4.Rx(-0.8+Math.sin(t*2)*0.2))),0.05,0.05,0.4,k);if(eyeGlow>0.8)glow(...M4apply(P,[0,0.4,0.4]),0.5,'255,220,80');}
function shelf(x,z,ry,w,h,blue=false,seed=1){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));B(0,h/2,-0.02,w,h,0.36,'#4a3222',{P});let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};const cols=['#7a2e2a','#2e4a6a','#5a6a3a','#8a6a3a','#4a3a5a','#2a2a2a','#a8843a'];
 for(let row=0;row<Math.floor(h/0.5);row++){const y=0.08+row*0.5;B(0,y,0.02,w,0.04,0.36,'#5a3c28',{P});let bx=-w/2+0.05;while(bx<w/2-0.08){const bw=0.06+r()*0.06,bh=0.3+r()*0.1;B(bx+bw/2,y+0.02+bh/2,0.04,bw,bh,0.26,blue?(r()<0.5?'#2a4a8a':'#22407a'):cols[(r()*7)|0],{P});bx+=bw+0.005;}}}
function labelTex(txt,bg='#e8dcc0',fg='#2a1a10',w=256,h=96){return canvasTex('lbl_'+txt+bg,w,h,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.font='bold 58px "Comic Relief"';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+2);});}
function pageTex(key,lines,n=99){return canvasTex('pg_'+key+'_'+n,512,680,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,100,70,0.15)';for(let y=80;y<h;y+=52){c.beginPath();c.moveTo(30,y);c.lineTo(w-30,y);c.stroke();}
 c.fillStyle='#1e2a5a';c.font='40px "Comic Relief"';c.textBaseline='bottom';let y=74;let cnt=0;for(const L of lines){let s=L;if(cnt+s.length>n)s=s.slice(0,Math.max(0,n-cnt));cnt+=L.length;c.fillText(s,36,y);y+=52;}});}
function book(x,y,z,ry,open,tl,tr){const P=M4.mul(M4.T(x,y,z),M4.Ry(ry));if(!open){box(M4.mul(P,M4.T(0,0.04,0)),0.5,0.08,0.7,'#22407a');box(M4.mul(P,M4.T(0,0.082,0)),0.3,0.005,0.1,'#d8b04a');return;}
 box(M4.mul(P,M4.T(-0.26,0.03,0)),0.52,0.04,0.72,'#22407a');box(M4.mul(P,M4.T(0.26,0.03,0)),0.52,0.04,0.72,'#22407a');
 box(M4.mul(P,M4.mul(M4.T(-0.25,0.056,0),M4.Rx(-Math.PI/2))),0.48,0.68,0.01,'#fff',tl?{tex:tl}:{});box(M4.mul(P,M4.mul(M4.T(0.25,0.056,0),M4.Rx(-Math.PI/2))),0.48,0.68,0.01,'#fff',tr?{tex:tr}:{});}
function libraryIn(t){B(0,-0.05,0,14,0.1,14,'#6a4a30');B(0,3,-3.2,10,6,0.3,'#8a6a4e');B(-3.6,3,0,0.3,6,10,'#8a6a4e');B(3.6,3,0,0.3,6,10,'#8a6a4e');
 shelf(-2.2,-2.95,0,2.2,2.6,false,3);shelf(2.6,-2.95,0,1.6,2.6,false,5);shelf(-3.35,0,Math.PI/2,3,2.6,false,7);shelf(3.35,0.5,-Math.PI/2,3,2.6,false,9);
 B(0.4,0.55,-1.2,2.4,1.1,0.7,'#5a3a24');B(0.4,1.12,-1.2,2.5,0.06,0.8,'#7a5234');B(0.4,1.5,-2.95,0.9,2.0,0.08,'#2a1a10');
 B(1.3,1.25,-1.2,0.12,0.25,0.12,'#d8b04a');B(1.3,1.42,-1.2,0.3,0.15,0.3,'#f2d090',{em:0.9});glow(1.3,1.45,-1.2,2.0,'255,200,120');glow(-1.5,2.6,-1,2.6,'255,200,130');}
function bedroom(t,night){B(0,-0.05,0,12,0.1,12,'#7a5a3a');B(0,3,-3,10,6,0.3,'#b8c4c8');B(-3,3,0,0.3,6,10,'#b8c4c8');B(3,3,0,0.3,6,10,'#b8c4c8');
 B(-1.8,0.3,-1.6,1.5,0.6,2.4,'#e8e4da');B(-1.8,0.62,-1.2,1.55,0.06,1.6,'#3a5a8a');B(-1.8,0.7,-2.5,1.0,0.2,0.5,'#f4f0e8');
 B(1.2,0.75,-2.5,1.6,0.06,0.8,'#8a6a4a');for(const [a,b] of [[0.5,-2.8],[1.9,-2.8],[0.5,-2.2],[1.9,-2.2]])B(a,0.37,b,0.06,0.74,0.06,'#6a4a2a');
 B(1.0,2.0,-2.84,1.4,1.2,0.04,night?'#1a2848':'#cfe4f4',{em:night?0.2:0.8});B(1.0,2.0,-2.82,0.06,1.2,0.04,'#f4f0e8');B(1.0,2.0,-2.82,1.4,0.06,0.04,'#f4f0e8');
 B(1.8,0.98,-2.6,0.1,0.4,0.1,'#2a2a2a');B(1.8,1.22,-2.6,0.28,0.16,0.28,'#f2d090',{em:night?1:0.3});if(night)glow(1.8,1.2,-2.6,2.2,'255,200,120');}
function corridor(t){B(0,-0.05,-6,3,0.1,16,'#5a4030');B(0,1.6,-6,3,0.1,16,'#3a2a20');B(-1.5,1.5,-6,0.2,3.2,16,'#7a5a40');B(1.5,1.5,-6,0.2,3.2,16,'#7a5a40');B(0,1.5,-13.5,3,3.2,0.2,'#7a5a40');
 for(let i=0;i<6;i++){const z=-1.5-i*2;for(const sx of [-1,1]){const n=i*2+(sx>0?2:1);if(n===7)continue;B(sx*1.38,1.0,z,0.06,2.0,0.9,'#4a2e1a');B(sx*1.34,1.75,z,0.04,0.2,0.3,'#fff',{tex:labelTex(String(n)),ry:sx>0?-Math.PI/2:Math.PI/2});}
  B(0,1.5,z,0.2,0.08,0.2,'#f2d090',{em:1});glow(0,1.4,z,1.2,'255,190,110');}
 B(0,1.0,-13.38,0.95,2.0,0.06,'#6a3a22');B(0,1.75,-13.34,0.3,0.24,0.02,'#fff',{tex:labelTex('7','#d8b04a')});}
function room7(t){B(0,-0.05,0,14,0.1,14,'#4a3424');B(0,3,-3.2,10,6,0.3,'#3a2a20');B(-3.4,3,0,0.3,6,10,'#3a2a20');B(3.4,3,0,0.3,6,10,'#3a2a20');
 shelf(-1.6,-3.0,0,3.0,3.0,true,11);shelf(1.6,-3.0,0,3.0,3.0,true,13);shelf(-3.2,0,Math.PI/2,4,3.0,true,15);shelf(3.2,0,-Math.PI/2,4,3.0,true,17);
 B(0,0.55,-0.6,0.3,1.1,0.3,'#5a3a22');B(0,1.15,-0.6,0.7,0.06,0.5,'#6a4a2a',{rx:0.3});
 for(const [x,z] of [[-1.2,-1.2],[1.2,-1.2]]){B(x,0.45,z,0.12,0.9,0.12,'#d8c8a0');B(x,0.95,z,0.06,0.12,0.06,'#ffd070',{em:1,ns:true});glow(x,0.95,z,1.6,'255,180,90');}}
function pen(x,y,z,t){const wx=Math.sin(t*9)*0.05,wz=Math.cos(t*5)*0.02;const P=M4.mul(M4.T(x+wx,y,z+wz),M4.mul(M4.Rz(0.5),M4.Rx(0.3)));box(M4.mul(P,M4.T(0,0.14,0)),0.03,0.28,0.03,'#d8b04a',{em:0.3});box(M4.mul(P,M4.T(0,-0.01,0)),0.015,0.04,0.015,'#2a2a2a');glow(x+wx,y+0.1,z,0.4,'255,210,120');}
function keyG(P){box(P,0.05,0.02,0.3,'#d8b04a');box(M4.mul(P,M4.T(0,0,-0.2)),0.14,0.02,0.14,'#d8b04a');box(M4.mul(P,M4.T(0.04,0,0.12)),0.06,0.02,0.05,'#d8b04a');}
const P1=['Nico ha mangiato i','cereali al cioccolato,','e ha perso il pullman.'];
const P2=['A ricreazione, Nico','troverà una chiave','sotto la panchina rossa.'];
const P3=['Domani Nico riporterà','il libro in biblioteca,','e aprirà la porta','numero 7.'];
const P4=['Nico è entrato nella','stanza 7.','Adesso si girerà.','E vedrà chi c\'è','dietro di lui.'];
function pageShot(t,a,b,lines,n,bg){B(0,-0.02,0,3,0.02,3,bg||'#3a2a1a');book(0,0,0,0,true,pageTex('L'+a,[],0),pageTex(String(a),lines,n));return S(t,a,b,[0.25,0.95,0.42],[0.25,0.05,0.0],0.8,E(LIB,{focus:[0.5,0.5],focusR:0.8}));}
function door7(){B(0,3,3.2,10,6,0.3,'#3a2a20');B(0,1.2,3.03,1.2,2.4,0.04,'#f2c070',{em:0.8});glow(0,1.2,2.9,3,'255,190,110');}
function gapShelf(){B(0,1.6,-2.75,2.4,0.04,0.3,'#5a3c28');for(let i=0;i<14;i++){if(i===7)continue;B(-1.1+i*0.17,1.8,-2.78,0.15,0.36,0.24,i%2?'#2a4a8a':'#22407a');}B(0.09,1.66,-2.62,0.22,0.08,0.01,'#fff',{tex:labelTex('MARTA')});}
function classroom(t){B(0,-0.05,0,14,0.1,14,'#8a7a62');B(0,3,-3,10,6,0.3,'#d8d0b8');B(-3.5,3,0,0.3,6,10,'#d8d0b8');B(3.5,3,0,0.3,6,10,'#d8d0b8');B(0,1.9,-2.83,3.2,1.3,0.04,'#2a3a32');
 for(const [x,z] of [[-1.2,-0.8],[1.2,-0.8],[-1.2,1.0],[1.2,1.0]]){B(x,0.72,z,1.1,0.05,0.6,'#b8905a');B(x,0.36,z,0.9,0.72,0.5,'#6a6a70');B(x,0.42,z+0.55,0.5,0.05,0.45,'#4a6a8a');B(x,0.7,z+0.78,0.5,0.55,0.05,'#4a6a8a');}
 B(-2.4,2.0,0,0.04,1.2,1.6,'#cfe4f4',{em:0.7});}
const KIDX={hair:'#2a1a12',hairStyle:'bob',shirt:'#a8503a',sleeve:'#a8503a',pants:'#3a3a4a',shoes:'#222',eye:'#4a3020',sc:0.6};
const SHOTS=[
 [0,4.2,t=>{room7(t);door7();cat(0.5,0,2.5,Math.PI,t,1.0);EMMAc(-0.2,2.7,Math.PI,t,{face:()=>({e:'neutral',m:'flat'})});const k=cl((t-0.2)/1.8);NICOc(0.2,0.2,Math.PI*(1-k),t,{face:()=>({e:'shock',m:'o'})});return S(t,0,4.2,[1.4,1.6,-1.6],[0,1.2,2.6],0.9,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.5]}));}],
 [4.2,9.2,t=>{room7(t);door7();cat(0.5,0,2.5,Math.PI,t,1.0);EMMAc(-0.2,2.7,Math.PI,t,{face:()=>({e:'neutral',m:'flat'})});return t<5.8?S(t,4.2,5.8,[-0.2,2.1,0.5],[-0.2,2.05,2.7],0.8,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.45]})):S(t,5.8,9.2,[0.4,0.5,1.5],[0.5,0.35,2.5],0.8,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.5],focusR:0.6}));}],
 [9.2,14.5,t=>{room7(t);door7();EMMAc(-0.2,2.7,Math.PI,t,{face:t=>({e:'neutral',m:talkM(t,[[9.2,11.1],[11.6,14.0]],'flat')})});return S(t,9.2,14.5,[0.5,2.0,0.2],[-0.2,2.0,2.7],0.8,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.45]}));}],
 [14.5,21.5,t=>{room7(t);const x=-1.4+(t-14.5)*0.35;return S(t,14.5,21.5,[x,1.6,-0.6],[x,1.5,-3],0.85,E(LIB,{night:0.3,focus:[0.5,0.5]}));}],
 [21.5,26.7,t=>{B(0,-0.02,0,3,0.02,3,'#3a2a1a');book(0,0,0,0,true,pageTex('L16',[],0),pageTex('16a',['Domani...','Dopodomani...','Tra una settimana...'],((t-22)*10)|0));return S(t,21.5,26.7,[0.25,0.95,0.42],[0.25,0.05,0.0],0.8,E(LIB,{night:0.2,focus:[0.5,0.5],focusR:0.8}));}],
 [26.7,30.0,t=>{room7(t);NICOc(0.2,0.2,0,t,{face:()=>({e:'sus',m:'flat'})});return S(t,26.7,30,[0.2,1.35,2.0],[0.2,1.3,0.2],0.8,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.45]}));}],
 [30.0,34.2,t=>{room7(t);door7();EMMAc(-0.4,1.6,Math.PI,t,{face:t=>({e:'neutral',m:talkM(t,[[30,33.8]],'flat')})});NICOc(0.5,0.4,0.2,t,{face:()=>({e:'shock',m:'o'})});return S(t,30,34.2,[2.8,1.9,-0.6],[0,1.5,1.0],0.85,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.5]}));}],
 [34.2,40.8,t=>{room7(t);gapShelf();EMMAc(-1.4,-1.3,-0.4,t,{pose:()=>({la:-1.6,lz:0.1}),face:()=>({e:'neutral',m:'flat'})});NICOc(0.8,-1.2,Math.PI+0.3,t);return t<38?S(t,34.2,38,[2.0,2.2,0.8],[-0.3,1.6,-2.2],0.85,E(LIB,{night:0.3,focus:[0.5,0.5]})):S(t,38,40.8,[0.1,1.8,-1.4],[0.1,1.75,-2.8],0.8,E(LIB,{night:0.3,focus:[0.5,0.5],focusR:0.6}));}],
 [40.8,43.2,t=>{room7(t);gapShelf();return S(t,40.8,43.2,[0.09,1.7,-2.0],[0.09,1.68,-2.62],0.75,E(LIB,{night:0.3,focus:[0.5,0.5],focusR:0.6}));}],
 [43.2,48.9,t=>{classroom(t);character(C(KIDX,{x:-1.2,z:1.5,ry:Math.PI,face:()=>({e:'neutral',m:'flat'})}),t);character(C(KIDX,{x:-1.2,z:-0.3,ry:Math.PI,hair:'#6a4a2a',shirt:'#4a7a5a',face:()=>({e:'neutral',m:'flat'})}),t);NICOc(1.2,1.5,Math.PI,t,{face:()=>({e:'sad',m:'flat'})});return S(t,43.2,48.9,[2.0,2.0,-2.2],[0,0.8,0.8],0.85,E(MORNB,{focus:[0.55,0.55]}));}],
 [48.9,60.2,t=>{room7(t);door7();EMMAc(-0.4,1.6,Math.PI,t,{pose:t=>Object.assign(idle(t),t<50.9?{hy:Math.sin(t*6)*0.3}:{}),face:t=>({e:'sad',m:talkM(t,[[51.4,59.8]],'flat')})});NICOc(0.5,0.4,0.2,t,{face:()=>({e:'sad',m:'flat'})});
   return t<55?S(t,48.9,55,[0.3,2.05,-0.2],[-0.4,2.0,1.6],0.8,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.45]})):S(t,55,60.2,[2.8,1.9,-0.6],[0,1.5,1.0],0.85,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.5]}));}],
 [60.2,65.2,t=>{room7(t);const op=t>62;NICOc(0.2,0.6,0,t,{pose:()=>({la:-1.3,ra:-1.3,lz:-0.3,rz:-0.3}),face:()=>({e:op?'shock':'sad',m:op?'o':'flat'})});if(op){book(0.2,1.05,0.95,0,true);glow(0.2,1.2,1.0,1.2,'255,220,140');}else B(0.2,1.0,0.88,0.5,0.7,0.08,'#22407a');return S(t,60.2,65.2,[0.2,1.3,2.2],[0.2,1.1,0.6],0.85,E(LIB,{night:0.3,sun:[0.0,0.45,0.9],focus:[0.5,0.5]}));}],
 [65.2,71.6,t=>{room7(t);const k=cl((t-65.5)/2.4);pen(0+k*0.3,1.3+Math.sin(k*3.14)*0.8-k*0.1,-0.6+k*1.55,t);NICOc(0.2,0.6,0,t,{pose:()=>({la:-1.2,ra:-1.2,lz:-0.3,rz:-0.3}),face:()=>({e:'shock',m:'o'})});book(0.2,1.05,0.95,0,true);return S(t,65.2,71.6,[2.0,1.9,2.0],[0.1,1.2,0.3],0.85,E(LIB,{night:0.3,focus:[0.5,0.5]}));}],
 [71.6,74.0,t=>{B(0,-0.02,0,3,0.02,3,'#3a2a1a');book(0,0,0,0,true,pageTex('L16b',[],0),pageTex('16b',["Cerca sotto","l'orologio."],((t-71.8)*12)|0));pen(0.3,0.08,0.05,t);return S(t,71.6,74,[0.25,0.95,0.42],[0.25,0.05,0.0],0.8,E(LIB,{night:0.2,focus:[0.5,0.5],focusR:0.8}));}],
 [74.0,77.2,t=>{room7(t);door7();const z=0.8+cl((t-74.7)/1.8)*2.0;cat(0.2,0,z,0,t,1.0);return S(t,74,77.2,[1.2,0.8,-0.6],[0.2,0.4,2.0],0.85,E(LIB,{night:0.3,sun:[0.0,0.45,-0.9],focus:[0.5,0.55]}));}],
 [77.2,TOTAL,t=>{piazza();tower(11,58,0.6);snowF(t);const z=4-(t-77.2)*1.6;cat(0.3,0,z-1.5,Math.PI,t,1.0);NICOc(-0.3,z,Math.PI,t,{pose:t=>walkP(t,9)});
   const r=S(t,77.2,TOTAL,[1.6,1.6,7.5],[0,5,-12],0.9,E(NIGHT,{focus:[0.5,0.45],fade:t>79.5?0.4:0}));if(t>79.5)r.label=t<81.2?'SEGUI':t<82.9?'C':t<84.4?'C  E':t<86.0?'C  E  L':'PARTE 3';return r;}],
];
