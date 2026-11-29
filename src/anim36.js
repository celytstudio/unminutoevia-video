const { chromium } = require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const FPS=24;
const st=[0,4.5,7.2,10.0,14.3,17.9,22.1,26.4];
const T=30.7;
const vd=[3.4,2.2,2.2,3.2,2.6,3.2,3.3,2.5];
const SUBS=[["HO COSTRUITO UN MULINO A VENTO","ED È ANDATA MALE"],
["LA TORRE",""],
["LE PALE",""],
["ARRIVA IL VENTO","E LE PALE GIRANO"],
["MARIO VIENE A VEDERE","È COLPITO"],
["POI IL VENTO AUMENTA","LE PALE GIRANO SEMPRE PIÙ VELOCI"],
["COSÌ VELOCI CHE FANNO VENTO","E MARIO VOLA VIA"],null];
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
  const MP=[-0.6,0,-0.8]; S.uMill=[MP[0],MP[1],MP[2],2]; S.uSlide=[0,0,0,0]; S.uRobot=[0,0,0,0];
  const om=(x)=> x<st[3]?14: (x<st[5]? 1.6 : (x<st[6]? lerp(1.6,14,cl((x-st[5])/3)) : 18));
  let A=0; for(let x=0;x<t;x+=0.02) A+=om(x)*0.02; S.uMillA=A;
  S.uChar=[0.7,0,0.6]; S.uCharRot=-0.2; S.uArm=0.4; S.uEye=0.9; S.uEyes=[2.4,1.55,0.1,1]; S.uRobe=1; S.uDArm=0.3;
  const wind=(amt)=>{ S.uPType=1; for(let i=0;i<14;i++){ const f=((i*0.37)+t*2.2)%1; S.uP[i*4]=MP[0]+0.3+f*4.0; S.uP[i*4+1]=1.2+((i*0.61)%1)*1.8; S.uP[i*4+2]=MP[2]+0.6+((i*0.43)%1)*1.0; S.uP[i*4+3]=0.03*amt; } };
  const fly=(u)=>[lerp(1.9,4.6,u), 1.55+Math.sin(u*Math.PI*0.8)*3.0+u*1.0, lerp(0.1,-1.5,u)];
  if(k===0){ const u=cl((lt-0.6)/2.8); const m=fly(u); S.uEyes=[m[0],m[1],m[2],1]; S.uDArm=2; S.uArm=2.6; S.uEye=1.3; wind(1);
    tgt=[lerp(0.6,m[0]-0.6,u),lerp(1.5,m[1]-0.4,u),-0.5]; cam=[tgt[0]+0.2,tgt[1]+0.5,6.4]; shake=0.02; }
  if(k===1){ S.uMill[3]=1; S.uMillA=0; S.uChar=[0.5,0,0.4]; S.uArm=lt%0.8<0.4?1.6:1.2; S.uEyes=[0,0,0,0]; cam=[-0.1,1.6,4.6]; tgt=[-0.3,1.2,-0.6]; }
  if(k===2){ S.uMill[3]=lt<0.5?1:2; S.uMillA=0.3; if(lt>0.5&&lt<0.7) flash=0.4; S.uChar=[0.5,0,0.4]; S.uArm=lt>0.5?2.6:1.0; S.uEye=lt>0.5?1.2:0.9; S.uEyes=[0,0,0,0];
    cam=[-0.1,1.8,5.0]; tgt=[-0.4,1.6,-0.6]; }
  if(k===3){ S.uEyes=[0,0,0,0]; S.uArm=lt>1.2?2.6:0.6; S.uEye=1.1; cam=L3([-0.1,1.8,5.0],[-0.5,2.2,3.8],e); tgt=[-0.6,2.0,-0.6]; }
  if(k===4){ const f=ease(cl(lt/1.6)); S.uEyes=[lerp(4.0,1.9,f),1.55+0.06*Math.abs(Math.sin(t*10))*(1-f),lerp(0.6,0.1,f),1]; S.uDArm=lt>1.8?2:0.3; S.uArm=1.4;
    cam=[0.8,1.9,5.6]; tgt=[0.8,1.4,-0.4]; }
  if(k===5){ S.uEyes=[1.9,1.55,0.1,1]; S.uDArm=lt>1.5?2:0.3; S.uArm=lt>1.5?2.6:1.0; S.uEye=lt>1.5?1.3:1.0; wind(cl(lt/3));
    cam=L3([0.8,1.9,5.6],[0.2,2.2,4.6],e); tgt=[0.0,1.8,-0.5]; shake=0.01*cl(lt/2); }
  if(k>=6){ const tt=t-st[6]; const u=cl((tt-0.6)/3.0); const m=fly(u); S.uEyes=[m[0],m[1],m[2],1]; S.uDArm=2; S.uArm=2.8; S.uEye=1.4; wind(1);
    tgt=[lerp(0.9,m[0]-0.6,u),lerp(1.4,m[1]-0.4,u),-0.5]; cam=[tgt[0]+0.2,tgt[1]+0.5,6.4]; shake=0.02; if(k===7) dark=0.15;
    if(k===6&&tt>1.0) texts.push({text:'AIUTOOO!',y:640,size:120,color:'#FFD23E',scale:pop(tt-1.0)}); }
  if(shake){cam=cam.map((v,i)=>v+(rnd(Math.floor(t*30)+i*7)-0.5)*shake*2);}
  S.uCamPos=cam; S.uCamTgt=tgt;
  if(k===0){ texts.push({text:'IL MULINO A VENTO',y:250,size:100,color:'#FFFFFF',alpha:cl(lt/0.3)}); }
  if(DAYS[k]){ texts.push({text:'GIORNO',y:215,size:46,color:'#FFD23E',alpha:cl(lt/0.2)}); texts.push({text:DAYS[k],y:330,size:170,color:'#FFFFFF',scale:pop(lt)}); }
  if(SUBS[k]){ const s0=st[k]+0.15, v=vd[k], a=SUBS[k][0].length, b=Math.max(1,SUBS[k][1].length), cut=SUBS[k][1]?v*a/(a+b):99;
    const r=t-s0; if(r>=0&&r<cut) texts.push({text:SUBS[k][0],y:1500,size:60,color:'#FFFFFF',alpha:cl(r/0.15)});
    else if(r>=cut) texts.push({text:SUBS[k][1],y:1500,size:60,color:'#FFD23E',alpha:cl((r-cut)/0.15)}); }
  if(k===7&&lt>0.4){ texts.push({text:'CONTINUA...',y:420,size:130,color:'#39FF6A',alpha:(Math.floor(lt*8)%7===0&&lt<1.6)?0.3:1});
    texts.push({text:'SCRIVI "VENTO" NEI COMMENTI PER LA PARTE 2',y:1480,size:66,color:'#FFD23E',scale:pop(lt-0.7)}); }
  for(let i=1;i<8;i++){const a=t-st[i]; if(a>=0&&a<0.2) flash=Math.max(flash,0.6*(1-a/0.2));}
  return {S,C:{texts,flash,dark}};
}
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1100,height:2900}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/scene29.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){const {S,C}=state(t); const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]); fs.writeFileSync(`p36_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));} await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',process.env.OUT||'video36.mp4']);
 const N=process.env.NF?+process.env.NF:Math.round(T*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){ const t=i/FPS; const {S,C}=state(t);
   const d=await p.evaluate(([S,C])=>{renderGL(S);return compose(C)},[S,C]);
   const ok=ff.stdin.write(Buffer.from(d.split(',')[1],'base64')); if(!ok) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%48===0) fs.writeFileSync('progress36.txt',`${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress36.txt','DONE '+((Date.now()-t0)/1000).toFixed(0)+'s');
 await b.close();
})();
