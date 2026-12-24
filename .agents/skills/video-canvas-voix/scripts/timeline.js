let NOW=0;const env=t=>ENV[Math.max(0,Math.min(ENV.length-1,Math.floor(t*30)))]||0;
/* [voice time, animation time] measured pauses of the real voice */
const K=[[0,0],[2.09,1.7],[4.1,4.6],[5.64,5.4],[7.8,7],[8.71,7.8],[11.48,11],[16,15.5],[17,16.8],[19.4,18.7],[21.49,20.6],[24.75,24],[25.75,25],[28.26,26.3],[29.4,27.6],[31.55,30],[32.84,31.7],[35.2,34.5],[36.21,35.6],[37.65,37.4],[39.45,39.2],[40.77,41],[42.24,42.2],[44.2,44],[45.32,44.7],[47.78,46],[49.56,47.25],[50.87,48.5],[53.05,51.5],[55.23,54],[57,57.3],[60,60]];
const lerp=(v,i,o)=>{let k=1;while(k<K.length-1&&v>K[k][i])k++;const A=K[k-1],B=K[k];return A[o]+(v-A[i])/(B[i]-A[i])*(B[o]-A[o])},warp=t=>lerp(t,0,1),unwarp=t=>lerp(t,1,0);
const CAP=[[0,1.56,'Ton IA parle bien.'],[2.09,3.65,'Mais peut-elle vraiment agir ?'],[4.18,6.31,'Découvre les MCP, en cinq étapes.'],
[7.96,10.95,'Un : avant, chaque outil demandait son branchement.'],[11.48,14.77,'Le MCP crée une prise commune entre l’IA et tes outils.'],
[16.21,18.91,'Deux : l’hôte, c’est ton application IA.'],[19.4,20.95,'Son client assure la connexion.'],[21.49,23.66,'Le serveur, c’est le service que tu branches.'],
[24.93,27.95,'Trois : ce serveur offre des outils pour agir,'],[28.26,30.35,'des ressources à lire, et des modèles de demandes.'],
[31.75,34.18,'Tu aimes apprendre ? Abonne-toi et partage.'],
[35.39,37.14,'Quatre : tu poses ta question.'],[37.65,39.15,'L’IA choisit le bon outil,'],[39.45,40.43,'le client transmet,'],[40.77,43.15,'le serveur exécute, et la réponse revient.'],
[44.39,47.34,'Cinq : la puissance demande de la prudence.'],[47.78,50.57,'Branche des serveurs de confiance, vérifie les accès,'],[50.87,51.94,'et garde le dernier mot.'],
[53.26,54.77,'Tes idées méritent des outils.'],[55.23,58.28,'Abonne-toi à Mister Design, et partage cette vidéo.']];
/* karaoke captions: word timing estimated by length inside each measured phrase */
function caption(t){let i=CAP.findIndex((c,i)=>t>=c[0]&&t<Math.min(c[1]+.35,CAP[i+1]?CAP[i+1][0]:60));if(i<0||t>=53||(t>=31.55&&t<35.2))return;const c=CAP[i];font(46,800);
 const ws=c[2].split(' '),len=ws.map(w=>w.length+1),tot=len.reduce((a,b)=>a+b),sp=x.measureText(' ').width;let acc=0;const L=[[]];
 ws.forEach((w,k)=>{const o={w,s:c[0]+(c[1]-c[0])*acc/tot,wd:x.measureText(w).width};acc+=len[k];const l=L.at(-1);if(l.length&&l.reduce((a,q)=>a+q.wd+sp,0)+o.wd>840)L.push([o]);else l.push(o)});
 const h=L.length*66+34,y=t<4.1?1215:1440-h/2,p=back(pr(t,c[0],.25));x.save();x.translate(540,y+h/2);x.scale(.85+.15*p,.85+.15*p);box(-455,-h/2,910,h,34,'rgba(8,4,30,.9)',false);
 const all=L.flat();L.forEach((l,j)=>{let cx=-(l.reduce((a,q)=>a+q.wd,0)+sp*(l.length-1))/2;l.forEach(q=>{const n=all[all.indexOf(q)+1],on=t>=q.s&&t<(n?n.s:c[1]),yy=-h/2+50+j*66;
  if(on){x.fillStyle=C.orange;rr(cx-9,yy-33,q.wd+18,66,16);x.fill()}x.textAlign='left';x.textBaseline='middle';font(46,800);x.fillStyle=t>=q.s?'#fff':'#8E89B8';x.fillText(q.w,cx,yy);cx+=q.wd+sp})});x.restore()}
