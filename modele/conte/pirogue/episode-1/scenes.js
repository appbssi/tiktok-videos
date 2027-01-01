// Conte « La pirogue volante », épisode 1 (18 s). Décor : la lagune au couchant. Assemblé par build.py
const HZ=1290;
function palm(X,Y,s,f,t){x.save();x.translate(X,Y);x.scale(s*f,s);x.strokeStyle=x.fillStyle='#1A1030';x.lineCap='round';x.lineWidth=26;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(20,-260,110,-470);x.stroke();
 for(let i=0;i<8;i++){const a=-3.5+i*.56+Math.sin(t*1.1+i)*.03,L=215,ex=110+Math.cos(a)*L,ey=-470+Math.sin(a)*L*.62+70;x.beginPath();x.moveTo(110,-476);x.quadraticCurveTo(110+Math.cos(a)*L*.55,-470+Math.sin(a)*L*.95-34,ex,ey);x.quadraticCurveTo(110+Math.cos(a)*L*.5,-470+Math.sin(a)*L*.6+12,110,-464);x.fill();}x.restore();}
function stilt(X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);x.strokeStyle='#21123A';x.lineWidth=12;for(const a of[-88,-30,30,88]){x.beginPath();x.moveTo(a,-110);x.lineTo(a,14);x.stroke();}x.fillStyle='#21123A';x.fillRect(-122,-122,244,18);x.fillStyle='#2E1A4C';x.fillRect(-92,-225,184,106);x.fillStyle='#180D2C';x.beginPath();x.moveTo(-136,-212);x.quadraticCurveTo(-50,-280,0,-345);x.quadraticCurveTo(50,-280,136,-212);x.fill();x.fillStyle=ember;x.fillRect(-22,-192,44,73);x.restore();glow(X,Y-155*s,150*s,'rgba(255,170,70,.6)',.8+.1*Math.sin(t*7));}
function lagoon(t,o={}){let g=x.createLinearGradient(0,0,0,HZ);[[0,'#1B1446'],[.45,'#5A2A78'],[.75,'#C74E6E'],[1,'#FFB05A']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(-90,-90,1260,HZ+95);
 for(let i=0;i<46;i++){x.globalAlpha=(.3+.5*Math.abs(Math.sin(t*1.3+i)))*(1-i%7/9);x.fillStyle='#fff';x.beginPath();x.arc((i*379.7)%1080,(i*131.3)%760,1.6+i%3*.8,0,7);x.fill();}x.globalAlpha=1;
 const sx=o.sun??800;glow(sx,HZ-60,480,'rgba(255,200,110,.75)',.85);x.fillStyle='#FFE3A0';x.beginPath();x.arc(sx,HZ-60,104,0,7);x.fill();
 x.fillStyle='#6B2F66';x.beginPath();x.moveTo(-90,HZ+5);for(let i=-90;i<=1170;i+=30)x.lineTo(i,HZ-34-Math.sin(i/170)*20-Math.sin(i/61)*8);x.lineTo(1170,HZ+5);x.fill();
 g=x.createLinearGradient(0,HZ,0,1920);[[0,'#F08A5E'],[.18,'#A8446E'],[.55,'#45257A'],[1,'#161038']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(-90,HZ,1260,730);
 x.lineCap='round';for(let i=0;i<64;i++){const u=i/64,Y=HZ+10+u*u*600,w=(18+u*90)*(.6+.4*Math.sin(t*2+i*2.1)),n=i%2,X=n?sx+Math.sin(i*5.3+t*.8)*(28+u*130):((i*237+t*14)%1240)-80;x.globalAlpha=n?.75-u*.45:.22;x.strokeStyle=n?'#FFE0A0':'#FFC3B0';x.lineWidth=3+u*6;x.beginPath();x.moveTo(X-w,Y);x.lineTo(X+w,Y);x.stroke();}x.globalAlpha=1;
 if(!o.bare){stilt(120,HZ+34,.72,t);stilt(300,HZ+16,.5,t);palm(-10,HZ+60,.9,1,t);palm(1085,HZ+40,.8,-1,t);}}
function dock(X,Y,w){x.fillStyle='#2A1526';for(let i=0;i<4;i++)x.fillRect(X+30+i*(w-90)/3,Y+20,26,500);x.fillStyle='#8A4A2E';x.fillRect(X,Y,w,42);x.fillStyle='#C9783F';x.fillRect(X,Y,w,13);x.fillStyle='#4A2420';for(let i=1;i<w/74;i++)x.fillRect(X+i*74,Y,5,42);}
// pirogue de profil ; origine = milieu du bord ; proue à droite ; inside() dessiné derrière la coque
const PL=430;
function hull(X,Y,s,t,o={}){x.save();x.translate(X,Y);x.rotate(o.r??(-.07+.025*Math.sin(t*1.8)));x.scale(s,s);glow(0,90,560,'rgba(255,215,120,.9)',(o.g??.6)+.1*Math.sin(t*5));
 x.fillStyle='#5A2A1C';x.beginPath();x.moveTo(-PL+30,-52);x.quadraticCurveTo(-200,-26,0,-26);x.quadraticCurveTo(200,-26,PL-20,-70);x.quadraticCurveTo(200,40,0,40);x.quadraticCurveTo(-200,40,-PL+30,-52);x.fill();
 if(o.in)o.in();
 const H=()=>{x.beginPath();x.moveTo(-PL,-72);x.quadraticCurveTo(-240,0,0,0);x.quadraticCurveTo(250,0,PL,-112);x.quadraticCurveTo(PL+22,-118,PL+14,-88);x.quadraticCurveTo(310,138,0,138);x.quadraticCurveTo(-300,138,-PL-8,-50);x.quadraticCurveTo(-PL-12,-78,-PL,-72);x.closePath();};
 x.save();H();x.fillStyle='#1F8F88';x.fill();x.clip();const g=x.createLinearGradient(0,-60,0,140);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(10,0,40,.5)');
 x.lineWidth=34;x.strokeStyle='#E5533D';x.beginPath();x.moveTo(-PL-20,-22);x.quadraticCurveTo(-250,64,0,64);x.quadraticCurveTo(280,64,PL+30,-58);x.stroke();
 x.fillStyle='#FFE2A0';for(let i=-6;i<=6;i++){const u=i/6.6,yy=64-Math.pow(Math.abs(u),2.2)*(u>0?104:72);x.save();x.translate(u*PL*.96,yy);x.rotate(Math.PI/4);x.fillRect(-10,-10,20,20);x.restore();}
 x.fillStyle=g;x.fillRect(-500,-130,1000,290);x.restore();
 x.strokeStyle='#FFD27A';x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(-PL,-72);x.quadraticCurveTo(-240,0,0,0);x.quadraticCurveTo(250,0,PL,-112);x.stroke();
 x.fillStyle='#FFE2A0';for(let i=0;i<22;i++){const u=(t*.55+i*.381)%1;x.globalAlpha=(1-u)*.95;x.beginPath();x.arc(-380+(i*197)%760,130+u*230-Math.abs(((i*197)%760)-380)*.25,6.5-u*4,0,7);x.fill();}x.globalAlpha=1;x.restore();}
// gouttes qui retombent de la coque
function drips(X,Y,t,a){x.save();x.fillStyle='#CFF3F0';for(let i=0;i<26;i++){const u=(t*1.15+i*.271)%1;x.globalAlpha=a*(1-u*.6);x.beginPath();x.ellipse(X-330+(i*157)%660,Y+u*u*380,3.5+i%3,8+i%4*2,0,0,7);x.fill();}x.restore();}
function rope(a,b,c,d,sag){x.strokeStyle='#F0D9AE';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,(b+d)/2+sag,c,d);x.stroke();x.strokeStyle='#9A6A3A';x.lineWidth=3;x.setLineDash([8,10]);x.stroke();x.setLineDash([]);}
// Yao ; origine = sol ; hL,hR = mains (repère local) ; look = direction du regard
function yao(X,Y,s,o={}){const hL=o.hL||[-96,-150],hR=o.hR||[96,-150],lx=(o.look||[0,0])[0]*9,ly=(o.look||[0,0])[1]*8,skin='#7A4326';x.save();x.translate(X,Y);x.rotate(o.r||0);x.scale(s,s);
 const arm=(a,h,e,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(a,-268);x.quadraticCurveTo((a+h[0])/2+e,(-268+h[1])/2+16,h[0],h[1]);x.stroke();};
 const sil=w=>{x.lineWidth=w;};
 // contre-jour doré
 x.save();x.translate(6,-4);x.strokeStyle=x.fillStyle='#FFD27A';x.beginPath();x.ellipse(0,-392,92,88,0,0,7);x.fill();x.beginPath();x.moveTo(-60,-298);x.lineTo(60,-298);x.lineTo(82,-120);x.lineTo(-82,-120);x.fill();arm(-50,hL,-20,'#FFD27A',30);arm(50,hR,20,'#FFD27A',30);x.restore();
 x.strokeStyle=skin;x.lineWidth=30;x.lineCap='round';x.beginPath();x.moveTo(-32,-90);x.lineTo(-36,-14);x.moveTo(32,-90);x.lineTo(36,-14);x.stroke();x.lineWidth=24;x.beginPath();x.moveTo(-36,-12);x.lineTo(-54,-10);x.moveTo(36,-12);x.lineTo(56,-10);x.stroke();
 x.fillStyle='#2B3A8C';x.beginPath();x.moveTo(-64,-150);x.lineTo(64,-150);x.lineTo(70,-62);x.lineTo(8,-62);x.lineTo(0,-96);x.lineTo(-8,-62);x.lineTo(-70,-62);x.fill();
 x.fillStyle=skin;x.fillRect(-18,-322,36,40);x.fillStyle='#F2A531';x.beginPath();x.moveTo(-58,-296);x.quadraticCurveTo(0,-276,58,-296);x.quadraticCurveTo(70,-210,78,-122);x.quadraticCurveTo(0,-108,-78,-122);x.quadraticCurveTo(-70,-210,-58,-296);x.fill();x.strokeStyle='#E5533D';x.lineWidth=10;x.beginPath();x.moveTo(-74,-148);x.quadraticCurveTo(0,-134,74,-148);x.stroke();
 arm(-50,hL,-20,skin,26);arm(50,hR,20,skin,26);x.fillStyle=skin;for(const h of[hL,hR]){x.beginPath();x.arc(h[0],h[1],18,0,7);x.fill();}
 x.fillStyle=skin;x.beginPath();x.arc(-86,-382,18,0,7);x.arc(86,-382,18,0,7);x.fill();x.beginPath();x.ellipse(0,-386,86,82,0,0,7);x.fill();
 x.fillStyle='#160A12';x.beginPath();x.moveTo(-88,-396);x.bezierCurveTo(-96,-500,96,-500,88,-396);x.quadraticCurveTo(60+lx,-446+ly,0+lx,-446+ly);x.quadraticCurveTo(-60+lx,-446+ly,-88,-396);x.fill();
 const E=o.wow?1.15:1;for(const e of[-32,32]){x.fillStyle='#fff';x.beginPath();x.ellipse(e+lx,-386+ly,17*E,21*E,0,0,7);x.fill();x.fillStyle='#160A12';x.beginPath();x.arc(e+lx*1.7,-386+ly*1.9,10.5,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(e+lx*1.7+4,-390+ly*1.9,3.5,0,7);x.fill();}
 x.strokeStyle='#160A12';x.lineWidth=7;x.beginPath();for(const e of[-32,32]){x.moveTo(e+lx-15,-418+ly-(o.wow?7:0));x.quadraticCurveTo(e+lx,-426+ly-(o.wow?9:0),e+lx+15,-418+ly-(o.wow?7:0));}x.stroke();
 x.fillStyle='#5A1E22';x.beginPath();if(o.wow)x.ellipse(lx,-338+ly,13,16,0,0,7);else{x.moveTo(lx-22,-346+ly);x.quadraticCurveTo(lx,-312+ly,lx+22,-346+ly);}x.fill();x.restore();}
// petit nuage ; origine = centre ; sad 0..1 ; tears
function cloud(X,Y,s,t,o={}){const sq=Math.sin(t*3.2)*.025;x.save();x.translate(X,Y);x.scale(s*(1+sq),s*(1-sq));glow(0,0,330,'rgba(220,235,255,.9)',.5);
 const B=[[-130,40,72],[-72,-28,86],[22,-62,104],[108,-4,82],[150,48,60],[0,46,96],[-66,58,74],[78,60,78]];x.fillStyle='#B9B4E6';B.forEach(b=>{x.beginPath();x.arc(b[0],b[1]+13,b[2],0,7);x.fill();});x.fillStyle='#FBFAFF';B.forEach(b=>{x.beginPath();x.arc(b[0],b[1]-3,b[2]*.95,0,7);x.fill();});
 const l=o.look||[0,0],bl=(t%2.3)>2.15?.12:1;for(const e of[-46,46]){x.fillStyle='#2A1E5A';x.beginPath();x.ellipse(e+l[0]*8,4+l[1]*8,17,22*bl,0,0,7);x.fill();if(bl==1){x.fillStyle='#fff';x.beginPath();x.arc(e+6+l[0]*8,-5+l[1]*8,6.5,0,7);x.fill();}x.fillStyle='rgba(255,140,170,.55)';x.beginPath();x.ellipse(e*1.95,42,22,13,0,0,7);x.fill();}
 x.strokeStyle='#2A1E5A';x.lineWidth=7;x.lineCap='round';x.beginPath();if(o.sad){x.moveTo(-17,52);x.quadraticCurveTo(0,36,17,52);}else{x.moveTo(-18,40);x.quadraticCurveTo(0,60,18,40);}x.stroke();
 if(o.sad){x.fillStyle='#6FC7F2';for(let i=0;i<2;i++){const u=(t*.8+i*.5)%1,e=i?50:-50;x.globalAlpha=1-u*u;x.beginPath();x.ellipse(e,34+u*90,8,12,0,0,7);x.fill();}x.globalAlpha=1;}x.restore();}
// panier tressé retourné ; origine = milieu du bord
function basket(){const D=()=>{x.beginPath();x.moveTo(-205,8);x.bezierCurveTo(-200,-170,-110,-262,0,-262);x.bezierCurveTo(110,-262,200,-170,205,8);x.quadraticCurveTo(0,34,-205,8);x.closePath();};
   D();x.fillStyle='#C98A3C';x.fill();x.save();D();x.clip();for(let r=0;r<9;r++)for(let c=-7;c<8;c++){x.fillStyle=(r+c)%2?'#E3AE5C':'#A96A2A';x.beginPath();x.roundRect(c*32-14,-262+r*32,28,26,6);x.fill();}x.strokeStyle='#1F6B8F';x.lineWidth=13;x.lineJoin='round';for(const y of[-70,-165]){x.beginPath();for(let i=-7;i<=7;i++)x.lineTo(i*32,y+(i%2?16:-16));x.stroke();}x.restore();
   x.strokeStyle='#7A4418';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(-205,8);x.quadraticCurveTo(0,34,205,8);x.stroke();x.strokeStyle='#7A4418';x.lineWidth=15;x.beginPath();x.arc(0,-262,34,Math.PI,0);x.stroke();}
const wh='#FFF3DC';
// pirogue tenue par Yao : position de la proue en fonction de l'inclinaison
function held(X,Y,s,r,yx,yy,ys,t,o={}){const bx=X-Math.cos(r)*PL*s-Math.sin(r)*-70*s,by=Y-Math.sin(r)*PL*s+Math.cos(r)*-70*s;hull(X,Y,s,t,{r,...o});const h1=[yx-52*ys,yy-545*ys],h2=[yx+12*ys,yy-500*ys];return [bx,by,h1,h2];}
const S=[
t=>{const u=out(p(t,-.25,2.2)),by=1330-u*330,r=-.09+.02*Math.sin(t*2);cam(540,1250,1.02+t*.014,()=>{lagoon(t,{sun:790});
  for(let i=0;i<4;i++){const q=(t*.6+i/4)%1;x.globalAlpha=(1-q)*.6;x.strokeStyle='#FFE9C9';x.lineWidth=6;x.beginPath();x.ellipse(600,1440,150+q*330,22+q*46,0,0,7);x.stroke();}x.globalAlpha=1;
  drips(600,by+70,t,1-p(t,2.5,2));dock(-90,1700,560);
  const [a,b,h1,h2]=held(610,by,.9,r,235,1700-Math.abs(Math.sin(t*5))*12,.92,t,{in:()=>{x.save();x.translate(0,8);x.scale(.62,.62);basket();x.restore();}});
  rope(a+18,b+30,h1[0],h1[1],30);rope(h1[0],h1[1],h2[0],h2[1],4);rope(h2[0],h2[1],120,1690,120);
  yao(235,1700-Math.abs(Math.sin(t*5))*12,.92,{hL:[-52,-545],hR:[12,-500],look:[1,-1],wow:1,r:.05});});shade();ep();
 if(t<2.05){const a=1-p(t,1.92,.13);txt('LA PIROGUE DE YAO',80,395,80,wh,{w:900,a});txt('S’ENVOLE !',80,545,146,ember,{w:900,a,s:1+.03*pulse()});}
 else{card('A','Monter à bord ?',ember,80,330,860,160,back(p(t,2.1,.3)),68,t,0);card('B','La retenir ?',teal,80,520,860,160,back(p(t,3.4,.3)),72,t,1);}},
t=>{cam(540,1150,1.0+t*.05,()=>{lagoon(t+5,{sun:220,bare:1});const sh=Math.sin(t*26)*5*(Math.sin(t*5)>0?1:0);
  hull(540,1230+Math.sin(t*2)*8,1.2,t,{r:-.02,g:.8,in:()=>{x.save();x.translate(10+sh,0);const k=out(p(t,.5,.5)),e=p(t,.75,.15),bl=(t%.9)>.8?.15:1;
   x.fillStyle='#FBFAFF';for(const b of[[-120,10,62],[-50,-30,66],[40,-34,68],[118,6,62]]){x.beginPath();x.arc(b[0],b[1]+30-k*26,b[2],0,7);x.fill();}
   if(e>0)for(const q of[-44,44]){x.fillStyle='#2A1E5A';x.beginPath();x.ellipse(q,-26,17,23*e*bl,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(q+6,-35,6*e*bl,0,7);x.fill();}
   x.translate(0,-k*96);x.rotate(k*.07+sh*.006);basket();x.restore();}});});shade();ep();
 lines([['Dedans…',wh]],400,100,t,0);lines([['quelqu’un',ember],['SE CACHE !',ember]],530,124,t,.5);},
t=>{const k=back(p(t,.02,.35)),sad=t>1.1;cam(540,1100,1.0+t*.018,()=>{lagoon(t+8,{sun:860,bare:1});
  hull(600,1330+Math.sin(t*2)*8,1.0,t,{r:-.03,g:.75,in:()=>{x.save();x.translate(-20,-70-k*85);cloud(0,0,.95*Math.max(.2,k),t,{sad,look:sad?(t>2.3?[.3,-1]:[-.6,.2]):[0,0]});x.restore();}});
  if(k<1.2&&t<.8)for(let i=0;i<16;i++){const a=i*.393,d=150+t*420;x.globalAlpha=1-t/.8;x.fillStyle='#FFF7D8';x.beginPath();x.arc(580+Math.cos(a)*d,1150+Math.sin(a)*d*.8,10-t*8,0,7);x.fill();}x.globalAlpha=1;
  dock(-90,1790,480);yao(200,1790,1.05,{hL:[-108,-180],hR:[118,-225],look:[1,-.7],wow:1});});shade();ep();
 lines([['UN PETIT NUAGE !',ember]],395,90,t,0);lines(['Il est tombé du ciel.'],510,70,t,1.15);lines(['Il veut RENTRER.'],605,78,t,2.25);},
t=>{const r=-.1+.02*Math.sin(t*1.8),by=1225-t*5;lagoon(t+12,{sun:820});dock(-90,1790,500);
  const ys=.78,yx=200,yy=1790-Math.abs(Math.sin(t*4))*10;const [a,b,h1,h2]=held(640,by,.68,r,yx,yy,ys,t,{in:()=>cloud(20,-105,.72,t,{look:[-.8,.6]})});
  rope(a+14,b+24,h1[0],h1[1],24);rope(h1[0],h1[1],h2[0],h2[1],4);rope(h2[0],h2[1],90,1780,110);yao(yx,yy,ys,{hL:[-52,-545],hR:[12,-500],look:[1,-1],r:.05});shade();ep();
 lines(['Que doit faire Yao ?'],345,74,t,0);
 card('A',['Monter à bord','avec le nuage'],ember,80,395,860,230,back(p(t,.55,.3)),68,t,0);card('B',['Retenir','la pirogue'],teal,80,650,860,230,back(p(t,2.7,.3)),72,t,1);
 lines([['Écris A ou B !',wh]],985,88,t,4.9);}];
