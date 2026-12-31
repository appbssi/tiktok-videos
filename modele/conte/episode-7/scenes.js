// Épisode 7, fin du conte (19,6 s) : personnages repris de ../episode-3 à 6, assemblés par build.py
// villageois au tam-tam ; origine = pied du tam-tam ; o.c = pagne, o.h = coiffe, o.k = peau
function vil(X,Y,s,hit,o){x.save();x.translate(X,Y);x.scale(s,s);const up=(1-hit)*46;
 const body=()=>{x.beginPath();x.moveTo(-78,-560);x.quadraticCurveTo(0,-590,78,-560);x.quadraticCurveTo(92,-420,118,-150);x.lineTo(-118,-150);x.quadraticCurveTo(-92,-420,-78,-560);x.fill();x.fillRect(-19,-600,38,50);x.lineCap='round';x.lineWidth=30;x.beginPath();x.moveTo(-40,-150);x.lineTo(-42,-10);x.moveTo(40,-150);x.lineTo(42,-10);x.stroke();};
 const arms=()=>{x.lineCap=x.lineJoin='round';x.lineWidth=32;x.beginPath();x.moveTo(-68,-538);x.lineTo(-152,-440-up*.4);x.lineTo(-58,-362-up);x.moveTo(68,-538);x.lineTo(152,-440-up*.4);x.lineTo(58,-362-up);x.stroke();};
 x.save();x.translate(5,-4);x.fillStyle=x.strokeStyle='#FFD27A';body();x.beginPath();x.ellipse(0,-662,74,82,0,0,7);x.fill();x.restore();x.fillStyle=x.strokeStyle=o.c;body();
 x.fillStyle=o.k;x.beginPath();x.ellipse(0,-660,70,78,0,0,7);x.fill();x.fillStyle=o.h;x.beginPath();x.moveTo(-74,-682);if(o.w){x.quadraticCurveTo(-120,-800,0,-790);x.quadraticCurveTo(120,-800,74,-682);}else{x.quadraticCurveTo(-68,-766,0,-768);x.quadraticCurveTo(68,-766,74,-682);}x.quadraticCurveTo(0,-704,-74,-682);x.fill();x.strokeStyle=ember;x.lineWidth=8;x.beginPath();x.moveTo(-74,-684);x.quadraticCurveTo(0,-706,74,-684);x.stroke();
 x.fillStyle='#160A12';x.beginPath();x.arc(-26,-658,8,0,7);x.arc(26,-658,8,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-28,-628);x.quadraticCurveTo(0,-620,28,-628);x.quadraticCurveTo(0,-592,-28,-628);x.fill();
 drum(0,40,.88,hit);x.strokeStyle=o.c;arms();x.restore();}
const V=[{c:'#8E2F4F',h:'#D9583B',k:'#5A3020',w:1},{c:'#1F6B6A',h:'#E9DCC0',k:'#4A2618'},{c:'#4A2E86',h:'#2F8F83',k:'#6B3A22',w:1},{c:'#9A5A1E',h:'#3B2470',k:'#5A3020'}];
// le joueur debout, sans son tam-tam ; origine = sol, taille 990
function walker(X,Y,s,t){const a=Math.sin(t*7)*26;x.save();x.translate(X,Y);x.scale(s,s);
 const sh=()=>{x.beginPath();x.ellipse(0,-880,66,76,0,0,7);x.fill();x.fillRect(-22,-820,44,50);x.beginPath();x.moveTo(-100,-780);x.quadraticCurveTo(0,-815,100,-780);x.quadraticCurveTo(104,-560,120,-330);x.quadraticCurveTo(0,-305,-120,-330);x.quadraticCurveTo(-104,-560,-100,-780);x.fill();x.lineCap=x.lineJoin='round';x.lineWidth=46;x.beginPath();x.moveTo(-46,-330);x.lineTo(-46-a,-16);x.moveTo(46,-330);x.lineTo(46+a,-16);x.stroke();x.lineWidth=40;x.beginPath();x.moveTo(-96,-752);x.lineTo(-170,-600);x.lineTo(-150+a,-470);x.moveTo(96,-752);x.lineTo(205,-700);x.lineTo(275,-850);x.stroke();};
 x.save();x.translate(-6,-5);x.fillStyle=x.strokeStyle='#FFD27A';sh();x.restore();x.fillStyle=x.strokeStyle='#23143F';sh();x.strokeStyle=ember;x.lineWidth=8;x.beginPath();x.moveTo(-116,-352);x.quadraticCurveTo(0,-328,116,-352);x.stroke();x.restore();young(X,Y,s);}
