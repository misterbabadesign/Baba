const S=[];const scene=(a,b,fn)=>S.push({a,b,fn});
/* 0 hook */
scene(0,4.6,t=>{bg(t,C.orange,'#E02C00');
 const z=1+.35*(1-eo(pr(t,0,.5)));x.save();x.translate(W/2,900);x.scale(z,z);x.translate(-W/2,-900);
 kin(t,-.2,'TON IA',470,190,'#fff',{st:.1});kin(t,.55,'PARLE BIEN.',660,128,C.ink);x.restore();
 if(t>1.7){const p=back(pr(t,1.7,.4));x.save();x.translate(W/2,900);x.rotate(-.05);x.scale(p,p);box(-500,-110,1000,220,40,C.ink);txt('PEUT-ELLE AGIR ?',0,6,92,'#fff',{max:920});x.restore()}
 ['mail','cal','doc','db'].forEach((n,i)=>{const p=back(pr(t,2.3+i*.14,.4)),a=190+i*233,y=1140+Math.sin(t*4+i)*14;if(p<=0)return;x.save();x.translate(a,y);x.scale(p,p);box(-85,-85,170,170,44,'#fff');icon(n,0,0,100,C.violet);x.restore()});
 medal(t,.25,4.6,'r03',790,1540,170)});
/* title */
scene(4.6,7,t=>{bg(t,C.ink,'#251066');const k=eo(pr(t,4.6,.5));
 x.save();x.translate(W/2,860);x.rotate(t*.5);x.globalAlpha=.55;x.strokeStyle=C.violet;x.lineWidth=60;x.beginPath();x.arc(0,0,420*k,0,5.2);x.stroke();x.strokeStyle=C.cyan;x.lineWidth=8;x.beginPath();x.arc(0,0,490*k,2,6);x.stroke();x.restore();
 kin(t,4.7,'COMPRENDRE',660,110,'#fff');kin(t,4.95,'LES MCP',860,230,C.cyan,{ul:C.orange});kin(t,5.4,'EN 5 ÉTAPES',1080,110,'#fff')});
/* 1 */
scene(7,15.5,t=>{bg(t,C.paper,'#DCD6FF');step(t,7,1,['UNE PRISE','UNIVERSELLE'],C.ink,C.violet);
 const q=io(pr(t,11,.9)),apps=['mail','cal','doc','db'];
 apps.forEach((n,i)=>{const a=180+i*240,y=1190,p=back(pr(t,7.8+i*.15,.45));if(p<=0)return;
  x.strokeStyle=q>.5?C.violet:'#FF6A13';x.lineWidth=10;x.setLineDash(q>.5?[]:[22,20]);x.lineDashOffset=-t*60;x.beginPath();x.moveTo(540,830);
  const mx=(540+a)/2+(1-q)*Math.sin(i*3+2)*260;x.bezierCurveTo(mx,930+(1-q)*(i%2)*220,a,1000,a,1130);x.stroke();x.setLineDash([]);
  if(q>.9)for(let k=0;k<2;k++){const u=(t*.8+i*.23+k*.5)%1,v=1-u,px=v*v*v*540+3*v*v*u*mx+3*v*u*u*a+u*u*u*a,py=v*v*v*830+3*v*v*u*930+3*v*u*u*1000+u*u*u*1130;x.fillStyle=C.orange;x.beginPath();x.arc(px,py,13,0,7);x.fill()}
  x.save();x.translate(a,y+Math.sin(t*3+i*1.7)*10);x.scale(p,p);box(-80,-70,160,160,40,'#fff');icon(n,0,10,95,C.ink);x.restore()});
 x.save();x.translate(540,810);const s=back(pr(t,7.6,.5))*(1+.08*Math.sin(t*5));x.scale(s,s);box(-95,-75,190,150,44,C.violet);icon('spark',0,0,100,'#fff');x.restore();
 if(q>0){x.save();x.translate(540,985);const p=back(pr(t,11.3,.45));x.scale(p,p);box(-120,-62,240,124,62,C.orange);txt('MCP',0,6,66,'#fff');x.restore()}
 medal(t,9,13.4,'r04',190,1685,125)});
