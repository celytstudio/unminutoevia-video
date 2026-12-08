const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=30;
const st=[0,3.4,6.7];
const T=10.0;
const vd=[4.9,0,0];
const SUBS=[null,null,null];
const DAYS=[null,null,null];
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
  S.uBeach=[0,0,0,0]; S.uBeachR=0; S.uTower=[0,0,0,0]; S.uTowerW=0; S.uCastle=[0,0,0,0]; S.uCastleWall=0; S.uXmas=[0,0,0,0]; S.uXmasL=0; S.uXmasS=0; S.uXmasT=0; S.uIce=[0,0,0,0]; S.uIceW=0;
  const GX=-0.6, GZ=-0.4, MX=1.4, MZ=-0.7;
  const sm=(x)=>x*x*x*(x*(x*6-15)+10);
  const breath=Math.sin(t*2.2);
  S.uChar=[GX,0.015*breath,GZ]; S.uCharRot=0.35+0.05*Math.sin(t*0.9); S.uBob=0.03*Math.sin(t*1.7);
  S.uArm=1.25+0.3*Math.sin(t*6.0); S.uEye=1.1;
  S.uEyes=[MX+0.03*Math.sin(t*1.3),1.55+0.025*Math.sin(t*2.6),MZ,1]; S.uDArm=1.7+0.45*Math.sin(t*5.2+1.0);
  const drift=[0.05*Math.sin(t*0.7),0.03*Math.sin(t*0.9+1.),0];
  if(k===0){ const z=sm(cl(t/3.4)); cam=[0.4,lerp(3.4,2.3,z),lerp(11.0,6.8,z)]; tgt=[0.4,lerp(1.3,1.1,z),-0.6]; }
  if(k===1){ const z=sm(cl(lt/3.3)); cam=[GX+lerp(0.9,0.5,z),lerp(1.9,1.75,z),GZ+lerp(4.8,4.1,z)]; tgt=[GX+0.2,1.3,GZ]; S.uArm=1.3+0.35*Math.sin(t*6.5); }
  if(k===2){ const o=sm(cl(lt/3.3)); cam=[lerp(MX-0.2,0.4,o),lerp(1.9,2.6,o),lerp(MZ+3.6,7.8,o)]; tgt=[lerp(MX,0.4,o),lerp(1.5,1.2,o),-0.6];
    if(lt>1.2) texts.push({text:'ANIMAZIONI PIÙ FLUIDE',y:300,size:96,color:'#FFD23E',scale:pop(lt-1.2)}); }
  cam=cam.map((v,i)=>v+drift[i]);
  if(t>0.2&&t<5.3){ const r=t-0.2; const a='ECCO LE ANIMAZIONI NUOVE', b='PIÙ FLUIDE, STESSA GRAFICA', c='TI PIACCIONO?';
    texts.push({text: r<1.6?a:(r<3.9?b:c), y:1500,size:60,color:r<1.6?'#FFFFFF':(r<3.9?'#FFD23E':'#FFFFFF')}); }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;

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
 await p.goto('file:///tmp/claude-0/r3d/scene38.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p61_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video61.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 const I0=process.env.START?+process.env.START:0; for(let i=I0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress'+(process.env.TAG||'61')+'.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress'+(process.env.TAG||'61')+'.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