function pirogue(X,Y,s,t){x.save();x.translate(X,Y+Math.sin(t*2)*10);x.rotate(-.1+.03*Math.sin(t*1.7));x.scale(s,s);glow(0,40,330,'rgba(255,205,110,.9)',.55);
 for(let i=0;i<14;i++){const u=(t*.7+i/14)%1;x.globalAlpha=(1-u)*.9;x.fillStyle='#FFE2A0';x.beginPath();x.arc(-170-u*230,20+Math.sin(i*4)*34,7-u*4,0,7);x.fill();}x.globalAlpha=1;
 awa(-20,40,.42,{rim:'#FFD27A',reach:1});
 x.fillStyle='#A8562A';x.beginPath();x.moveTo(-250,-50);x.quadraticCurveTo(-170,0,0,0);x.quadraticCurveTo(170,0,250,-60);x.quadraticCurveTo(190,86,0,86);x.quadraticCurveTo(-190,86,-250,-50);x.fill();x.strokeStyle='#FFD27A';x.lineWidth=7;x.beginPath();x.moveTo(-250,-50);x.quadraticCurveTo(-170,0,0,0);x.quadraticCurveTo(170,0,250,-60);x.stroke();
 x.fillStyle='#F0D9AE';for(let i=-3;i<=3;i++){x.save();x.translate(i*44,44-i*i*2);x.rotate(Math.PI/4);x.fillRect(-9,-9,18,18);x.restore();}x.restore();}
function ghost(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);glow(0,-130,330,'rgba(110,230,220,.9)',.4+.12*Math.sin(t*2));
 [[-190,90,170,0],[-95,80,270,1],[0,110,350,0],[105,80,230,1],[195,90,150,0]].forEach(([a,w,h,r],i)=>{const v=.35+.6*Math.abs(Math.sin(t*1.3+i*.9));x.globalAlpha=v;const path=()=>{x.beginPath();x.moveTo(a-w/2,0);x.lineTo(a-w/2,-h);if(r)x.lineTo(a,-h-70);else x.quadraticCurveTo(a,-h-90,a+w/2,-h);x.lineTo(a+w/2,-h);x.lineTo(a+w/2,0);x.closePath();};path();x.fillStyle='rgba(120,240,225,.14)';x.fill();x.setLineDash([16,13]);x.lineCap='round';x.strokeStyle='#9FF3E6';x.lineWidth=6;x.stroke();x.setLineDash([]);x.fillStyle='#FFE2A0';for(let j=0;j<h/75-1;j++)x.fillRect(a-9,-h+30+j*70,18,28);});
 x.globalAlpha=.7;x.strokeStyle='#9FF3E6';x.lineWidth=5;x.beginPath();x.moveTo(-270,8);x.lineTo(270,8);x.stroke();x.restore();}
