const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,5.2,7.9,11.2,14.4,17.6,20.2,26.0];
const T=30.8;
const vd=[4.2,2.4,3.0,2.9,2.9,2.3,5.1,3.0];
const SUBS=[["HO COSTRUITO UN'ALTALENA GIGANTE","TROPPO GIGANTE"],
["I PALI",""],
["LE CORDE E IL SEDILE",""],
["LA PROVO IO","È BELLISSIMA"],
["POI ARRIVA MARIO","E VUOLE PROVARLA ANCHE LUI"],
["IO LO SPINGO","SEMPRE PIÙ FORTE"],
["FINCHÉ MARIO FA IL GIRO COMPLETO","E SI FERMA LASSÙ, IN CIMA"],null];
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
  const SW=[0.3,0,-0.6]; S.uSwing=[SW[0],SW[1],SW[2],2]; S.uSwingA=0; S.uFount=[0,0,0,0]; S.uMill=[0,0,0,0]; S.uSlide=[0,0,0,0]; S.uRobot=[0,0,0,0]; S.uGeyser=0;
  S.uChar=[2.0,0,0.6]; S.uCharRot=-0.6; S.uArm=0.4; S.uEye=0.9; S.uRobe=1; S.uDArm=0.3; S.uEyes=[0,0,0,0]; S.uKneel=0;
  const seat=(a)=>[SW[0],SW[1]+3.0-2.42*Math.cos(a),SW[2]-2.42*Math.sin(a)];
  const marioOn=(a)=>{ const p=seat(a); S.uEyes=[p[0],p[1]+1.25,p[2],1]; S.uDArm=2; };
  const ginoOn=(a)=>{ const p=seat(a); S.uChar=[p[0],p[1]-0.45,p[2]+0.05]; S.uKneel=1; S.uCharRot=0; };
  const loopA=(tt,t0,T1)=>{ const amp=Math.min(Math.PI, 0.5+ (Math.PI-0.5)*Math.max(0,tt-t0)/T1); if(amp>=Math.PI-0.01) return null; return amp*Math.sin(2.4*tt); };
  if(k===0){ let a; const tt=lt; if(tt<3.4){ a=Math.min(Math.PI,(0.6+0.75*tt))*Math.sin(2.6*tt+0.3); if(tt>2.6) a=lerp(a,Math.PI,cl((tt-2.6)/0.8)); } else a=Math.PI;
    S.uSwingA=a; marioOn(a); S.uArm=2.6; S.uEye=1.3; S.uChar=[2.0,0,0.8];
    cam=[0.3,3.8,9.6]; tgt=[0.3,3.4,-0.6]; }
  if(k===1){ S.uSwing[3]=1; S.uChar=[1.9,0,0.4]; S.uArm=lt%0.8<0.4?1.6:1.2; cam=[1.2,2.0,6.6]; tgt=[0.6,1.5,-0.6]; }
  if(k===2){ S.uSwing[3]=lt<0.5?1:2; if(lt>0.5&&lt<0.7) flash=0.4; S.uSwingA=0.05*Math.sin(t*2); S.uChar=[1.9,0,0.4]; S.uArm=lt>0.5?2.6:1.0; S.uEye=lt>0.5?1.2:0.9; cam=[1.2,2.0,6.6]; tgt=[0.6,1.5,-0.6]; }
  if(k===3){ const a=0.6*Math.sin(2.0*lt); S.uSwingA=a; ginoOn(a); S.uArm=2.6; S.uEye=1.2; cam=[1.6,1.8,5.6]; tgt=[0.4,1.3,-0.6]; }
  if(k===4){ S.uSwingA=0.05*Math.sin(t*2); const f=ease(cl(lt/2.2)); S.uEyes=[lerp(3.6,1.4,f),1.55+0.06*Math.abs(Math.sin(t*10))*(1-f),lerp(0.6,0.0,f),1]; S.uDArm=lt>2.2?2:0.3;
    S.uChar=[-0.9,0,0.9]; S.uCharRot=0.5; cam=[1.4,2.0,6.4]; tgt=[1.0,1.3,-0.3]; }
  if(k===5){ const amp=lerp(0.4,1.4,cl(lt/2.4)); const a=amp*Math.sin(2.4*lt); S.uSwingA=a; marioOn(a); S.uChar=[SW[0]+1.5,0,SW[2]+1.2]; S.uCharRot=-0.8; S.uArm=Math.sin(2.4*lt)>0?1.8:1.0;
    cam=[2.4,2.2,5.8]; tgt=[0.4,1.6,-0.6]; }
  if(k>=6){ const tt=t-st[6]; let a; if(tt<3.6){ const amp=lerp(1.4,Math.PI+0.6,tt/3.6); a=amp*Math.sin(2.4*tt+0.0); if(tt>2.4) a=lerp(a,Math.PI*(1+0*tt),cl((tt-2.4)/1.0)); } else a=Math.PI;
    if(tt>2.4) a=Math.max(a,lerp(1.6,Math.PI,cl((tt-2.4)/1.0))); S.uSwingA=a; marioOn(a); S.uChar=[SW[0]+1.6,0,SW[2]+1.4]; S.uCharRot=-0.4; S.uArm=2.6; S.uEye=1.4;
    cam=[0.6,3.8,9.6]; tgt=[0.3,3.4,-0.6]; if(k===7) dark=0.15; if(k===6&&tt>3.6) texts.push({text:'WOOOW!',y:1050,size:140,color:'#FFD23E',scale:pop(tt-3.6)}); }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:"L'ALTALENA",y:250,size:100,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
  if(DAYS[k]){ texts.push({text:'GIORNO',y:215,size:46,color:'#FFD23E',alpha:cl(lt/0.2)}); texts.push({text:DAYS[k],y:330,size:170,color:'#FFFFFF',scale:pop(lt)}); }
  if(SUBS[k]){ const s0=st[k]+0.15, v=vd[k], a=SUBS[k][0].length, b=Math.max(1,SUBS[k][1].length), cut=SUBS[k][1]?v*a/(a+b):99;
    const r=t-s0; if(r>=0&&r<cut) texts.push({text:SUBS[k][0],y:1500,size:60,color:'#FFFFFF',alpha:cl(r/0.15)});
    else if(r>=cut) texts.push({text:SUBS[k][1],y:1500,size:60,color:'#FFD23E',alpha:cl((r-cut)/0.15)}); }
  if(k===7&&lt>0.4){ texts.push({text:'CONTINUA...',y:420,size:130,color:'#39FF6A',alpha:(Math.floor(lt*8)%7===0&&lt<1.6)?0.3:1});
    texts.push({text:'SCRIVI "ALTALENA" NEI COMMENTI PER LA PARTE 2',y:1480,size:66,color:'#FFD23E',scale:pop(lt-0.7)}); }
  for(let i=1;i<8;i++){const a=t-st[i]; if(a>=0&&a<0.2) flash=Math.max(flash,0.6*(1-a/0.2));}
  return {S,C:{texts,flash,dark}};
}
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1100,height:2900}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/scene32.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p42_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video42.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress42.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress42.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
