const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,4.5,8.2,11.3,14.6,19.1,24.9];
const T=28.4;
const vd=[3.8,3.0,2.4,2.6,3.8,5.1];
const SUBS=[["L'ALBERO DI NATALE È CADUTO","E MARIO L'HA USATO COME SCIVOLO"],
["L'ALBERO PENDE","SEMPRE DI PIÙ"],
["MARIO URLA:","AIUTO, VOGLIO SCENDERE!"],
["E L'ALBERO CADE","PIANO PIANO"],
["MARIO SCIVOLA GIÙ LUNGO L'ALBERO","E ATTERRA DAVANTI A ME"],
["POI L'ALBERO SI ACCENDE TUTTO","È IL NATALE PIÙ BELLO DI SEMPRE"],null];
const DAYS=[null,'5',null,null,null,null,null];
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
  const XX=0.8, XZ=-0.8, HB=5.0, HT=1.58*HB; S.uXmas=[XX,0,XZ,HB]; S.uXmasL=0; S.uXmasS=1; S.uXmasT=0.32;
  const GX=XX-2.6, GZ=XZ+2.8; S.uChar=[GX,0,GZ]; S.uCharRot=-0.4; S.uArm=0.4; S.uEye=1.3; S.uEyes=[0,0,0,0];
  const TALL=[3.0,4.4,18.5], TT=[3.0,3.0,-0.6]; const FALL=0.95;
  const blink=()=>0.6+0.4*Math.sin(t*9);
  const on=(h,Tl,extra)=>{ const r=2.75*Math.max(0,1-h/HT)+0.25+extra; const dx=Math.sin(Tl), dy=Math.cos(Tl), nx=-Math.cos(Tl), ny=Math.sin(Tl); return [XX+dx*h+nx*r, dy*h+ny*r, XZ+0.2]; };
  const slide=(f)=>{ S.uXmasT=FALL; const h=lerp(HT-0.8,0.6,f); const p=on(h,FALL,1.0); S.uEyes=[p[0],p[1],p[2],1]; S.uDArm=2.4; };
  if(k===0){ S.uXmasL=blink(); slide(cl(lt/3.5)); S.uArm=2.6; S.uEye=1.5; cam=TALL; tgt=TT; if(lt>0.4) texts.push({text:'WHEEE!',y:1050,size:150,color:'#FFD23E',scale:pop(lt-0.4)}); }
  if(k===1){ S.uXmasT=lerp(0.32,0.6,ease(cl(lt/2.6)))+0.02*Math.sin(t*6); const p=on(HT-1.0,S.uXmasT,0.0); S.uEyes=[p[0],p[1],p[2],1]; S.uDArm=t%0.3<0.15?2:1; S.uArm=2.4; cam=TALL; tgt=TT; shake=0.012; }
  if(k===2){ S.uXmasT=0.6+0.02*Math.sin(t*6); const p=on(HT-1.0,S.uXmasT,0.0); S.uEyes=[p[0],p[1],p[2],1]; S.uDArm=t%0.25<0.12?2.4:1.6;
    cam=[p[0]-0.6,p[1]+0.8,p[2]+8.5]; tgt=[p[0],p[1],p[2]]; if(lt>0.6) texts.push({text:'AIUTOOO!',y:1050,size:140,color:'#FFD23E',scale:pop(lt-0.6)}); }
  if(k===3){ S.uXmasT=lerp(0.6,FALL,ease(cl(lt/2.4))); const p=on(HT-1.0,S.uXmasT,0.6*cl(lt/2.4)); S.uEyes=[p[0],p[1],p[2],1]; S.uDArm=2.4; S.uArm=2.6; S.uEye=1.6; cam=TALL; tgt=TT;
    if(lt>2.3){ shake=0.06*Math.max(0,1-(lt-2.3)/0.6); texts.push({text:'TUMP!',y:640,size:160,color:'#FFFFFF',scale:pop(lt-2.3)}); } }
  if(k===4){ const f=cl(lt/2.6); if(lt<2.6){ slide(ease(f)); } else { S.uXmasT=FALL; const g=cl((lt-2.6)/0.5); S.uEyes=[lerp(on(0.6,FALL,1.0)[0],GX+1.3,g),lerp(on(0.6,FALL,1.0)[1],1.55,g)+0.8*Math.sin(g*Math.PI),GZ,1]; S.uDArm=2; }
    S.uArm=lt>2.8?2.6:1.2; S.uEye=1.5; cam=[2.4,3.6,15.5]; tgt=[2.4,2.4,-0.4]; if(lt>2.0&&lt<2.6) texts.push({text:'WHEEE!',y:640,size:140,color:'#FFD23E',scale:pop(lt-2.0)});
    if(lt>3.2) texts.push({text:'TA-DAA!',y:640,size:140,color:'#FFFFFF',scale:pop(lt-3.2)}); }
  if(k>=5){ S.uXmasT=FALL; S.uEyes=[GX+1.3,1.55,GZ,1]; S.uDArm=2; S.uArm=2.6; S.uEye=1.3;
    const tt=t-st[5]; S.uXmasL=tt>0.6?blink()+0.3:0; if(tt>0.6&&tt<1.0) flash=Math.max(flash,0.5*(1-(tt-0.6)/0.4));
    if(k===5){ cam=[1.6,3.2,14.0]; tgt=[1.8,2.0,-0.4]; if(tt>0.7) texts.push({text:'CHE BELLO!',y:640,size:140,color:'#FFD23E',scale:pop(tt-0.7)}); }
    if(k===6){ cam=[2.4,3.8,16.5]; tgt=[2.6,2.4,-0.6]; dark=0.25; S.uDArm=lt%0.6<0.3?2:1;
      texts.push({text:'FINE',y:440,size:200,color:'#FFFFFF',scale:pop(lt-0.1)});
      texts.push({text:'SEGUICI PER LA PROSSIMA STORIA',y:1480,size:72,color:'#FFD23E',scale:pop(lt-0.6)}); } }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:"L'ALBERO DI NATALE: FINALE",y:250,size:82,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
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
 await p.goto('file:///tmp/claude-0/r3d/scene37.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p56_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video56.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 const I0=process.env.START?+process.env.START:0; for(let i=I0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress'+(process.env.TAG||'56')+'.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress'+(process.env.TAG||'56')+'.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