const S=[
t=>{const k=.72*(1-p(t,.15,1.7)),h=i=>{const q=((t*1.7+[0,.5,.25,.75][i])%1);return Math.max(0,1-q/.5);};cam(540,1400,1.0+t*.012,()=>{sky(t);dim(k*.9);bigStars(t,k);
  hill(1420,'#21183F',1.4,20);hut(110,1450,.75,1,t);hut(985,1450,.75,1,t);hill(1520,'#130F2B',.4,12);glow(540,1650,800,'rgba(255,160,60,.6)',.45);
  vil(330,1640,.62,h(0),V[0]);vil(745,1640,.62,h(1),V[1]);vil(145,1830,.78,h(2),V[2]);vil(925,1830,.78,h(3),V[3]);vil(540,1850,.84,pulse(),{c:'#B4472E',h:'#1F6B6A',k:'#5A3020'});flies(t,8,850,1080);});shade();ep();
 if(t<2.8){const a=1-p(t,2.65,.15);txt('LE VILLAGE JOUE,',80,400,92,ivory,{w:900,a});txt('LES ÉTOILES',80,516,114,ember,{w:900,a});txt('SE RALLUMENT !',80,626,97,ember,{w:900,a,s:1+.03*pulse()});}
 else{lines(['Prochain conte ?'],345,72,t,2.75);card('A','La pirogue volante ?',ember,80,385,860,150,back(p(t,3.75,.3)),59,t,0);card('B','La ville invisible ?',teal,80,560,860,150,back(p(t,4.95,.3)),62,t,1);}},
t=>{ // le retour par l'escalier rallumé
 cam(560,1250,1.0+t*.02,()=>{deep(t+20,860,900);home(800,900,185,t);
  const P=u=>[230+u*520,1770-u*690,320-u*170];for(let i=11;i>=0;i--){const [X,Y,w]=P(i/11);step(X,Y,w,.85+.15*Math.sin(t*6-i));}
  const go=(u,f)=>{const n=u*11,q=n%1,i=Math.floor(n)+out(cl((q-.4)/.6)),[X,Y]=P(i/11);f(X,Y-12-Math.abs(Math.sin(cl((q-.4)/.6)*Math.PI))*18,1-i/11*.45);};
  go(.58+t*.07,(X,Y,s)=>walker(X,Y,.56*s,t));go(.31+t*.07,(X,Y,s)=>papiUp(X,Y,.82*s,{up:1}));go(.03+t*.07,(X,Y,s)=>awa(X,Y,.92*s,{reach:1,rim:'#FFD27A'}));
  for(let i=0;i<20;i++){const u=(t*.35+i*.137)%1;x.globalAlpha=1-u;x.fillStyle='#FFE2A0';x.beginPath();x.arc(150+(i*173)%800,1800-u*900,3+i%4,0,7);x.fill();}x.globalAlpha=1;});shade();ep();
 lines([['Perdu depuis 7 ANS,',ivory]],365,76,t,0);lines([['le joueur',ember],['RENTRE ENFIN !',ember]],475,96,t,1.3);},
t=>{const h=i=>Math.max(0,1-((t*1.8+i*.33)%1)/.5);cam(540,1400,1.0+t*.025,()=>{sky(t);bigStars(t,0);moon(860,860,80);hill(1330,'#33214F',.4,24);hut(120,1400,.9,1,t);hut(960,1390,.8,1,t);hill(1440,'#130F2B',1,14);glow(540,1600,760,'rgba(255,170,70,.7)',.55);
  vil(190,1560,.55,h(0),V[0]);vil(890,1560,.55,h(1),V[1]);player(540,1740,.7,t);young(540,1740,.7);papiUp(235,1790,.86,{up:1});awaPlay(845,1800,.8,pulse());flies(t,10,900,1150);});shade();ep();
 lines(['Son tam-tam','ne jouera'],365,80,t,.05);lines([['PLUS JAMAIS',ember],['SEUL !',ember]],585,112,t,1.15,ember,1.05);},
t=>{deep(t+26,540,1420);moon(300,1330,62);pirogue(290,1500,.92,t);ghost(800,1660,.82,t);shade();ep();
 lines(['Fin ! Choisis','le prochain conte :'],335,64,t,0,ivory,1.12);
 card('A',['La pirogue','volante'],ember,80,450,860,250,back(p(t,1.2,.3)),78,t,0);card('B',['La ville','invisible'],teal,80,735,860,250,back(p(t,2.8,.3)),78,t,1);
 lines([['Écris A ou B !',ivory]],1100,92,t,4.6);lines(['Ton vote choisit l’histoire.'],1175,54,t,4.9,'#E9D8F0');}];