/* voice waveform */
function wave(t){if(t<4.1)return;for(let i=0;i<31;i++){const v=env(t-Math.abs(i-15)*.022),h=8+v*62*(1-Math.abs(i-15)/22);x.fillStyle=i%2?C.cyan:C.orange;x.globalAlpha=.9;rr(540-31*9+i*18,1545-h/2,9,h,4);x.fill()}x.globalAlpha=1}
const BURST=[[1.75,540,900,'#fff'],[5.2,540,860,C.cyan],[11.45,540,985,C.orange],[17.2,176,833,C.violet],[19.1,176,1028,C.orange],[21,176,1223,C.cyan],[25.3,210,970,C.orange],[26.6,540,970,C.cyan],[27.9,870,970,'#fff'],[31.75,182,1278,C.cyan],[42.35,540,1315,C.green],[44.9,540,880,C.cyan],[46.2,205,1110,C.green],[47.45,205,1215,C.green],[48.7,205,1320,C.green],[57.45,540,1440,C.orange]];
function bursts(t){for(const[a,px,py,c]of BURST){const u=(t-a)/.7;if(u<0||u>1)continue;x.save();x.globalAlpha=1-u;x.strokeStyle=x.fillStyle=c;x.lineWidth=14*(1-u);x.beginPath();x.arc(px,py,40+eo(u)*260,0,7);x.stroke();
 for(let i=0;i<20;i++){const q=i*2.399,d=60+eo(u)*(180+i%5*50);x.beginPath();x.arc(px+Math.cos(q)*d,py+Math.sin(q)*d+u*u*90,9*(1-u)+2,0,7);x.fill()}x.restore()}}
function draw(i,o,t){const s=S[i],hit=i?1-eo(pr(o,s.a,.55)):0,sh=(t<.6?(1-t/.6)*24:0);let punch=0;for(const c of CAP)if(t>=c[0])punch=Math.max(punch,.028*Math.exp(-(t-c[0])*7));
 const z=1+hit*.18+.035*pr(o,s.a,s.b-s.a)+punch;x.save();x.translate(540+Math.sin(t*90)*sh+Math.sin(t*.9)*7,960+Math.cos(t*77)*sh+Math.cos(t*.7)*6);x.rotate(Math.sin(t*.55)*.006+hit*(i%2?.05:-.05));x.scale(z+.015,z+.015);x.translate(-540,-960);s.fn(o);bursts(o);x.restore()}
function render(t){NOW=t;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const o=warp(t);let i=S.findIndex(s=>o>=s.a&&o<s.b);if(i<0)i=S.length-1;
 const u=i?(t-unwarp(S[i].a))/.55:1;
 if(u<1){draw(i-1,S[i].a-.02,t);const e=io(clamp(u)),k=i%4;x.save();x.beginPath();
  if(k==1)x.arc(540,960,e*1180,0,7);
  else if(k==2){const X=e*1900;x.moveTo(-10,0);x.lineTo(X,0);x.lineTo(X-700,1920);x.lineTo(-10,1920)}
  else if(k==3)for(let j=0;j<6;j++){const q=io(clamp(u*1.5-j*.1));x.rect(j*180,j%2?1920*(1-q):0,181,1920*q)}
  else x.roundRect(540-560*e,960-980*e,1120*e,1960*e,200*(1-e));
  x.save();x.clip();draw(i,o,t);x.restore();
  if(k!=3){x.strokeStyle=C.orange;x.lineWidth=34*(1-e)+4;x.stroke();x.strokeStyle=C.cyan;x.lineWidth=8;x.stroke()}x.restore()}
 else draw(i,o,t);
 wave(t);caption(t);badge(t);
 const f=1-(t-unwarp(11.3))/.25;if(f>0&&f<=1){x.fillStyle=`rgba(255,255,255,${f*.6})`;x.fillRect(0,0,W,H)}}
