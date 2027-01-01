function speaking(t,ranges){for(const [a,b] of ranges)if(t>=a&&t<=b)return true;return false;}
const talkM=(t,r,base='smile')=>speaking(t,r)?(Math.floor(t*8)%2?'open':'o'):base;
// ---- sets ----
function house(x,z,col,ry=0,door='#f2c51b',roof='#8c3b2c'){const P=M4.mul(M4.T(x,0,z),M4.Ry(ry));const w=7,h=4.6,d=6;
 B(0,h/2,0,w,h,d,col,{P,pat:3});B(0,h,0,w/Math.SQRT2,w/Math.SQRT2,d-0.1,col,{P,rz:Math.PI/4,pat:3});
 const L=w/Math.SQRT2+1.2;B(-w/4-0.106-0.42,h+w/4+0.106-0.42,0,L,0.3,d+0.6,roof,{P,rz:Math.PI/4});B(w/4+0.106+0.42,h+w/4+0.106-0.42,0,L,0.3,d+0.6,roof,{P,rz:-Math.PI/4});
 B(0,h+w*0.27,d/2+0.02,0.9,0.9,0.1,'#ffffff',{P});B(0,h+w*0.27,d/2+0.06,0.6,0.6,0.1,'#7f98ad',{P});
 B(-0.4,1.15,d/2+0.05,1.3,2.3,0.12,door,{P});B(-0.4,1.15,d/2+0.02,1.6,2.55,0.08,'#ffffff',{P});
 for(const wx of [1.95,-2.6]){B(wx,2.3,d/2+0.03,1.5,1.6,0.08,'#ffffff',{P});B(wx,2.3,d/2+0.07,1.15,1.25,0.08,'#7f98ad',{P,em:0.2});}
 B(2.2,h+2.6,-1,0.7,1.6,0.7,'#b5523b',{P});B(-0.4,0.08,d/2+0.6,1.6,0.16,1.2,'#d0d0d0',{P});}
function tree(x,z,s=1){B(x,0.9*s,z,0.4*s,1.8*s,0.4*s,'#7a4a2a');B(x,2.3*s,z,1.9*s,1.4*s,1.9*s,'#4a6e30');B(x,3.2*s,z,1.3*s,0.9*s,1.3*s,'#58803a');}
function bush(x,z){B(x,0.45,z,1.3,0.9,1.0,'#4d7234');}
function fence(x0,x1,z){for(let x=x0;x<=x1;x+=0.55)B(x,0.5,z,0.12,1.0,0.12,'#ffffff');B((x0+x1)/2,0.7,z,x1-x0,0.1,0.06,'#ffffff');B((x0+x1)/2,0.35,z,x1-x0,0.1,0.06,'#ffffff');}
function lamp(x,z){B(x,2.2,z,0.18,4.4,0.18,'#2f4f3c');B(x,4.45,z+0.3,0.18,0.12,0.7,'#2f4f3c');B(x,4.3,z+0.6,0.4,0.25,0.4,'#fff3b0',{em:0.7});}
const HC=['#c9b89c','#b0634a','#d9d0c0','#8d9b86','#c4a077','#9fadb8'];
function street(o={}){B(0,-0.05,0,400,0.1,400,'#5b7d3a');B(0,0.01,0,400,0.04,6,'#4a4e57');
 for(let x=-100;x<100;x+=4)B(x,0.04,0,2,0.02,0.18,'#ffffff',{edge:0.01});
 B(0,0.08,-4.5,400,0.16,3,'#d9d9de',{pat:4});B(0,0.08,4.5,400,0.16,3,'#d9d9de',{pat:4});
 for(let i=-6;i<=6;i++){house(i*10,-12,HC[(i+60)%6],0);house(i*10+5,13,HC[(i+63)%6],Math.PI,['#7a3b2e','#3f5670','#5c4a36'][(i+60)%3]);fence(i*10-4.5,i*10-1.6,-7.2);fence(i*10+1,i*10+4.5,-7.2);bush(i*10+3.5,-8.2);
  if(i%2===0){lamp(i*10+5,-5.6);tree(i*10+5,-9);} else tree(i*10,8.5,1.1);}
 if(o.holes)for(const [x,z,s] of o.holes){B(x,0.035,z,s,0.03,s*0.7,'#2a2b30',{edge:0.2});}
}
function kitchen(){B(0,-0.05,0,30,0.1,30,'#eeeeee',{pat:1,C2:[0.6,0,0]});
 B(0,3,-3,16,6,0.3,'#f6e6c4');B(-6,3,0,0.3,6,12,'#f2dcb2');B(6,3,0,0.3,6,12,'#f2dcb2');B(0,1.5,-2.84,16,0.9,0.05,'#bfe3ef',{pat:4});
 B(-1,0.6,-2.4,6,1.2,1.1,'#ffffff');B(-1,1.25,-2.4,6.2,0.12,1.2,'#9aa0a8');B(0.2,1.28,-2.3,1.4,0.1,0.8,'#4d5258');B(0.2,1.6,-2.75,0.14,0.6,0.14,'#c8ccd2');B(0.2,1.85,-2.55,0.14,0.12,0.5,'#c8ccd2');
 B(-1,3.6,-2.6,6,1.4,0.7,'#e9a46a');for(let i=0;i<4;i++)B(-3.25+i*1.5,3.6,-2.24,1.3,1.2,0.04,'#f2b87e');
 B(3.8,1.9,-2.3,1.6,3.8,1.3,'#f0f0f0');B(4.4,2.4,-1.62,0.1,1.2,0.1,'#999');
 B(-4.4,3.4,-2.83,2,1.6,0.1,'#ffffff');B(-4.4,3.4,-2.8,1.7,1.3,0.1,'#8fd0ff',{em:0.3});
 B(2.2,1.0,0.9,2.2,0.12,1.4,'#c98b52');for(const [a,b] of [[1.2,0.3],[3.2,0.3],[1.2,1.5],[3.2,1.5]])B(a,0.5,b,0.12,1.0,0.12,'#a8703f');
 B(-5.84,2.5,0,0.05,1.6,1.4,'#ffffff');B(-5.82,2.5,0,0.05,1.3,1.1,'#8fd0ff',{em:0.3});}
