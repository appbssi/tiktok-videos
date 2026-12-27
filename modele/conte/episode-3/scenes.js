// Épisode 3 : nouvelles scènes, à insérer à la place de S=[…] de ../page.html
// grand-père assis, tourné vers la gauche ; origine = sol sous le tabouret
function papi(X,Y,s,o={}){x.save();x.translate(X,Y);x.scale(s,s);const h=o.tilt||0;
 x.fillStyle='#6B3A1E';x.beginPath();x.ellipse(20,-128,96,20,0,0,7);x.fill();x.fillRect(-52,-125,20,125);x.fillRect(72,-125,20,125);
 const body=()=>{x.beginPath();x.moveTo(-62,-372);x.quadraticCurveTo(0,-404,66,-372);x.quadraticCurveTo(128,-250,122,-112);x.lineTo(-118,-112);x.quadraticCurveTo(-150,-60,-142,-28);x.lineTo(-62,-28);x.quadraticCurveTo(-52,-90,-30,-120);x.lineTo(-62,-372);x.fill();
  x.lineCap=x.lineJoin='round';x.lineWidth=26;x.beginPath();x.moveTo(-126,-34);x.lineTo(-128,-10);x.lineTo(-160,-8);x.moveTo(-84,-34);x.lineTo(-84,-8);x.lineTo(-116,-6);x.stroke();
  x.lineWidth=46;x.beginPath();x.moveTo(-40,-340);x.lineTo(-96,-236);x.lineTo(...(o.hand||[-190,-262]));x.stroke();x.fillRect(-20,-420,40,50);};
 const head=()=>{x.beginPath();x.ellipse(-6,-462,72,78,0,0,7);x.fill();x.beginPath();x.moveTo(-76,-484);x.quadraticCurveTo(-72,-580,-6,-582);x.quadraticCurveTo(62,-580,66,-484);x.fill();};
 x.save();x.translate(-5,-4);x.fillStyle=x.strokeStyle=ember;body();x.restore();x.fillStyle=x.strokeStyle='#2C1B52';body();
 x.strokeStyle='rgba(255,178,62,.75)';x.lineWidth=7;x.beginPath();x.moveTo(-20,-376);x.lineTo(-14,-300);x.lineTo(14,-300);x.lineTo(20,-376);x.stroke();x.beginPath();x.moveTo(-112,-126);x.quadraticCurveTo(0,-108,118,-126);x.stroke();
 x.save();x.translate(0,-400);x.rotate(h);x.translate(0,400);x.save();x.translate(-5,-3);x.fillStyle=ember;head();x.restore();x.fillStyle='#4A2618';head();
 x.fillStyle='#B23B3B';x.beginPath();x.moveTo(-78,-492);x.quadraticCurveTo(-72,-584,-6,-586);x.quadraticCurveTo(62,-584,68,-492);x.quadraticCurveTo(0,-512,-78,-492);x.fill();x.strokeStyle=ember;x.lineWidth=9;x.beginPath();x.moveTo(-78,-494);x.quadraticCurveTo(0,-514,68,-494);x.stroke();
 x.fillStyle='#F4EBDD';x.beginPath();x.moveTo(-74,-446);x.quadraticCurveTo(-40,-428,-6,-436);x.quadraticCurveTo(34,-430,60,-452);x.quadraticCurveTo(54,-366,-22,-346);x.quadraticCurveTo(-74,-376,-74,-446);x.fill();
 x.strokeStyle='#F4EBDD';x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(-60,-484);x.quadraticCurveTo(-44,-494,-28,-485);x.moveTo(2,-485);x.quadraticCurveTo(20,-494,36,-484);x.stroke();
 // yeux clos quand il écoute
 x.strokeStyle=x.fillStyle='#160A12';x.lineWidth=6;if(o.shut){x.beginPath();x.arc(-44,-470,11,.2,2.94);x.stroke();x.beginPath();x.arc(18,-470,11,.2,2.94);x.stroke();}else{x.beginPath();x.arc(-46,-464,7,0,7);x.arc(16,-464,7,0,7);x.fill();}
 x.strokeStyle='#7A2E2A';x.lineWidth=7;const m=o.smile||0;x.beginPath();x.moveTo(-42,-420-m*4);x.quadraticCurveTo(-18,-416+m*18,8,-420-m*4);x.stroke();
 x.restore();x.restore();}
