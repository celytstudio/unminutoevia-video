// ===== Story 11: L'orologio della piazza (stile cinematico realistico) =====
const SEG=[[0.0, 1.0, "Dopo quella notte,"], [1.0, 2.2, "non riuscivo più a dormire."], [3.0, 5.0, "Il biglietto del bisnonno era sul mio comodino:"], [5.5, 7.4, "«Ci vediamo tra cento anni»."], [7.9, 9.2, "Ma cento anni sono tanti."], [9.6, 10.8, "E io volevo sapere subito."], [11.4, 13.3, "Così la nonna mi ha portato in soffitta,"], [13.7, 15.5, "e ha aperto una vecchia scatola di latta."], [16.0, 17.2, "Dentro c'erano foto,"], [17.6, 20.5, "lettere, e un quaderno con la copertina consumata."], [20.6, 22.3, "Sulla prima pagina c'era scritto:"], [22.8, 25.4, "«Diario del guardiano dell'orologio»."], [25.9, 27.8, "Il bisnonno non era un orologiaio qualunque."], [28.1, 29.2, "Era il guardiano."], [29.8, 30.9, "Ogni cento anni,"], [31.2, 33.7, "qualcuno della nostra famiglia deve caricare l'orologio."], [34.0, 34.9, "E chi lo carica,"], [35.1, 36.6, "diventa il prossimo guardiano."], [37.0, 38.2, "La nonna mi ha guardato,"], [38.3, 38.7, "seria."], [39.3, 41.2, "«Leo, hai girato tu la chiave?»."], [41.7, 42.7, "Ho fatto sì con la testa."], [42.7, 44.0, "Lei ha chiuso gli occhi."], [44.5, 45.9, "«Allora adesso tocca a te»."], [46.4, 48.8, "Quella sera, a mezzanotte in punto,"], [48.9, 50.5, "ho sentito un rumore alla finestra."], [51.0, 51.3, "Tic."], [51.8, 52.1, "Tic."], [52.5, 52.8, "Tic."], [53.4, 56.4, "Sul davanzale c'era un piccolo orologio da taschino,"], [56.7, 58.3, "d'oro, che prima non c'era."], [58.8, 60.7, "Le lancette non giravano in avanti."], [61.2, 62.8, "Giravano all'indietro."], [63.3, 64.7, "E ogni volta che scattavano,"], [65.3, 67.2, "fuori, la città cambiava."], [67.3, 69.2, "I lampioni diventavano a gas."], [69.6, 71.0, "Le insegne sparivano."], [71.5, 73.3, "Le case si facevano più basse."], [73.8, 74.9, "Finché, in piazza,"], [75.1, 76.0, "sotto la torre,"], [76.4, 78.8, "ho visto un ragazzo col cappello che mi salutava con la mano."], [79.3, 80.6, "Era il bisnonno."], [81.1, 81.5, "Giovane."], [81.9, 82.5, "Della mia età."], [83.1, 83.8, "E dietro di lui,"], [84.0, 87.4, "il quadrante della torre segnava di nuovo mezzanotte meno due."], [88.08, 88.9, "Segui."], [89.7, 90.0, "C."], [91.25, 91.6, "E."], [92.78, 93.1, "L."], [94.07, 95.2, "Per la parte 3."]];
const TOTAL=96.5,END_T=1e9,TITLE=["L'OROLOGIO",'PARTE 2',5.0];
const WORDS=[];
const KEY=new Set(['dormire','bisnonno','comodino','anni»','tanti','subito','soffitta','latta','foto','consumata','scritto','dell\'orologio»','qualunque','guardiano','anni','l\'orologio','guardiano','seria','chiave?»','testa','occhi','te»','mezzanotte','finestra','Tic','taschino','c\'era','avanti','all\'indietro','cambiava','gas','sparivano','basse','piazza','torre','mano','bisnonno','Giovane','età','due','C','E','L','3']);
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
const LEOc=(x,z,ry,t,o={})=>character(C(LEO,Object.assign({x,z,ry,pose:t=>idle(t),face:()=>({e:'neutral',m:'flat'})},o)),t);
const VECc=(t,o={})=>character(C(VEC,Object.assign({x:5.5,y:-0.3,z:-2.05,ry:-0.35,pose:()=>sitChair(),face:()=>({e:'happy',m:'smile'})},o)),t);
const fl=(t,t0,d=0.25)=>t>=t0&&t<t0+d?0.9*(1-(t-t0)/d):0;
function labelTex(txt,bg='#e8dcc0',fg='#2a1a10',w=256,h=96){return canvasTex('lbl_'+txt+bg,w,h,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.font='bold 58px "Comic Relief"';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+2);});}
function pageTex(key,lines,n=99){return canvasTex('pg_'+key+'_'+n,512,680,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,100,70,0.15)';for(let y=80;y<h;y+=52){c.beginPath();c.moveTo(30,y);c.lineTo(w-30,y);c.stroke();}
 c.fillStyle='#1e2a5a';c.font='40px "Comic Relief"';c.textBaseline='bottom';let y=74;let cnt=0;for(const L of lines){let s=L;if(cnt+s.length>n)s=s.slice(0,Math.max(0,n-cnt));cnt+=L.length;c.fillText(s,36,y);y+=52;}});}
