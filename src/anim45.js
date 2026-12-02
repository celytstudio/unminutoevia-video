const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,4.5,8.1,11.9,16.9,20.3,24.0,28.0];
const T=32.4;
const vd=[3.8,2.9,3.1,4.3,2.7,3.0,3.3,2.9];
const SUBS=[["HO GONFIATO UN PALLONE GIGANTE","TROPPO GIGANTE"],
["COMPRO UN PALLONE","DA SPIAGGIA"],
["LO GONFIO","E CRESCE"],
["LO GONFIO ANCORA","PIÙ ALTO DI ME"],
["MARIO LO VEDE","E DICE: È BELLISSIMO"],
["POI ARRIVA IL VENTO","E IL PALLONE PARTE"],
["ROTOLA VERSO MARIO","E MARIO SCAPPA"],null];
const DAYS=[null,'1','2','3',null,null,null,null];
const lerp=(a,b,x)=>a+(b-a)*x, cl=x=>Math.max(0,Math.min(1,x)), ease=x=>x*x*(3-2*x);
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function seg(t){let k=0;for(let i=0;i<st.length;i++) if(t>=st[i]) k=i; return k;}
function state(t){
  const NS=st.length, k=seg(t), lt=t-st[k], d=(k<NS-1?st[k+1]:T)-st[k], x=cl(lt/d), e=ease(x);
  const S={uTime:t,uDepth:0.001,uNight:0,uChar:[-0.8,0,0.8],uCharRot:0.6,uArm:0.3,uBob:0,uShovel:0,uKneel:0,uFlash:0,uExc:[0,0,0,0],uExcArm:0,uGeyser:0,uPipeBroken:0,uHatch:0,uGreen:0,uLadder:0,
    uP:new Array(56).fill(0),uPType:2,uEye:0.7,uRocket:[0,0,0,0],uRocketV:0,uFire:0,uTilt:0,uHelm:0,uCola:0,uGeyPos:[0,0,0],
    uTree:[0,0,0,0],uBend:0,uTHStage:0,uLift:0,uHutPos:[100,0,0],uHutRot:0,uHutFly:0,uEyes:[0,0,0,0],uDArm:0,uRobe:1,
    uCat:[0,0,0,0],uCatA:0,uCatBig:0,uCatFlip:0,uProj:[0,0,0,0],uProjT:0,
    uCat2:[0,0,0,0],uCatA2:0,uCatBig2:0,uCatFlip2:0,uProj2:[0,0,0,0],uProjT2:0,
    uTramp:[0,0,0,0],uTramp2:0,uTrampDip:0,uCloud:[0,0,0,0],
    uSnow:[0,0,0,0],uSnowRot:0,uSnowSmile:0,uSnowG:0,uSnowHead:1,uSnow2:[0,0,0,0],uSnowRot2:0,uArmy:[0,0,0,0],uArmyRot:0,uBall:[0,0,0,0],uBall2:[0,0,0,0],
    uPool:0,uWater:0,uLadderP:0,uTiles:0,uHatchY:-0.4,uFurn:0,uHatchOpen:0,uParty:0,uCake:[0,0,0,0],uPump:[0,0,0,0],uSprout:0,uPDoor:0,uMini:[0,0,0,0],uMiniT:0,uFace:0,uLantern:0,uWink:0,
    uBal:[0,0,0,0],uInflate:0,uFireB:0};
  S.uSwing=[0,0,0,0]; S.uSwingA=0; S.uFount=[0,0,0,0]; S.uMill=[0,0,0,0]; S.uSlide=[0,0,0,0]; S.uRobot=[0,0,0,0];
  let cam=[0.4,1.8,7.5], tgt=[0.4,1.0,-0.6], shake=0;
  const pop=(a)=>{const p=cl(a/0.25);return p<0.7?lerp(0.3,1.12,p/0.7):lerp(1.12,1,(p-0.7)/0.3);};
  const texts=[]; let flash=0, dark=0;
  const BX=0.7, BZ=-0.6; const ball=(x,r,rot)=>{ S.uBeach=[x,r,BZ,r]; S.uBeachR=rot||0; };
  const breathe=(r)=>r*(1+0.015*Math.sin(t*3));
  S.uChar=[-1.3,0,0.7]; S.uCharRot=-0.5; S.uArm=0.4; S.uEye=0.9; S.uEyes=[0,0,0,0];
  const WIDE=[0.2,3.0,10.8], WT=[0.3,2.0,-0.6];
  if(k===0){ ball(BX,breathe(2.0)); S.uChar=[-1.9,0,0.8]; S.uCharRot=-0.7; S.uArm=2.6; S.uEye=1.4;
    const z=ease(cl(lt/3.2)); cam=[lerp(-0.4,0.2,z),lerp(1.4,3.0,z),lerp(5.2,10.8,z)]; tgt=[lerp(-1.0,0.3,z),lerp(1.2,2.0,z),-0.4];
    if(lt>1.6) texts.push({text:'TROPPO GRANDE!',y:1050,size:120,color:'#FFD23E',scale:pop(lt-1.6)}); }
  if(k===1){ const r=0.28; S.uChar=[-0.3,0,0.4]; S.uCharRot=0.3; S.uArm=1.8; S.uEye=1.1; S.uBeach=[0.15,1.15+0.05*Math.sin(t*4),0.75,r]; S.uBeachR=t*0.5;
    cam=[0.3,1.5,4.6]; tgt=[0.0,1.0,0.2]; }
  if(k===2){ const r=breathe(lerp(0.3,1.0,ease(cl(lt/2.6)))); ball(BX,r); S.uChar=[-0.9,0,0.6]; S.uCharRot=-0.6; S.uArm=lt%0.5<0.25?1.4:0.8; S.uEye=1.0;
    cam=[0.2,1.8,6.6]; tgt=[0.2,0.9,-0.4]; }
  if(k===3){ const r=breathe(lerp(1.0,2.0,ease(cl(lt/3.2)))); ball(BX,r); S.uChar=[-1.6,0,0.8]; S.uCharRot=-0.6; S.uArm=lt<2.5?(lt%0.5<0.25?1.4:0.8):2.4; S.uEye=1.3;
    const z=ease(cl(lt/3.0)); cam=[0.2,lerp(1.8,3.0,z),lerp(6.6,10.8,z)]; tgt=[0.3,lerp(0.9,2.0,z),-0.6];
    if(lt>3.0) texts.push({text:'PIÙ ALTO DI ME!',y:640,size:110,color:'#FFFFFF',scale:pop(lt-3.0)}); }
  if(k===4){ ball(BX,breathe(2.0)); S.uChar=[-1.6,0,0.8]; S.uCharRot=-0.4; S.uArm=0.6;
    const f=ease(cl(lt/1.2)); S.uEyes=[lerp(5.0,2.6,f),1.55,1.4,1]; S.uDArm=lt>1.4?2:0.5; cam=WIDE; tgt=WT;
    if(lt>1.6) texts.push({text:'È BELLISSIMO!',y:640,size:120,color:'#FFD23E',scale:pop(lt-1.6)}); }
  if(k===5){ const w=cl((lt-0.8)/2.0); const dx=-0.9*w*w; ball(BX+dx,2.0,-dx/2.0); S.uChar=[-1.6,0,0.8]; S.uCharRot=-0.4; S.uArm=2.4; S.uEye=1.3;
    S.uEyes=[2.6,1.55,1.4,1]; S.uDArm=2; cam=WIDE; tgt=WT;
    S.uPType=1; for(let i=0;i<14;i++){ const ph=(t*0.9+rnd(i))%1; S.uP[i*4]=lerp(-4,5,ph); S.uP[i*4+1]=0.4+rnd(i+2)*3.0+0.3*Math.sin(ph*12+i); S.uP[i*4+2]=-0.5+rnd(i+4)*2; S.uP[i*4+3]=0.05; }
    if(lt>0.5) texts.push({text:'FIUUUU!',y:640,size:130,color:'#FFFFFF',scale:pop(lt-0.5)}); }
  if(k>=6){ const tt=t-st[6]; const bx=BX-0.9+1.1*tt; const mx=Math.max(2.6, bx+2.6);
    ball(bx,2.0,-(bx-BX)/2.0); S.uChar=[-1.6,0,0.8]; S.uCharRot=-1.0; S.uArm=2.6; S.uEye=1.4;
    S.uEyes=[mx,1.55+0.08*Math.abs(Math.sin(tt*12)),1.4,1]; S.uDArm=tt%0.3<0.15?2:1;
    const cx=Math.max(0.2,bx+0.9); cam=[cx,3.0,11.4]; tgt=[cx+0.1,1.8,-0.4]; shake=0.03;
    if(k===6&&lt>0.8) texts.push({text:'AIUTOOO!',y:640,size:130,color:'#FFD23E',scale:pop(lt-0.8)});
    if(k===7){ dark=0.35; texts.push({text:'SCRIVI',y:700,size:90,color:'#FFFFFF',scale:pop(lt)}); texts.push({text:'PALLONE',y:860,size:180,color:'#FFD23E',scale:pop(lt-0.15)});
      texts.push({text:'NEI COMMENTI PER LA PARTE 2',y:1480,size:64,color:'#FFFFFF',scale:pop(lt-0.4)}); } }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:'IL PALLONE GIGANTE',y:250,size:96,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
  if(DAYS[k]){ texts.push({text:'GIORNO',y:215,size:46,color:'#FFD23E',alpha:cl(lt/0.2)}); texts.push({text:DAYS[k],y:330,size:170,color:'#FFFFFF',scale:pop(lt)}); }
  if(SUBS[k]){ const s0=st[k]+0.15, v=vd[k], a=SUBS[k][0].length, b=Math.max(1,SUBS[k][1].length), cut=SUBS[k][1]?v*a/(a+b):99;
    const r=t-s0; if(r>=0&&r<cut) texts.push({text:SUBS[k][0],y:1500,size:60,color:'#FFFFFF',alpha:cl(r/0.15)});
    else if(r>=cut) texts.push({text:SUBS[k][1],y:1500,size:60,color:'#FFD23E',alpha:cl((r-cut)/0.15)}); }
  for(let i=1;i<NS;i++){const a=t-st[i]; if(a>=0&&a<0.2) flash=Math.max(flash,0.6*(1-a/0.2));}
  return {S,C:{texts,flash,dark}};
}
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1100,height:2900}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/scene33.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p45_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video45.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 const I0=process.env.START?+process.env.START:0; for(let i=I0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress'+(process.env.TAG||'45')+'.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress'+(process.env.TAG||'45')+'.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