function player(X,Y,s,t){const pu=pulse(),a=Math.sin(t*9);x.save();x.translate(X,Y);x.scale(s,s);
 const sh=()=>{x.beginPath();x.ellipse(0,-880,66,76,0,0,7);x.fill();x.beginPath();x.moveTo(-68,-900);x.quadraticCurveTo(-60,-985,0,-990);x.quadraticCurveTo(60,-985,68,-900);x.fill();x.fillRect(-22,-820,44,50);x.beginPath();x.moveTo(-100,-780);x.quadraticCurveTo(0,-815,100,-780);x.quadraticCurveTo(84,-600,74,-400);x.lineTo(-74,-400);x.quadraticCurveTo(-84,-600,-100,-780);x.fill();};
 const arms=()=>{x.lineCap=x.lineJoin='round';x.lineWidth=40;x.beginPath();x.moveTo(-96,-752);x.lineTo(-218,-640);x.lineTo(-118,-446-Math.max(0,a)*110);x.moveTo(96,-752);x.lineTo(218,-640);x.lineTo(118,-446-Math.max(0,-a)*110);x.stroke();};
 x.save();x.translate(-6,-4);x.fillStyle=x.strokeStyle='#FFD27A';sh();arms();x.restore();x.fillStyle=x.strokeStyle='#1A0F2E';sh();x.strokeStyle='#FFB23E';x.lineWidth=9;x.beginPath();x.moveTo(-66,-902);x.quadraticCurveTo(0,-920,66,-902);x.stroke();drum(0,0,.95,pu);x.fillStyle=x.strokeStyle='#1A0F2E';arms();x.restore();}
// Awa derrière un tam-tam, mains sur la peau ; origine = pied du tam-tam ; hit = 0..1
function awaPlay(X,Y,s,hit){x.save();x.translate(X,Y);x.scale(s,s);const up=(1-hit)*46;
 const body=()=>{x.beginPath();x.ellipse(0,-640,100,90,0,0,7);x.fill();x.beginPath();x.ellipse(0,-592,60,54,0,0,7);x.fill();x.fillRect(-18,-566,36,36);x.beginPath();x.moveTo(-62,-540);x.lineTo(62,-540);x.quadraticCurveTo(80,-420,112,-250);x.lineTo(-112,-250);x.quadraticCurveTo(-80,-420,-62,-540);x.fill();x.lineCap='round';x.lineWidth=30;x.beginPath();x.moveTo(-34,-250);x.lineTo(-36,-10);x.moveTo(34,-250);x.lineTo(36,-10);x.stroke();};
 const arms=()=>{x.lineCap=x.lineJoin='round';x.lineWidth=26;x.beginPath();x.moveTo(-56,-522);x.lineTo(-138,-440-up*.4);x.lineTo(-52,-362-up);x.moveTo(56,-522);x.lineTo(138,-440-up*.4);x.lineTo(52,-362-up);x.stroke();};
 x.save();x.translate(5,-4);x.fillStyle=x.strokeStyle=ember;body();x.restore();x.fillStyle=x.strokeStyle='#0C0920';body();
 x.strokeStyle=ember;x.lineWidth=12;x.beginPath();x.moveTo(-90,-624);x.quadraticCurveTo(0,-586,90,-624);x.stroke();
 drum(0,40,.88,hit);x.save();x.translate(4,-4);x.strokeStyle=ember;arms();x.restore();x.strokeStyle='#0C0920';arms();x.restore();}
