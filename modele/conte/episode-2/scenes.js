// Épisode 2 : nouvelles scènes, à insérer à la place de S=[…] de ../page.html
function run(X,Y,s,t){const b=Math.abs(Math.sin(t*11))*16,q=Math.sin(t*11);x.save();x.translate(X,Y-b*s);x.scale(s,s);x.rotate(.1);
 const sh=()=>{x.beginPath();x.ellipse(0,-352,84,76,0,0,7);x.fill();x.beginPath();x.ellipse(0,-312,50,46,0,0,7);x.fill();x.fillRect(-15,-290,30,30);
 x.beginPath();x.moveTo(-48,-268);x.lineTo(48,-268);x.quadraticCurveTo(62,-180,92,-84);x.quadraticCurveTo(0,-58,-112,-90);x.quadraticCurveTo(-66,-180,-48,-268);x.fill();
 x.lineCap=x.lineJoin='round';x.lineWidth=22;x.beginPath();x.moveTo(-42,-250);x.lineTo(-80-q*18,-190);x.lineTo(-60+q*50,-140);x.moveTo(42,-250);x.lineTo(84-q*14,-196);x.lineTo(120-q*40,-226+q*30);x.stroke();
 x.lineWidth=25;[q,-q].forEach((k,i)=>{const h=i?24:-24;x.beginPath();x.moveTo(h,-78);x.lineTo(h+k*36,-42);x.lineTo(h+k*62-(k<0?16:0),-4-(k<0?-k*26:0));x.stroke();});};
 x.save();x.translate(-5,-3);x.fillStyle=x.strokeStyle=ember;sh();x.restore();x.fillStyle=x.strokeStyle='#0C0920';sh();
 x.strokeStyle=ember;x.lineWidth=10;x.beginPath();x.moveTo(-76,-338);x.quadraticCurveTo(0,-306,76,-338);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(-78,-338);x.quadraticCurveTo(-120,-345-q*12,-150,-322+q*16);x.stroke();x.restore();}
function key(X,Y,s,t,g=1){glow(X,Y,300*s,'rgba(255,205,100,.9)',g*(.75+.2*Math.sin(t*5)));x.save();x.translate(X,Y);x.scale(s,s);x.rotate(-.35+Math.sin(t*1.6)*.06);x.strokeStyle='#FFD978';x.fillStyle='#FFD978';x.lineWidth=15;
 x.beginPath();x.arc(0,-52,34,0,7);x.stroke();x.beginPath();x.arc(0,-52,9,0,7);x.fill();x.fillRect(-8,-18,16,130);x.fillRect(4,62,40,15);x.fillRect(4,92,30,15);x.fillRect(-15,-10,30,11);x.restore();
 for(let i=0;i<6;i++){const a=i*1.05+t*.6,r=(120+20*Math.sin(t*3+i))*s;x.save();x.translate(X+Math.cos(a)*r,Y+Math.sin(a)*r);x.globalAlpha*=g*(.4+.5*Math.abs(Math.sin(t*4+i*2)));x.fillStyle='#FFF3DC';x.rotate(.78);const z=6*s;x.fillRect(-z,-z,2*z,2*z);x.restore();}}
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
function lamp(X,Y,t){x.strokeStyle='#1A0F1E';x.lineWidth=6;x.beginPath();x.moveTo(X,Y-120);x.lineTo(X,Y-60);x.stroke();glow(X,Y,520,'rgba(255,170,70,.75)',.75+.07*Math.sin(t*9)+.05*Math.sin(t*14));rr(X-42,Y-52,84,104,18,'#5A2F18');rr(X-29,Y-38,58,76,12,'#FFD98A');x.fillStyle='#FF9A3C';x.beginPath();x.ellipse(X,Y+10,13,24+3*Math.sin(t*12),0,0,7);x.fill();}
function inside(t){const g=x.createRadialGradient(560,1050,60,560,1100,1150);g.addColorStop(0,'#9A5230');g.addColorStop(.45,'#5A2A3C');g.addColorStop(1,'#160E2C');x.fillStyle=g;x.fillRect(-60,-60,1200,2040);
 // toit de paille
 x.strokeStyle='rgba(255,210,150,.10)';x.lineWidth=7;for(let i=-9;i<=9;i++){x.beginPath();x.moveTo(540+i*8,250);x.lineTo(540+i*92,900);x.stroke();}
 // fenêtre ronde
 x.save();x.beginPath();x.arc(890,960,92,0,7);x.clip();x.fillStyle='#1E1C52';x.fillRect(780,850,220,220);x.fillStyle='#FFE9BF';x.beginPath();x.arc(915,940,34,0,7);x.fill();x.fillStyle='#fff';[[850,920],[870,1000],[940,1010],[845,975]].forEach(q=>x.fillRect(q[0],q[1],4,4));x.restore();x.strokeStyle='#33180F';x.lineWidth=16;x.beginPath();x.arc(890,960,96,0,7);x.stroke();
 // frise peinte
 x.fillStyle='rgba(240,217,174,.34)';for(let i=0;i<14;i++){x.save();x.translate(i*84,1235);x.rotate(.785);x.fillRect(-15,-15,30,30);x.restore();}
 x.fillStyle='#24142E';x.beginPath();x.ellipse(540,1790,900,330,0,0,7);x.fill();x.fillRect(-60,1790,1200,200);
 // natte
 x.fillStyle='#8C5A2E';x.beginPath();x.moveTo(250,1590);x.lineTo(960,1590);x.lineTo(1050,1740);x.lineTo(150,1740);x.fill();x.strokeStyle='rgba(255,220,150,.4)';x.lineWidth=6;for(let i=1;i<5;i++){x.beginPath();x.moveTo(250-i*20,1590+i*30);x.lineTo(960+i*18,1590+i*30);x.stroke();}
 // jarre
 x.fillStyle='#7A3A20';x.beginPath();x.ellipse(985,1520,66,80,0,0,7);x.fill();rr(948,1428,74,24,8,'#96502C');}
