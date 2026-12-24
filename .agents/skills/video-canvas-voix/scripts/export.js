// usage (same work folder): node export.js full | node export.js still 0.1 9.8
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>/^https?:/.test(r.url())&&errs.push(r.url()));
await p.goto('file://'+process.cwd()+'/MCP_en_5_etapes.html');await p.waitForFunction('window.READY');
const mode=process.argv[2];
if(mode=='still'){const ts=process.argv.slice(3).map(Number);for(let i=0;i<ts.length;i++){const u=await p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.8)},ts[i]);fs.writeFileSync(`still_${String(i).padStart(2,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
 await p.click('#pp');await p.waitForTimeout(2000);console.log('pos',await p.evaluate('now()'),errs)}
else{const m=await p.evaluate(async()=>{const o=new OfflineAudioContext(1,48000*60,48000);schedule(o,0,.5);const d=(await o.startRendering()).getChannelData(0),u=new Uint8Array(d.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)});
 fs.writeFileSync('music.f32',Buffer.from(m,'base64'));
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','18','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','video.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<1800;f++){const u=await p.evaluate(f=>{const t=f/30;
   /* motion blur on transitions and impacts */
   const fast=t<.7||S.some((s,i)=>i&&t>=unwarp(s.a)-.02&&t<unwarp(s.a)+.6);
   if(!fast){render(t);return cv.toDataURL('image/jpeg',.94)}
   const c=window.acc||(window.acc=Object.assign(document.createElement('canvas'),{width:1080,height:1920})),g=c.getContext('2d');
   for(let k=0;k<4;k++){render(t+k/30/8);g.globalAlpha=1/(k+1);g.drawImage(cv,0,0)}return c.toDataURL('image/jpeg',.94)},f);
  if(!ff.stdin.write(Buffer.from(u.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',errs)}
await b.close()})();