function book(x,y,z,ry,open,tl,tr){const P=M4.mul(M4.T(x,y,z),M4.Ry(ry));if(!open){box(M4.mul(P,M4.T(0,0.04,0)),0.5,0.08,0.7,'#22407a');box(M4.mul(P,M4.T(0,0.082,0)),0.3,0.005,0.1,'#d8b04a');return;}
 box(M4.mul(P,M4.T(-0.26,0.03,0)),0.52,0.04,0.72,'#22407a');box(M4.mul(P,M4.T(0.26,0.03,0)),0.52,0.04,0.72,'#22407a');
 box(M4.mul(P,M4.mul(M4.T(-0.25,0.056,0),M4.Rx(-Math.PI/2))),0.48,0.68,0.01,'#fff',tl?{tex:tl}:{});box(M4.mul(P,M4.mul(M4.T(0.25,0.056,0),M4.Rx(-Math.PI/2))),0.48,0.68,0.01,'#fff',tr?{tex:tr}:{});}
function bedroom(t,night){B(0,-0.05,0,12,0.1,12,'#7a5a3a');B(0,3,-3,10,6,0.3,'#b8c4c8');B(-3,3,0,0.3,6,10,'#b8c4c8');B(3,3,0,0.3,6,10,'#b8c4c8');
 B(-1.8,0.3,-1.6,1.5,0.6,2.4,'#e8e4da');B(-1.8,0.62,-1.2,1.55,0.06,1.6,'#3a5a8a');B(-1.8,0.7,-2.5,1.0,0.2,0.5,'#f4f0e8');
 B(1.2,0.75,-2.5,1.6,0.06,0.8,'#8a6a4a');for(const [a,b] of [[0.5,-2.8],[1.9,-2.8],[0.5,-2.2],[1.9,-2.2]])B(a,0.37,b,0.06,0.74,0.06,'#6a4a2a');
 B(1.0,2.0,-2.84,1.4,1.2,0.04,night?'#1a2848':'#cfe4f4',{em:night?0.2:0.8});B(1.0,2.0,-2.82,0.06,1.2,0.04,'#f4f0e8');B(1.0,2.0,-2.82,1.4,0.06,0.04,'#f4f0e8');
 B(1.8,0.98,-2.6,0.1,0.4,0.1,'#2a2a2a');B(1.8,1.22,-2.6,0.28,0.16,0.28,'#f2d090',{em:night?1:0.3});if(night)glow(1.8,1.2,-2.6,2.2,'255,200,120');}
function shelf(x,z,ry,w,h,blue=false,seed=1){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));B(0,h/2,-0.02,w,h,0.36,'#4a3222',{P});let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};const cols=['#7a2e2a','#2e4a6a','#5a6a3a','#8a6a3a','#4a3a5a','#2a2a2a','#a8843a'];
 for(let row=0;row<Math.floor(h/0.5);row++){const y=0.08+row*0.5;B(0,y,0.02,w,0.04,0.36,'#5a3c28',{P});let bx=-w/2+0.05;while(bx<w/2-0.08){const bw=0.06+r()*0.06,bh=0.3+r()*0.1;B(bx+bw/2,y+0.02+bh/2,0.04,bw,bh,0.26,blue?(r()<0.5?'#2a4a8a':'#22407a'):cols[(r()*7)|0],{P});bx+=bw+0.005;}}}
