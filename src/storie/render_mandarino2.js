const {chromium}=require('playwright'); const fs=require('fs'); const {spawn}=require('child_process');
const FPS=30, T=40.6;
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('E',e.message)); p.on('console',m=>console.log('C',m.text()));
 await p.goto('file:///tmp/claude-0/r3d/mandarino2.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){ const d=await p.evaluate(t=>draw(t),t); fs.writeFileSync(`m2_${t}.jpg`,Buffer.from(d.split(',')[1],'base64')); } await b.close(); return; }
 const S=+(process.env.START||0), N=process.env.NF?+process.env.NF:Math.round(T*FPS)-S, TAG=process.env.TAG||'kb';
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',process.env.OUT||'kb.mp4']);
 const t0=Date.now();
 for(let i=0;i<N;i++){ const d=await p.evaluate(t=>draw(t),(S+i)/FPS); const buf=Buffer.from(d.split(',')[1],'base64'); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%30===0) fs.writeFileSync(`progress_${TAG}.txt`,`${i}/${N} ${((Date.now()-t0)/1000)|0}s`); }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync(`progress_${TAG}.txt`,`DONE ${((Date.now()-t0)/1000)|0}s`); await b.close();
})();