function classroom(){B(0,-0.05,0,40,0.1,40,'#c98b52',{pat:2});B(0,3,-5,18,6,0.3,'#f5e9c8');B(0,0.6,-4.84,18,1.2,0.06,'#6fb38f');B(-8,3,0,0.3,6,14,'#efe0b8');B(8,3,0,0.3,6,14,'#efe0b8');
 const bt=canvasTex('board',512,256,(c,w,h)=>{c.fillStyle='#2f5d3e';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.fillStyle='#fff';c.font='bold 64px "Comic Relief", sans-serif';c.fillText('2 + 2 = 4',60,110);c.font='bold 48px "Comic Relief", sans-serif';c.fillText('NON SI DICONO',60,190);c.fillText('BUGIE!',360,240);});
 B(0,2.8,-4.82,6,2.6,0.1,'#6a4a2a');B(0,2.8,-4.76,5.6,2.3,0.1,'#2f5d3e',{tex:bt});
 const pc=['#e94b4b','#4bb04b','#3d8fe0','#f2c51b','#e94b4b'];for(let i=0;i<5;i++){B(-7+i*0.001+ (i<3?0:11.6)+ (i%3)*1.4,3.4,-4.8,1.0,1.0,0.06,'#ffffff');B(-7+(i<3?0:11.6)+(i%3)*1.4,3.4,-4.76,0.6,0.6,0.06,pc[i]);}
 // teacher desk
 B(0,0.85,-2.6,3,0.15,1.3,'#b07a46');B(0,0.42,-2.0,3,0.85,0.08,'#9a6a3a');B(-1.4,0.42,-2.6,0.12,0.85,1.2,'#9a6a3a');B(1.4,0.42,-2.6,0.12,0.85,1.2,'#9a6a3a');
}
function student(x,z,hair,shirt,hs,t,i){character({x,y:-0.55,z,ry:Math.PI,sc:0.62,hair,hairStyle:hs,shirt,pants:'#334',face:()=>({e:i%2?'neutral':'shock',m:'o',look:0})},t);
 B(x,0.7,z-0.55,1.4,0.1,0.9,'#c58f55');B(x,0.4,z-0.95,1.4,0.6,0.06,'#a5733f');for(const s of [-0.6,0.6])B(x+s,0.35,z-0.55,0.08,0.7,0.08,'#4a6fa5');}
