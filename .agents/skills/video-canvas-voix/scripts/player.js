/* synthesized music + sfx, deterministic schedule (usable live or offline) */
const CUTS=[4.6,7,15.5,24,30,34.5,44,51.5].map(unwarp);
function schedule(ac,from,vol){const out=ac.createGain(),comp=ac.createDynamicsCompressor();out.gain.value=vol;out.connect(comp);comp.connect(ac.destination);const t0=ac.currentTime+.05-from;
 function tone(at,f,d,v,type='sine',f2){if(at<from-.01)return;const o=ac.createOscillator(),g=ac.createGain(),T=t0+at;o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);
  g.gain.setValueAtTime(0.0001,T);g.gain.exponentialRampToValueAtTime(v,T+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(0.0001,T+d);o.connect(g);g.connect(out);o.start(T);o.stop(T+d+.05)}
 const chords=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];
 for(let b=0;b<120;b++){const at=b*.5,ch=chords[(b>>3)%4];tone(at,130,.22,.5,'sine',42);if(b%2)tone(at,5200,.05,.035,'square');
  if(b%8==0)ch.forEach(f=>tone(at,f,3.9,.07,'triangle'));tone(at+.25,ch[b%3]*2,.2,.06,'triangle');if(b%4==0)tone(at,ch[0]/2,1,.18)}
 CUTS.forEach(c=>{tone(c-.3,200,.35,.09,'sawtooth',1800);tone(c,90,.5,.6,'sine',35)});tone(.02,110,.8,.8,'sine',30);
 [31.7,32.5,55.1,55.9].map(unwarp).forEach(c=>tone(c,1800,.06,.2,'square'));[33.3,56.7].map(unwarp).forEach(c=>{tone(c,1568,.9,.2);tone(c,2093,.9,.12)});
 return out}
const btn=document.getElementById('pp'),bar=document.getElementById('sk'),tm=document.getElementById('tm'),vo=new Audio();let playing=false,pos=0,start=0,ac=null,raf;
/* the voice is the master clock while it plays */
const now=()=>!playing?pos:(!vo.paused&&!vo.ended?vo.currentTime:Math.min(DUR,pos+(performance.now()-start)/1000));
function ui(t){bar.value=t;tm.textContent=t.toFixed(1)+' / 60 s';btn.textContent=playing?'Pause':'Lecture'}
function loop(){const t=now();render(Math.min(t,DUR-.001));if(t>=DUR){pause();pos=DUR}ui(t);if(playing)raf=requestAnimationFrame(loop)}
function play(){if(pos>=DUR)pos=0;playing=true;start=performance.now();if(pos<58.2){vo.currentTime=pos;vo.play().catch(()=>{})}try{ac=new AudioContext();schedule(ac,pos,.11)}catch(e){}loop()}
function pause(){pos=now();playing=false;vo.pause();cancelAnimationFrame(raf);if(ac){ac.close();ac=null}ui(pos)}
btn.onclick=()=>playing?pause():play();cv.onclick=btn.onclick;
bar.oninput=()=>{const was=playing;if(was)pause();pos=+bar.value;render(Math.min(pos,DUR-.001));ui(pos);if(was)play()};
