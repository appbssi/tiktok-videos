// Épisode 5 (18,9 s) : personnages repris de ../episode-3 et ../episode-4, assemblés par build.py
// visage étonné du joueur, posé sur player()
function doubt(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#6B3A22';x.beginPath();x.ellipse(0,-872,60,68,0,0,7);x.fill();x.fillStyle='#160A12';x.beginPath();x.moveTo(-64,-896);x.quadraticCurveTo(-56,-984,0,-986);x.quadraticCurveTo(56,-984,64,-896);x.quadraticCurveTo(0,-918,-64,-896);x.fill();x.strokeStyle=ember;x.lineWidth=10;x.beginPath();x.moveTo(-64,-898);x.quadraticCurveTo(0,-920,64,-898);x.stroke();
 const bl=(t%2.6)>2.45;x.fillStyle='#fff';x.strokeStyle='#160A12';x.lineCap='round';x.lineWidth=5;[-24,22].forEach(a=>{if(bl){x.beginPath();x.moveTo(a-11,-866);x.lineTo(a+11,-866);x.stroke();}else{x.fillStyle='#fff';x.beginPath();x.ellipse(a,-867,12,11,0,0,7);x.fill();x.fillStyle='#160A12';x.beginPath();x.arc(a-5,-867,6,0,7);x.fill();}});
 x.lineWidth=6;x.beginPath();x.moveTo(-38,-884);x.lineTo(-13,-881);x.moveTo(10,-891);x.quadraticCurveTo(24,-901,38,-892);x.stroke();x.strokeStyle='#2A0F10';x.beginPath();x.moveTo(-15,-829);x.quadraticCurveTo(-2,-836,13,-827);x.stroke();x.restore();}
function isle(X,Y,w){x.fillStyle='#152052';x.beginPath();x.moveTo(X-w/2,Y);x.quadraticCurveTo(X,Y-30,X+w/2,Y);x.quadraticCurveTo(X+w*.28,Y+w*.2,X,Y+w*.24);x.quadraticCurveTo(X-w*.28,Y+w*.2,X-w/2,Y);x.fill();x.strokeStyle='#5FD0D8';x.lineWidth=5;x.beginPath();x.moveTo(X-w/2,Y);x.quadraticCurveTo(X,Y-30,X+w/2,Y);x.stroke();}
const ARC=i=>[128+i*128,1010-Math.sin(i/6*Math.PI)*150];
function moonS(X,Y,r){glow(X,Y,r*2.6,'rgba(255,225,170,.6)',.8);x.fillStyle='#FFE9BF';x.beginPath();x.arc(X,Y,r,0,7);x.fill();}
const S=[
t=>{const b=Math.sin(t*1.7)*5;cam(560,1200,1.0+t*.014+.02*pulse(),()=>{deep(t+31,560,1080);glow(790,1150,600,'rgba(255,205,110,.8)',.5);
  player(775,2345+b,1.35,0);doubt(775,2345+b,1.35,t);papiUp(300,2100,1.9,{wow:1});
  const k=back(p(t,.05,.3));x.save();x.translate(890,900+b);x.rotate(.14+.06*Math.sin(t*3));x.scale(k,k);txt('?',0,0,160,ember,{al:'center',w:900});x.restore();});shade();ep();
 if(t<2.35){const a=1-p(t,2.2,.15);txt('SON FRÈRE',80,404,128,ivory,{w:900,a});txt('NE LE RECONNAÎT',80,512,88,ember,{w:900,a});txt('PAS !',80,650,136,ember,{w:900,a,s:1+.03*pulse()});}
 else{lines(['Que doit-il faire ?'],345,72,t,2.3);card('A','Dire la vérité ?',ember,80,385,860,150,back(p(t,2.45,.3)),66,t,0);card('B','Jouer leur rythme ?',teal,80,560,860,150,back(p(t,4.0,.3)),59,t,1);}},
t=>{ // sept lunes, sept ans
 cam(540,1200,1.0+t*.012,()=>{deep(t+12,700,1250);x.strokeStyle='rgba(255,226,160,.35)';x.lineWidth=4;x.setLineDash([4,18]);x.lineCap='round';x.beginPath();for(let i=0;i<=30;i++){const [X,Y]=ARC(i/5);i?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();x.setLineDash([]);
  for(let i=0;i<7;i++){const [X,Y]=ARC(i),k=back(p(t,2.35+i*.16,.25));if(k>0){moonS(X,Y,44*k);if(k>.6)txt(String(i+1),X,Y+17,48,'#5A3420',{al:'center',w:900,nosh:1});}}
  const b=Math.sin(t*1.5)*8;glow(785,1380,330,'rgba(255,205,110,.8)',.45);isle(780,1690+b,470);player(785,1692+b,.56,0);doubt(785,1692+b,.56,t);
  isle(260,1690-b*.6,480);papiUp(170,1694-b*.6,.72,{up:1});awa(350,1694-b*.6,.78,{reach:1,rim:'#FFD27A'});});shade();ep();
 lines(['Awa et son grand-père','ont retrouvé ce joueur,'],355,66,t,0);lines([['disparu depuis 7 ANS.',ember]],535,72,t,2.3);},
t=>{ // les sept lunes n'en font plus qu'une
 const k=out(p(t,.12,.6));cam(540,1200,1.0+t*.03,()=>{deep(t+20,540,1180);const R=290*back(p(t,.5,.35));if(R>0)moon(540,1130,R);
  if(k<1)for(let i=0;i<7;i++){const [X,Y]=ARC(i);moonS(X+(540-X)*k,Y+(1130-Y)*k,44);}
  x.fillStyle='#0B0D2C';x.beginPath();x.moveTo(-60,1730);x.quadraticCurveTo(540,1640,1140,1730);x.lineTo(1140,1990);x.lineTo(-60,1990);x.fill();x.strokeStyle='#FFD27A';x.lineWidth=6;x.beginPath();x.moveTo(-60,1730);x.quadraticCurveTo(540,1640,1140,1730);x.stroke();
  player(540,1715,.72,t);young(540,1715,.72);});shade();ep();
 txt('Mais pour lui…',80,365,72,ivory,{a:out(p(t,.05,.25))});lines([['UNE SEULE NUIT',ember]],490,96,t,.6);lines(['a passé !'],600,96,t,1.2);},
t=>{deep(t+26,540,1420);const b=Math.sin(t*1.5)*6;glow(560,1560,520,'rgba(255,205,110,.7)',.45);isle(540,1800+b,900);
 player(800,1806+b,.5,0);doubt(800,1806+b,.5,t);papiUp(270,1800+b,.74,{up:1});awa(530,1802+b,.56,{rim:'#FFD27A'});
 for(let i=0;i<6;i++){const u=(t*.35+i/6)%1;x.globalAlpha=Math.sin(u*Math.PI)*.8;glow(400+u*330,1500-Math.sin(u*Math.PI)*70+b,34,'rgba(255,220,140,1)',1);}x.globalAlpha=1;shade();ep();
 lines(['Que doit faire','le grand-père ?'],335,64,t,0,ivory,1.12);
 card('A',['Lui dire','la vérité'],ember,80,450,860,250,back(p(t,.15,.3)),74,t,0);card('B',['Jouer leur','rythme d’enfance'],teal,80,735,860,250,back(p(t,2.1,.3)),57,t,1);
 lines([['Écris A ou B !',ivory]],1100,92,t,4.1);lines(['Ton vote décide de la suite.'],1175,54,t,4.4,'#E9D8F0');}];
