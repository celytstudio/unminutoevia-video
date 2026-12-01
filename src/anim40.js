const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,3.7,8.2,11.7,16.7,20.9,26.2];
const T=30.5;
const vd=[2.7,3.5,2.5,4.0,3.2,4.3,2.5];
const SUBS=[["MARIO È IN CIMA AL GETTO","ALTISSIMO"],
["DEVO SPEGNERE LA POMPA","MA LA MANOPOLA SI ROMPE"],
["ALLORA TAPPO IL TUBO","CON LE MANI"],
["IL GETTO SI ABBASSA","E MARIO CADE NELLA VASCA"],
["MA LA PRESSIONE CRESCE","E LE MIE MANI NON REGGONO"],
["IL TUBO SCOPPIA","E ADESSO, SUL GETTO, CI SONO IO"],null];
const DAYS=[null,null,null,null,null,null,null];
const lerp=(a,b,x)=>a+(b-a)*x, cl=x=>Math.max(0,Math.min(1,x)), ease=x=>x*x*(3-2*x);
const L3=(a,b,x)=>[0,1,2].map(i=>lerp(a[i],b[i],x));
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function seg(t){let k=0;for(let i=0;i<st.length;i++) if(t>=st[i]) k=i; return k;}
const RP=[0.2,0,0.0]; const face=(dx,dz)=>Math.atan2(-dx,dz);
function state(t){
  const k=seg(t), lt=t-st[k], d=(k<6?st[k+1]:T)-st[k], x=cl(lt/d), e=ease(x);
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
  const HP=[FP[0]+1.15,0.1,FP[2]+0.1]; S.uKneel=0;
  const spray=(c,amt)=>{ S.uPType=1; for(let i=0;i<14;i++){ const f=((i/14)+t*2.0)%1; const ang=i*2.4; S.uP[i*4]=c[0]+Math.cos(ang)*f*0.6; S.uP[i*4+1]=c[1]+Math.sin(f*Math.PI)*0.6*amt; S.uP[i*4+2]=c[2]+Math.sin(ang)*f*0.6; S.uP[i*4+3]=0.035*amt; } };
  const mtop=(u)=>{ const top=launch(u); S.uEyes=[FP[0],top+1.62,FP[2],1]; S.uDArm=2; return top; };
  if(k===0){ mtop(0.6+0.03*Math.sin(t*3)); S.uDial=0.3; tgt=[FP[0]+0.3,S.uEyes[1]-1.2,FP[2]]; cam=[FP[0]+0.8,tgt[1]+0.3,6.8]; shake=0.01; }
  if(k===1){ mtop(0.6); S.uChar=[2.45,0,0.5]; S.uCharRot=-0.9; S.uArm=1.4; S.uDial=lt<1.6?t*6:0.3; S.uEye=lt>1.6?1.4:1.0;
    cam=[1.2,1.6,4.8]; tgt=[1.6,0.7,-0.3]; if(lt>1.6) texts.push({text:'CRACK!',y:640,size:150,color:'#FF5A4A',scale:pop(lt-1.6)}); }
  if(k===2){ mtop(0.6); S.uChar=[HP[0]+0.05,0,HP[2]-0.5]; S.uCharRot=0; S.uKneel=1; S.uArm=1.6; S.uEye=1.3; cam=[1.6,1.4,3.6]; tgt=[1.3,0.5,-0.5]; }
  if(k===3){ const u=lerp(0.6,0.04,ease(cl(lt/2.4))); S.uChar=[HP[0]+0.05,0,HP[2]-0.5]; S.uCharRot=0; S.uKneel=1; S.uArm=1.6;
    if(lt<2.4){ mtop(u); } else { S.uGeyser=0; const f=cl((lt-2.4)/0.4); S.uEyes=[FP[0],lerp(1.15+0.24+1.62,0.75,f),FP[2],1]; S.uDArm=2; if(lt>2.8){ spray([FP[0],0.35,FP[2]],1); } }
    tgt=[FP[0]+0.4,Math.max(1.0,(S.uEyes[1]-1.0)*0.7+0.6),FP[2]]; cam=[FP[0]+1.0,tgt[1]+0.6,6.0];
    if(lt>2.7) texts.push({text:'SPLASH!',y:1050,size:140,color:'#7FD6FF',scale:pop(lt-2.7)}); }
  if(k===4){ S.uGeyser=0; S.uEyes=[FP[0],0.75,FP[2],1]; S.uDArm=lt%0.6<0.3?2:1.4; S.uChar=[HP[0]+0.05+0.03*Math.sin(t*50)*cl(lt/2),0,HP[2]-0.5]; S.uCharRot=0; S.uKneel=1; S.uArm=1.6; S.uEye=1.4;
    spray([HP[0],0.15,HP[2]],0.5+cl(lt/3)); cam=[1.5,1.4,3.6]; tgt=[1.2,0.5,-0.5]; shake=0.02*cl(lt/3); if(lt>1.8) texts.push({text:'NOOO!',y:640,size:140,color:'#FFFFFF',scale:pop(lt-1.8)}); }
  if(k>=5){ const tt=t-st[5]; S.uEyes=[FP[0],0.75,FP[2],1]; S.uDArm=2; S.uGeyPos=HP; const u=ease(cl((tt-0.3)/1.8)); S.uGeyser=Math.max(0.05,lerp(0.05,0.55,u));
    const top=HP[1]+S.uGeyser*6; S.uChar=[HP[0],top,HP[2]]; S.uCharRot=0; S.uArm=2.8; S.uEye=1.4; if(tt<0.4) flash=0.4*(1-tt/0.4);
    tgt=[HP[0]-0.2,Math.max(1.2,top+0.2),HP[2]]; cam=[HP[0]+0.3,tgt[1]+0.4,6.8]; shake=0.02; if(k===6) dark=0.15;
    if(k===5&&tt>0.3&&tt<1.6) texts.push({text:'BOOM!',y:1050,size:150,color:'#FFD23E',scale:pop(tt-0.3)}); }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:'LA FONTANA 2',y:250,size:100,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
  if(DAYS[k]){ texts.push({text:'GIORNO',y:215,size:46,color:'#FFD23E',alpha:cl(lt/0.2)}); texts.push({text:DAYS[k],y:330,size:170,color:'#FFFFFF',scale:pop(lt)}); }
  if(SUBS[k]){ const s0=st[k]+0.15, v=vd[k], a=SUBS[k][0].length, b=Math.max(1,SUBS[k][1].length), cut=SUBS[k][1]?v*a/(a+b):99;
    const r=t-s0; if(r>=0&&r<cut) texts.push({text:SUBS[k][0],y:1500,size:60,color:'#FFFFFF',alpha:cl(r/0.15)});
    else if(r>=cut) texts.push({text:SUBS[k][1],y:1500,size:60,color:'#FFD23E',alpha:cl((r-cut)/0.15)}); }
  if(k===6&&lt>0.4){ texts.push({text:'CONTINUA...',y:420,size:130,color:'#39FF6A',alpha:(Math.floor(lt*8)%7===0&&lt<1.6)?0.3:1});
    texts.push({text:'SCRIVI "TUBO" NEI COMMENTI PER IL FINALE',y:1480,size:66,color:'#FFD23E',scale:pop(lt-0.7)}); }
  for(let i=1;i<7;i++){const a=t-st[i]; if(a>=0&&a<0.2) flash=Math.max(flash,0.6*(1-a/0.2));}
  return {S,C:{texts,flash,dark}};
}
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1100,height:2900}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/scene31.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p40_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video40.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress40.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress40.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
