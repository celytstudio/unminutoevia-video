const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,5.2,10.9,14.3,17.5,21.0,24.4];
const T=27.9;
const vd=[4.5,5.0,2.7,2.5,2.8,2.7];
const SUBS=[["IL CASTELLO È CROLLATO","E FINALMENTE MARIO È USCITO"],
["RICARICO LA CATAPULTA","MA CON IL PALLONE GIGANTE"],
["TIRO","IL PALLONE VOLA SOPRA LE MURA"],
["E CADE DENTRO IL CASTELLO","BUM!"],
["MARIO ESCE DALLE SCATOLE","TUTTO AMMACCATO"],
["E MI DICE:","VA BENE, IL CASTELLO È TUO"],null];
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
  S.uBeach=[0,0,0,0]; S.uBeachR=0; S.uTower=[0,0,0,0]; S.uTowerW=0;
  const CX=0.6, CZ=-0.9, CS=1.5, NB=6, WH=1.9, TH=NB*0.55;
  S.uCastle=[CX,0,CZ,NB]; S.uCastleWall=WH;
  const KX=4.4, KZ=0.2; S.uCat=[KX,0,KZ,0.9]; S.uCatA=-0.4; S.uCatBig=0;
  const king=(arm)=>{ S.uEyes=[CX+CS,TH+1.55,CZ+CS,1]; S.uDArm=arm; };
  const ruin=()=>{ S.uCastle=[CX,0,CZ,1]; S.uCastleWall=0.55; };
  king(t%0.6<0.3?2:1.6); S.uChar=[KX+0.9,0,KZ+0.8]; S.uCharRot=0.9; S.uArm=0.4; S.uEye=1.1;
  const WIDE=[2.6,4.2,12.8], WT=[2.6,2.0,-0.6];
  const P0=[KX+0.1,2.8,KZ], P1=[CX,1.0,CZ];
  const arc=(A,B,f,h)=>[lerp(A[0],B[0],f),lerp(A[1],B[1],f)+h*4*f*(1-f),lerp(A[2],B[2],f)];
  const ball=(p,r)=>{ S.uBeach=[p[0],p[1],p[2],r]; S.uBeachR=t*4; };
  const marioOut=(hop)=>{ S.uEyes=[CX+0.2,1.55+hop,CZ+CS+0.9,1]; S.uDArm=1.2; };
  if(k===0){ ruin(); S.uCat=[KX,0,KZ,0.9]; S.uCatA=1.9; ball([CX-0.4,1.0,CZ-0.3],1.0); const f=ease(cl(lt/1.0)); S.uEyes=[CX+0.2,lerp(0.4,1.55,f),CZ+CS+0.9,1]; S.uDArm=lt%0.5<0.25?2:1;
    S.uChar=[KX+0.4,0,KZ+1.2]; S.uCharRot=1.4; S.uArm=2.6; S.uEye=1.4; cam=[CX+1.6,2.7,CZ+CS+9.2]; tgt=[CX+1.2,1.3,CZ+0.6];
    if(lt>0.3) texts.push({text:'LIBERO!',y:1050,size:150,color:'#FFD23E',scale:pop(lt-0.3)}); }
  if(k===1){ const f=cl((lt-1.4)/1.2); if(lt>1.4) ball([KX-1.0,lerp(3.0,1.15,ease(f)),KZ],1.0); S.uArm=lt<1.4?1.8:2.4; S.uChar=[KX+0.9,0,KZ+0.8]; S.uCharRot=0.9;
    cam=[KX-0.4,2.4,7.4]; tgt=[KX-0.2,1.4,0.1]; if(lt>2.6) texts.push({text:'IL PALLONE GIGANTE!',y:640,size:100,color:'#FFD23E',scale:pop(lt-2.6)}); }
  if(k===2){ const fa=cl(lt/0.25); S.uCatA=lerp(-0.4,1.9,fa); S.uArm=2.4; const f=cl((lt-0.2)/2.4); ball(lt<0.2?[KX-1.0,1.15,KZ]:arc(P0,P1,f,4.0),1.0); king(2.2); S.uEye=1.3; cam=WIDE; tgt=WT;
    if(lt>0.4) texts.push({text:'VAAAI!',y:640,size:140,color:'#FFFFFF',scale:pop(lt-0.4)}); }
  if(k===3){ S.uCatA=1.9; S.uArm=2.6; S.uEye=1.5; cam=WIDE; tgt=WT;
    if(lt<0.35){ const f=cl((lt+st[3]-st[2]-0.2)/2.4); ball(arc(P0,P1,f,4.0),1.0); king(2); }
    else { ruin(); ball([CX-0.4,1.0,CZ-0.3],1.0); S.uEyes=[0,0,0,0]; shake=0.07*Math.max(0,1-(lt-0.35)/1.2);
      texts.push({text:'BUUUM!',y:640,size:170,color:'#FFD23E',scale:pop(lt-0.35)}); }
    if(lt>=0.35&&lt<0.6) flash=Math.max(flash,1-(lt-0.35)/0.25); }
  if(k===4){ ruin(); ball([CX-0.4,1.0,CZ-0.3],1.0); S.uCatA=1.9; const f=ease(cl(lt/1.2)); S.uEyes=[CX+0.2+0.1*Math.sin(lt*7),lerp(0.3,1.55,f),CZ+CS+0.9,1]; S.uDArm=1.0;
    S.uChar=[KX-0.6,0,KZ+1.2]; S.uCharRot=1.5; S.uArm=0.4; cam=[CX+2.0,2.7,CZ+CS+9.2]; tgt=[CX+1.8,1.3,CZ+0.6];
    if(lt>1.3) texts.push({text:'@_@',y:640,size:160,color:'#FFFFFF',scale:pop(lt-1.3)}); }
  if(k>=5){ ruin(); ball([CX-0.4,1.0,CZ-0.3],1.0); S.uCatA=1.9; marioOut(0); S.uDArm=2; S.uChar=[CX+1.9,0,CZ+CS+1.0]; S.uCharRot=1.6; S.uArm=2.6; S.uEye=1.3;
    if(k===5){ cam=[CX+1.1,2.3,CZ+CS+7.6]; tgt=[CX+1.0,1.3,CZ+CS]; if(lt>1.2) texts.push({text:'È TUO!',y:640,size:160,color:'#FFD23E',scale:pop(lt-1.2)}); }
    if(k===6){ cam=[CX+1.6,3.6,CZ+CS+9.5]; tgt=[CX+1.4,1.6,CZ]; dark=0.25; S.uDArm=lt%0.6<0.3?2:1;
      texts.push({text:'FINE',y:440,size:200,color:'#FFFFFF',scale:pop(lt-0.1)});
      texts.push({text:'SEGUICI PER LA PROSSIMA STORIA',y:1480,size:72,color:'#FFD23E',scale:pop(lt-0.6)}); } }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:'IL CASTELLO: FINALE',y:250,size:96,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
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
 await p.goto('file:///tmp/claude-0/r3d/scene35.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p53_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video53.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 const I0=process.env.START?+process.env.START:0; for(let i=I0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress'+(process.env.TAG||'53')+'.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress'+(process.env.TAG||'53')+'.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