function player(X,Y,s,t){const pu=pulse(),a=Math.sin(t*9);x.save();x.translate(X,Y);x.scale(s,s);
 const sh=()=>{x.beginPath();x.ellipse(0,-880,66,76,0,0,7);x.fill();x.beginPath();x.moveTo(-68,-900);x.quadraticCurveTo(-60,-985,0,-990);x.quadraticCurveTo(60,-985,68,-900);x.fill();x.fillRect(-22,-820,44,50);x.beginPath();x.moveTo(-100,-780);x.quadraticCurveTo(0,-815,100,-780);x.quadraticCurveTo(84,-600,74,-400);x.lineTo(-74,-400);x.quadraticCurveTo(-84,-600,-100,-780);x.fill();};
 const arms=()=>{x.lineCap=x.lineJoin='round';x.lineWidth=40;x.beginPath();x.moveTo(-96,-752);x.lineTo(-218,-640);x.lineTo(-118,-446-Math.max(0,a)*110);x.moveTo(96,-752);x.lineTo(218,-640);x.lineTo(118,-446-Math.max(0,-a)*110);x.stroke();};
 x.save();x.translate(-6,-4);x.fillStyle=x.strokeStyle='#FFD27A';sh();arms();x.restore();x.fillStyle=x.strokeStyle='#1A0F2E';sh();x.strokeStyle='#FFB23E';x.lineWidth=9;x.beginPath();x.moveTo(-66,-902);x.quadraticCurveTo(0,-920,66,-902);x.stroke();drum(0,0,.95,pu);x.fillStyle=x.strokeStyle='#1A0F2E';arms();x.restore();}
function trap(X,Y,s,pu){glow(X,Y,560*s,'rgba(255,170,60,.8)',.55+pu*.4);x.save();x.translate(X,Y-pu*10);x.scale(s,s);x.fillStyle='#FFD27A';x.beginPath();x.moveTo(-215,-85);x.lineTo(215,-85);x.lineTo(275,95);x.lineTo(-275,95);x.fill();x.fillStyle='#4A2A1A';for(let i=0;i<5;i++){const a=-200+i*80+4,b=a+72,A=-256+i*102+5,B=A+92;x.beginPath();x.moveTo(a,-74);x.lineTo(b,-74);x.lineTo(B,82);x.lineTo(A,82);x.fill();}
 x.fillStyle='#24130C';x.beginPath();x.moveTo(-222,-40);x.lineTo(222,-40);x.lineTo(228,-20);x.lineTo(-228,-20);x.moveTo(-248,36);x.lineTo(248,36);x.lineTo(256,60);x.lineTo(-256,60);x.fill();x.strokeStyle='#E8B45A';x.lineWidth=12;x.beginPath();x.ellipse(0,10,40,22,0,0,7);x.stroke();x.restore();}