function deep(t,vx,vy){const g=x.createRadialGradient(vx,vy,20,vx,vy,1500);g.addColorStop(0,'#5FD0D8');g.addColorStop(.12,'#2A7FA8');g.addColorStop(.42,'#1B2F7A');g.addColorStop(1,'#0A0B2E');x.fillStyle=g;x.fillRect(-60,-60,1200,2040);
 for(let i=0;i<170;i++){const a=i*2.399+t*.03,r=60+((i*97.3+t*26)%1250),X=vx+Math.cos(a)*r,Y=vy+Math.sin(a)*r;x.globalAlpha=(.35+.6*Math.abs(Math.sin(t*1.4+i)))*Math.min(1,r/260);x.fillStyle=i%5?'#fff':'#FFE2A0';x.beginPath();x.arc(X,Y,1.4+r/330+(i%4)*.7,0,7);x.fill();}x.globalAlpha=1;}
function step(X,Y,w,a){x.save();x.globalAlpha*=a;glow(X,Y,w*.75,'rgba(255,205,110,.9)',.38);x.fillStyle='#C9822E';x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X+w/2,Y);x.lineTo(X+w/2,Y+w*.075);x.lineTo(X-w/2,Y+w*.075);x.fill();x.fillStyle='#FFE3A0';x.beginPath();x.moveTo(X-w*.43,Y-w*.13);x.lineTo(X+w*.43,Y-w*.13);x.lineTo(X+w/2,Y);x.lineTo(X-w/2,Y);x.fill();x.restore();}
function opened(X,Y,s,k,t){x.save();x.translate(X,Y);x.scale(s,s);
 // ouverture : ciel étoilé dessous
 x.save();x.beginPath();x.moveTo(-215,-85);x.lineTo(215,-85);x.lineTo(275,95);x.lineTo(-275,95);x.closePath();x.clip();const g=x.createLinearGradient(0,-85,0,95);g.addColorStop(0,'#0C1040');g.addColorStop(1,'#1F5F9A');x.fillStyle=g;x.fillRect(-300,-100,600,220);x.fillStyle='#fff';for(let i=0;i<34;i++){x.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));x.beginPath();x.arc(-260+(i*83)%520,-80+(i*47)%170,2.5+i%3,0,7);x.fill();}x.restore();
 x.strokeStyle='#FFD27A';x.lineWidth=12;x.lineJoin='round';x.beginPath();x.moveTo(-215,-85);x.lineTo(215,-85);x.lineTo(275,95);x.lineTo(-275,95);x.closePath();x.stroke();
 // faisceau
 if(k>0){x.save();x.globalCompositeOperation='lighter';const b=x.createLinearGradient(0,90,0,-760);b.addColorStop(0,'rgba(120,220,235,.34)');b.addColorStop(1,'rgba(120,220,235,0)');x.globalAlpha=k;x.fillStyle=b;x.beginPath();x.moveTo(-265,90);x.lineTo(265,90);x.lineTo(430,-760);x.lineTo(-430,-760);x.fill();x.restore();}
 // battant, charnière en haut
 const a=k*1.75,ey=-85+Math.cos(a)*180-Math.sin(a)*215,ew=275-k*30;const q=(u,v)=>{const w=215+(ew-215)*v;return[(-1+2*u)*w,-85+(ey+85)*v];};
 x.fillStyle='#FFD27A';x.beginPath();[[0,0],[1,0],[1,1],[0,1]].forEach((c,i)=>{const r=q(...c);i?x.lineTo(...r):x.moveTo(...r);});x.fill();x.fillStyle='#5A3420';for(let i=0;i<5;i++){x.beginPath();[[i/5+.012,.05],[(i+1)/5-.012,.05],[(i+1)/5-.012,.95],[i/5+.012,.95]].forEach((c,j)=>{const r=q(...c);j?x.lineTo(...r):x.moveTo(...r);});x.fill();}
 x.fillStyle='#24130C';[[.2,.32],[.68,.8]].forEach(v=>{x.beginPath();[[0,v[0]],[1,v[0]],[1,v[1]],[0,v[1]]].forEach((c,j)=>{const r=q(...c);j?x.lineTo(...r):x.moveTo(...r);});x.fill();});x.restore();}
