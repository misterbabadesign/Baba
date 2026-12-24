import base64,io
from PIL import Image
import sys,os,glob,subprocess
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
# usage (from a work folder OUTSIDE the repo): python3 build.py <voice.mp3>
SRC=Path(__file__).resolve().parent
R=str(SRC.parents[3])+'/'
VOICE=sys.argv[1]
def run(*a): subprocess.run(['ffmpeg','-v','error','-y',*a],check=True)
run('-i',VOICE,'-af','highpass=f=60,loudnorm=I=-15:TP=-2:LRA=7','-ar','48000','voix_n.wav')
run('-i','voix_n.wav','-b:a','160k','voix_n.mp3')
os.makedirs('cut',exist_ok=True)
# some reaction PNGs have transparent holes (eyes, watch): restore alpha, RGB pixels untouched, originals untouched
for n,f in enumerate(sorted(glob.glob(R+'Reactions_producteur/[01]*.png')),1):
    a=np.array(Image.open(f).convert('RGBA'));m=a[...,3]>128
    pad=np.pad(m,((0,1),(0,0)),constant_values=True)
    fm=nd.binary_fill_holes(nd.binary_closing(pad,iterations=4)|pad)[:-1]
    a[...,3]=np.where(fm&~m,255,a[...,3]);Image.fromarray(a).save('cut/%02d.png'%n)
def uri(im,fmt):
    b=io.BytesIO();im.save(b,fmt,quality=90) if fmt=='JPEG' else im.save(b,fmt);return f'data:image/{fmt.lower()};base64,'+base64.b64encode(b.getvalue()).decode()
A={f'r{n:02d}':uri(Image.open(f'cut/{n:02d}.png'),'PNG') for n in (2,3,4,5,6,8,10,12)}
A['logo']=uri(Image.open(R+'Les Logos/IMG-20231224-WA0006.jpg').convert('RGB').resize((700,700)),'JPEG')
A['portrait']=uri(Image.open(R+'Photo du producteur ou  tu peux proposer/Screenshot_20261216_060208_Gallery.jpg').convert('RGB').crop((0,0,862,814)),'JPEG')
A['face']=uri(Image.open('cut/01.png').crop((45,0,275,230)),'PNG')
F=''.join("@font-face{font-family:Pop;font-weight:%d;src:url(data:font/ttf;base64,%s)}"%(w,base64.b64encode(open(f'/usr/share/fonts/truetype/google-fonts/Poppins-{n}.ttf','rb').read()).decode()) for w,n in ((500,'Medium'),(700,'Bold'),(800,'Bold')))
js=open(SRC/'engine.js').read()+open(SRC/'scenes.js').read()+open(SRC/'timeline.js').read()+open(SRC/'player.js').read()
import json
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voix_n.wav','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32)
rms=np.sqrt(np.array([np.mean(pcm[i:i+1600]**2) for i in range(0,len(pcm),1600)]));env=np.clip(rms/np.percentile(rms,95),0,1)
js='const ENV='+json.dumps([round(float(v),2) for v in env])+';\n'+js+"\nvo.src='data:audio/mpeg;base64,"+base64.b64encode(open('voix_n.mp3','rb').read()).decode()+"';"
html=f'''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Comprendre les MCP en 5 étapes</title>
<style>{F}body{{margin:0;background:#05030f;color:#fff;font:14px Pop,sans-serif;display:flex;flex-direction:column;align-items:center;gap:8px}}canvas{{height:calc(100vh - 70px);max-width:100vw;aspect-ratio:9/16;object-fit:contain}}
div{{display:flex;gap:10px;align-items:center;width:min(94vw,520px)}}button{{font:700 14px Pop;border:0;border-radius:20px;padding:9px 18px;background:#FF6A13;color:#fff}}input{{flex:1}}</style></head><body>
<canvas id="c" width="1080" height="1920"></canvas><div><button id="pp">Lecture</button><input id="sk" type="range" min="0" max="60" step="0.05" value="0"><span id="tm"></span></div>
<script>{js}
const DATA={json.dumps(A)};
Promise.all(Object.entries(DATA).map(([k,v])=>new Promise(r=>{{const i=new Image();i.onload=r;i.src=v;IM[k]=i}})).concat(['500','700','800'].map(w=>document.fonts.load(w+' 40px Pop')))).then(()=>{{render(2.9);ui(0);window.READY=true}});
</script></body></html>'''
open('MCP_en_5_etapes.html','w').write(html)