const MORNB={sky:['#86a9cc','#f2d7ae'],sunC:[1,0.86,0.66],sunI:1.4,amb:0.85,sun:[-0.6,0.6,0.5]};
const NITE={sky:['#05080f','#10182a'],night:0.3,sunC:[0.55,0.68,1.0],sunI:0.5,amb:0.7,sun:[-0.4,0.7,0.5]};
const ATT={sky:['#0e0a08','#1e1610'],night:0.12,sunC:[1,0.85,0.6],sunI:1.2,amb:0.7,sun:[-0.4,0.85,0.3]};
const OLDN=E(NIGHT,{desat:0.35,grade:1.3,sunC:[0.8,0.7,0.6]});
const YOUNGVEC=Object.assign({},VEC,{hair:'#4a2c1a',hairStyle:'mop',shirt:'#5a4a3a',sleeve:'#5a4a3a',faceBase:{freck:true},sc:0.62});
function attic(t){B(0,-0.05,0,12,0.1,12,'#5a4030');B(0,2,-3,10,4,0.3,'#6a5040');B(-3,2,0,0.3,4,10,'#6a5040');B(3,2,0,0.3,4,10,'#6a5040');
 for(let i=-2;i<3;i++)B(i*1.3,3.2,0,0.25,0.25,8,'#4a3020');B(-2,0.6,-2.2,1.2,1.2,1.0,'#8a7a60');B(2,0.4,-2.4,1.6,0.8,0.8,'#e8e4da');
 B(0,1.9,-2.84,0.7,0.5,0.04,'#c8d8e8',{em:0.6});glow(0,1.9,-2.5,1.6,'255,230,190');B(0.9,2.6,-0.5,0.2,0.2,0.2,'#ffd080',{em:1,ns:true});glow(0.9,2.55,-0.5,2.4,'255,190,110');
 let s=7;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};for(let i=0;i<30;i++){const x=-2+r()*4,y=0.4+((r()*2+t*0.05)%2.2),z=-2+r()*3;B(x,y,z,0.025,0.025,0.025,'#fff2c8',{em:1,ns:true});}}
function tinBox(x,y,z,open){B(x,y+0.15,z,0.8,0.3,0.55,'#8a2a22');B(x,y+0.15,z,0.82,0.05,0.57,'#d8b04a');if(!open)B(x,y+0.31,z,0.82,0.04,0.57,'#8a2a22');else{B(x,y+0.55,z-0.29,0.82,0.5,0.04,'#8a2a22');
 B(x-0.15,y+0.27,z+0.05,0.3,0.02,0.22,'#e8dcc0',{rz:0.2});B(x+0.18,y+0.28,z-0.05,0.26,0.02,0.3,'#d8c8a0');B(x+0.05,y+0.32,z+0.02,0.34,0.04,0.44,'#5a3a2a');}}
function diaryTex(){return canvasTex('diary',512,680,(c,w,h)=>{c.fillStyle='#e8dcc0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(90,70,40,0.5)';c.lineWidth=6;c.strokeRect(30,30,w-60,h-60);c.fillStyle='#3a2a1a';c.font='bold 46px serif';c.textAlign='center';
 c.fillText('Diario',w/2,220);c.fillText('del guardiano',w/2,290);c.fillText("dell'orologio",w/2,360);c.font='italic 30px serif';c.fillText('1926',w/2,460);c.beginPath();c.arc(w/2,560,50,0,7);c.stroke();c.beginPath();c.moveTo(w/2,560);c.lineTo(w/2,525);c.moveTo(w/2,560);c.lineTo(w/2+25,570);c.stroke();});}
function pocketWatch(x,y,z,t,back){const m=58-Math.floor(back);const h=11;B(x,y,z,0.34,0.34,0.06,'#d8b04a',{rd:1});B(x,y,z+0.035,0.28,0.28,0.01,'#fff',{tex:clockFace(h,((m%60)+60)%60),em:0.3});B(x,y+0.2,z,0.07,0.07,0.07,'#d8b04a');B(x,y+0.26,z,0.12,0.03,0.03,'#d8b04a');glow(x,y,z+0.1,0.5,'255,210,120');}
function oldPiazza(stage){B(0,-0.05,0,140,0.1,140,'#8a847a',{pat:5});const hs=[13,11,9.5,8][stage];
 palazzo(-16,-4,Math.PI/2,26,hs,'#b8866a',3);palazzo(16,-4,-Math.PI/2,26,hs,'#c9ad84',7);palazzo(-10,-21,0,14,hs,'#a86a52',11);palazzo(10,-21,0,14,hs,'#d2c3a4',13);
 const gas=stage>=1;for(const [x,z] of [[-4,-7],[4,-7],[-6,1],[6,1]]){B(x,2.0,z,0.12,4.0,0.12,'#1a1a1c');B(x,4.2,z,0.45,0.55,0.45,gas?'#ffb050':'#ffd89a',{em:gas?0.7:0.9});glow(x,4.2,z,gas?1.8:2.6,gas?'255,150,60':'255,190,110');}
 if(stage<2){B(-6.5,3.3,-6.98,3,0.7,0.06,'#ff4a6a',{em:0.9});glow(-6.5,3.3,-6.7,2,'255,80,110');B(6.8,3.3,-6.98,3,0.7,0.06,'#4ac8ff',{em:0.9});glow(6.8,3.3,-6.7,2,'80,200,255');}
 if(stage<1){B(-6.5,1.0,-6.9,1.6,1.0,0.1,'#ffe0a0',{em:0.6});}}
