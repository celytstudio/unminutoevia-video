const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,5.0,8.3,12.8,16.2,19.8,21.8,25.0];
const T=29.3;
const vd=[4.3,2.6,3.8,2.7,2.9,1.3,2.5,2.8];
const SUBS=[["HO FATTO L'ALBERO DI NATALE PIÙ GRANDE","FORSE TROPPO GRANDE"],
["PIANTO UN","PICCOLO ABETE"],
["LO CONCIMO CON IL MIO","FERTILIZZANTE SEGRETO"],
["È PIÙ ALTO","DELLA CASA"],
["MARIO PORTA LE LUCI","TREMILA LUCINE"],
["ATTACCO LA SPINA...",""],
["E SALTA LA CORRENTE","IN TUTTO IL QUARTIERE"],null];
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
  S.uBeach=[0,0,0,0]; S.uBeachR=0; S.uTower=[0,0,0,0]; S.uTowerW=0; S.uCastle=[0,0,0,0]; S.uCastleWall=0;
  const XX=0.8, XZ=-0.8, HB=5.0; S.uXmas=[XX,0,XZ,HB]; S.uXmasL=0;
  S.uChar=[-1.4,0,1.0]; S.uCharRot=-0.6; S.uArm=0.4; S.uEye=1.1; S.uEyes=[0,0,0,0];
  const TALL=[0.6,4.6,15.5], TT=[0.7,4.2,-0.6];
  const blink=()=>0.6+0.4*Math.sin(t*9);
  if(k===0){ S.uXmasL=blink(); S.uChar=[-1.6,0,1.2]; S.uCharRot=-0.5; S.uArm=2.6; S.uEye=1.5; S.uEyes=[3.2,1.55,1.0,1]; S.uDArm=2;
    const z=ease(cl(lt/3.2)); cam=[lerp(0.4,0.6,z),lerp(1.6,4.6,z),lerp(5.5,15.5,z)]; tgt=[lerp(0.6,0.7,z),lerp(1.8,4.2,z),-0.6];
    if(lt>0.4) texts.push({text:'WOW!',y:1050,size:160,color:'#FFD23E',scale:pop(lt-0.4)}); }
  if(k===1){ S.uXmas=[XX,0,XZ,lt<1.0?0:0.5]; S.uChar=[XX-0.9,0,XZ+0.6]; S.uCharRot=-1.0; S.uArm=lt<1.0?1.8:0.6; cam=[0.4,1.3,4.6]; tgt=[0.5,0.6,-0.5];
    if(lt>1.2) texts.push({text:'CHE CARINO!',y:640,size:120,color:'#FFFFFF',scale:pop(lt-1.2)}); }
  if(k===2){ const h=lerp(0.5,1.8,ease(cl((lt-1.6)/2.0))); S.uXmas=[XX,0,XZ,h]; S.uChar=[XX-1.1,0,XZ+0.7]; S.uCharRot=-1.0; S.uArm=lt<1.6?1.9:2.6; S.uEye=lt>1.6?1.5:1.1;
    cam=[0.4,2.0,7.0]; tgt=[0.6,1.4,-0.5]; if(lt>2.0) texts.push({text:'CRESCE!',y:640,size:140,color:'#FFD23E',scale:pop(lt-2.0)}); }
  if(k===3){ const h=lerp(1.8,HB,ease(cl(lt/1.6))); S.uXmas=[XX,0,XZ,h]; S.uChar=[XX-1.8,0,XZ+1.6]; S.uCharRot=-0.4; S.uArm=2.6; S.uEye=1.5; cam=TALL; tgt=TT;
    if(lt>1.6) texts.push({text:'ENORME!',y:640,size:150,color:'#FFFFFF',scale:pop(lt-1.6)}); }
  if(k===4){ const f=ease(cl(lt/1.8)); S.uEyes=[lerp(5.0,XX+1.8,f),1.55,lerp(1.4,XZ+1.6,f),1]; S.uDArm=lt>1.8?2:0.5; S.uChar=[XX-1.8,0,XZ+1.6]; S.uCharRot=-0.4;
    cam=[1.4,3.0,11.0]; tgt=[1.2,2.0,-0.4]; if(lt>1.8) texts.push({text:'3000 LUCI!',y:640,size:130,color:'#FFD23E',scale:pop(lt-1.8)}); }
  if(k>=5){ S.uEyes=[XX+1.8,1.55,XZ+1.6,1]; S.uDArm=1.2; S.uChar=[XX-1.8,0,XZ+1.6]; S.uCharRot=-0.4; S.uArm=1.8; cam=TALL; tgt=TT; }
  if(k===5){ if(lt>1.0){ S.uXmasL=1.0; flash=Math.max(flash,0.5*cl(1-(lt-1.0)/0.4)); texts.push({text:'CLICK',y:640,size:130,color:'#FFFFFF',scale:pop(lt-1.0)}); } }
  if(k>=6){ const tt=t-st[6]; if(tt<0.5){ S.uXmasL=1.0+3*tt; flash=Math.max(flash,tt*1.2); } else { S.uXmasL=0; dark=Math.max(dark,0.72); }
    S.uEye=1.6; S.uArm=2.6; S.uDArm=2; if(k===6&&tt>0.5) texts.push({text:'BLACKOUT!',y:640,size:140,color:'#FFD23E',scale:pop(tt-0.5)});
    if(k===7){ texts.push({text:'SCRIVI',y:700,size:90,color:'#FFFFFF',scale:pop(lt)}); texts.push({text:'LUCI',y:860,size:180,color:'#FFD23E',scale:pop(lt-0.15)});
      texts.push({text:'NEI COMMENTI PER LA PARTE 2',y:1480,size:64,color:'#FFFFFF',scale:pop(lt-0.4)}); } }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:"L'ALBERO DI NATALE GIGANTE",y:250,size:82,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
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
 await p.goto('file:///tmp/claude-0/r3d/scene36.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p54_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video54.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 const I0=process.env.START?+process.env.START:0; for(let i=I0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress'+(process.env.TAG||'54')+'.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress'+(process.env.TAG||'54')+'.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
