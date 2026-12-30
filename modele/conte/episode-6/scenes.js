// Épisode 6 (19 s) : personnages repris de ../episode-3, 4 et 5, assemblés par build.py
// ciel dont les étoiles s'éteignent une à une : k = 0 (allumé) à 1 (noir)
function dim(k){if(k>0){x.save();x.globalAlpha=k*.86;x.fillStyle='#04051A';x.fillRect(-80,-80,1240,2080);x.restore();}}
function bigStars(t,k){for(let i=0;i<34;i++){const X=40+(i*271.3)%1000,Y=690+(i*157.7)%720,d=(i*.618)%1*.8,q=(k-d)/.2;if(q>=1)continue;const f=q>0?Math.sin(q*Math.PI):0,a=q>0?1-q:1;glow(X,Y,46+f*70,'rgba(255,220,140,1)',(.55+.3*Math.sin(t*4+i))*a+f*.5);x.save();x.globalAlpha=a;x.translate(X,Y);x.fillStyle='#FFF1C8';const r=11+i%4*3;x.beginPath();for(let j=0;j<8;j++){const s=j%2?r*.36:r,b=j*Math.PI/4;x.lineTo(Math.cos(b)*s,Math.sin(b)*s);}x.fill();x.restore();}}
// le village vu dans la lune
function home(X,Y,r,t){glow(X,Y,r*2.1,'rgba(255,225,170,.6)',.75);x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();x.translate(X,Y);x.scale(r/500,r/500);x.translate(-540,-1130);village(t,1);x.restore();x.strokeStyle='#FFE9BF';x.lineWidth=12;x.beginPath();x.arc(X,Y,r,0,7);x.stroke();}
const S=[
t=>{const k=p(t,.95,1.35),b=Math.sin(t*1.7)*5,on=t<.95;cam(560,1200,1.0+t*.014+.02*pulse(),()=>{deep(t+31,560,1080);dim(k);bigStars(t,k);glow(700,1500,560,'rgba(255,205,110,.8)',.55-.35*k);
  player(700,2230+b,1.2,on?t:0);(on?young:doubt)(700,2230+b,1.2,t);awa(235,1800+b,1.25,{reach:1,rim:'#FFD27A'});});shade();ep();
 if(t<2.75){const a=1-p(t,2.6,.15);txt('S’IL ARRÊTE,',80,404,118,ivory,{w:900,a});txt('LES ÉTOILES',80,522,114,ember,{w:900,a});txt('S’ÉTEIGNENT !',80,636,108,ember,{w:900,a,s:1+.03*pulse()});}
 else{lines(['Que faire ?'],345,72,t,2.7);card('A','Awa joue ?',ember,80,385,860,150,back(p(t,2.85,.3)),72,t,0);card('B','Appeler le village ?',teal,80,560,860,150,back(p(t,4.5,.3)),59,t,1);}},
t=>{ // il rêve de son village
 cam(540,1200,1.0+t*.018,()=>{deep(t+12,620,1100);home(640,1010,250*back(p(t,1.35,.4)),t);
  for(let i=0;i<3;i++){const k=back(p(t,1.1+i*.12,.2));if(k>0)moonS(545-i*42,1330+i*50,(26-i*6)*k);}
  const b=Math.sin(t*1.5)*8;isle(330,1770+b,600);player(330,1772+b,.7,0);young(330,1772+b,.7);isle(835,1770-b*.6,420);papiUp(770,1774-b*.6,.66,{f:-1});awa(925,1774-b*.6,.66,{f:-1,rim:'#FFD27A'});});shade();ep();
 lines([['Disparu depuis 7 ANS,',ivory]],365,72,t,0);lines([['il veut RENTRER',ember],['CHEZ LUI !',ember]],475,92,t,1.45);},
t=>{ // l'escalier ne brille que lorsque le tam-tam joue
 const pu=pulse(),lit=Math.min(1,.12+pu*1.3);cam(540,1250,1.02+t*.015,()=>{deep(t+20,860,820);dim(.45*(1-lit));home(880,800,105,t);
  for(let i=11;i>=0;i--){const u=i/11,X=400+u*430,Y=1660-u*700,w=250-u*140;off(X,Y,w);step(X,Y,w,lit*cl(1.25-u*.35));}
  isle(270,1800,560);player(270,1806,.72,t);young(270,1806,.72);isle(610,1806,330);awa(610,1806,.7,{rim:'#FFD27A'});});shade();ep();
 lines(['Seul son tam-tam'],365,80,t,0);lines([['ÉCLAIRE L’ESCALIER',ember]],475,78,t,.95);lines(['du retour !'],575,84,t,1.95);},
t=>{deep(t+26,540,1420);const b=Math.sin(t*1.5)*6;glow(290,1560,420,'rgba(255,205,110,.7)',.45);isle(290,1800+b,520);awaPlay(290,1800+b,.76,pulse());
 home(790,1560+b,190,t);x.save();x.strokeStyle='#FFE2A0';x.lineWidth=6;for(let i=0;i<3;i++){const u=(t*.6+i/3)%1;x.globalAlpha=(1-u)*.6;x.beginPath();x.arc(790,1560+b,196+u*70,0,7);x.stroke();}x.restore();shade();ep();
 lines(['Comment garder','la lumière ?'],335,64,t,0,ivory,1.12);
 card('A',['Awa joue','à sa place'],ember,80,450,860,250,back(p(t,.4,.3)),74,t,0);card('B',['Appeler','le village'],teal,80,735,860,250,back(p(t,2.1,.3)),74,t,1);
 lines([['Écris A ou B !',ivory]],1100,92,t,3.8);lines(['Ton vote décide de la suite.'],1175,54,t,4.1,'#E9D8F0');}];
