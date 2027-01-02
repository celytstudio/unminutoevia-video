// ===== Post-processing v2 (stile cinematografico): DOF, bloom, grading, vignetta, grana, camera a mano, sottotitoli a gruppi =====
function cam(t,a,b,p0,p1,l0,l1,fov=0.9){const k=ease((t-a)/(b-a));const p=mixv(p0,p1,k),l=mixv(l0,l1,k);
 p[0]+=Math.sin(t*0.8)*0.025;p[1]+=Math.sin(t*1.1+1)*0.018;l[0]+=Math.sin(t*0.6+2)*0.02;l[1]+=Math.sin(t*0.9)*0.015;return {p,l,fov};}
const SMALL=document.createElement('canvas');SMALL.width=270;SMALL.height=480;const smx=SMALL.getContext('2d');
const SH=document.createElement('canvas');SH.width=W;SH.height=H;const shx=SH.getContext('2d');
const NOISE=document.createElement('canvas');NOISE.width=256;NOISE.height=256;{const nx=NOISE.getContext('2d');const id=nx.createImageData(256,256);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}nx.putImageData(id,0,0);}
function postFX(t,cm){
 // blurred background
 smx.filter='blur(1.6px)';smx.drawImage(glc,0,0,270,480);smx.filter='none';
 ctx.imageSmoothingEnabled=true;ctx.drawImage(SMALL,0,0,W,H);
 // sharp focus area
 const f=cm.focus||[0.5,0.42],fr=(cm.focusR||0.36)*1.35;shx.globalCompositeOperation='source-over';shx.clearRect(0,0,W,H);shx.drawImage(glc,0,0);
 shx.globalCompositeOperation='destination-in';const g=shx.createRadialGradient(f[0]*W,f[1]*H,H*fr*0.55,f[0]*W,f[1]*H,H*fr*1.35);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');shx.fillStyle=g;shx.fillRect(0,0,W,H);
 ctx.drawImage(SH,0,0);
 // bloom
 ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=0.16;ctx.filter='brightness(1.05) contrast(1.3)';ctx.drawImage(SMALL,0,0,W,H);ctx.restore();ctx.filter='none';
 // grading: warm highlights / teal shadows
 ctx.save();ctx.globalCompositeOperation='soft-light';if(cm.night){ctx.fillStyle='rgba(40,90,140,0.35)';ctx.fillRect(0,0,W,H);}ctx.restore();
}
function postFinish(t){
 const v=ctx.createRadialGradient(W/2,H*0.45,H*0.32,W/2,H*0.5,H*0.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.5)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=0.035;const ox=Math.floor(Math.random()*256),oy=Math.floor(Math.random()*256);ctx.translate(-ox,-oy);ctx.fillStyle=ctx.createPattern(NOISE,'repeat');ctx.fillRect(0,0,W+256,H+256);ctx.restore();}
// --- sottotitoli a gruppi di 2-3 parole, minuscolo, parole chiave in giallo
let CHUNKS=null;
function buildChunks(){CHUNKS=[];for(const [a,b,s] of SEG){const ws=s.split(' ');const n=Math.ceil(ws.length/2);const groups=[];for(let i=0;i<n;i++){groups.push(ws.slice(Math.round(i*ws.length/n),Math.round((i+1)*ws.length/n)));}
 const tot=ws.reduce((q,w)=>q+w.length+1.5,0);let t=a;for(const gp of groups){const d=(b-a)*gp.reduce((q,w)=>q+w.length+1.5,0)/tot;CHUNKS.push([t,t+d,gp]);t+=d;}}}
