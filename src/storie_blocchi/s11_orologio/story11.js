// ===== Story 11: L'orologio della piazza (stile cinematico realistico) =====
const SEG=[[0.0,1.0,"Nella mia città,"],[1.5,3.2,"l'orologio della piazza è fermo da cent'anni."],[4.5,6.0,"Segna sempre mezzanotte meno due."],[6.8,7.8,"Nessuno sa perché,"],[7.8,9.4,"e nessuno prova più ad aggiustarlo."],[9.8,11.1,"Ma la notte di Capodanno,"],[11.6,13.6,"mentre tutti contavano alla rovescia,"],[14.0,15.3,"io l'ho guardato."],[15.8,17.5,"E l'orologio ha fatto tic."],[18.1,19.2,"Nello stesso istante,"],[19.5,21.6,"la piazza si è bloccata."],[21.7,23.8,"La gente era immobile,"],[24.0,25.1,"con le braccia in aria."],[25.6,28.0,"I fuochi d'artificio erano fermi nel cielo,"],[28.4,29.2,"come fiori di vetro."],[29.7,31.4,"Perfino la neve non cadeva più."],[31.8,32.9,"Mi muovevo solo io."],[33.3,35.6,"Io, e un vecchietto col cappello,"],[35.6,36.7,"seduto su una panchina."],[37.2,39.1,"Mi ha detto: «finalmente."],[39.4,40.6,"Ti aspettavo, Leo»."],[41.1,42.1,"Non l'avevo mai visto,"],[42.6,43.5,"ma sapeva il mio nome."],[43.6,46.6,"«Ogni cento anni l'orologio si risveglia»,"],[46.8,47.2,"ha detto."],[48.0,49.9,"«E sceglie qualcuno che lo senta."],[50.4,51.5,"Quest'anno ha scelto te."],[52.0,54.4,"Se non lo carichi prima del dodicesimo rintocco,"],[54.9,58.1,"la città resterà ferma in questo minuto per sempre»."],[58.5,60.4,"Poi mi ha dato una chiave enorme,"],[60.7,61.6,"tutta arrugginita."],[62.1,63.7,"Sopra c'era inciso un nome."],[64.1,64.8,"Il mio."],[65.2,66.5,"Sono corso dentro la torre."],[67.7,68.3,"132 scalini,"],[68.5,71.4,"al buio, tra ingranaggi grandi come ruote di camion."],[71.9,73.7,"Il primo rintocco è arrivato mentre salivo."],[74.2,74.8,"Poi il secondo."],[75.3,76.0,"Il terzo."],[76.7,77.6,"Quando sono arrivato in cima,"],[77.6,78.7,"ne mancavano solo due."],[79.1,81.3,"Ho infilato la chiave e ho girato,"],[81.8,83.1,"con tutta la forza che avevo."],[83.6,84.1,"Una volta."],[84.6,84.9,"Due."],[85.4,85.6,"Tre."],[86.1,87.4,"Al dodicesimo rintocco,"],[88.0,89.5,"gli ingranaggi sono ripartiti."],[89.6,91.3,"Giù in piazza i fuochi sono esplosi,"],[91.7,94.1,"la gente ha ripreso a gridare «buon anno!»,"],[94.6,96.8,"e nessuno si era accorto di niente."],[97.3,98.8,"Sono sceso a cercare il vecchietto."],[99.4,100.6,"Ma sulla panchina non c'era più."],[101.1,102.2,"C'era solo un biglietto:"],[102.7,103.5,"«grazie, Leo."],[103.9,105.5,"Ci vediamo tra cento anni»."],[105.9,107.0,"L'ho fatto vedere alla nonna,"],[107.4,108.7,"e lei è diventata bianca."],[108.8,111.7,"Perché quella era la calligrafia di suo padre."],[112.2,113.1,"Il mio bisnonno."],[113.5,115.9,"Che è sparito proprio la notte di Capodanno,"],[116.3,117.3,"di cent'anni fa."],[118.0,118.9,"Segui."],[120.1,120.5,"C."],[121.8,122.1,"E."],[123.4,123.9,"L."]];
const TOTAL=125.5,END_T=1e9,TITLE=["L'OROLOGIO",'DELLA PIAZZA',4.4];
const WORDS=[];
const KEY=new Set(['orologio','cent\'anni','mezzanotte','due','perché','Capodanno','rovescia','guardato','tic','bloccata','immobile','aria','fermi','vetro','neve','io','vecchietto','cappello','panchina','finalmente','Leo»','visto','nome','risveglia»','te','rintocco','sempre»','chiave','arrugginita','nome','mio','torre','132','buio','camion','primo','secondo','terzo','cima','due','girato','forza','volta','Due','Tre','dodicesimo','ripartiti','esplosi','anno!»','niente','vecchietto','più','biglietto','Leo','anni»','nonna','bianca','padre','bisnonno','fa','C','E','L']);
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
const SHOTS=[
 [0,4.4,t=>{piazza();tower(11,58);crowd(t,false);snowF(t);return S(t,0,4.4,[0,2.2,11],[0,8.5,-12],0.95,E(NIGHT,{focus:[0.5,0.35],focusR:0.6}));}],
 [4.4,6.8,t=>{tower(11,58,0.6);piazza();return S(t,4.4,6.8,[0,12.6,-6.5],[0,12.6,-11.4],0.8,E(NIGHT,{focus:[0.5,0.45],focusR:0.6,sky:NIGHT.sky}));}],
 [6.8,9.8,t=>{piazza();tower(11,58);crowd(t,false);snowF(t);return S(t,6.8,9.8,[-5,1.7,4],[2,1.6,-6],0.85,E(NIGHT,{focus:[0.5,0.45]}));}],
 [9.8,14.0,t=>{piazza();tower(11,58);crowd(t,false);snowF(t);LEOc(1.0,3.0,Math.PI,t);const r=S(t,9.8,14,[1.6,1.9,7.5],[0.2,3.2,-6],0.9,E(NIGHT,{focus:[0.45,0.5]}));if(t>11.6&&t<13.9)r.label=t<12.3?'3':t<13.0?'2':'1';return r;}],
 [14.0,15.8,t=>{piazza();tower(11,58);LEOc(1.0,3.0,0,t,{pose:t=>Object.assign(idle(t),{hx:-0.35}),face:()=>({e:'neutral',m:'flat'})});snowF(t,false,1,3,40,5);return S(t,14,15.8,[1.0,1.05,4.9],[1.0,1.35,3.0],0.8,E(NIGHT,{focus:[0.5,0.45]}));}],
 [15.8,18.1,t=>{tower(11,t<17.0?58:59,0.6);piazza();const sh=t>17&&t<17.3?Math.sin(t*90)*0.03:0;return S(t,15.8,18.1,[sh,12.6,-7.2],[0,12.6,-11.4],0.75,E(NIGHT,{focus:[0.5,0.45],focusR:0.7}));}],
 [18.1,21.7,t=>{piazza();tower(11,59);crowd(t,true);snowF(18.1);fw(t,true);LEOc(1.0,3.0,Math.PI,t);return S(t,18.1,21.7,[0,2.6,12],[0,7,-12],0.95,E(FROZ,{focus:[0.5,0.4],focusR:0.7,flash:fl(t,18.1,0.4)}));}],
 [21.7,25.6,t=>{piazza();tower(11,59);crowd(t,true);snowF(18.1);fw(t,true);const x=-2.5+(t-21.7)*0.3;return S(t,21.7,25.6,[x,1.9,-11.3],[x+1.5,1.4,-4],0.9,E(FROZ,{focus:[0.5,0.45]}));}],
 [25.6,29.7,t=>{piazza();tower(11,59);fw(t,true);snowF(18.1);return S(t,25.6,29.7,[2,1.2,6],[0,17,-25],0.95,E(FROZ,{focus:[0.5,0.3],focusR:0.8}));}],
 [29.7,31.8,t=>{piazza();tower(11,59);fw(t,true);snowF(18.1,false,1,3.5,160,6);LEOc(1.0,3.0,0,t,{pose:t=>Object.assign(idle(t),{hx:-0.15}),face:()=>({e:'shock',m:'o'})});return S(t,29.7,31.8,[1.0,1.35,5.6],[1.0,1.3,3.0],0.8,E(FROZ,{focus:[0.5,0.5]}));}],
 [31.8,33.3,t=>{piazza();tower(11,59);crowd(t,true);fw(t,true);snowF(18.1);const z=1.5-(t-31.8)*1.1;LEOc(0.2,z,Math.PI-0.3,t,{pose:t=>walkP(t,6),face:()=>({e:'sus',m:'flat'})});return S(t,31.8,33.3,[2.6,1.6,z-1.2],[0.2,1.2,z],0.85,E(FROZ,{focus:[0.5,0.5]}));}],
 [33.3,37.2,t=>{piazza();tower(11,59);crowd(t,true);fw(t,true);snowF(18.1);VECc(t);LEOc(3.6,0.2,2.5,t,{face:()=>({e:'shock',m:'o'})});return S(t,33.3,37.2,[2.2,1.6,3.2],[5.2,1.0,-2.0],0.85,E(NIGHT,{desat:0.35,focus:[0.62,0.55]}));}],
 [37.2,41.1,t=>{piazza();tower(11,59);fw(t,true);VECc(t,{face:t=>({e:'happy',m:talkM(t,[[37.2,40.6]],'smile')})});return S(t,37.2,41.1,[4.7,1.95,0.5],[5.45,1.8,-2.0],0.75,E(NIGHT,{desat:0.35,focus:[0.5,0.42]}));}],
 [41.1,43.6,t=>{piazza();tower(11,59);fw(t,true);LEOc(3.9,0.3,2.5,t,{face:()=>({e:'sus',m:'flat'})});return S(t,41.1,43.6,[5.0,1.4,-1.2],[3.9,1.3,0.3],0.8,E(NIGHT,{desat:0.35,focus:[0.5,0.45]}));}],
 [43.6,52.0,t=>{piazza();tower(11,59);fw(t,true);crowd(t,true);const point=t>48&&t<52;VECc(t,{pose:()=>Object.assign(sitChair(),point?{la:-2.3,lz:0.3}:{}),face:t=>({e:'neutral',m:talkM(t,[[43.6,46.6],[48,51.5]],'flat')})});LEOc(4.0,0.4,2.6,t,{face:()=>({e:'neutral',m:'flat'})});
   return t<48?S(t,43.6,48,[1.5,1.8,0.3],[4.8,1.4,-1.2],0.9,E(NIGHT,{desat:0.35,focus:[0.55,0.5]})):S(t,48,52,[6.7,1.85,0.2],[5.45,1.8,-2.0],0.75,E(NIGHT,{desat:0.35,focus:[0.5,0.42]}));}],
 [52.0,58.5,t=>{piazza();tower(11,59,0.7);crowd(t,true);fw(t,true);snowF(18.1);return S(t,52,58.5,[0,3.6,7.5],[0,10,-12],0.95,E(FROZ,{focus:[0.5,0.32],focusR:0.6}));}],
 [58.5,62.1,t=>{piazza();tower(11,59);VECc(t,{pose:()=>Object.assign(sitChair(),{ra:-1.4,rz:0.1}),face:()=>({e:'neutral',m:'smile'})});LEOc(4.6,-0.9,2.6,t,{pose:()=>({la:-1.3,lz:-0.1}),face:()=>({e:'shock',m:'o'})});
   keyObj(M4.mul(M4.T(5.2,1.3,-1.15),M4.Ry(-0.35)),0.2);glow(5.2,1.3,-1.0,0.8,'255,200,120');return S(t,58.5,62.1,[4.75,1.55,0.5],[5.25,1.35,-1.5],0.8,E(NIGHT,{desat:0.35,focus:[0.55,0.55]}));}],
 [62.1,65.2,t=>{B(0,1.5,0,1.1,0.55,0.05,'#fff',{tex:keyTex(),em:0.15});B(0,1.5,-0.05,1.25,0.7,0.05,'#4a3020');B(0.9,1.5,0,0.8,0.14,0.1,'#6a4a2a');B(0,-5,0,30,0.1,30,'#222');glow(0,1.5,0.3,t>64.1?0.9:0.4,'255,200,120');return S(t,62.1,65.2,[0,1.5,1.6-(t-62.1)*0.12],[0,1.5,0],0.75,E(NIGHT,{sky:['#05070e','#10141e'],desat:0.2,focus:[0.5,0.5],focusR:0.5,night:0.15}));}],
 [65.2,67.7,t=>{piazza();tower(11,59);crowd(t,true);fw(t,true);const z=-4-(t-65.2)*2.6;LEOc(0.2,z,Math.PI,t,{pose:t=>walkP(t,11),face:()=>({e:'shock',m:'open'})});return S(t,65.2,67.7,[1.5,3.2,z+5.5],[0,2.0,-11.5],0.9,E(FROZ,{focus:[0.5,0.5]}));}],
 [67.7,71.9,t=>{towerIn(t,0.0,true);const a=(t-67.7)*0.9+1.2,y=(t-67.7)*0.5+2.0;LEOc(Math.cos(a)*1.55,Math.sin(a)*1.55,-a-Math.PI/2,t,{y:y+0.1,pose:t=>walkP(t,9),face:()=>({e:'sus',m:'flat'})});
   const lx=Math.cos(a)*1.55,lz=Math.sin(a)*1.55;return S(t,67.7,71.9,[lx*0.5,y+1.6,6.8],[lx*0.7,y+0.9,0],0.9,E(INSIDE,{focus:[0.5,0.5]}));}],
 [71.9,76.7,t=>{bell(t,true);const hit=[71.9,74.2,75.3].some(h=>t>=h&&t<h+0.5);const r=S(t,71.9,76.7,[0,3.2,6],[0,4.5,0],0.85,E(INSIDE,{night:0.25,focus:[0.5,0.42],focusR:0.6}));if(hit)r.label='DONG!';const sh=hit?Math.sin(t*80)*0.04:0;r.p[0]+=sh;return r;}],
 [76.7,79.1,t=>{B(0,2.5,-2.2,3.6,3.6,0.1,'#fff',{tex:clockBack(),em:0.75});glow(0,2.5,-2.0,3.2,'255,210,140');B(0,-0.05,0,20,0.1,20,'#2e2a26');B(0,4,-2.4,8,10,0.2,'#3a322c',{pat:6});gear(-2.6,4.6,-1.6,1.0,0.3);gear(2.5,1.2,-1.6,0.8,0.1);
   LEOc(0.3,0.6,Math.PI-0.2,t,{pose:t=>Object.assign(idle(t),{hx:-0.1}),face:()=>({e:'shock',m:'o'})});const r=S(t,76.7,79.1,[1.2,1.3,3.6],[0,1.8,-1.5],0.85,E(INSIDE,{focus:[0.5,0.5],focusR:0.6}));if(t>77.6)r.label='10 / 12';return r;}],
 [79.1,83.6,t=>{B(0,2.5,-2.2,3.6,3.6,0.1,'#fff',{tex:clockBack(),em:0.75});glow(0,2.5,-2.0,3.2,'255,210,140');B(0,-0.05,0,20,0.1,20,'#2e2a26');B(0,4,-2.4,8,10,0.2,'#3a322c',{pat:6});
   B(0.9,1.1,-1.6,1.2,1.2,0.8,'#5a4a32');B(0.9,1.3,-1.18,0.2,0.2,0.04,'#111');const turn=t>80.5?(t-80.5)*1.5:0;keyObj(M4.mul(M4.T(0.9,1.3,-0.4),M4.Ry(Math.PI)),turn);gear(-0.6,1.5,-1.6,0.7,turn);gear(-1.6,2.6,-1.7,0.9,-turn*0.8);
   LEOc(0.9,0.0,Math.PI,t,{pose:()=>({la:-1.5,ra:-1.5,lz:-0.25,rz:-0.25}),face:()=>({e:'sus',m:'teeth'})});return S(t,79.1,83.6,[2.5,1.6,0.3],[0.6,1.3,-0.9],0.85,E(INSIDE,{focus:[0.45,0.5]}));}],
 [83.6,86.1,t=>{const st=[83.6,84.6,85.4];let turn=0;for(const s of st)turn+=cl((t-s)/0.35)*Math.PI*0.66;B(0,-0.05,0,20,0.1,20,'#2e2a26');B(0,1.3,-1.6,2.5,2.5,0.8,'#5a4a32');B(0,1.3,-1.18,0.2,0.2,0.04,'#111');keyObj(M4.mul(M4.T(0,1.3,-0.4),M4.Ry(Math.PI)),turn);gear(-1.0,2.2,-1.1,0.5,turn*1.5);gear(1.0,2.3,-1.1,0.6,-turn);
   glow(0,1.3,0,1.2,'255,190,110');const r=S(t,83.6,86.1,[0.7,1.6,0.9],[0,1.3,-0.5],0.8,E(INSIDE,{focus:[0.5,0.5],focusR:0.5}));r.label=t<84.6?'1':t<85.4?'2':'3';return r;}],
 [86.1,89.6,t=>{towerIn(t,t<88?0.6:3.0);return S(t,86.1,89.6,[0,6.5,2.6],[-0.5,7.5,-2.5],0.9,E(INSIDE,{focus:[0.5,0.5],focusR:0.7,flash:fl(t,88.0,0.5)}));}],
 [89.6,94.6,t=>{piazza();tower(12,0,0.8);crowd(t,false);fw(t,false,89.6);snowF(t);LEOc(1.0,3.0,Math.PI,t,{pose:t=>({la:-2.7,ra:-2.7,lz:0.3,rz:0.3,bob:Math.abs(Math.sin(t*6))*0.08})});return S(t,89.6,94.6,[0,2.4,12],[0,8,-12],0.95,E(NIGHT,{focus:[0.5,0.4],focusR:0.7,flash:fl(t,89.6,0.35)}));}],
 [94.6,97.3,t=>{piazza();tower(12,0);crowd(t,false);fw(t,false,89.6);snowF(t);return S(t,94.6,97.3,[-3.5,2.3,-11.6],[0,1.4,-3],0.9,E(NIGHT,{focus:[0.5,0.45]}));}],
 [97.3,101.1,t=>{piazza();tower(12,1);fw(t,false,89.6);snowF(t,false,5,-1,70,8);const z=Math.min(-0.4,1.5-(t-97.3)*1.0);LEOc(4.2,z,Math.PI-0.6,t,{pose:t=>t<99?walkP(t,6):idle(t),face:()=>({e:t<99.4?'neutral':'sad',m:'flat'})});
   return S(t,97.3,101.1,[2.6,1.7,3.6],[5.2,0.8,-2.0],0.85,E(NIGHT,{focus:[0.6,0.52]}));}],
 [101.1,105.9,t=>{piazza();tower(12,1);snowF(t,false,5.5,-2,50,4);letter(5.5,0.62,-2.1,letterTex('l_leo',['Grazie, Leo.','Ci vediamo tra','cento anni.'],true,false),{rx:-Math.PI/2+0.05,rz:-0.35});
   return S(t,101.1,105.9,[5.4,2.9,-0.9],[5.5,0.6,-2.1],0.8,E(NIGHT,{focus:[0.5,0.5],focusR:0.6}));}],
 [105.9,108.8,t=>{livingroom(0,0);const pale=t>107.4;character(C(NONNA2,{x:-0.5,z:-0.8,ry:0.45,skin:pale?'#f4f0ea':undefined,pose:t=>Object.assign(idle(t),{ra:-1.3,rz:0.1}),face:()=>({e:pale?'shock':'happy',m:pale?'o':'smile',blush:pale?false:undefined})}),t);
   LEOc(0.8,0.1,-2.2,t,{pose:()=>({ra:-1.3,rz:0.15}),face:()=>({e:'neutral',m:'flat'})});B(0.15,1.05,-0.35,0.35,0.26,0.02,'#f6efdc',{ry:0.5});
   return S(t,105.9,108.8,[-1.3,1.8,2.6],[0.1,1.55,-0.5],0.85,E(MORN,{focus:[0.5,0.45]}));}],
 [108.8,113.5,t=>{livingroom(0,0);B(-1.6,3.0,-2.82,1.1,1.35,0.06,'#4a3020');B(-1.6,3.0,-2.78,0.9,1.15,0.03,'#fff',{tex:portraitTex()});return S(t,108.8,113.5,[-1.6,3.0,1.2-(t-108.8)*0.18],[-1.6,3.0,-2.8],0.8,E(MORN,{focus:[0.5,0.48],focusR:0.6}));}],
 [113.5,TOTAL,t=>{tower(11,58,0.6);piazza();snowF(t,false,0,-9,60,10);const r=S(t,113.5,TOTAL,[0,11.5,-2.5+(113.5-t)*0.25],[0,12.6,-11.4],0.85,E(NIGHT,{focus:[0.5,0.45],focusR:0.6,fade:t>117.9?0.45:0}));
   if(t>117.9)r.label=t<120.0?'SEGUI':t<121.7?'C':t<123.3?'C  E':'C  E  L';return r;}],
];
