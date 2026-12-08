const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');

const FPS=30;
const st=[0,4.6,8.4,12.0,15.0,18.8,22.6,25.6];
const T=29.5;
const vd=[2.9,3.1,3.0,2.2,2.4,2.9,1.9,2.6];
const SUBS=[["HO FATTO NEVICARE IN GIARDINO","E HO SEPOLTO MARIO"],
["NON NEVICA MAI","COMPRO UN CANNONE SPARANEVE"],
["LO ACCENDO","E IL GIARDINO DIVENTA BIANCO"],
["FACCIO UN PUPAZZO","PIÙ ALTO DI ME"],
["ARRIVA MARIO","E MI TIRA UNA PALLA DI NEVE"],
["CADO SUL CANNONE","E SI GIRA VERSO MARIO"],
["E IL CANNONE","NON SI SPEGNE PIÙ"],null];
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
  S.uBeach=[0,0,0,0]; S.uBeachR=0; S.uTower=[0,0,0,0]; S.uTowerW=0; S.uCastle=[0,0,0,0]; S.uCastleWall=0; S.uXmas=[0,0,0,0]; S.uXmasL=0; S.uXmasS=0; S.uXmasT=0; S.uIce=[0,0,0,0]; S.uIceW=0;

  const GX=-0.6, GZ=-0.4, MX=1.6, MZ=-1.6;
  const CX=-2.1, CZ=-1.1, SX=-0.2, SZ=-2.7;
  const sm=(x)=>x*x*x*(x*(x*6-15)+10);
  const breath=Math.sin(t*2.2);
  S.uSnowCan=0; S.uCanAng=Math.PI; S.uGeyPos=[CX,0,CZ];
  let gx=GX, gz=GZ, mx=MX, mz=MZ, my=1.55, mOn=1;
  S.uCharRot=0.35+0.05*Math.sin(t*0.9); S.uBob=0.03*Math.sin(t*1.7);
  S.uArm=0.5+0.15*Math.sin(t*2.0); S.uEye=1.1; S.uDArm=0.9+0.2*Math.sin(t*2.3+1.0);
  const drift=[0.05*Math.sin(t*0.7),0.03*Math.sin(t*0.9+1.),0];
  const WIDE=[0.2,3.0,9.6], WT=[-0.1,1.0,-1.0];
  // stream of snow from cannon to Mario
  const stream=(amt,tx,tz)=>{ const tip=[CX+0.3*Math.cos(S.uCanAng),1.0,CZ+0.3*Math.sin(S.uCanAng)];
    for(let i=0;i<14;i++){ const f=((t*0.9+i/14)%1); const x=lerp(tip[0],tx,f), z=lerp(tip[2],tz,f), y=lerp(tip[1],1.2,f)+2.4*f*(1-f)*2;
      S.uP[i*4]=x+0.1*(rnd(i)-0.5); S.uP[i*4+1]=y; S.uP[i*4+2]=z+0.1*(rnd(i+3)-0.5); S.uP[i*4+3]=amt*(0.12+0.06*rnd(i+7)); } S.uPType=3; };
  const snowfall=(amt)=>{ for(let i=0;i<14;i++){ const x=-3.4+6.4*rnd(i), z=-3.2+3.6*rnd(i+50), y=4.2-((t*1.1+rnd(i+9)*4.2)%4.2);
      S.uP[i*4]=x+0.15*Math.sin(t*2+i); S.uP[i*4+1]=y; S.uP[i*4+2]=z; S.uP[i*4+3]=amt*0.07; } S.uPType=3; };
  const BUR=(r)=>{ S.uBall2=[mx,-0.2,mz,r]; };
  // final state (hook + end)
  const finalState=(g)=>{ S.uSnowCan=1; S.uCanAng=0.09; S.uSnowG=1; S.uSnow=[SX,0,SZ,1.5]; S.uSnowRot=0.25; S.uSnowSmile=1;
     stream(1,mx,mz); BUR(g); my=1.55; S.uDArm=2.2+0.4*Math.sin(t*9); gx=CX+0.9; gz=CZ+0.7; S.uArm=2.4+0.3*Math.sin(t*7); S.uEye=1.5; S.uCharRot=0.9; };
  if(k===0){ finalState(1.45); const z=sm(cl(t/4.6)); cam=[0.2,lerp(2.9,2.2,z),lerp(9.6,7.2,z)]; tgt=[-0.1,lerp(1.4,1.3,z),-1.3];
    if(t>1.0) texts.push({text:'AIUTOOO!',y:640,size:130,color:'#FFD23E',scale:pop(t-1.0)}); }
  if(k===1){ mOn=0; const p=cl((lt-0.6)/0.4); S.uSnowCan=p<1?pop(lt-0.6)*Math.min(1,p*3):1; if(lt<0.6) S.uSnowCan=0;
    gx=CX+1.0; gz=CZ+0.8; S.uCharRot=0.2; S.uArm=1.25+0.3*Math.sin(t*6); const z=sm(cl(lt/3.8)); cam=[lerp(-0.2,-0.6,z),lerp(1.9,1.7,z),lerp(5.4,4.6,z)]; tgt=[CX+0.6,1.15,CZ+0.2]; }
  if(k===2){ mOn=0; S.uSnowCan=1; S.uGeyser=0.55*ease(cl(lt/0.6)); S.uSnowG=ease(cl((lt-0.5)/2.6)); snowfall(ease(cl((lt-0.3)/1.0)));
    gx=CX+1.2; gz=CZ+1.0; S.uArm=1.25+0.35*Math.sin(t*6.5); S.uEye=1.4; const z=sm(cl(lt/3.6)); cam=[lerp(-0.4,0.2,z),lerp(2.2,2.8,z),lerp(7.0,9.0,z)]; tgt=[-0.6,1.6,-1.2];
    if(lt>2.0) texts.push({text:'WOW!',y:640,size:150,color:'#FFFFFF',scale:pop(lt-2.0)}); }
  if(k===3){ mOn=0; S.uSnowCan=1; S.uGeyser=0.55; S.uSnowG=1; snowfall(1); const g=ease(cl(lt/2.4)); S.uSnow=[SX,0,SZ,lerp(0.35,1.5,g)]; S.uSnowRot=0.25; S.uSnowSmile=1;
    gx=SX-0.9; gz=SZ+1.4; S.uCharRot=0.6; S.uArm=1.25+0.3*Math.sin(t*7); const z=sm(cl(lt/3.0)); cam=[lerp(1.0,0.6,z),lerp(2.0,2.3,z),lerp(4.6,5.6,z)]; tgt=[SX-0.3,1.7,SZ+0.6];
    if(lt>2.1) texts.push({text:'PERFETTO!',y:640,size:130,color:'#FFD23E',scale:pop(lt-2.1)}); }
  if(k>=4){ S.uSnowCan=1; S.uSnowG=1; S.uSnow=[SX,0,SZ,1.5]; S.uSnowRot=0.25; S.uSnowSmile=1; }
  if(k===4){ S.uGeyser=0.55; snowfall(1); gx=GX-0.4; gz=GZ-0.2;
    const w=ease(cl(lt/1.4)); mx=lerp(MX+2.6,MX,w); my=1.55+(lt<1.4?0.06*Math.abs(Math.sin(lt*9)):0); S.uDArm=lt<1.4?0.9+0.5*Math.sin(t*10):(lt<1.9?2.6:0.4);
    if(lt>1.9&&lt<2.5){ const f=(lt-1.9)/0.6; S.uBall=[lerp(mx-0.3,gx+0.1,f),lerp(1.9,1.75,f)+0.5*Math.sin(Math.PI*f),lerp(mz,gz,f),0.16]; }
    if(lt>2.5){ S.uBob=-0.25*Math.exp(-(lt-2.5)*2)*Math.cos((lt-2.5)*10); S.uEye=1.6; S.uArm=2.4; texts.push({text:'PAF!',y:640,size:150,color:'#FFFFFF',scale:pop(lt-2.5)}); }
    cam=[0.4,2.0,6.6]; tgt=[0.3,1.3,-0.6]; }
  if(k===5){ S.uGeyser=0.55*(1-cl(lt/0.6)); snowfall(1-cl(lt/1.5)); const f=ease(cl(lt/1.2));
    gx=lerp(GX-0.4,CX+0.75,f); gz=lerp(GZ-0.2,CZ+0.55,f); S.uKneel=ease(cl((lt-0.9)/0.4)); S.uEye=1.6; S.uArm=2.6;
    const a=ease(cl((lt-1.3)/1.6)); S.uCanAng=lerp(Math.PI,0.09,a); S.uDArm=0.6+0.15*Math.sin(t*3);
    if(lt>2.6) stream(cl((lt-2.6)/0.4),mx,mz);
    const z=sm(cl(lt/3.8)); cam=[lerp(-0.6,0.2,z),lerp(2.2,3.0,z),lerp(4.8,8.6,z)]; tgt=[lerp(CX+0.6,-0.2,z),1.0,-0.9];
    if(lt>1.6&&lt<2.9) texts.push({text:'EH?',y:640,size:150,color:'#FFFFFF',scale:pop(lt-1.6)}); }
  if(k===6){ S.uCanAng=0.09; stream(1,mx,mz); BUR(lerp(0.3,1.45,ease(cl(lt/3.0)))); S.uKneel=1-ease(cl(lt/0.6)); gx=CX+0.9; gz=CZ+0.7; S.uArm=2.4+0.3*Math.sin(t*7); S.uEye=1.5; S.uCharRot=0.9;
    S.uDArm=2.2+0.4*Math.sin(t*9); cam=[0.3,2.3,7.6]; tgt=[-0.1,1.3,-1.3];
    if(lt>0.6) texts.push({text:'NOOO!',y:640,size:150,color:'#FFD23E',scale:pop(lt-0.6)}); }
  if(k===7){ finalState(1.45); dark=0.35; cam=[0.3,2.4,8.0]; tgt=[-0.1,1.3,-1.3];
    texts.push({text:'SCRIVI',y:700,size:90,color:'#FFFFFF',scale:pop(lt)}); texts.push({text:'CANNONE',y:860,size:170,color:'#BDE6FF',scale:pop(lt-0.15)});
    texts.push({text:'NEI COMMENTI PER LA PARTE 2',y:1480,size:64,color:'#FFFFFF',scale:pop(lt-0.4)}); }
  S.uChar=[gx,0.015*breath,gz];
  S.uEyes=mOn?[mx+0.03*Math.sin(t*1.3),my+0.025*Math.sin(t*2.6),mz,1]:[0,0,0,0];
  cam=cam.map((v,i)=>v+drift[i]);
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:"IL CANNONE SPARANEVE",y:250,size:92,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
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
 await p.goto('file:///tmp/claude-0/r3d/scene40.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p62_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video62.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 const I0=process.env.START?+process.env.START:0; for(let i=I0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress'+(process.env.TAG||'62')+'.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress'+(process.env.TAG||'62')+'.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
