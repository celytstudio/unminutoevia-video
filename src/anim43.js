const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,5.3,9.5,13.7,17.9,21.5,26.0];
const T=30.5;
const vd=[4.3,3.2,3.2,3.2,2.6,3.5,2.7];
const SUBS=[["MARIO È BLOCCATO IN CIMA ALL'ALTALENA","E NON SA COME SCENDERE"],
["PROVO A SALTARE PER PRENDERLO","MA È TROPPO IN ALTO"],
["ALLORA SCUOTO I PALI","CON TUTTA LA FORZA"],
["L'ALTALENA RIPARTE","E MARIO FA UN ALTRO GIRO"],
["E POI UN ALTRO","E UN ALTRO ANCORA"],
["ADESSO L'ALTALENA NON SI FERMA PIÙ","GIRA COME UNA RUOTA"],null];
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
  const SW=[0.3,0,-0.6]; S.uSwing=[SW[0],SW[1],SW[2],2]; S.uSwingA=0; S.uFount=[0,0,0,0]; S.uMill=[0,0,0,0]; S.uSlide=[0,0,0,0]; S.uRobot=[0,0,0,0]; S.uGeyser=0;
  S.uChar=[2.0,0,0.6]; S.uCharRot=-0.6; S.uArm=0.4; S.uEye=0.9; S.uRobe=1; S.uDArm=0.3; S.uEyes=[0,0,0,0]; S.uKneel=0;
  const seat=(a)=>[SW[0],SW[1]+3.0-2.42*Math.cos(a),SW[2]-2.42*Math.sin(a)];
  const marioOn=(a)=>{ const p=seat(a); S.uEyes=[p[0],p[1]+1.25,p[2],1]; S.uDArm=2; };
  const ginoOn=(a)=>{ const p=seat(a); S.uChar=[p[0],p[1]-0.45,p[2]+0.05]; S.uKneel=1; S.uCharRot=0; };
  const loopA=(tt,t0,T1)=>{ const amp=Math.min(Math.PI, 0.5+ (Math.PI-0.5)*Math.max(0,tt-t0)/T1); if(amp>=Math.PI-0.01) return null; return amp*Math.sin(2.4*tt); };
  const om=(x)=> x<st[3]?0: (x<st[3]+0.6? 1.5*(x-st[3])/0.6 : (x<st[4]? 2.2 : (x<st[5]? 3.2 : 4.5)));
  let A=Math.PI; for(let x=0;x<t;x+=0.02) A+=om(x)*0.02;
  const wob=t<st[3]?0.04*Math.sin(t*5):0; S.uSwingA=A+wob; marioOn(A+wob); S.uArm=0.6;
  const W=[0.6,4.0,9.8], WT=[0.3,3.5,-0.6];
  if(k===0){ S.uChar=[1.4,0,0.6]; S.uCharRot=-0.4; S.uArm=1.4; S.uEye=1.1; S.uDArm=lt%0.8<0.4?2:1.4; cam=W; tgt=WT; }
  if(k===1){ const j=Math.max(0,Math.sin(lt*5))*0.45; S.uChar=[SW[0]+0.2,j,SW[2]+0.6]; S.uCharRot=0; S.uArm=2.8; S.uEye=1.2; cam=W; tgt=WT;
    if(lt>1.8) texts.push({text:'TROPPO ALTO!',y:1050,size:120,color:'#FFFFFF',scale:pop(lt-1.8)}); }
  if(k===2){ const sh=0.05*Math.sin(t*40); S.uSwing=[SW[0]+sh,SW[1],SW[2],2]; S.uChar=[SW[0]+1.35+sh,0,SW[2]+0.2]; S.uCharRot=-1.4; S.uArm=1.6; S.uEye=1.3; S.uEyes[0]+=sh;
    cam=[1.6,3.6,8.6]; tgt=[0.6,3.4,-0.6]; shake=0.015; if(lt>1) texts.push({text:'SCUOTI!',y:1050,size:130,color:'#FFD23E',scale:pop(lt-1)}); }
  if(k>=3){ S.uChar=[1.6,0,0.9]; S.uCharRot=-0.4; S.uArm=2.6; S.uEye=1.4; cam=W; tgt=WT; shake=k>=5?0.012:0;
    if(k===5&&lt>1.2) texts.push({text:'AIUTOOO!',y:1050,size:130,color:'#FFD23E',scale:pop(lt-1.2)}); if(k===6) dark=0.15; }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:"L'ALTALENA 2",y:250,size:100,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
  if(DAYS[k]){ texts.push({text:'GIORNO',y:215,size:46,color:'#FFD23E',alpha:cl(lt/0.2)}); texts.push({text:DAYS[k],y:330,size:170,color:'#FFFFFF',scale:pop(lt)}); }
  if(SUBS[k]){ const s0=st[k]+0.15, v=vd[k], a=SUBS[k][0].length, b=Math.max(1,SUBS[k][1].length), cut=SUBS[k][1]?v*a/(a+b):99;
    const r=t-s0; if(r>=0&&r<cut) texts.push({text:SUBS[k][0],y:1500,size:60,color:'#FFFFFF',alpha:cl(r/0.15)});
    else if(r>=cut) texts.push({text:SUBS[k][1],y:1500,size:60,color:'#FFD23E',alpha:cl((r-cut)/0.15)}); }
  if(k===6&&lt>0.4){ texts.push({text:'CONTINUA...',y:420,size:130,color:'#39FF6A',alpha:(Math.floor(lt*8)%7===0&&lt<1.6)?0.3:1});
    texts.push({text:'SCRIVI "STOP" NEI COMMENTI PER IL FINALE',y:1480,size:66,color:'#FFD23E',scale:pop(lt-0.7)}); }
  for(let i=1;i<7;i++){const a=t-st[i]; if(a>=0&&a<0.2) flash=Math.max(flash,0.6*(1-a/0.2));}
  return {S,C:{texts,flash,dark}};
}
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1100,height:2900}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/scene32.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p43_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video43.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress43.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress43.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
