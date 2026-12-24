const W=1080,H=1920,DUR=60,cv=document.getElementById('c'),x=cv.getContext('2d');
const IM={},clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),pr=(t,a,d=.5)=>clamp((t-a)/d),
eo=p=>1-Math.pow(1-p,4),io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,back=p=>{const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const C={ink:'#0B0620',violet:'#5B21F5',blue:'#1438E8',orange:'#FF6A13',cyan:'#35E0FF',white:'#fff',paper:'#F3F1FF',green:'#19C37D'};
function font(s,w=800){x.font=`${w} ${s}px Pop`}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function box(a,b,w,h,r,f,sh=true){x.save();if(sh){x.shadowColor='rgba(5,0,30,.35)';x.shadowBlur=50;x.shadowOffsetY=22}x.fillStyle=f;rr(a,b,w,h,r);x.fill();x.restore()}
function txt(s,a,b,size,col,o={}){x.save();font(size,o.w||800);x.textAlign=o.al||'center';x.textBaseline='middle';x.fillStyle=col;
 if(o.max){const m=x.measureText(s).width;if(m>o.max)font(size*o.max/m,o.w||800)}x.fillText(s,a,b);x.restore()}
/* kinetic line: words slam in one by one */
function kin(t,at,str,y,size,col,o={}){x.save();font(size);const ws=str.split(' '),sp=size*.27;let tot=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);
 const k=Math.min(1,960/tot);let cx=W/2-tot*k/2;ws.forEach((w,i)=>{const wd=x.measureText(w).width*k,p=pr(t,at+i*(o.st??.13),.42);
 if(p>0){x.save();x.globalAlpha=clamp(p*3);x.translate(cx+wd/2,y+(1-eo(p))*70);const s=k*(1+(1-back(p))*.5);x.scale(s,s);x.rotate((1-eo(p))*(i%2?.08:-.08));
 x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=18;x.shadowOffsetY=8;x.fillText(w,0,0);x.restore()}cx+=wd+sp*k});
 if(o.ul){const p=eo(pr(t,at+ws.length*.13+.1,.5));x.fillStyle=o.ul;rr(W/2-tot*k/2,y+size*.62,tot*k*p,14,7);if(p>0)x.fill()}x.restore()}
function bg(t,a,b){const g=x.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.globalAlpha=.16;x.strokeStyle=a===C.paper?C.violet:'#fff';x.lineWidth=2;const o=(t*60)%120;
 for(let i=-1;i<10;i++){x.beginPath();x.moveTo(i*120+o*.5,0);x.lineTo(i*120+o*.5,H);x.stroke()}for(let j=-1;j<17;j++){x.beginPath();x.moveTo(0,j*120+o);x.lineTo(W,j*120+o);x.stroke()}
 x.restore();for(let i=0;i<14;i++){const px=(i*397+t*(20+i*3))%1200-60,py=(i*613-t*(35+i*4))%2000;x.save();x.globalAlpha=.22;x.fillStyle=i%3?C.cyan:C.orange;x.beginPath();x.arc(px,(py+2000)%2000,5+i%4*4,0,7);x.fill();x.restore()}}