/* 2 */
scene(15.5,24,t=>{bg(t,C.blue,'#0A1680');step(t,15.5,2,['TROIS','ACTEURS'],'#fff',C.cyan);
 const rows=[['spark','HÔTE','ton application IA',16.8],['plug','CLIENT','le connecteur, dans l’hôte',18.7],['db','SERVEUR','le service qu’on branche',20.6]];
 rows.forEach((r,i)=>{const p=eo(pr(t,r[3],.55)),y=750+i*195;if(p<=0)return;x.save();x.translate((1-p)*(i%2?-1100:1100),0);box(90,y,900,165,44,'#fff');box(115,y+22,122,122,32,[C.violet,C.orange,C.ink][i],false);icon(r[0],176,y+83,85,'#fff');
  txt(r[1],275,y+60,60,C.ink,{al:'left'});txt(r[2],275,y+120,36,'#4A4670',{al:'left',w:500,max:680});x.restore();
  if(i<2&&t>r[3]+1){const u=(t*1.6)%1;x.fillStyle=C.cyan;x.beginPath();x.arc(540,y+165+u*30,11,0,7);x.fill()}});
 medal(t,17.2,21.6,'r02',890,1685,125)});
/* 3 */
scene(24,30,t=>{bg(t,C.ink,'#3A0E8C');step(t,24,3,['CE QUE LE','SERVEUR OFFRE'],'#fff',C.cyan);
 [['tool','OUTILS','agir',C.orange,25],['doc','RESSOURCES','lire',C.violet,26.3],['chat','PROMPTS','guider',C.blue,27.6]].forEach((c,i)=>{const p=back(pr(t,c[4],.5)),a=210+i*330;if(p<=0)return;
  x.save();x.translate(a,970+Math.sin(t*2+i*2)*16);x.rotate((i-1)*.05+Math.sin(t*1.7+i)*.025);const fl=eo(pr(t,c[4],.8));x.scale(p*Math.max(.04,Math.abs(Math.cos((1-fl)*Math.PI*1.5))),p);box(-150,-200,300,400,48,c[3]);x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.arc(0,-70,92,0,7);x.fill();icon(c[0],0,-70,120,'#fff');
  txt(c[1],0,70,44,'#fff',{max:260});box(-95,115,190,58,29,'#fff',false);txt(c[2],0,146,36,C.ink);x.restore()});
 medal(t,26,29.8,'r05',190,1685,125)});
/* reminder CTA */
function social(t,a,y){ /* J'aime -> S'abonner -> cloche */
 const liked=t>a+1.1,sub=t>a+1.9,bell=t>a+2.7,o=eo(pr(t,a,.5));
 x.save();x.translate(540,y);x.rotate(-.03);x.scale(o,1);x.strokeStyle=C.cyan;x.lineWidth=3;rr(-470,-92,970,190,48);x.stroke();box(-490,-105,970,190,48,'#141036');x.restore();
 box(130,y-62,104,104,52,'#fff',false);icon('like',182,y-12,64,liked?C.blue:C.ink);
 box(280,y-62,500,104,52,sub?'#4A4670':C.orange,false);txt(sub?'Abonné ✓':'S’abonner',530,y-8,50,'#fff');
 x.save();x.translate(876,y-10);if(bell)x.rotate(Math.sin((t-a)*30)*.3*(1-pr(t,a+2.7,.9)));box(-52,-52,104,104,52,'#fff',false);icon('bell',0,0,64,bell?C.orange:C.ink);x.restore();
 const k=[[a,900,y+330],[a+1.1,200,y],[a+1.9,620,y+5],[a+2.7,885,y]];let i=0;while(i<3&&t>k[i+1][0]-.55)i++;
 let px=k[i][1],py=k[i][2];if(i<3){const u=io(pr(t,k[i+1][0]-.55,.5));px+=(k[i+1][1]-px)*u;py+=(k[i+1][2]-py)*u}
 if(t<a+.4){return}x.save();x.translate(px,py);x.fillStyle='#fff';x.strokeStyle=C.ink;x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(0,70);x.lineTo(18,54);x.lineTo(32,86);x.lineTo(48,78);x.lineTo(34,48);x.lineTo(58,46);x.closePath();x.fill();x.stroke();x.restore()}
scene(30,34.5,t=>{bg(t,C.violet,'#2A0A9E');medal(t,30.1,34.5,'r06',540,660,200);
 kin(t,30.3,'MISTER DESIGN',960,92,'#fff');kin(t,30.7,'Abonne-toi & partage',1075,64,C.cyan);
 social(t,30.6,1290);txt('Facebook  •  TikTok',540,1470,50,'#fff')});