function cat(x,z,ry,t,sc=1,walk=true){const P=M4.mul(M4.T(x,0,z),M4.mul(M4.Ry(ry),M4.S(sc,sc,sc)));const ph=walk?Math.sin(t*9):0;
 for(const [a,b,s] of [[-0.18,0.3,1],[0.18,0.3,-1],[-0.18,-0.3,-1],[0.18,-0.3,1]]){let L=M4.mul(P,M4.mul(M4.T(a,0.35,b),M4.Rx(ph*0.45*s)));box(M4.mul(L,M4.T(0,-0.17,0)),0.16,0.34,0.16,'#e8893a');}
 box(M4.mul(P,M4.T(0,0.52,0)),0.52,0.36,0.95,'#f0953f');box(M4.mul(P,M4.T(0,0.53,0.1)),0.53,0.1,0.2,'#c86e25');box(M4.mul(P,M4.T(0,0.53,-0.2)),0.53,0.1,0.2,'#c86e25');
 const Hm=M4.mul(P,M4.mul(M4.T(0,0.8,0.55),M4.Rx(Math.sin(t*3)*0.05)));
 const ct=canvasTex('catface',256,256,(c)=>{c.fillStyle='#fff';for(const x of [76,180]){c.beginPath();c.ellipse(x,110,30,34,0,0,7);c.fill();c.fillStyle='#7bd14a';c.beginPath();c.ellipse(x,114,20,28,0,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.ellipse(x,114,6,22,0,0,7);c.fill();c.fillStyle='#fff';}
  c.fillStyle='#f27a9a';c.beginPath();c.moveTo(114,160);c.lineTo(142,160);c.lineTo(128,176);c.fill();c.strokeStyle='#3a2010';c.lineWidth=6;c.beginPath();c.moveTo(128,176);c.quadraticCurveTo(110,200,94,186);c.moveTo(128,176);c.quadraticCurveTo(146,200,162,186);c.stroke();
  c.lineWidth=3;for(const s of [-1,1]){for(const k of [-12,0,12]){c.beginPath();c.moveTo(128+s*40,176+k*0.3);c.lineTo(128+s*110,168+k);c.stroke();}}});
 box(Hm,0.52,0.46,0.44,'#f0953f',{tex:ct});box(M4.mul(Hm,M4.T(-0.17,0.3,0)),0.13,0.16,0.1,'#f0953f');box(M4.mul(Hm,M4.T(0.17,0.3,0)),0.13,0.16,0.1,'#f0953f');
 box(M4.mul(P,M4.mul(M4.T(0,0.75,-0.55),M4.Rx(-0.9+Math.sin(t*4)*0.2))),0.1,0.1,0.6,'#e8893a');}
function shoebox(x,z){B(x,0.4,z,1.6,0.8,1.0,'#c48a52');B(x,0.82,z+0.02,1.5,0.06,0.9,'#3b2716');B(x-0.3,0.95,z-0.62,1.7,0.2,1.1,'#d69a5e',{rx:-1.1});
 const lt=canvasTex('shoelbl',256,128,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(20,20,216,88);c.fillStyle='#d33';c.font='bold 40px "Archivo Black"';c.fillText('SCARPE',38,82);});B(x,0.42,z+0.51,1.0,0.5,0.03,'#ffffff',{tex:lt});
 B(x+0.45,0.3,z+0.51,0.24,0.4,0.04,'#7a4a2a');}

// ---- cast ----
const DAD={hair:'#1c1c1c',hairStyle:'mop',shirt:'#d8322f',pants:'#2b3f73',eye:'#6b3e1f',sc:1.15};
const MOM={hair:'#b23bd6',hairStyle:'mohawk',shirt:'#f37fae',pants:'#5a3f7a',eye:'#3c8a3c',apron:'#ffffff',sc:1.0};
const KID={hair:'#e77a1e',hairStyle:'spiky',shirt:'#2f7fe0',stripe:'#ffffff',pants:'#3b3b46',eye:'#2f8fe8',faceBase:{freck:true},sc:0.62};
const TEACH={hair:'#6b3d1f',hairStyle:'bun',shirt:'#8a59c9',pants:'#3a3a52',faceBase:{glasses:true},eye:'#3b6fb5'};
const MAYOR={hair:'#9a9a9a',hairStyle:'bald',shirt:'#43464f',sleeve:'#43464f',pants:'#33353c',tie:'#c8262a',collar:'#ffffff',sash:'#e8c032',faceBase:{glasses:true,stache:'#8a8a8a'},eye:'#6b3e1f'};
const NONNA={hair:'#d9d9d9',hairStyle:'bun',shirt:'#e86fa0',pants:'#e86fa0',shoes:'#7a3a2a',faceBase:{glasses:true},eye:'#3b6fb5'};
const NEIGH={hair:'#7a4a1f',hairStyle:'mop',shirt:'#3aa35a',pants:'#5b4733',eye:'#3b6fb5'};
function C(base,o){return Object.assign({},base,o);}
const idle=(t,ph=0)=>({bob:Math.sin(t*2.2+ph)*0.012,la:Math.sin(t*1.7+ph)*0.05,ra:-Math.sin(t*1.7+ph)*0.05,lz:0.05,rz:0.05,hy:Math.sin(t*0.9+ph)*0.06});
const walkP=(t,sp=7)=>({bob:Math.abs(Math.sin(t*sp))*0.06,ll:Math.sin(t*sp)*0.55,rl:-Math.sin(t*sp)*0.55,la:-Math.sin(t*sp)*0.5,ra:Math.sin(t*sp)*0.5,lz:0.05,rz:0.05});
const shrink=(t,t0,a,b,d=0.35)=>mix(a,b,ease((t-t0)/d))*(1+0.12*Math.sin(cl((t-t0)/d)*Math.PI));

