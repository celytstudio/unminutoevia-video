const {chromium}=require('playwright'); const fs=require('fs'); const {spawn}=require('child_process');
const FPS=30, T=30.0;
(async()=>{
 const times=process.argv[2]?JSON.parse(process.argv[2]):null;
 const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('E',e.message));
 await p.goto('file:///tmp/claude-0/r3d/neon1.html'); await p.waitForFunction(()=>window.ready,{timeout:60000});
 if(times){ for(const t of times){ const d=await p.evaluate(t=>draw(t),t); fs.writeFileSync(`n1_${t}.jpg`,Buffer.from(d.split(',')[1],'base64')); } await b.close(); return; }
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',process.env.OUT||'neon1.mp4']);
 const N=Math.round(T*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){ const d=await p.evaluate(t=>draw(t),i/FPS); const buf=Buffer.from(d.split(',')[1],'base64'); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
   if(i%60===0) fs.writeFileSync('progress_neon1.txt',`${i}/${N} ${((Date.now()-t0)/1000)|0}s`); }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); fs.writeFileSync('progress_neon1.txt',`DONE ${((Date.now()-t0)/1000)|0}s`); await b.close();
})();
