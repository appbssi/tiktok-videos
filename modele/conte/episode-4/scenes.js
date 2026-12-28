// Épisode 4 (format 15-20 s) : personnages repris de ../episode-3/scenes.js (player, deep, step), assemblés par build.py
// grand-père debout avec sa canne ; origine = sol
function papiUp(X,Y,s,o={}){const rim=o.rim||ember;x.save();x.translate(X,Y);x.scale((o.f||1)*s,s);
 const body=()=>{x.beginPath();x.moveTo(-64,-392);x.quadraticCurveTo(0,-424,64,-392);x.quadraticCurveTo(92,-230,104,-46);x.quadraticCurveTo(0,-26,-104,-46);x.quadraticCurveTo(-92,-230,-64,-392);x.fill();x.fillRect(-20,-440,40,50);x.lineCap=x.lineJoin='round';x.lineWidth=28;x.beginPath();x.moveTo(-36,-44);x.lineTo(-38,-8);x.moveTo(36,-44);x.lineTo(34,-8);x.stroke();x.lineWidth=40;x.beginPath();x.moveTo(-54,-366);x.lineTo(-112,-280);x.lineTo(-150,-262);x.moveTo(54,-366);x.lineTo(98,-272);x.lineTo(o.up?150:94,o.up?-330:-190);x.stroke();};
 x.strokeStyle='#8A4320';x.lineWidth=15;x.lineCap='round';x.beginPath();x.moveTo(-158,-318);x.lineTo(-164,-4);x.stroke();
 x.save();x.translate(5,-4);x.fillStyle=x.strokeStyle=rim;body();x.restore();x.fillStyle=x.strokeStyle='#3B2470';body();
 x.strokeStyle='rgba(255,178,62,.75)';x.lineWidth=7;x.beginPath();x.moveTo(-20,-398);x.lineTo(-14,-320);x.lineTo(14,-320);x.lineTo(20,-398);x.stroke();x.beginPath();x.moveTo(-98,-66);x.quadraticCurveTo(0,-46,98,-66);x.stroke();
 const H=-482;x.fillStyle=rim;x.beginPath();x.ellipse(4,H-3,74,80,0,0,7);x.fill();x.fillStyle='#4A2618';x.beginPath();x.ellipse(0,H,72,78,0,0,7);x.fill();
 x.fillStyle='#B23B3B';x.beginPath();x.moveTo(-74,H-28);x.quadraticCurveTo(-68,H-122,0,H-124);x.quadraticCurveTo(68,H-122,74,H-28);x.quadraticCurveTo(0,H-48,-74,H-28);x.fill();x.strokeStyle=ember;x.lineWidth=9;x.beginPath();x.moveTo(-74,H-30);x.quadraticCurveTo(0,H-50,74,H-30);x.stroke();
 x.fillStyle='#F4EBDD';x.beginPath();x.moveTo(-68,H+16);x.quadraticCurveTo(-34,H+34,0,H+26);x.quadraticCurveTo(34,H+34,68,H+16);x.quadraticCurveTo(58,H+96,0,H+118);x.quadraticCurveTo(-58,H+96,-68,H+16);x.fill();
 x.strokeStyle='#F4EBDD';x.lineWidth=8;x.beginPath();x.moveTo(-48,H-20-(o.wow?9:0));x.quadraticCurveTo(-32,H-30-(o.wow?9:0),-16,H-21-(o.wow?9:0));x.moveTo(16,H-21-(o.wow?9:0));x.quadraticCurveTo(32,H-30-(o.wow?9:0),48,H-20-(o.wow?9:0));x.stroke();
 if(o.wow){x.fillStyle='#fff';x.beginPath();x.arc(-30,H,12,0,7);x.arc(30,H,12,0,7);x.fill();}x.fillStyle='#160A12';x.beginPath();x.arc(-30+(o.wow?4:0),H,6.5,0,7);x.arc(30+(o.wow?4:0),H,6.5,0,7);x.fill();
 x.strokeStyle=x.fillStyle='#7A2E2A';x.lineWidth=7;x.beginPath();if(o.wow){x.ellipse(0,H+50,13,16,0,0,7);x.fill();}else{x.moveTo(-20,H+44);x.quadraticCurveTo(0,H+54,20,H+44);x.stroke();}
 x.restore();}