const S=[
t=>{const pu=pulse();cam(540,1400,1+t*.018,()=>{sky(t);moon(545,1040,72);hill(1200,'#21183F',1.4,20);x.fillStyle='#1A1433';x.fillRect(-20,1270,1120,700);drum(860,1390,.66,0);trap(570,1510,1,pu);if(pu>0){x.strokeStyle='#FFD27A';for(let i=0;i<3;i++){x.globalAlpha=pu*(.7-i*.2);x.lineWidth=8;x.beginPath();x.ellipse(570,1510,300+(1-pu)*150+i*50,110+(1-pu)*50+i*18,0,0,7);x.stroke();}x.globalAlpha=1;}awa(210,1620,1,{reach:t<3.4});flies(t,9,1050,1350);});shade();ep();
 txt('Vous avez choisi :',80,390,76,ivory);txt('RÉVEILLER',80,512,120,ember,{w:900});txt('LE GRAND-PÈRE',80,618,100,ember,{w:900});lines(['Sous le tam-tam,','quelqu’un frappe toujours…'],760,60,t,4.0);},
t=>{const w=t*150;cam(540,1300,1.12,()=>{x.save();x.translate(-w*.12,0);sky(t);moon(300,950,80);x.restore();x.save();x.translate(-w*.5,0);hill(1240,'#33214F',.4,30);hut(260,1300,.7,0,t);hut(1040,1300,.8,0,t);x.fillStyle='#33214F';x.fillRect(1078,1262,400,300);hill(1330,'#21183F',2,22);x.fillStyle='#21183F';x.fillRect(1078,1318,400,300);x.restore();x.save();x.translate(-w*.55,0);hut(930,1500,1.7,1,t);x.restore();x.fillStyle='#130F2B';x.fillRect(-60,1490,1300,500);run(250+t*120,1600,.82,t);for(let i=0;i<4;i++){x.globalAlpha=.25-.05*i;x.fillStyle='#C9A5D8';x.beginPath();x.ellipse(170+t*120-i*42,1598-i*7,24-i*3,11,0,0,7);x.fill();}x.globalAlpha=1;flies(t,9,1100,1450);});shade();ep();lines(['Awa court',['jusqu’à la case.',ember]],400,92,t,.1);},
t=>{const k=out(p(t,3.9,.6));cam(560,1300,1+t*.016,()=>{inside(t);lamp(330,1010,t);papi(700,1650,1.02,{hand:[-190-k*20,-262-k*46],smile:.4});awa(215,1690,.9,{reach:k>.4});if(k>0)key(478,1352,.92*k,t,k);});shade();ep();
 lines(['Son grand-père','ne dort pas…'],400,84,t,.2);lines([['Il l’attendait.',ember]],615,84,t,2.3);lines(['Dans sa main,',['une clé qui brille.',ember]],740,68,t,4.0);},
t=>{const pu=pulse(),sm=out(p(t,2.5,.5));cam(560,1250,1.0+t*.02,()=>{inside(t+7);if(pu>0){x.strokeStyle='#FFD27A';for(let i=0;i<4;i++){x.globalAlpha=pu*(.6-i*.13);x.lineWidth=9;x.beginPath();x.arc(20,1500,160+(1-pu)*200+i*90,-1.0,.5);x.stroke();}x.globalAlpha=1;}papi(610,1880,1.65,{hand:[-150,-245],shut:sm<.5,smile:sm,tilt:-.05+.03*Math.sin(t*2)});key(330,1440,.95,t);});shade();ep();lines(['Il écoute','les coups…'],400,96,t,.1);lines([['et il sourit.',ember]],640,96,t,2.4);},
t=>{const pu=pulse();cam(540,1300,1.02+t*.012,()=>{const g=x.createRadialGradient(540,1050,50,540,1050,1300);g.addColorStop(0,'#D98A3C');g.addColorStop(.4,'#8A3B52');g.addColorStop(1,'#1A1038');x.fillStyle=g;x.fillRect(-60,-60,1200,2040);moon(540,1130,290);hill(1590,'#2A1A45',.5,14);player(540,1690,.86,t);for(let i=0;i<26;i++){const X=(i*173+t*18*(1+i%3))%1080,Y=1750-((i*131+t*70*(1+i%2))%1000);glow(X,Y,16,'rgba(255,220,130,1)',.5);}});shade();ep();
 lines(['« Ce rythme, un seul','homme le connaît. »'],390,74,t,.15);lines([['« C’est mon frère ! »',ember]],600,78,t,3.0);lines(['Le joueur disparu.'],705,74,t,4.4);},
t=>{sky(t);hill(1600,'#130F2B',.5,14);glow(540,1000,900,'rgba(150,60,110,.5)',.7);drum(890,1800,.5,pulse()*.5);key(180,1690,.8,t,.8);ep();
 lines(['Que doit faire Awa ?'],400,76,t,0);
 [['A','Ouvrir la trappe','avec la clé',ember,ink,1.7],['B','Répondre','sur le tam-tam','#4FB7A5',ink,4.3]].forEach(([n,l,m,b,f,st],i)=>{const k=back(p(t,st,.4));if(k<=0)return;const z=k*(1+.012*Math.sin(t*5-i*2));x.save();x.translate(510,640+i*300);x.scale(z,z);rr(-430,-125,860,250,44,b);rr(-395,-90,180,180,90,ink);txt(n,-305,43,124,b,{al:'center',w:900,nosh:1});txt(l,-180,-12,65,f,{nosh:1});txt(m,-180,66,65,f,{nosh:1});x.restore();});
 lines([['C’est TOI qui décides.',ivory]],1200,70,t,7.0);lines(['Écris A ou B en commentaire :','le plus voté devient l’épisode 3.'],1295,48,t,8.0,'#E9D8F0',1.3);}];