function icon(n,a,b,s,col){x.save();x.translate(a,b);x.scale(s/100,s/100);x.strokeStyle=x.fillStyle=col;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();
 if(n=='chat'){x.roundRect(-45,-38,90,66,20);x.moveTo(-20,28);x.lineTo(-28,46);x.lineTo(2,28)}
 if(n=='doc'){x.moveTo(-30,-44);x.lineTo(14,-44);x.lineTo(34,-24);x.lineTo(34,44);x.lineTo(-30,44);x.closePath();x.moveTo(-14,0);x.lineTo(18,0);x.moveTo(-14,20);x.lineTo(18,20)}
 if(n=='cal'){x.roundRect(-42,-36,84,78,12);x.moveTo(-42,-12);x.lineTo(42,-12);x.moveTo(-22,-48);x.lineTo(-22,-26);x.moveTo(22,-48);x.lineTo(22,-26)}
 if(n=='mail'){x.roundRect(-45,-30,90,62,10);x.moveTo(-40,-24);x.lineTo(0,8);x.lineTo(40,-24)}
 if(n=='db'){x.ellipse(0,-30,36,13,0,0,7);x.moveTo(-36,-30);x.lineTo(-36,30);x.ellipse(0,30,36,13,0,Math.PI,0,true);x.lineTo(36,-30)}
 if(n=='tool'){x.arc(14,-14,24,-.2,4.9);x.moveTo(-2,2);x.lineTo(-36,36)}
 if(n=='spark'){for(let i=0;i<8;i++){const r=i%2?14:48,q=i*Math.PI/4;x.lineTo(Math.cos(q)*r,Math.sin(q)*r)}x.closePath();x.fill()}
 if(n=='plug'){x.roundRect(-26,-12,52,36,12);x.moveTo(-12,-12);x.lineTo(-12,-40);x.moveTo(12,-12);x.lineTo(12,-40);x.moveTo(0,24);x.lineTo(0,46)}
 if(n=='lock'){x.roundRect(-34,-6,68,50,10);x.moveTo(-20,-6);x.lineTo(-20,-22);x.arc(0,-22,20,Math.PI,0);x.lineTo(20,-6)}
 if(n=='check'){x.moveTo(-26,2);x.lineTo(-6,22);x.lineTo(30,-18)}
 if(n=='bell'){x.moveTo(-34,24);x.quadraticCurveTo(-22,12,-24,-8);x.arc(0,-8,24,Math.PI,0);x.quadraticCurveTo(22,12,34,24);x.closePath();x.moveTo(-8,38);x.lineTo(8,38)}
 if(n=='share'){x.moveTo(8,-36);x.lineTo(44,-4);x.lineTo(8,28);x.lineTo(8,12);x.quadraticCurveTo(-26,8,-42,36);x.quadraticCurveTo(-38,-18,8,-20);x.closePath()}
 if(n=='like'){x.roundRect(-42,-4,18,44,4);x.moveTo(-14,38);x.lineTo(-14,-2);x.lineTo(4,-40);x.quadraticCurveTo(22,-40,14,-8);x.lineTo(38,-8);x.quadraticCurveTo(48,2,36,36);x.quadraticCurveTo(10,44,-14,38)}
 x.stroke();x.restore()}
/* producer medallion: light disc, orange arc, head breaking out */
function medal(t,a,b,key,cx,cy,r){if(t<a||t>b)return;const p=back(pr(t,a,.45))*(1-io(pr(t,b-.3,.3))),up=eo(pr(t,a+.18,.45)),im=IM[key];if(p<=0)return;
 const v=env(NOW);x.save();x.translate(cx,cy+Math.sin(t*2.4)*6);x.rotate(Math.sin(t*1.9)*.035);x.scale(p*(1+v*.035),p*(1+v*.035));for(let k=1;k<3;k++){x.strokeStyle=`rgba(53,224,255,${v*(.7-k*.25)})`;x.lineWidth=7;x.beginPath();x.arc(0,0,r+10+k*22*v,0,7);x.stroke()}box(-r,-r,2*r,2*r,r,'#F4F6FF');
 x.save();x.beginPath();x.arc(0,0,r,0,Math.PI);x.lineTo(-r,-r*1.7);x.lineTo(r,-r*1.7);x.closePath();x.clip();
 const w=r*2.04,h=w*im.height/im.width;x.drawImage(im,-w/2,r-h+4+(1-up)*r*1.4,w,h);x.restore();
 x.strokeStyle=C.orange;x.lineWidth=14;x.lineCap='round';x.beginPath();x.arc(0,0,r+6,.02,.02+(Math.PI-.04)*eo(pr(t,a+.1,.5)));x.stroke();x.restore()}
/* permanent header signature */
function badge(t){const p=eo(pr(t,0,.6)),cx=112,cy=200;x.save();x.translate((1-p)*-500,0);
 box(cx,cy-47,430*p+40,94,47,'rgba(10,8,45,.94)');x.strokeStyle=C.cyan;x.lineWidth=3;rr(cx,cy-47,430*p+40,94,47);x.stroke();
 txt('MISTER DESIGN',cx+90,cy-17,34,C.cyan,{al:'left'});txt('PRODUCTION',cx+90,cy+21,30,'#fff',{al:'left'});
 x.save();x.beginPath();x.arc(cx,cy,70,0,7);x.fillStyle='#EAF0FF';x.fill();x.clip();const im=IM.face;x.drawImage(im,cx-70,cy-70,140,140);x.restore();
 x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(cx,cy,70,0,7);x.stroke();x.strokeStyle=C.cyan;x.beginPath();x.arc(cx,cy,80,-1.1,1.1);x.stroke();x.restore()}
function step(t,at,n,title,col,acc){const p=back(pr(t,at+.05,.45));
 for(let i=0;i<5;i++){x.fillStyle=i<n?C.orange:'rgba(127,120,190,.4)';rr(250+i*120,322,100,14,7);x.fill()}
 x.save();x.translate(W/2,420);x.scale(p,p);box(-135,-42,270,84,42,C.orange);txt(`ÉTAPE ${n}/5`,0,3,40,'#fff');x.restore();
 kin(t,at+.2,title[0],535,86,col);kin(t,at+.55,title[1],645,104,acc,{ul:C.orange})}