// visage jeune du joueur, posé sur player()
function young(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#6B3A22';x.beginPath();x.ellipse(0,-872,60,68,0,0,7);x.fill();x.fillStyle='#160A12';x.beginPath();x.moveTo(-64,-896);x.quadraticCurveTo(-56,-984,0,-986);x.quadraticCurveTo(56,-984,64,-896);x.quadraticCurveTo(0,-918,-64,-896);x.fill();x.strokeStyle=ember;x.lineWidth=10;x.beginPath();x.moveTo(-64,-898);x.quadraticCurveTo(0,-920,64,-898);x.stroke();
 x.fillStyle='#160A12';x.beginPath();x.arc(-24,-872,7,0,7);x.arc(24,-872,7,0,7);x.fill();x.lineCap='round';x.strokeStyle='#160A12';x.lineWidth=6;x.beginPath();x.moveTo(-36,-891);x.lineTo(-14,-893);x.moveTo(14,-893);x.lineTo(36,-891);x.stroke();x.fillStyle='#fff';x.beginPath();x.moveTo(-24,-844);x.quadraticCurveTo(0,-836,24,-844);x.quadraticCurveTo(0,-812,-24,-844);x.fill();x.restore();}
function off(X,Y,w){x.fillStyle='rgba(20,24,72,.85)';x.beginPath();x.moveTo(X-w*.43,Y-w*.13);x.lineTo(X+w*.43,Y-w*.13);x.lineTo(X+w/2,Y);x.lineTo(X+w/2,Y+w*.075);x.lineTo(X-w/2,Y+w*.075);x.lineTo(X-w/2,Y);x.fill();x.strokeStyle='rgba(130,150,220,.5)';x.lineWidth=3;x.stroke();}
const SP=1.05,FR=.9; // marches descendues et marches éteintes par seconde
function stairs(t){const u=t*SP,front=2.6+t*FR,P=i=>[1000-i*66,800+i*66,170+i*8];
 for(let k=-3;k<28;k++){const i=k-u;if(i<-4||i>18)continue;const [X,Y,w]=P(i),d=front-i;if(d<0)step(X,Y,w,1);else{off(X,Y,w);const e=d/(SP+FR);if(e<.45){glow(X,Y,w*1.1,'rgba(255,235,170,1)',(1-e/.45));}
   if(e<1.3)for(let n=0;n<9;n++){x.globalAlpha=1-e/1.3;x.fillStyle='#FFD98A';x.beginPath();x.arc(X+Math.sin(n*4.1+k)*w*.5,Y+e*e*260+n*13*e,4.5-n%3,0,7);x.fill();}x.globalAlpha=1;}}
 const who=(i0,dl,f)=>{const q=(u+dl)%1,h=out(p(q,.55,.4)),a=p(q,.55,.4),i=i0+(((-dl)%1)+1)%1+h-q,[X,Y,w]=P(i);f(X,Y-w*.06-Math.sin(a*Math.PI)*26);};
 who(8.6,.4,(X,Y)=>awa(X,Y,.86,{rim:'#FFD27A'}));who(11.6,.9,(X,Y)=>papiUp(X,Y,.74));}
