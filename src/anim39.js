const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,4.3,7.0,9.7,14.0,17.0,20.2,24.6];
const T=29.0;
const vd=[3.2,2.2,2.2,3.8,2.4,2.6,3.7,2.6];
const SUBS=[["HO COSTRUITO UNA FONTANA IN GIARDINO","TROPPO POTENTE"],
["LA VASCA",""],
["LA COLONNA",""],
["ATTACCO UNA POMPA","UNA POMPA MOLTO GRANDE"],
["ACCENDO","ESCE UN BEL GETTO D'ACQUA"],
["MARIO SI AVVICINA","PER GUARDARE MEGLIO"],
["POI LA POMPA VA AL MASSIMO","E IL GETTO LANCIA MARIO IN CIELO"],null];
const DAYS=[null,"1","2","3",null,null,null,null];
const lerp=(a,b,x)=>a+(b-a)*x, cl=x=>Math.max(0,Math.min(1,x)), ease=x=>x*x*(3-2*x);
const L3=(a,b,x)=>[0,1,2].map(i=>lerp(a[i],b[i],x));
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function seg(t){let k=0;for(let i=0;i<st.length;i++) if(t>=st[i]) k=i; return k;}
const RP=[0.2,0,0.0]; const face=(dx,dz)=>Math.atan2(-dx,dz);
function state(t){
  const k=seg(t), lt=t-st[k], d=(k<7?st[k+1]:T)-st[k], x=cl(lt/d), e=ease(x);
  const S={uTime:t,uDepth:0.001,uNight:0,uChar:[-0.8,0,0.8],uCharRot:0.6,uArm:0.3,uBob:0,uShovel:0,uKneel:0,uFlash:0,uExc:[0,0,0,0],uExcArm:0,uGeyser:0,uPipeBroken:0,uHatch:0,uGreen:0,uLadder:0,
    uP:new Array(56).fill(0),uPType:2,uEye:0.7,uRocket:[0,0,0,0],uRocketV:0,uFire:0,uTilt:0,uHelm:0,uCola:0,uGeyPos:[0,0,0],
    uTree:[0,0,0,0],uBend:0,uTHStage:0,uLift:0,uHutPos:[100,0,0],uHutRot:0,uHutFly:0,uEyes:[0,0,0,0],uDArm:0,uRobe:1,
    uCat:[0,0,0,0],uCatA:0,uCatBig:0,uCatFlip:0,uProj:[0,0,0,0],uProjT:0,
    uCat2:[0,0,0,0],uCatA2:0,uCatBig2:0,uCatFlip2:0,uProj2:[0,0,0,0],uProjT2:0,
    uTramp:[0,0,0,0],uTramp2:0,uTrampDip:0,uCloud:[0,0,0,0],
    uSnow:[0,0,0,0],uSnowRot:0,uSnowSmile:0,uSnowG:0,uSnowHead:1,uSnow2:[0,0,0,0],uSnowRot2:0,uArmy:[0,0,0,0],uArmyRot:0,uBall:[0,0,0,0],uBall2:[0,0,0,0],
    uPool:0,uWater:0,uLadderP:0,uTiles:0,uHatchY:-0.4,uFurn:0,uHatchOpen:0,uParty:0,uCake:[0,0,0,0],uPump:[0,0,0,0],uSprout:0,uPDoor:0,uMini:[0,0,0,0],uMiniT:0,uFace:0,uLantern:0,uWink:0,
    uBal:[0,0,0,0],uInflate:0,uFireB:0};
  let cam=[0.4,1.8,7.5], tgt=[0.7,1.0,-0.6], shake=0;
  const pop=(a)=>{const p=cl(a/0.25);return p<0.7?lerp(0.3,1.12,p/0.7):lerp(1.12,1,(p-0.7)/0.3);};
  const texts=[]; let flash=0, dark=0;
  const flame=(c)=>{ S.uPType=2; for(let i=0;i<14;i++){ const ph=(t*1.8+rnd(i))%1; S.uP[i*4]=c[0]+(rnd(i+3)-0.5)*0.12; S.uP[i*4+1]=c[1]+ph*0.5; S.uP[i*4+2]=c[2]+(rnd(i+5)-0.5)*0.12; S.uP[i*4+3]=0.04*(1-ph); } };
  const inBasket=(by,bx,bz)=>{ S.uChar=[bx,by+0.08,bz+0.05]; S.uCharRot=0.2; };
  const FP=[0.2,0,-0.6]; S.uFount=[FP[0],FP[1],FP[2],3]; S.uMill=[0,0,0,0]; S.uSlide=[0,0,0,0]; S.uRobot=[0,0,0,0]; S.uDial=2.6;
  S.uGeyPos=[FP[0],FP[1]+1.15,FP[2]]; S.uGeyser=0;
  S.uChar=[2.1,0,0.5]; S.uCharRot=-0.8; S.uArm=0.4; S.uEye=0.9; S.uRobe=1; S.uDArm=0.3; S.uEyes=[0,0,0,0];
  const jet=(hh)=>{ S.uPType=1; for(let i=0;i<14;i++){ const f=((i/14)+t*1.3)%1; const ang=i*2.4; const rr=f*0.45; S.uP[i*4]=FP[0]+Math.cos(ang)*rr; S.uP[i*4+1]=FP[1]+1.15+Math.sin(f*Math.PI)*hh; S.uP[i*4+2]=FP[2]+Math.sin(ang)*rr; S.uP[i*4+3]=0.04; } };
  const launch=(u)=>{ const h=u*6; S.uGeyser=Math.max(0.05,u); return FP[1]+1.15+h; };
  if(k===0){ const u=ease(cl((lt-0.4)/1.6)); const top=launch(lerp(0.25,0.6,u)); S.uEyes=[FP[0],top+1.62,FP[2],1]; S.uDArm=2; S.uArm=2.6; S.uEye=1.3; S.uDial=0.5;
    tgt=[FP[0]+0.3,S.uEyes[1]-1.2,FP[2]]; cam=[FP[0]+0.8,tgt[1]+0.3,6.8]; shake=0.02; }
  if(k===1){ S.uFount[3]=1; S.uChar=[1.4,0,0.6]; S.uCharRot=0.6; S.uArm=lt%0.8<0.4?1.6:1.2; cam=[0.6,1.7,4.6]; tgt=[0.4,0.5,-0.5]; }
  if(k===2){ S.uFount[3]=lt<0.5?1:2; if(lt>0.5&&lt<0.7) flash=0.4; S.uChar=[1.4,0,0.6]; S.uCharRot=0.6; S.uArm=lt>0.5?2.6:1.0; S.uEye=lt>0.5?1.2:0.9; cam=[0.6,1.7,4.6]; tgt=[0.4,0.7,-0.5]; }
  if(k===3){ S.uFount[3]=lt<0.6?2:3; if(lt>0.6&&lt<0.8) flash=0.4; S.uChar=[2.4,0,0.6]; S.uCharRot=-0.6; S.uArm=lt>0.6?1.6:0.6;
    cam=L3([0.9,1.6,4.6],[1.6,1.3,3.2],e); tgt=[1.6,0.5,-0.4]; if(lt>1.6) texts.push({text:'MOLTO GRANDE!',y:640,size:110,color:'#FFD23E',scale:pop(lt-1.6)}); }
  if(k===4){ jet(0.6*cl(lt/0.6)); S.uDial=lerp(2.6,1.8,cl(lt/1)); S.uChar=[2.1,0,0.6]; S.uCharRot=-0.4; S.uArm=lt>0.8?2.6:1.2; S.uEye=1.1; cam=[0.7,1.8,4.8]; tgt=[0.4,0.9,-0.5]; }
  if(k===5){ jet(0.6); S.uDial=1.8; const f=ease(cl(lt/1.8)); S.uEyes=[lerp(-1.8,-0.75,f),1.55+0.06*Math.abs(Math.sin(t*10))*(1-f),lerp(0.6,-0.3,f),1]; S.uDArm=lt>2?1:0.3;
    S.uChar=[2.1,0,0.6]; S.uCharRot=-0.4; cam=[0.4,1.8,5.0]; tgt=[0.0,1.1,-0.4]; }
  if(k>=6){ const tt=t-st[6]; S.uDial=tt<0.6?lerp(1.8,0.3,tt/0.6):0.3+0.05*Math.sin(t*40);
    if(tt<0.9){ jet(0.6+tt); S.uEyes=[lerp(-0.75,FP[0],cl(tt/0.9)),1.55+cl(tt/0.9)*0.2,lerp(-0.3,FP[2],cl(tt/0.9)),1]; S.uDArm=1; }
    else { const u=ease(cl((tt-0.9)/1.6)); const top=launch(lerp(0.15,0.75,u)); S.uEyes=[FP[0],top+1.62,FP[2],1]; S.uDArm=2; }
    S.uChar=[2.1,0,0.6]; S.uCharRot=-0.4; S.uArm=2.6; S.uEye=1.4;
    tgt=[FP[0]+0.3,Math.max(1.2,S.uEyes[1]-1.3),FP[2]]; cam=[FP[0]+0.9,tgt[1]+0.3,6.8]; shake=0.02; if(k===7) dark=0.15;
    if(k===6&&tt>1.2) texts.push({text:'SPLASH!',y:1050,size:140,color:'#7FD6FF',scale:pop(tt-1.2)}); }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:'LA FONTANA',y:250,size:100,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
  if(DAYS[k]){ texts.push({text:'GIORNO',y:215,size:46,color:'#FFD23E',alpha:cl(lt/0.2)}); texts.push({text:DAYS[k],y:330,size:170,color:'#FFFFFF',scale:pop(lt)}); }
  if(SUBS[k]){ const s0=st[k]+0.15, v=vd[k], a=SUBS[k][0].length, b=Math.max(1,SUBS[k][1].length), cut=SUBS[k][1]?v*a/(a+b):99;
    const r=t-s0; if(r>=0&&r<cut) texts.push({text:SUBS[k][0],y:1500,size:60,color:'#FFFFFF',alpha:cl(r/0.15)});
    else if(r>=cut) texts.push({text:SUBS[k][1],y:1500,size:60,color:'#FFD23E',alpha:cl((r-cut)/0.15)}); }
  if(k===7&&lt>0.4){ texts.push({text:'CONTINUA...',y:420,size:130,color:'#39FF6A',alpha:(Math.floor(lt*8)%7===0&&lt<1.6)?0.3:1});
    texts.push({text:'SCRIVI "ACQUA" NEI COMMENTI PER LA PARTE 2',y:1480,size:66,color:'#FFD23E',scale:pop(lt-0.7)}); }
  for(let i=1;i<8;i++){const a=t-st[i]; if(a>=0&&a<0.2) flash=Math.max(flash,0.6*(1-a/0.2));}
  return {S,C:{texts,flash,dark}};
}
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1100,height:2900}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/scene31.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p39_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video39.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress39.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress39.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