/* 4 */
scene(34.5,44,t=>{bg(t,C.paper,'#D9E4FF');step(t,34.5,4,['LE TRAJET','D’UNE DEMANDE'],C.ink,C.blue);
 const nodes=[['chat','Tu demandes : « Mon agenda demain ? »',35.6],['spark','L’IA choisit le bon outil',37.4],['plug','Le client envoie la demande',39.2],['cal','Le serveur exécute et répond',41]];
 nodes.forEach((n,i)=>{const p=eo(pr(t,n[2],.5)),y=745+i*132,on=t>n[2]&&(i==3||t<nodes[i+1][2]);if(p<=0)return;
  if(i){x.strokeStyle=C.blue;x.lineWidth=10;x.beginPath();x.moveTo(180,y-38);x.lineTo(180,y-38-112*0);x.lineTo(180,y-38+38*p);x.stroke()}
  x.save();x.globalAlpha=p;x.translate((1-p)*300+(on?14:0),0);box(105,y,880,122,40,on?C.ink:'#fff');box(122,y+12,98,98,28,on?C.orange:C.blue,false);icon(n[0],171,y+61,68,'#fff');
  txt(i?n[1]:n[1].slice(0,Math.ceil(n[1].length*pr(t,n[2]+.2,1.1))),250,y+64,40,on?'#fff':C.ink,{al:'left',w:700,max:700});x.restore()});
 if(t>36.2&&t<42.2){const u=clamp((t-36.4)/5);x.save();x.shadowColor=C.cyan;x.shadowBlur=30;x.fillStyle=C.cyan;x.beginPath();x.arc(180,806+u*396+Math.sin(t*9)*6,15,0,7);x.fill();x.restore()}
 if(t>42.2){const p=back(pr(t,42.2,.45));x.save();x.translate(540,1315);x.scale(p,p);box(-330,-48,660,96,48,C.green);icon('check',-270,0,70,'#fff');txt('2 rendez-vous trouvés',30,4,42,'#fff');x.restore()}
 medal(t,36,40.2,'r08',890,1685,125)});
/* 5 */
scene(44,51.5,t=>{bg(t,C.ink,'#101A6E');step(t,44,5,['GARDE LE','CONTRÔLE'],'#fff',C.orange);
 const p=back(pr(t,44.7,.6));x.save();x.translate(540,880);x.scale(p,p);for(let i=3;i>0;i--){x.strokeStyle=`rgba(53,224,255,${.5-i*.12})`;x.lineWidth=6;x.beginPath();x.arc(0,0,110+i*22+Math.sin(t*3-i)*10,0,7);x.stroke()}box(-115,-115,230,230,115,C.violet);icon('lock',0,0,150,'#fff');x.restore();
 ['Serveurs de confiance','Permissions vérifiées','Actions validées par toi'].forEach((s,i)=>{const q=eo(pr(t,46+i*1.25,.5)),y=1060+i*105;if(q<=0)return;x.save();x.globalAlpha=q;x.translate((1-q)*-400,0);box(150,y,780,100,50,'#fff');box(165,y+10,80,80,40,C.green,false);icon('check',205,y+50,60,'#fff');txt(s,275,y+53,42,C.ink,{al:'left',max:620});x.restore()});
 medal(t,46.5,51.2,'r10',890,1690,125)});
/* end screen */
scene(51.5,60.1,t=>{bg(t,'#2410A8',C.ink);
 const p=back(pr(t,51.6,.55));x.save();x.translate(290,520);x.scale(p,p);box(-190,-190,380,380,56,'#fff');x.drawImage(IM.logo,-170,-170,340,340);x.restore();
 const q=eo(pr(t,52,.6));x.save();x.translate((1-q)*600,0);box(515,330,480,380,56,'#fff');x.beginPath();x.roundRect(527,342,456,356,46);x.clip();const im=IM.portrait,k=Math.max(456/im.width,356/im.height);x.drawImage(im,755-im.width*k/2,520-im.height*k/2,im.width*k,im.height*k);x.restore();
 kin(t,52.4,'ABONNE-TOI',840,128,'#fff');kin(t,53,'ET PARTAGE',975,128,C.orange,{ul:C.cyan});
 kin(t,53.8,'Mister Design sur Facebook et TikTok',1100,46,'#fff',{st:.05});
 social(t,54,1270);
 const s=back(pr(t,57.3,.5));if(s>0){x.save();x.translate(540,1440);x.scale(s*(1+.04*Math.sin(t*7)),s);box(-420,-55,840,110,55,'#fff');icon('share',-340,0,72,C.violet);txt('Envoie-la à un ami créateur',40,4,42,C.ink,{max:650});x.restore()}
 medal(t,55,60.2,'r12',170,1710,112);txt('MisterDesign',870,1620,40,'rgba(255,255,255,.85)')});