function caption(t){if(!CHUNKS)buildChunks();let c=null;for(let k=0;k<CHUNKS.length;k++){const [a,b]=CHUNKS[k];const nx=k<CHUNKS.length-1?CHUNKS[k+1][0]:1e9;if(t>=a&&t<Math.min(b+0.25,nx)){c=CHUNKS[k];break;}}
 if(!c)return;const pop=1+0.08*Math.max(0,1-(t-c[0])/0.1);let fs=104;ctx.font=`${fs}px "Archivo Black"`;
 const words=c[2].map(w=>w.replace(/[«»]/g,''));const sp=fs*0.28;const widths=words.map(w=>ctx.measureText(w.toUpperCase()).width);let tw=widths.reduce((a,b)=>a+b,0)+sp*(words.length-1);
 if(tw>W-120){const k=(W-120)/tw;fs*=k;ctx.font=`${fs}px "Archivo Black"`;for(let i=0;i<widths.length;i++)widths[i]*=k;tw*=k;}
 ctx.save();ctx.translate(W/2,1420);ctx.scale(pop,pop);ctx.textBaseline='middle';ctx.textAlign='left';ctx.lineJoin='round';let x=-tw/2;
 words.forEach((w,i)=>{const key=KEY.has(w.replace(/[,.:!?]/g,''));const s=w.toUpperCase();ctx.lineWidth=fs*0.24;ctx.strokeStyle='#1a1030';ctx.strokeText(s,x,fs*0.08);ctx.strokeText(s,x,0);let gr=ctx.createLinearGradient(0,-fs*0.5,0,fs*0.5);if(key){gr.addColorStop(0,'#9ff8ff');gr.addColorStop(1,'#2fb4ff');}else{gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#e8eef8');}ctx.fillStyle=gr;ctx.fillText(s,x,0);x+=widths[i]*1+sp;});ctx.restore();}
function overlay(t){caption(t);
 if(window.CM&&CM.label){ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='120px "Archivo Black"';ctx.lineWidth=18;ctx.strokeStyle='rgba(0,0,0,0.85)';ctx.strokeText(CM.label,W/2,560);ctx.fillStyle='#fff';ctx.fillText(CM.label,W/2,560);ctx.restore();}
 ctx.font='46px "Archivo Black"';ctx.textAlign='right';ctx.textBaseline='top';ctx.lineWidth=9;ctx.strokeStyle='rgba(0,0,0,0.8)';ctx.strokeText('CeL',W-50,118);ctx.fillStyle='#FFD21A';ctx.fillText('CeL',W-50,118);
 if(t<TITLE[2]){const a=Math.min(1,t/0.3)*Math.min(1,(TITLE[2]-t)/0.4);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='70px "Archivo Black"';ctx.lineWidth=14;ctx.strokeStyle='#000';ctx.strokeText(TITLE[0],W/2,250);ctx.strokeText(TITLE[1],W/2,335);ctx.fillStyle='#fff';ctx.fillText(TITLE[0],W/2,250);ctx.fillStyle='#ffe14a';ctx.fillText(TITLE[1],W/2,335);ctx.globalAlpha=1;}
 if(t>END_T){const a=Math.min(1,(t-END_T)/0.4);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='100px "Archivo Black"';ctx.lineWidth=20;ctx.strokeStyle='#000';const et=(typeof END_TXT!=='undefined')?END_TXT:'PARTE 2?';ctx.strokeText(et,W/2,300);ctx.fillStyle='#ffe14a';ctx.fillText(et,W/2,300);ctx.globalAlpha=1;}}
function draw(t){DL=[];ZZ=[];GLOW=[];let sh=SHOTS[SHOTS.length-1];for(const s of SHOTS)if(t>=s[0]&&t<s[1]){sh=s;break;}
 const cm=sh[2](t);window.CM=cm;render(cm,cm.sky||null,cm.l);postFX(t,cm);
 if(cm.night>0){ctx.fillStyle=`rgba(6,12,45,${cm.night})`;ctx.fillRect(0,0,W,H);}
 if(cm.night>0.05){ctx.globalCompositeOperation='lighter';for(const [x,y,z,r,col] of GLOW){const q=proj([x,y,z]);if(!q)continue;const rr=r*900/q[2];const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],rr);g.addColorStop(0,`rgba(${col},${0.8*cm.night/0.6})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(q[0],q[1],rr,0,7);ctx.fill();}ctx.globalCompositeOperation='source-over';}
 if(cm.flash){ctx.fillStyle=`rgba(255,250,235,${cm.flash})`;ctx.fillRect(0,0,W,H);}if(cm.fade){ctx.fillStyle=`rgba(0,0,0,${cm.fade})`;ctx.fillRect(0,0,W,H);}
 drawZZ();postFinish(t);ctx.fillStyle='#000';ctx.fillRect(0,0,W,96);ctx.fillRect(0,H-96,W,96);overlay(t);
 const since=t-sh[0];if(since<0.12&&sh[0]>0){ctx.fillStyle=`rgba(0,0,0,${0.5*(1-since/0.12)})`;ctx.fillRect(0,0,W,H);}
 return out.toDataURL('image/jpeg',0.92);}