const S=[
t=>{const pu=pulse();cam(540,1400,1+t*.014,()=>{sky(t);moon(800,960,84);hill(1200,'#33214F',1.4,24);hut(150,1290,.8,1,t);hill(1330,'#1A1433',.6,16);glow(400,1620,620,'rgba(255,160,60,.5)',.35+pu*.4);papi(850,1690,.88,{hand:[-130,-170],smile:.6,tilt:.03*Math.sin(t*2)});awaPlay(385,1690,.86,t<4.6?pu:Math.max(pu,.0));flies(t,10,1050,1350);});shade();ep();
 txt('Vous avez choisi :',80,390,76,ivory);txt('RÉPONDRE',80,512,120,ember,{w:900});txt('SUR LE TAM-TAM',80,614,92,ember,{w:900});lines(['Awa pose ses mains','sur la peau…'],748,60,t,3.5);},
t=>{cam(480,1350,1.12+t*.03,()=>{village(3,1);drum(560,1530,.42,0);awa(400,1540,.6,{});papi(760,1550,.55,{hand:[-130,-170],shut:1});x.fillStyle='rgba(6,8,34,.35)';x.fillRect(-60,-60,1200,2040);flies(1,9,1150,1600);});shade();ep();lines([['Le silence.',ivory]],430,128,t,.3);},
t=>{cam(540,1300,1.0+t*.016,()=>{sky(t);moon(860,820,62);x.fillStyle='#21183F';x.fillRect(-60,985,1200,40);awa(430,1000,.4,{});drum(540,1000,.3,0);papi(690,1002,.38,{hand:[-130,-170]});
 const g=x.createLinearGradient(0,1000,0,1920);g.addColorStop(0,'#3A1E3C');g.addColorStop(.4,'#7A3440');g.addColorStop(1,'#2A1238');x.fillStyle=g;x.beginPath();x.moveTo(-60,1010);for(let i=-60;i<=1140;i+=30)x.lineTo(i,1006+Math.sin(i/40)*7);x.lineTo(1140,1980);x.lineTo(-60,1980);x.fill();
 for(let r=0;r<6;r++){const s=.13+r*.042,Y=1120+r*r*13+r*82,n=10-r,w=1180/n;for(let i=0;i<=n;i++){const X=-50+(i+(r%2)*.5)*w,ph=((t*4.2+((i*7+r*3)%10)/10)%1),st=cl((t-.1-Math.abs(X-540)/2600-r*.05)*4);drum(X,Y,s,st*(1-ph));}}
 });shade();ep();lines(['Sous la terre,',['CENT TAM-TAMS',ember]],400,92,t,.3);lines(['lui répondent !'],625,92,t,1.7);},
t=>{const k=out(p(t,.35,1.3));cam(560,1400,1.04+t*.02,()=>{sky(t);moon(200,960,66);hill(1190,'#21183F',1.4,20);x.fillStyle='#1A1433';x.fillRect(-60,1260,1200,720);drum(930,1400,.5,0);glow(560,1520,620,'rgba(110,215,235,.8)',.3+k*.5);opened(580,1530,1.05,k,t);awa(185,1660,1,{rim:'#8FE6EE'});for(let i=0;i<22;i++){const u=(t*.5+i*.137)%1;x.globalAlpha=k*(1-u);x.fillStyle='#EFFFFF';x.beginPath();x.arc(580+Math.sin(i*5+t)*(200+u*140),1500-u*620,3+i%4,0,7);x.fill();}x.globalAlpha=1;});shade();ep();lines(['La trappe s’ouvre',['toute seule.',ember]],400,92,t,.15);},
t=>{const vx=600,vy=1060;cam(vx,vy,1+t*.02,()=>{deep(t,vx,vy);for(let i=17;i>=0;i--){const q=Math.pow(.83,i),a=out(p(t,4.3+i*.085,.35));if(a>0)step(vx+(480-vx)*q+Math.sin(i*.42)*150*q*(1-q)*2.4,vy+(1890-vy)*q-(1-a)*30,760*q,a);}
 x.fillStyle='#15102E';x.beginPath();x.moveTo(-60,1735);x.quadraticCurveTo(180,1725,330,1772);x.quadraticCurveTo(350,1860,270,1990);x.lineTo(-60,1990);x.fill();x.strokeStyle='#FFD27A';x.lineWidth=7;x.beginPath();x.moveTo(-60,1735);x.quadraticCurveTo(180,1725,330,1772);x.stroke();
 awa(170,1765,1.0,{rim:'#8FE6EE',f:1,reach:t>4.4});});shade();ep();
 lines(['Dessous,','pas de terre…'],400,84,t,.15);lines([['Un ciel rempli d’étoiles.',ember]],610,62,t,2.1);lines(['Et un escalier de lumière.'],705,60,t,4.5);},
t=>{const a=out(p(t,1.9,.4));cam(540,1300,1.02+t*.018,()=>{deep(t+9,540,1250);
 for(let i=0;i<13;i++){const q=i/12;step(880-q*q*170,850+q*560,60+q*150,.95);}glow(890,815,190,'rgba(255,215,130,.9)',.8);x.fillStyle='#FFEFC6';x.beginPath();x.moveTo(845,790);x.lineTo(935,790);x.lineTo(948,832);x.lineTo(832,832);x.fill();
 const b=Math.sin(t*1.3)*8;x.save();x.translate(0,b);x.fillStyle='#152052';x.beginPath();x.moveTo(90,1610);x.quadraticCurveTo(420,1540,830,1600);x.quadraticCurveTo(700,1760,520,1850);x.quadraticCurveTo(300,1790,90,1610);x.fill();x.fillStyle='#2F63A0';x.beginPath();x.ellipse(460,1606,372,40,0,0,7);x.fill();player(400,1610,.7,t);x.restore();
 if(a>0)for(let i=0;i<4;i++){const u=(t*.8+i*.25)%1;x.globalAlpha=(1-u)*.5*a;x.strokeStyle='#FFE2A0';x.lineWidth=7;x.beginPath();x.arc(400,1000+b,80+u*300,-2.4,-.7);x.stroke();}x.globalAlpha=1;});shade();ep();
 lines(['Tout en bas,','une voix appelle…'],400,80,t,.15);lines([['« Mon frère !',ember],['Aide-moi à rentrer ! »',ember]],620,72,t,2.1);},
t=>{sky(t);hill(1600,'#130F2B',.5,14);glow(540,1000,900,'rgba(150,60,110,.5)',.7);glow(230,1720,420,'rgba(110,215,235,.8)',.5);opened(230,1740,.55,1,t);drum(890,1800,.5,pulse()*.5);ep();
 lines(['Que doit faire Awa ?'],400,76,t,0);
 [['A','Descendre avec','le grand-père',ember,ink,1.7],['B','Jouer encore pour','guider le joueur','#4FB7A5',ink,4.4]].forEach(([n,l,m,b,f,st],i)=>{const k=back(p(t,st,.4));if(k<=0)return;const z=k*(1+.012*Math.sin(t*5-i*2));x.save();x.translate(510,640+i*300);x.scale(z,z);rr(-430,-125,860,250,44,b);rr(-395,-90,180,180,90,ink);txt(n,-305,43,124,b,{al:'center',w:900,nosh:1});txt(l,-185,-12,59,f,{nosh:1});txt(m,-185,62,59,f,{nosh:1});x.restore();});
 lines([['C’est TOI qui décides.',ivory]],1200,70,t,7.3);lines(['Écris A ou B en commentaire :','le plus voté devient l’épisode 4.'],1295,48,t,8.4,'#E9D8F0',1.3);}];