function card(n,l,b,X,Y,W,H,k,z,t,i){if(k<=0)return;const s=k*(1+.012*Math.sin(t*6-i*2));x.save();x.translate(X+W/2,Y+H/2);x.scale(s,s);rr(-W/2,-H/2,W,H,38,b);const q=H-44;rr(-W/2+22,-q/2,q,q,q/2,ink);txt(n,-W/2+22+q/2,q*.24,q*.68,b,{al:'center',w:900,nosh:1});if(Array.isArray(l))l.forEach((m,j)=>txt(m,-W/2+q+52,-12+j*74,z,ink,{nosh:1}));else txt(l,-W/2+q+52,z*.35,z,ink,{nosh:1});x.restore();}
const teal='#4FB7A5';
const S=[
t=>{cam(600,1250,1.03+t*.018,()=>{deep(t+3,260,1500);stairs(t);});shade();ep();
 if(t<2.25){const a=1-p(t,2.05,.2);txt('L’ESCALIER',80,404,118,ivory,{w:900,a});txt('S’ÉTEINT !',80,548,136,ember,{w:900,a,s:1+.03*pulse()});}
 else{lines(['Que doit faire Awa ?'],340,64,t,2.2);card('A','Courir ?',ember,80,385,800,150,back(p(t,2.4,.3)),76,t,0);card('B','Rallumer les marches ?',teal,80,560,860,150,back(p(t,3.55,.3)),54,t,1);}},
t=>{ // la silhouette du joueur, dessinée par les étoiles
 cam(540,1200,1.0+t*.02,()=>{deep(t+12,560,1120);const X=600,Y=1610,s=.88,P=[[-90,-446],[-225,-610],[-105,-745],[0,-765],[105,-745],[225,-610],[90,-446]],HD=[[0,-765],[-68,-825],[-62,-915],[0,-955],[62,-915],[68,-825],[0,-765]],D=[[-150,-440],[-120,-300],[-58,-190],[-92,0],[92,0],[58,-190],[120,-300],[150,-440]];
  const dr=(Q,st,d)=>{const L=Q.length-1,k=p(t,st,d)*L;x.strokeStyle='rgba(255,226,160,.75)';x.lineWidth=5;x.lineJoin='round';x.beginPath();Q.forEach((q,i)=>{if(i===0)x.moveTo(X+q[0]*s,Y+q[1]*s);else if(k>i-1){const r=Math.min(1,k-i+1),a=Q[i-1];x.lineTo(X+(a[0]+(q[0]-a[0])*r)*s,Y+(a[1]+(q[1]-a[1])*r)*s);}});x.stroke();Q.forEach((q,i)=>{if(k>=i){glow(X+q[0]*s,Y+q[1]*s,44,'rgba(255,220,140,1)',.75+.25*Math.sin(t*5+i));x.fillStyle='#fff';x.beginPath();x.arc(X+q[0]*s,Y+q[1]*s,8,0,7);x.fill();}});};
  dr(D,.2,1.1);dr(P,1.1,1.0);dr(HD,1.9,.9);const pu=pulse();if(t>2)for(let i=0;i<3;i++){x.globalAlpha=pu*.6;x.strokeStyle='#FFE2A0';x.lineWidth=6;x.beginPath();x.ellipse(X,Y-440*s,(170+(1-pu)*200+i*60)*s,(34+(1-pu)*60+i*18)*s,0,0,7);x.stroke();}x.globalAlpha=1;
  x.fillStyle='#0B0D2C';x.beginPath();x.moveTo(-60,1700);x.quadraticCurveTo(260,1640,620,1745);x.quadraticCurveTo(900,1800,1160,1770);x.lineTo(1160,2000);x.lineTo(-60,2000);x.fill();x.strokeStyle='#FFD27A';x.lineWidth=6;x.beginPath();x.moveTo(-60,1700);x.quadraticCurveTo(260,1640,620,1745);x.quadraticCurveTo(900,1800,1160,1770);x.stroke();
  papiUp(170,1688,.62);awa(330,1690,.72,{reach:1,rim:'#FFD27A'});});shade();ep();
 lines(['Avec son grand-père,','elle cherche',['un joueur de tam-tam',ember]],345,70,t,.0);lines([['disparu depuis 7 ANS.',ivory]],606,70,t,3.0);},
t=>{const b=Math.sin(t*1.6)*6;cam(620,1250,1.02+out(p(t,0,2.8))*.09,()=>{deep(t+20,700,1080);glow(700,1150,620,'rgba(255,205,110,.8)',.55);x.fillStyle='#152052';x.beginPath();x.moveTo(-60,1660);x.quadraticCurveTo(540,1600,1140,1660);x.lineTo(1140,1990);x.lineTo(-60,1990);x.fill();x.strokeStyle='#5FD0D8';x.lineWidth=6;x.beginPath();x.moveTo(-60,1660);x.quadraticCurveTo(540,1600,1140,1660);x.stroke();
  player(715,1690+b*.3,.86,t);young(715,1690+b*.3,.86);papiUp(270,1700,1.0,{wow:1,up:1});});shade();ep();
 txt('Le voilà !',80,372,92,ivory,{a:out(p(t,.1,.25))});lines([['Il n’a pas vieilli',ember],['d’un seul jour !',ember]],490,92,t,.85);},
t=>{deep(t+26,820,1380);for(let i=0;i<9;i++){const q=i/8,X=60+q*560,Y=1420+q*300+Math.sin(q*3)*20;(i<4)?off(X,Y,170+q*40):step(X,Y,170+q*40,1);}
 glow(850,1640,330,'rgba(255,205,110,.8)',.6);x.fillStyle='#152052';x.beginPath();x.moveTo(610,1800);x.quadraticCurveTo(850,1770,1100,1800);x.quadraticCurveTo(980,1900,860,1915);x.quadraticCurveTo(720,1890,610,1800);x.fill();player(850,1812,.42,t);young(850,1812,.42);awa(480,1625,.46,{rim:'#FFD27A'});papiUp(368,1562,.42,{f:-1});shade();ep();
 lines(['Que doit faire Awa ?'],385,76,t,0);
 card('A',['Courir','vers le joueur'],ember,80,450,860,250,back(p(t,.4,.35)),70,t,0);card('B',['Rallumer','l’escalier'],teal,80,735,860,250,back(p(t,1.8,.35)),70,t,1);
 lines([['Écris A ou B !',ivory]],1100,92,t,3.5);lines(['Ton vote décide de la suite.'],1175,54,t,3.8,'#E9D8F0');}];