const SHOTS=[
 [0,5.0,t=>{bedroom(t,true);B(-0.6,0.5,-2.6,0.6,1.0,0.6,'#6a4a2a');B(-0.55,1.02,-2.5,0.22,0.01,0.16,'#f6efdc',{ry:0.3});LEOc(-1.8,-1.4,0,t,{y:0.55,pose:()=>({la:-0.2,ra:-0.2}),face:()=>({e:'sus',m:'flat'})});return S(t,0,5,[0.6,1.9,1.0],[-1.8,0.9,-1.5],0.85,E(NITE,{focus:[0.55,0.55]}));}],
 [5.0,11.4,t=>{B(0,-0.02,0,3,0.02,3,'#4a3424');letter(0,0.03,0,letterTex('l_leo',['Grazie, Leo.','Ci vediamo tra','cento anni.'],true,false),{rx:-Math.PI/2});glow(0,0.5,0,0.8,'255,200,130');return S(t,5,11.4,[0,1.35-(t-5)*0.02,0.35],[0,0.0,0],0.8,E(NITE,{focus:[0.5,0.5],focusR:0.7}));}],
 [11.4,16.0,t=>{attic(t);tinBox(0,0,-0.6,t>14.2);character(C(NONNA2,{x:-0.9,z:-0.2,ry:0.9,pose:t=>Object.assign(idle(t),t>13.7?{ra:-1.2,rz:0.1}:{}),face:()=>({e:'neutral',m:'flat'})}),t);LEOc(0.9,0.2,-2.3,t,{face:()=>({e:'shock',m:'o'})});return S(t,11.4,16,[2.3,2.3,2.6],[-0.2,0.6,-0.6],0.9,E(ATT,{focus:[0.5,0.55]}));}],
 [16.0,20.6,t=>{attic(t);tinBox(0,0,-0.6,true);return S(t,16,20.6,[0.1,1.2,0.3],[0,0.2,-0.6],0.8,E(ATT,{focus:[0.5,0.55],focusR:0.6}));}],
 [20.6,25.9,t=>{B(0,-0.02,0,3,0.02,3,'#3a2a1a');book(0,0,0,0,true,pageTex('blank15',[],0),diaryTex());return S(t,20.6,25.9,[0.25,0.95-(t-20.6)*0.03,0.42],[0.25,0.05,0.0],0.8,E(ATT,{focus:[0.5,0.5],focusR:0.8}));}],
 [25.9,29.8,t=>{B(0,-0.05,0,20,0.1,20,'#3a3430');B(0,2.0,-1.2,1.0,1.35,0.06,'#4a3020');B(0,2.0,-1.16,0.82,1.15,0.03,'#fff',{tex:portraitTex()});glow(0,2.0,-0.8,1.0,'255,200,130');return S(t,25.9,29.8,[0,2.0,1.4-(t-25.9)*0.1],[0,2.0,-1.2],0.8,E(ATT,{focus:[0.5,0.48],focusR:0.6}));}],
 [29.8,37.0,t=>{towerIn(t,0.25);return S(t,29.8,37,[0,6.5,2.6],[-0.5,7.5,-2.5],0.9,E(INSIDE,{focus:[0.5,0.5],focusR:0.7}));}],
 [37.0,46.4,t=>{attic(t);tinBox(0,0,-0.6,true);character(C(NONNA2,{x:-0.9,z:-0.2,ry:0.9,pose:t=>idle(t),face:t=>({e:t>42.7&&t<44.3?'sad':'neutral',m:talkM(t,[[39.3,41.2],[44.5,45.9]],'flat')})}),t);LEOc(0.9,0.2,-2.3,t,{face:t=>({e:t<41.7?'shock':'sad',m:'flat'}),pose:t=>t>41.7&&t<42.7?Object.assign(idle(t),{hx:Math.abs(Math.sin(t*8))*0.3}):idle(t)});
   return t<41.7?S(t,37,41.7,[0.4,2.2,1.5],[-0.9,2.0,-0.2],0.8,E(ATT,{focus:[0.5,0.45]})):S(t,41.7,46.4,[-1.6,1.9,1.6],[0.6,1.2,0.1],0.85,E(ATT,{focus:[0.5,0.5]}));}],
 [46.4,53.4,t=>{bedroom(t,true);LEOc(-1.8,-1.4,0,t,{y:0.55,pose:()=>({la:-0.2,ra:-0.2}),face:()=>({e:t<49?'sus':'shock',m:t<49?'flat':'o'})});const tk=[51.0,51.8,52.5].some(h=>t>=h&&t<h+0.3);const r=S(t,46.4,53.4,[0.6,1.9,1.0],[-1.5,1.0,-1.6],0.85,E(NITE,{focus:[0.55,0.5]}));if(tk)r.label='TIC';return r;}],
 [53.4,63.3,t=>{bedroom(t,true);B(1.0,1.35,-2.75,1.6,0.08,0.3,'#f4f0e8');const back=t>61.2?(t-61.2)*3:0;pocketWatch(1.0,1.56,-2.72,t,back);return S(t,53.4,63.3,[1.0,1.58,-1.9-(t-53.4)*0.02],[1.0,1.56,-2.72],0.8,E(NITE,{focus:[0.5,0.5],focusR:0.6}));}],
 [63.3,67.3,t=>{bedroom(t,true);LEOc(1.0,-1.9,Math.PI,t,{face:()=>({e:'shock',m:'o'})});pocketWatch(1.0,1.56,-2.72,t,(t-61.2)*3);return S(t,63.3,67.3,[1.9,1.5,-2.6],[1.0,1.3,-1.8],0.85,E(NITE,{focus:[0.5,0.5]}));}],
 [67.3,69.6,t=>{oldPiazza(1);tower(11,30,0.4);return S(t,67.3,69.6,[-2,2.0,6],[-4,3.5,-7],0.9,E(OLDN,{desat:0.15,focus:[0.5,0.45]}));}],
 [69.6,71.5,t=>{oldPiazza(t<70.3?1:2);tower(11,15,0.4);return S(t,69.6,71.5,[0,2.0,6],[0,3.2,-7],0.95,E(OLDN,{desat:0.25,focus:[0.5,0.45],flash:fl(t,70.3,0.2)*0.4}));}],
 [71.5,73.8,t=>{oldPiazza(t<72.4?2:3);tower(11,5,0.4);return S(t,71.5,73.8,[0,3.0,9],[0,5,-12],0.95,E(OLDN,{desat:0.35,focus:[0.5,0.42],flash:fl(t,72.4,0.2)*0.4}));}],
 [73.8,79.3,t=>{oldPiazza(3);tower(11,58,0.5);character(C(YOUNGVEC,{x:0,z:-9.5,ry:0,pose:t=>t>76.4?Object.assign(idle(t),{ra:-2.6+Math.sin(t*9)*0.4,rz:0.2}):idle(t),face:()=>({e:'happy',m:'smile'})}),t);return S(t,73.8,79.3,[0,1.8,-1.5],[0,2.2,-11],0.9,E(OLDN,{focus:[0.5,0.55]}));}],
 [79.3,83.1,t=>{oldPiazza(3);tower(11,58,0.5);character(C(YOUNGVEC,{x:0,z:-9.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.6+Math.sin(t*9)*0.4,rz:0.2}),face:()=>({e:'happy',m:'grin'})}),t);return S(t,79.3,83.1,[0.2,1.25,-7.6],[0,1.3,-9.5],0.8,E(OLDN,{focus:[0.5,0.45]}));}],
 [83.1,TOTAL,t=>{oldPiazza(3);tower(11,58,0.7);character(C(YOUNGVEC,{x:0,z:-9.5,ry:0,face:()=>({e:'smug',m:'smile'})}),t);const r=S(t,83.1,TOTAL,[0,2.2,-3.0+(83.1-t)*0.15],[0,9.5,-11.5],0.85,E(OLDN,{focus:[0.5,0.35],focusR:0.7,fade:t>88?0.45:0}));
   if(t>88)r.label=t<89.7?'SEGUI':t<91.2?'C':t<92.7?'C  E':t<94.0?'C  E  L':'PARTE 3';return r;}],
];