function cam(t,a,b,p0,p1,l0,l1,fov=0.9){const k=ease((t-a)/(b-a));return {p:mixv(p0,p1,k),l:mixv(l0,l1,k),fov};}

// ---- captions ----
const CAPCOL=['#ffffff','#7dff4a','#ffe23a','#4ee6ff'];
function caption(t){let w=null,i=0;for(let k=0;k<WORDS.length;k++){const [a,b,s]=WORDS[k];if(t>=a&&t<b+0.12&&(k===WORDS.length-1||t<WORDS[k+1][0])){w=s;i=k;break;}}
 if(!w)return;const a=WORDS[i][0];const pop=1+0.18*Math.max(0,1-(t-a)/0.12);const key=KEY.has(w.replace(/[,.:]/g,''));const col=key?CAPCOL[1+(i%3)]:'#ffffff';
 ctx.save();ctx.translate(W/2,1430);ctx.scale(pop,pop);let fs=key?132:112;ctx.font=`${fs}px "Archivo Black"`;w=w.replace(/[«».,:]/g,'');const tw=ctx.measureText(w.toUpperCase()).width;if(tw>W-120){fs*=(W-120)/tw;ctx.font=`${fs}px "Archivo Black"`;}
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=fs*0.24;ctx.strokeStyle='#000';ctx.strokeText(w.toUpperCase(),0,0);ctx.fillStyle=col;ctx.fillText(w.toUpperCase(),0,0);ctx.restore();}
function overlay(t){caption(t);
 ctx.font='54px "Archivo Black"';ctx.textAlign='right';ctx.textBaseline='top';ctx.lineWidth=10;ctx.strokeStyle='#000';ctx.strokeText('CeL',W-50,70);ctx.fillStyle='#FFD21A';ctx.fillText('CeL',W-50,70);
 if(t<TITLE[2]){const a=Math.min(1,t/0.3)*Math.min(1,(TITLE[2]-t)/0.3);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='76px "Archivo Black"';ctx.lineWidth=16;ctx.strokeText(TITLE[0],W/2,260);ctx.strokeText(TITLE[1],W/2,350);ctx.fillStyle='#fff';ctx.fillText(TITLE[0],W/2,260);ctx.fillStyle='#FFD21A';ctx.fillText(TITLE[1],W/2,350);ctx.globalAlpha=1;}
 if(t>END_T){const a=Math.min(1,(t-END_T)/0.4);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='110px "Archivo Black"';ctx.lineWidth=22;const et=(typeof END_TXT!=='undefined')?END_TXT:'PARTE 2?';ctx.strokeText(et,W/2,300);ctx.fillStyle='#FFD21A';ctx.fillText(et,W/2,300);ctx.globalAlpha=1;}
}
// cut flash
let GLOW=[];function glow(x,y,z,r,col='255,230,140'){GLOW.push([x,y,z,r,col]);}
function draw(t){DL=[];ZZ=[];GLOW=[];let sh=SHOTS[SHOTS.length-1];for(const s of SHOTS)if(t>=s[0]&&t<s[1]){sh=s;break;}
 const cm=sh[2](t);render(cm,cm.sky||null,cm.l);ctx.drawImage(glc,0,0);if(cm.night>0){ctx.fillStyle=`rgba(6,12,45,${cm.night})`;ctx.fillRect(0,0,W,H);}
 if(cm.night>0.05){ctx.globalCompositeOperation='lighter';for(const [x,y,z,r,col] of GLOW){const q=proj([x,y,z]);if(!q)continue;const rr=r*900/q[2];const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],rr);g.addColorStop(0,`rgba(${col},${0.8*cm.night/0.6})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(q[0],q[1],rr,0,7);ctx.fill();}ctx.globalCompositeOperation='source-over';}
 drawZZ();overlay(t);
 const since=t-sh[0];if(since<0.08&&sh[0]>0){ctx.fillStyle=`rgba(255,255,255,${0.35*(1-since/0.08)})`;ctx.fillRect(0,0,W,H);}
 return out.toDataURL('image/jpeg',0.92);}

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
