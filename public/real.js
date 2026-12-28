// Зургаас тулгасан дотор засал: үүдний хонгил, Монгол уламжлалын хэсэг, Байгалийн ухааны хэсэг, 201 заал, үүдний саравч.
window.buildReal=function({CABS,cabDoor,mat,T,C,S,H,CL,X,Z,PX,PY,bin,loc,SIDE,seg,solid,surf,stamp,aoF,cv,tex,FONT,M,rnd,pick,MET,DARK,WHITE,doors,TH,mobile,lite}){
const OR=C('#f0a062'),TE=C('#83bcae'),TE3=C('#86b8ac'),WOOD=C('#b98350'),MAR=C('#6b1230'),GOLD=C('#b08a35'),LB=C('#6f9fd0'),FRN=C('#d9c48a');
const quad=(b,L,x,z,w,h0,h1,uv,col=[1,1,1])=>{const p=L.w(x-w/2,z),q=L.w(x+w/2,z);b.quad([p[0],L.y+h0,p[1]],[q[0],L.y+h0,q[1]],[q[0],L.y+h1,q[1]],[p[0],L.y+h1,p[1]],col,uv)};
const UV=(a)=>[a[0],a[1],a[2],a[1],a[2],a[3],a[0],a[3]];
// Ханан дээрх цэг: +z нь ханаас гадагш
const at=(f,s,px,py)=>loc(f,X(px),Z(py),SIDE[s]);
const pic=(f,L,k,x,w,h0,h1,fr)=>{quad(bin(f,'atlas'),L,x,.03,w,h0,h1,UV(ATLAS[k]));if(fr){for(const s of[-1,1]){L.b(x+s*w/2,.02,.05,.05,h0-.03,h1+.03,fr)}L.b(x,.02,w,.05,h0-.05,h0,fr);L.b(x,.02,w,.05,h1,h1+.05,fr)}};
// Зөөлөн бөмбөлөг
const ball=(B,x,y,z,r,c,n=9,m=6)=>{const P=(i,j)=>{const a=i/n*6.2832,b=j/m*Math.PI;return[x+Math.cos(a)*Math.sin(b)*r,y+Math.cos(b)*r,z+Math.sin(a)*Math.sin(b)*r]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)j==m-1?B.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),c):B.quad(P(i+1,j+1),P(i,j+1),P(i,j),P(i+1,j),c)};
const extr=(f,L,x,w,pr,c)=>{const B=bin(f,'soft'),P=(u,q)=>{const p=L.w(u,q[0]);return[p[0],L.y+q[1],p[1]]},a=x-w/2+.012,b=x+w/2-.012;for(let i=0;i<pr.length-1;i++)B.quad(P(b,pr[i]),P(a,pr[i]),P(a,pr[i+1]),P(b,pr[i+1]),c);const o=[.35,.2];for(let i=0;i<pr.length-1;i++){B.quad(P(a,o),P(a,pr[i+1]),P(a,pr[i]),P(a,pr[i]),c);B.quad(P(b,o),P(b,pr[i]),P(b,pr[i+1]),P(b,pr[i+1]),c)}};
const SOF=[[0,.02],[0,.84],[.07,.88],[.16,.84],[.24,.62],[.31,.47],[.4,.43],[.68,.42],[.75,.36],[.73,.02]];
const sofa=(f,L,x,w,c)=>{extr(f,L,x,w,SOF,c);L.c(x,.37,w,.74)};
const SY=C('#c99a1e'),SG=C('#3f5530'),SD=C('#2c3a30'),SGT=C('#2f6b5a');
// Даавуу: долгионтой хөшиг
const drape=(f,ax,at0,a,b,y0,y1,c,o={})=>{const B=bin(f,'soft'),L=Math.abs(b-a),n=Math.ceil(L/(lite?.075:.045)),am=o.amp??.045,fr=o.fr??38,g=(i,h)=>{const u=a+(b-a)*i/n,t=(i/n),d=Math.sin(u*fr)*am*(1-(h?.0:0))+Math.sin(u*fr*.37+1)*am*.5;return ax=='x'?[u,h?(typeof y1=='function'?y1(t):y1):(typeof y0=='function'?y0(t):y0),at0+d]:[at0+d,h?y1:(typeof y0=='function'?y0(t):y0),u]};
 for(let i=0;i<n;i++){const p=g(i,0),q=g(i+1,0),r=g(i+1,1),s=g(i,1),k=c.map(v=>v*(.82+.3*(.5+.5*Math.sin((a+(b-a)*i/n)*fr))));B.quad(p,q,r,s,k);B.quad(q,p,s,r,k)}};

/* ---------- Зурагт бичвэрүүд ---------- */
const tx={},put=(k,x,y,w,h)=>{tx[k]=[x/2048,1-(y+h)/1536,(x+w)/2048,1-y/1536];return[x,y,w,h]};
M.txt=mat('flat',{alphaTest:.5,map:tex(cv(2048,1536,g=>{const F=(w,s)=>g.font=`${w} ${s}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';
 {const [x,y,w,h]=put('vision',0,0,2048,220);g.fillStyle='#f3f1ec';g.fillRect(x,y,w,h);g.fillStyle='#1d2f6b';F(800,58);g.fillText('АЛСЫН ХАРАА',1024,42);g.fillStyle='#7a1f22';F(700,44);g.fillText('БИД СУРАГЧ БҮРЭЭ ҮНЭ ЦЭНЭЭ МЭДЭРЧ, АВЬЯАС БОЛОМЖОО БҮРЭН',1024,102);g.fillText('ДАЙЧИЛДАГ, ИРЭЭДҮЙ ЭЭ ИТГЭЛТЭЙ, ӨНДӨР ЁС СУРТАХУУНТАЙ',1024,148);g.fillText('ИРГЭН БОЛГОН ТӨЛӨВШҮҮЛНЭ.',1024,194)}
 {const [x,y,w,h]=put('mission',0,220,1024,130);g.fillStyle='#f3f1ec';g.fillRect(x,y,w,h);g.fillStyle='#1c5a3a';F(800,64);g.fillText('ЭРХЭМ ЗОРИЛГО',512,y+66)}
 {const [x,y,w,h]=put('edu',1024,220,640,130);g.fillStyle='#f4f2ec';g.fillRect(x,y,w,h);g.fillStyle='#8c1f3a';F(800,44);g.fillText('Education is knowledge',x+320,y+38);g.fillText('Knowledge is power',x+320,y+94)}
 {const [x,y,w,h]=put('mural',0,350,1400,560);let q=g.createLinearGradient(0,y,0,y+330);q.addColorStop(0,'#2f56a8');q.addColorStop(.6,'#7fa3dc');q.addColorStop(1,'#d8e6f4');g.fillStyle=q;g.fillRect(x,y,w,h);for(let i=0;i<14;i++){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(rnd()*1400,y+60+rnd()*150,60+rnd()*110,8+rnd()*18,0,0,7);g.fill()}
  for(const [b,c1,c2,a] of[[360,'#7d94bd','#eef4fb',170],[395,'#56709f','#ffffff',140]]){for(let i=-1;i<11;i++){const px=i*150+rnd()*60,ph=a*(.6+rnd()*.6),W=130+rnd()*60;g.fillStyle=c1;g.beginPath();g.moveTo(px-W,y+b);g.lineTo(px,y+b-ph);g.lineTo(px+W,y+b);g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(px,y+b-ph);g.lineTo(px-W*.45,y+b-ph*.55);g.lineTo(px-W*.2,y+b-ph*.62);g.lineTo(px-W*.05,y+b-ph*.4);g.lineTo(px+W*.15,y+b-ph*.6);g.lineTo(px+W*.42,y+b-ph*.52);g.fill()}}
  q=g.createLinearGradient(0,y+370,0,y+h);q.addColorStop(0,'#4f8a45');q.addColorStop(1,'#2f6a2c');g.fillStyle=q;g.beginPath();g.moveTo(0,y+400);for(let i=0;i<=14;i++)g.lineTo(i*100,y+385+Math.sin(i*1.3)*14);g.lineTo(1400,y+h);g.lineTo(0,y+h);g.fill();g.fillStyle='#8fb9e0';g.beginPath();g.moveTo(620,y+400);g.bezierCurveTo(560,y+450,800,y+460,640,y+h);g.lineTo(820,y+h);g.bezierCurveTo(900,y+470,640,y+450,660,y+400);g.fill();for(let i=0;i<1500;i++){g.fillStyle=`hsl(${80+rnd()*50} 45% ${25+rnd()*30}%)`;const yy=y+410+rnd()*145;g.fillRect(rnd()*1400,yy,2,4+rnd()*8)}}
 const wheel=(k,x,y,blue)=>{put(k,x,y,460,460);const cx=x+230,cy=y+230;g.fillStyle=blue?'#1f5fae':'#f4f4f2';g.beginPath();g.arc(cx,cy,226,0,7);g.fill();g.strokeStyle=blue?'#cfe3f7':'#c9ccd0';g.lineWidth=4;g.stroke();if(blue){g.fillStyle='#fff';F(800,30);for(const [t,a] of[['ХҮН ЧАНАР',1.57],['ХҮНДЭТ ИРГЭН',-1.57],['ГЭР БҮЛ',3.14],['УЛАМЖЛАГЧ',0]]){g.save();g.translate(cx+Math.cos(a)*200,cy+Math.sin(a)*200);g.rotate(a==1.57?0:a==-1.57?0:a==0?1.57:-1.57);g.fillText(t,0,0);g.restore()}}
  const R=blue?168:214,L=[['ШИНЖЛЭХ','УХААН','#cfe3f4'],['СУРАЛЦАХУЙД','СУРАЛЦАХ','#f3d3dc'],['НИЙГЭМ, СЭТГЭЛ','ХӨДЛӨЛИЙН ХӨГЖИЛ','#f5c9d6'],['КОМПЬЮТЕРИЙН УХААН','БА ЦАХИМ ТЕХНОЛОГИ','#f7d9e6'],['АНГЛИ БОЛОН','БУСАД ГАДААД ХЭЛ','#dfeee0'],['ЭРҮҮЛ МЭНД','САЙН САЙХАН БАЙДАЛ','#fbe9c0']];L.forEach((t,i)=>{const a=-1.57+i*1.0472;g.fillStyle=t[2];g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,a,a+1.0472);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();const m=a+.5236;g.fillStyle='#1f3560';F(700,blue?10:t[1].length>12?12.5:15);g.fillText(t[0],cx+Math.cos(m)*R*.68,cy+Math.sin(m)*R*.7-9);g.fillText(t[1],cx+Math.cos(m)*R*.68,cy+Math.sin(m)*R*.7+10)});g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,R*.36,0,7);g.fill();for(const [s,c] of[[-1,'#2f5fae'],[1,'#a8322b']]){g.fillStyle=c;g.beginPath();g.arc(cx+s*24,cy+44,28,Math.PI,0);g.lineTo(cx+s*24+28,cy+60);g.lineTo(cx+s*24-28,cy+60);g.fill();g.fillStyle='#f0c9a4';g.beginPath();g.arc(cx+s*24,cy-4,18,0,7);g.fill();g.fillStyle='#22170f';g.beginPath();g.arc(cx+s*24,cy-9,19,Math.PI,0);g.fill()}};
 wheel('w1',0,910,0);wheel('w2',460,910,0);wheel('w3',920,910,1);
 {const [x,y,w]=put('clock',1400,350,400,400);g.fillStyle='#f6f4ee';g.fillRect(x,y,w,w);g.strokeStyle='#15110d';g.lineWidth=9;for(const [a,b] of[[0,0],[1,0],[0,1],[1,1]]){const X0=x+(a?w-14:14),Y0=y+(b?w-14:14),s=a?-1:1,t=b?-1:1;for(const d of[0,22,44]){g.beginPath();g.moveTo(X0+s*d,Y0+t*(80-d));g.lineTo(X0+s*d,Y0+t*d);g.lineTo(X0+s*(80-d),Y0+t*d);g.stroke()}}g.fillStyle='#15110d';for(let i=0;i<12;i++){const a=i*.5236,cx=x+200+Math.cos(a)*138,cy=y+200+Math.sin(a)*138;g.beginPath();g.ellipse(cx,cy,19,11,0,0,7);g.fill();g.beginPath();g.arc(cx+17,cy-10,8,0,7);g.fill();for(const q of[-11,-4,6,12])g.fillRect(cx+q,cy+6,4,14)}g.lineCap='round';g.lineWidth=11;g.beginPath();g.moveTo(x+200,y+200);g.lineTo(x+268,y+252);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(x+200,y+200);g.lineTo(x+88,y+232);g.stroke();g.beginPath();g.arc(x+200,y+200,20,0,7);g.fill()}
 for(const [k,x] of[['s1',1800],['s2',1924]]){put(k,x,350,124,400);g.fillStyle='#6b3a24';g.fillRect(x,350,124,400);g.fillStyle='#14110f';g.fillRect(x+7,357,110,386);const q=g.createRadialGradient(x+62,410,8,x+62,410,60);q.addColorStop(0,'#8d7a63');q.addColorStop(1,'#2a221c');g.fillStyle=q;g.fillRect(x+16,366,92,96);g.strokeStyle='#e9dfc6';g.lineWidth=3;for(let c=0;c<5;c++){const cx=x+26+c*18;g.beginPath();g.moveTo(cx,480);g.lineTo(cx,480+190+rnd()*50);g.stroke();for(let r=0;r<16;r++){const yy=484+r*13;g.beginPath();g.moveTo(cx,yy);g.lineTo(cx+(rnd()<.5?-6:6),yy+(rnd()*6-3));g.stroke()}}}
 {const [x,y,w,h]=put('info',1400,760,600,440);g.fillStyle='#22307c';g.fillRect(x,y,w,h);g.fillStyle='#fff';F(800,56);g.fillText('МЭДЭЭЛЭЛ',x+330,y+48);g.fillStyle='#e9c22d';for(const q of[92,262])g.fillRect(x,y+q,w,30);g.fillStyle='#f4f5f3';for(const q of[132,302])for(let i=0;i<5;i++){g.fillStyle='#f4f5f3';g.fillRect(x+18+i*115,y+q,100,122);g.fillStyle='#9aa3ad';for(let k=0;k<9;k++)g.fillRect(x+26+i*115,y+q+12+k*12,60+rnd()*24,3)}g.fillStyle='#e8f0d8';g.beginPath();g.arc(x+70,y+46,34,0,7);g.fill();g.strokeStyle='#3f8a4a';g.lineWidth=6;g.stroke()}
 {const [x,y,w,h]=put('ach',1400,1210,600,310);g.fillStyle='#dfe5e8';g.fillRect(x,y,w,h);g.strokeStyle='#4d9a55';g.lineWidth=12;g.strokeRect(x+6,y+6,w-12,h-12);g.fillStyle='#a8322b';F(800,30);g.fillText('БИДНИЙ АМЖИЛТ',x+300,y+36);for(let r=0;r<5;r++)for(let i=0;i<=r*2+1;i++){g.fillStyle=pick(['#5f86ad','#a9774c','#7f9a63','#c9b48a']);g.fillRect(x+300-(r*2+2)*25+i*50,y+66+r*46,44,32)}for(const [a,b] of[[70,80],[530,80],[110,180],[500,190]]){g.strokeStyle='#2c62b0';g.lineWidth=3;for(let k=0;k<10;k++){g.beginPath();g.moveTo(x+a,y+b);g.lineTo(x+a+Math.cos(k*.63)*26,y+b+Math.sin(k*.63)*26);g.stroke()}}}
 {const [x,y]=put('wcS',1794,220,100,126);g.fillStyle='#b14ac0';g.beginPath();g.arc(x+36,y+17,9,0,7);g.fill();g.beginPath();g.moveTo(x+28,y+28);g.lineTo(x+44,y+28);g.lineTo(x+56,y+70);g.lineTo(x+16,y+70);g.fill();g.fillRect(x+27,y+68,7,28);g.fillRect(x+38,y+68,7,28);g.fillStyle='#4a3128';g.beginPath();g.arc(x+76,y+11,9,0,7);g.fill();g.fillRect(x+64,y+22,24,38);g.fillRect(x+66,y+58,9,36);g.fillRect(x+77,y+58,9,36);g.fillStyle='#2f78bd';g.fillRect(x+30,y+103,70,16);g.beginPath();g.moveTo(x+4,y+111);g.lineTo(x+34,y+93);g.lineTo(x+34,y+129);g.fill();
  const [u,v]=put('wcE',1894,220,154,126);g.fillStyle='#2f78bd';g.fillRect(u,v+103,140,16);g.fillStyle='#b5352c';F(800,34);g.fillText('TOILET',u+74,v+78);put('wcW',x+13,y+4,46,89);put('wcM',x+58,y+1,36,92)}
 {const [x,y,w,h]=put('zod',1664,220,130,130);const cc=['#2f7a3a','#d9732a','#8fd05a','#1c2b22','#c04a86','#7a3a5a','#d9b98a','#8a2f2a'];cc.forEach((c,i)=>{const a=i*.785,cx=x+65+Math.cos(a)*46,cy=y+65+Math.sin(a)*46;g.fillStyle=c;g.beginPath();g.arc(cx,cy,17,0,7);g.fill();g.fillStyle='#17110c';g.beginPath();g.ellipse(cx,cy,8,5,0,0,7);g.fill()})}
}))});
const txt=(f,L,k,x,w,h0,h1,z=.02)=>quad(bin(f,'txt'),L,x,z,w,h0,h1,UV(tx[k]));

/* ---------- Самбарууд: зураг биш, цэвэр зурсан загвар ---------- */
const bx={},bput=(k,x,y,w,h)=>{const e=1;bx[k]=[(x+e)/2048,1-(y+h-e)/2048,(x+w-e)/2048,1-(y+e)/2048];return[x,y,w,h]};
M.brd=mat('flat',{map:tex(cv(2048,2048,g=>{const F=(w,s)=>g.font=`${w} ${s}px ${FONT}`,rr=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},cir=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 // Өргөнд нь багтаасан бичвэр
 const tt=(t,x,y,mw,z,c,w=800,al='center')=>{g.textAlign=al;g.textBaseline='middle';do F(w,z--);while(g.measureText(t).width>mw&&z>8);g.fillStyle=c;g.fillText(t,x,y)};
 const lines=(x,y,w,n,d,c='#a9b2ba')=>{for(let i=0;i<n;i++)R(x,y+i*d,w*(i%4==3?.55:.82+((i*37)%18)/100),3,c)};
 const sheet=(x,y,w,h,n)=>{g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=8;g.shadowOffsetY=3;R(x,y,w,h,'#fdfdfb');g.restore();const d=(h-28)/n;lines(x+12,y+18,w-24,n,d)};
 const star=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=-1.571+i*.6283,q=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
 const man=(x,y,s,c)=>{cir(x,y-s*.72,s*.24,'#f0c9a4');rr(x-s*.26,y-s*.46,s*.52,s*.6,s*.16,c);R(x-s*.2,y+s*.1,s*.16,s*.5,'#2f3a4a');R(x+s*.04,y+s*.1,s*.16,s*.5,'#2f3a4a')};
 {const [x,y,w,h]=bput('board',0,0,1200,592);R(x,y,w,h,'#f6f7f8');R(x,y,w,122,'#23318c');R(x,y+122,w,8,'#e2b93b');cir(x+74,y+61,44,'#fff');cir(x+74,y+61,37,'#2f8a55');star(x+74,y+62,24,'#f4d35e');tt('СУРГУУЛИЙН МЕНЕЖМЕНТ',x+660,y+40,980,44,'#f7d774');tt('ҮЙЛ АЖИЛЛАГААНЫ ТӨЛӨВЛӨЛТ',x+660,y+91,980,40,'#fff');
  const L=['Сургалт','Хүмүүжил','Хамтын ажиллагаа','Арга зүй','Үнэлгээ','Орчин'],cl=['#c99a2e','#2f6fb0','#3f8a55','#b0453a','#6a4a96','#d07a2c'];L.forEach((t,i)=>{const X0=x+24+(i%2)*196,Y0=y+150+Math.floor(i/2)*144;rr(X0,Y0,184,130,14,cl[i]);const cx=X0+92,cy=Y0+48;g.strokeStyle=g.fillStyle='#fff';g.lineWidth=6;
   if(i==0){R(cx-34,cy-22,32,42,'#fff');R(cx+2,cy-22,32,42,'#fff')}else if(i==1)star(cx,cy,28,'#fff');else if(i==2)for(const s of[-26,0,26]){cir(cx+s,cy-14,10,'#fff');rr(cx+s-12,cy,24,24,8,'#fff')}else if(i==3){g.strokeRect(cx-32,cy-24,64,42);R(cx-20,cy-8,40,5,'#fff');R(cx-20,cy+4,26,5,'#fff')}else if(i==4)for(let k=0;k<4;k++)R(cx-34+k*18,cy+22-(k+1)*11,13,(k+1)*11,'#fff');else{g.beginPath();g.moveTo(cx-36,cy);g.lineTo(cx,cy-28);g.lineTo(cx+36,cy);g.fill();R(cx-26,cy,52,24,'#fff')}tt(t,cx,Y0+105,170,23,'#fff',700)});
  const H=[['Жилийн төлөвлөгөө','#a8283c'],['Сарын төлөвлөгөө','#2f8048'],['Долоо хоног','#d9a520'],['Тайлан','#a8283c']],H2=['Хичээлийн хуваарь','Дугуйлан, секц','Зөвлөгөөн','Тушаал, шийдвэр'];H.forEach(([t,c],i)=>{for(let r=0;r<2;r++){const X0=x+428+i*190,Y0=y+150+r*216;rr(X0,Y0,176,34,6,c);tt(r?H2[i]:t,X0+88,Y0+18,162,19,'#fff',700);sheet(X0+4,Y0+42,168,160,10)}})}
 for(const [k,x,c] of[['ce1',1210,'#b98a2c'],['ce2',1520,'#2f6fb0']]){bput(k,x,0,300,210);R(x,0,300,210,'#6b4423');R(x+12,12,276,186,'#fbf6e6');g.strokeStyle=c;g.lineWidth=5;g.strokeRect(x+22,22,256,166);tt(k=='ce1'?'ӨРГӨМЖЛӨЛ':'БАТЛАМЖ',x+150,62,220,34,c);R(x+60,96,180,4,'#b9b09a');R(x+80,112,140,4,'#b9b09a');R(x+70,128,160,4,'#b9b09a');cir(x+232,160,17,'#b8322b');cir(x+232,160,10,'#e6b93b')}
 {const [x,y,w,h]=bput('wc',1210,220,400,200);R(x,y,w,h,'#1f5fae');g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(x+10,y+10,w-20,h-20);tt('WC',x+262,y+104,190,104,'#fff');for(const [q,s] of[[62,0],[122,1]]){const cx=x+q;cir(cx,y+54,14,'#fff');g.fillStyle='#fff';if(s){g.beginPath();g.moveTo(cx,y+68);g.lineTo(cx+26,y+124);g.lineTo(cx-26,y+124);g.fill()}else rr(cx-17,y+72,34,54,8,'#fff');R(cx-12,y+120,10,42,'#fff');R(cx+2,y+120,10,42,'#fff')}}
 {const [x,y,w,h]=bput('vend',1620,220,420,780);R(x,y,w,h,'#16191d');rr(x+14,y+14,300,630,10,'#dfe6ea');R(x+26,y+28,276,602,'#1b2b3a');const q=g.createLinearGradient(x+26,0,x+302,0);q.addColorStop(0,'rgba(190,225,255,.55)');q.addColorStop(.25,'rgba(190,225,255,.12)');q.addColorStop(1,'rgba(190,225,255,.05)');g.fillStyle=q;g.fillRect(x+26,y+28,276,602);
  const pc=['#d8433a','#f0b72f','#3f9a55','#2f7fc0','#e87a2c','#8a4fa8','#f1f1ec'];
  rr(x+328,y+30,78,330,10,'#3f9a45');rr(x+338,y+44,58,70,5,'#0e1a26');tt('24/7',x+367,y+78,50,22,'#8fe0ff',700);for(let i=0;i<12;i++)rr(x+340+(i%3)*19,y+130+Math.floor(i/3)*21,15,16,3,'#eef2f3');rr(x+342,y+226,50,60,5,'#101418');R(x+350,y+252,34,6,'#e8edf0');rr(x+342,y+300,50,44,5,'#d5dade');rr(x+50,y+668,230,82,10,'#3f9a45');rr(x+64,y+682,202,54,6,'#0e1114')}
 {const [x,y,w,h]=bput('safe',0,600,760,480);R(x,y,w,h,'#f7f8f6');R(x,y,w,104,'#1d6fa8');tt('ЭРСДЭЛГҮЙ ИРЭЭДҮЙ',x+380,y+42,700,54,'#fff');tt('Замын хөдөлгөөний аюулгүй байдал',x+380,y+82,620,24,'#ffe08a',700);
  R(x,y+104,w,190,'#cfe8f5');R(x,y+196,w,98,'#4b5158');for(let i=0;i<8;i++)R(x+290+i*24,y+200,14,90,'#fff');for(const s of[0,150])R(x+20+s,y+242,80,6,'#f0c93b');for(const s of[540,670])R(x+s,y+242,80,6,'#f0c93b');rr(x+50,y+206,190,50,14,'#c8372f');rr(x+88,y+174,108,44,16,'#c8372f');rr(x+98,y+182,40,28,6,'#dff1fb');rr(x+146,y+182,40,28,6,'#dff1fb');for(const q of[92,200]){cir(x+q,y+256,18,'#1c1f22');cir(x+q,y+256,8,'#c9d0d4')}
  [['#2f6fb0',330],['#d9632c',380],['#3f8a55',430]].forEach(([c,q])=>man(x+q,y+212,56,c));R(x+640,y+124,10,90,'#33383c');rr(x+622,y+112,46,96,10,'#22262a');['#e03a2f','#f0b72f','#3fb457'].forEach((c,i)=>cir(x+645,y+130+i*30,11,c));
  ['Гарцаар гар','Гэрэл дохиогоо хар','Хамгаалах бүсээ зүү','Дуулгаа өмс'].forEach((t,i)=>{const X0=x+20+i*183;rr(X0,y+312,172,150,12,['#d9465a','#2f8fa8','#e08a2c','#3f8a55'][i]);cir(X0+86,y+366,38,'#fff');tt(String(i+1),X0+86,y+368,60,46,['#d9465a','#2f8fa8','#e08a2c','#3f8a55'][i]);tt(t,X0+86,y+434,158,21,'#fff',700)})}
 {const [x,y,w,h]=bput('cls',770,600,700,420);R(x,y,w,h,'#b8432f');R(x,y,w,64,'#8f2f22');R(x,y+64,w,5,'#f0d27a');star(x+42,y+32,20,'#f4d35e');star(x+w-42,y+32,20,'#f4d35e');tt('СУРАГЧДЫН БУЛАН',x+350,y+33,540,38,'#fdf3d0');['Ангийн дүрэм','Хичээлийн хуваарь','Мэдээ','Жижүүр','Төрсөн өдөр','Зарлал'].forEach((t,i)=>{const X0=x+26+(i%3)*222,Y0=y+84+Math.floor(i/3)*166;rr(X0,Y0,204,28,5,'#f4d35e');tt(t,X0+102,Y0+15,190,18,'#5a2016',700);sheet(X0+10,Y0+34,184,118,7)})}
 {const [x,y,w,h]=bput('goal',0,1090,640,580);R(x,y,w,h,'#c0573f');tt('2025',x+74,y+46,110,44,'#ffe08a');tt('БИДНИЙ ЗОРИЛГО',x+320,y+46,350,40,'#fff');tt('2026',x+566,y+46,110,44,'#ffe08a');for(let r=0;r<4;r++){const Y0=y+104+r*118;g.strokeStyle='#f3e6cf';g.lineWidth=3;g.beginPath();g.moveTo(x+16,Y0);g.quadraticCurveTo(x+320,Y0+20,x+624,Y0);g.stroke();for(let i=0;i<6;i++){const t=(i+.5)/6,X0=x+16+608*t,yy=Y0+40*t*(1-t);g.save();g.translate(X0,yy);g.rotate(((i*7+r*5)%5-2)*.025);R(-38,8,76,72,['#fffdf3','#ffe9a8','#d6efc9','#cfe6f7','#f9d3cf'][(i+r*2)%5]);lines(-30,22,60,4,14,'#8d8a80');R(-4,-6,8,22,'#d9a860');g.restore()}}}
 {const [x,y,w,h]=bput('daw',1210,424,400,168);R(x,y,w,h,'#1c1f26');R(x,y,w,16,'#2c313b');tt('Мандал 4 студи',x+200,y+9,160,12,'#cfd6e0',700);for(let i=0;i<6;i++)R(x+8+i*14,y+4,9,8,i==2?'#e8503a':'#525a68');const cl=['#e8503a','#f0b72f','#4fb0e8','#5dc97a','#b07af0','#e87ab0'];for(let r=0;r<6;r++){const Y0=y+19+r*20;R(x+2,Y0,58,18,'#2a2f39');R(x+5,Y0+4,5,10,cl[r]);R(x+15,Y0+7,34,3,'#77808e');let u=x+64+(r*37)%40;while(u<x+w-20){const L0=40+((u*7+r*31)%70),W=Math.min(L0,x+w-6-u);g.globalAlpha=.35;R(u,Y0,W,18,cl[r]);g.globalAlpha=1;for(let k=2;k<W-2;k+=2){const a=2+7*Math.abs(Math.sin((u+k)*.31+r)*Math.sin((u+k)*.077));R(u+k,Y0+9-a,1.2,a*2,cl[r])}u+=L0+6+((u*3)%22)}}R(x+212,y+16,2,124,'#fff');R(x,y+140,w,28,'#262b34');for(let i=0;i<24;i++){const a=4+((i*13)%17);R(x+8+i*16,y+164-a,9,a,a>16?'#e8503a':'#5dc97a')}}
 {const [x,y,w,h]=bput('rec',1420,1026,400,60);R(x,y,w,h,'#3a0a0a');cir(x+30,y+31,13,'#ff4a3a');tt('БИЧЛЭГ ЯВАГДАЖ БАЙНА',x+224,y+32,330,32,'#ffb0a0')}
 {const [x,y,w,h]=bput('stu',1537,1660,510,115);R(x,y,w,h,'#20242e');g.strokeStyle='#c8935a';g.lineWidth=4;g.strokeRect(x+8,y+8,w-16,h-16);g.lineCap='round';rr(x+36,y+22,26,44,13,'#e8503a');g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(x+49,y+54,22,0,Math.PI);g.moveTo(x+49,y+76);g.lineTo(x+49,y+92);g.moveTo(x+36,y+93);g.lineTo(x+62,y+93);g.stroke();tt('ДУУ БИЧЛЭГИЙН СТУДИ',x+290,y+59,400,40,'#fff')}
 {const gold=(x,y,w,h)=>{const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#b98a2c');q.addColorStop(.5,'#f0d27a');q.addColorStop(1,'#b98a2c');return q};
  {const [x,y,w,h]=bput('dir',0,1690,640,150);g.fillStyle=gold(x,y,w,h);g.fillRect(x,y,w,h);g.strokeStyle='#4a2712';g.lineWidth=5;g.strokeRect(x+12,y+12,w-24,h-24);tt('ЗАХИРЛЫН ӨРӨӨ',x+320,y+78,560,66,'#3a1c0c')}
   {const [x,y,w,h]=bput('warn',444,1844,204,202);R(x,y,w,h,'#f3d9c4');rr(x+5,y+5,98,30,5,'#c8322f');tt('АНХААР!',x+54,y+21,88,24,'#fff');tt('СУУЛТУУР БОЛ ХОГИЙН',x+54,y+44,96,10,'#a8262a');tt('САВ БИШ!',x+54,y+55,90,11,'#a8262a');rr(x+38,y+74,28,22,5,'#fff');rr(x+34,y+94,38,14,7,'#fff');R(x+44,y+106,18,20,'#fff');g.strokeStyle='#c8322f';g.lineWidth=6;g.beginPath();g.arc(x+53,y+98,33,0,7);g.stroke();g.beginPath();g.moveTo(x+30,y+75);g.lineTo(x+76,y+121);g.stroke();rr(x+8,y+137,94,24,5,'#c8322f');tt('СУУЛТУУРТ БҮҮ ХАЯ',x+55,y+150,86,11,'#fff');const q=['#2f8a55','#2f7fc0','#d9822c','#a8432f','#2f8fa8','#3a4a9c'];q.forEach((c,i)=>{const Y0=y+8+i*26;R(x+108,Y0,91,22,i%2?'#dfeaf6':'#fdf6ea');cir(x+119,Y0+11,8,c);lines(x+132,Y0+6,62,3,6,'#7f8890')});R(x,y+168,w,34,'#1f5fae');tt('Усаа хаана уу?',x+102,y+186,150,17,'#fff')}
  {const [x,y,w,h]=bput('npl',0,1850,440,88);g.fillStyle=gold(x,y,w,h);g.fillRect(x,y,w,h);tt('ЗАХИРАЛ',x+220,y+47,380,60,'#3a1c0c')}
  {const [x,y,w,h]=bput('dname',650,1780,1200,266);R(x,y,w,h,'#3f1f10');const e=y+133;cir(x+140,e,98,'#e6c15a');cir(x+140,e,88,'#1f5a3c');star(x+140,e-26,40,'#f4d35e');g.fillStyle='#fff';g.beginPath();g.moveTo(x+140,e+34);g.quadraticCurveTo(x+108,e+14,x+76,e+24);g.lineTo(x+76,e+56);g.quadraticCurveTo(x+108,e+46,x+140,e+66);g.quadraticCurveTo(x+172,e+46,x+204,e+56);g.lineTo(x+204,e+24);g.quadraticCurveTo(x+172,e+14,x+140,e+34);g.fill();R(x+138,e+34,4,32,'#1f5a3c');tt('МАНДАЛ СУМЫН',x+710,y+88,880,74,'#f0d27a');tt('IV СУРГУУЛЬ',x+710,y+182,880,92,'#f7e3a0')}}
 // Хүснэгт хоёр самбар: гарчиг, багана, мөр нь тод
 const T1='ИРГЭДИЙН ДУУ ХООЛОЙ БА ТҮҮНИЙ ҮР НӨЛӨӨ СУРГАЛТ, ХЭЛЭЛЦҮҮЛГЭЭС',T2='ЭЦЭГ ЭХ, БАГШ, СУРАГЧДЫН ГАРГАСАН АСУУДЛЫГ';
 {const [x,y,w,h]=bput('plan1',650,1090,880,680);R(x,y,w,h,'#f4f7fa');R(x,y,w,84,'#2a5d9c');tt(T1,x+440,y+27,840,24,'#fff',700);tt(T2+' ШИЙДВЭРЛЭХ АЖЛЫН ТӨЛӨВЛӨГӨӨ',x+440,y+59,840,24,'#ffe08a',700);const tx0=x+20,ty=y+98,cw=43,c0=x+344,rh=34;R(tx0,ty,840,58,'#d5e3f1');tt('№',tx0+22,ty+29,36,20,'#1d2f4b');tt('Шийдвэрлэх асуудал',tx0+184,ty+29,250,21,'#1d2f4b',700);['9','10','11','12','1','2','3','4','5','6','7','8'].forEach((m,i)=>tt(m,c0+i*cw+21,ty+42,40,18,'#1d2f4b',700));tt('Хугацаа (сар)',c0+258,ty+16,300,18,'#1d2f4b',700);g.strokeStyle='#9fb2c6';g.lineWidth=2;for(let r=0;r<15;r++){const Y0=ty+58+r*rh;if(r%2)R(tx0,Y0,840,rh,'#e9f0f7');tt(String(r+1),tx0+22,Y0+18,34,17,'#33475f',700);R(tx0+54,Y0+15,170+(r*53)%90,4,'#8796a8');const a=(r*7)%11,n=1+(r*3)%3;for(let i=a;i<Math.min(12,a+n);i++)rr(c0+i*cw+5,Y0+8,33,18,5,['#3f9a55','#e0a52c','#2f7fc0'][r%3])}for(let r=0;r<=15;r++){g.beginPath();g.moveTo(tx0,ty+58+r*rh);g.lineTo(tx0+840,ty+58+r*rh);g.stroke()}for(const q of[tx0,tx0+44,...Array.from({length:13},(_,i)=>c0+i*cw)]){g.beginPath();g.moveTo(q,ty);g.lineTo(q,ty+58+15*rh);g.stroke()}}
 {const [x,y,w,h]=bput('plan2',1537,1090,510,560);R(x,y,w,h,'#f4f7fa');R(x,y,w,70,'#2a5d9c');tt(T2,x+255,y+24,480,22,'#fff',700);tt('ШИЙДВЭРЛЭСЭН БАЙДАЛ',x+255,y+51,480,22,'#ffe08a',700);R(x+14,y+82,482,34,'#d5e3f1');tt('Асуудал',x+130,y+100,200,19,'#1d2f4b',700);tt('Авсан арга хэмжээ',x+370,y+100,230,19,'#1d2f4b',700);for(let r=0;r<12;r++){const Y0=y+116+r*36;if(r%2)R(x+14,Y0,482,36,'#e9f0f7');cir(x+30,Y0+18,6,'#2a5d9c');R(x+46,Y0+16,120+(r*47)%70,4,'#8796a8');R(x+262,Y0+11,150+(r*31)%70,4,'#8796a8');R(x+262,Y0+22,90+(r*59)%80,4,'#8796a8')}g.strokeStyle='#9fb2c6';g.lineWidth=2;g.strokeRect(x+14,y+82,482,466);g.beginPath();g.moveTo(x+250,y+82);g.lineTo(x+250,y+548);g.stroke()}
}))});
M.scr=new T.MeshBasicMaterial({map:M.brd.map});
// Давтлагын самбар (дээд 70%), гурван томьёоны хуудас (доод 30%)
M.drl=mat('flat',{map:tex(cv(1024,820,g=>{const F=(w,s)=>g.font=`${w} ${s}px ${FONT}`,t=(s,x,y,c,z=34,w=700,al='left')=>{F(w,z);g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)},ln=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()},B='#1f3f9a',R='#c22f2a',K='#22262b',G='#1f7d4a';
 g.fillStyle='#fbfcfc';g.fillRect(0,0,1024,574);t('ДАВТЛАГА',512,48,R,50,800,'center');ln(R,4,[370,80],[654,80]);
 t('1)  x² − 5x + 6 = 0',50,140,B);t('D = 25 − 24 = 1',84,192,K);t('x₁ = 2 ,  x₂ = 3',84,244,G);t('2)  (a + b)² = a² + 2ab + b²',50,330,B);t('3)  a² − b² = (a − b)(a + b)',50,392,B);t('4)  sin²α + cos²α = 1',50,454,B);t('5)  2³ · 2⁴ = 2⁷ = 128',50,516,B);
 // y = x² − 5x + 6 график
 ln(K,3,[640,330],[985,330]);ln(K,3,[690,110],[690,400]);ln(K,3,[973,322],[985,330],[973,338]);ln(K,3,[682,122],[690,110],[698,122]);t('x',992,352,K,26);t('y',664,118,K,26);{const p=[];for(let i=0;i<=40;i++){const x=.45+i/40*4.1;p.push([690+x*52,330-(x*x-5*x+6)*38])}ln(R,5,...p)}for(const x of[2,3]){g.fillStyle=G;g.beginPath();g.arc(690+x*52,330,7,0,7);g.fill();t(x,690+x*52,358,G,26,700,'center')}
 // Тэгш өнцөгт гурвалжин
 ln(B,4,[720,540],[930,540],[720,430],[720,540]);ln(B,2,[720,522],[738,522],[738,540]);t('3',698,486,K,28);t('4',820,558,K,26);t('5',836,468,K,28);
 const S0=(i,h,c,L)=>{const x=i*341.3+4,w=333;g.fillStyle='#fdfdfa';g.fillRect(x,580,w,236);g.fillStyle=c;g.fillRect(x,580,w,46);t(h,x+w/2,604,'#fff',25,800,'center');L.forEach((s,j)=>t(s,x+w/2,654+j*40,K,27,600,'center'))};
 S0(0,'МАТЕМАТИК','#2f6fb0',['S = a · b','S = ½ · a · h','C = 2πr','a² + b² = c²']);S0(1,'ФИЗИК','#c0562a',['v = s / t','F = m · a','P = m · g','A = F · s']);S0(2,'МОНГОЛ ХЭЛ','#2f8550',['Эр: а о у я ё','Эм: э ө ү е','Саармаг: и','Эгшиг зохицох ёс'])}))});
// Студийн зургийн хавтан
M.std=mat('flat',{map:tex(cv(1024,1024,g=>{const F=(w,s,f=FONT)=>g.font=`${w} ${s}px ${f}`,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},RR=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},t=(s,x,y,m)=>g.fillText(s,x,y,m);g.textAlign='center';g.textBaseline='middle';
 // Од, микрофон
 R(0,0,420,420,'#4d2a22');g.fillStyle='#ee7a2c';g.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.62832,q=i%2?80:196;g.lineTo(210+Math.cos(a)*q,222+Math.sin(a)*q)}g.fill();RR(182,120,56,112,28,'#1c1615');g.strokeStyle='#ee7a2c';g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.moveTo(214,146+i*17);g.lineTo(238,146+i*17);g.stroke()}g.strokeStyle='#1c1615';g.lineWidth=11;g.beginPath();g.arc(210,206,46,0,3.1416);g.stroke();g.beginPath();g.moveTo(210,252);g.lineTo(210,286);g.moveTo(180,290);g.lineTo(240,290);g.stroke();
 // Алтан хонх
 R(436,0,588,168,'#f3f3f1');const gd=g.createLinearGradient(0,10,0,160);gd.addColorStop(0,'#c99a2c');gd.addColorStop(.5,'#a87a18');gd.addColorStop(1,'#d0a43c');g.fillStyle=gd;g.shadowColor='#0004';g.shadowBlur=4;g.shadowOffsetY=3;F(700,66,'Georgia,"Times New Roman",serif');t('АЛТАН ХОНХ',732,48,480);F(700,60,'Georgia,"Times New Roman",serif');t('АМЬДРАЛЫН ЖИГҮҮР',732,122,560);g.shadowBlur=0;g.shadowOffsetY=0;g.shadowColor='transparent';
 // Тал, уулын зураг
 {const k=g.createLinearGradient(0,170,0,320);k.addColorStop(0,'#5f9fd8');k.addColorStop(1,'#d9ebf5');g.fillStyle=k;g.fillRect(440,170,360,250);g.fillStyle='#fff9';for(const [x,y,w] of[[520,205,50],[690,220,70],[600,192,34]]){g.beginPath();g.ellipse(x,y,w,9,0,0,7);g.fill()}g.fillStyle='#8a9aa8';g.beginPath();g.moveTo(440,322);g.lineTo(520,306);g.lineTo(610,318);g.lineTo(800,300);g.lineTo(800,340);g.lineTo(440,340);g.fill();g.fillStyle='#75684f';g.beginPath();g.moveTo(500,336);g.bezierCurveTo(560,300,590,236,632,230);g.bezierCurveTo(672,236,690,290,760,336);g.fill();g.fillStyle='#8f8060';g.beginPath();g.moveTo(632,230);g.bezierCurveTo(672,236,690,290,760,336);g.lineTo(650,336);g.fill();const m=g.createLinearGradient(0,330,0,420);m.addColorStop(0,'#a9a552');m.addColorStop(1,'#6f7f35');g.fillStyle=m;g.fillRect(440,332,360,88);for(let i=0;i<14;i++){g.fillStyle=i%3?'#f4f1e8':'#6b4a32';g.beginPath();g.ellipse(470+i*23,366+(i*7%5)*7,4,2.6,0,0,7);g.fill()}}
 // Гар хүрэхгүй
 RR(822,172,176,246,10,'#fff');g.strokeStyle='#d02a2a';g.lineWidth=13;g.beginPath();g.arc(910,254,60,0,7);g.stroke();g.save();g.translate(910,262);g.fillStyle='#1c1c1e';g.beginPath();g.roundRect(-20,-10,40,40,10);g.fill();for(let i=0;i<4;i++){g.beginPath();g.roundRect(-20+i*10.6,-40+Math.abs(i-1.5)*5,8,40,4);g.fill()}g.rotate(-.8);g.beginPath();g.roundRect(-34,-10,10,32,5);g.fill();g.restore();g.beginPath();g.moveTo(868,212);g.lineTo(952,296);g.stroke();g.fillStyle='#22262b';F(800,21);t('БОЛГООМЖИЛ',910,350,160);F(700,17);t('Гар хүрч болохгүй',910,380,160);
 // Товхимол
 [['Эрүүл мэнд','#2f8fa8'],['Аюулгүй байдал','#e2a13a'],['Эерэг харилцаа','#d9663f'],['Ном уншъя','#4a63b0'],['Хүүхдийн эрх','#3f9a6a'],['Нөхөрлөл','#a8559a']].forEach(([s,c],i)=>{const x=i*170;R(x+2,440,166,200,c);R(x+2,440,166,54,'#ffffff30');g.fillStyle='#fff';F(800,22);const w=s.split(' ');w.forEach((q,j)=>t(q,x+85,468+j*28-(w.length-1)*8,150));g.fillStyle='#ffffffcc';g.beginPath();g.arc(x+85,570,36,0,7);g.fill();g.fillStyle=c;for(const d of[-14,14]){g.beginPath();g.arc(x+85+d,560,9,0,7);g.fill();g.beginPath();g.arc(x+85+d,586,14,3.14,0);g.fill()}});
 // Мэдээллийн самбар
 R(0,650,1024,374,'#e79a4e');RR(14,662,996,350,8,'#f2efe6');g.strokeStyle='#8f989e';g.lineWidth=10;g.strokeRect(14,662,996,350);R(24,672,976,48,'#2f6b8c');g.fillStyle='#fff';F(800,28);t('МЭДЭЭЛЛИЙН САМБАР',512,697);for(let i=0;i<6;i++){const x=44+i*159,y=740;R(x+3,y+3,142,252,'#0002');R(x,y,142,252,'#fff');R(x+12,y+14,118,16,['#2f8fa8','#e2a13a','#3f9a6a','#d9663f','#4a63b0','#a8559a'][i]);for(let j=0;j<11;j++)R(x+14,y+(i%2?46:110)+j*(i%2?17:12),j%4==3?70:114,4,'#a9b0b5');if(!(i%2))for(let j=0;j<6;j++)R(x+18+j*19,y+100-(20+(j*17+i*9)%42),12,20+(j*17+i*9)%42,['#4f9a5a','#e2a13a','#4a8fc0'][j%3]);g.fillStyle='#c83232';g.beginPath();g.arc(x+71,y+6,6,0,7);g.fill()}
}))});
{const t=new T.Texture();t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=PICS.pillar;M.pil=mat('flat',{map:t})}
{const t=new T.Texture();t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=PICS.p307;M.p307=mat('flat',{map:t});
 const L=at(2,'S',552,577.2),w=.9,h=1.2,y=1.2,b=.07,F1=C('#6b4423'),MT=C('#f4efe4');L.b(0,.03,w+.2+b*2,.05,y-.1-b,y+h+.1+b,F1);L.b(0,.06,w+.2,.012,y-.1,y+h+.1,MT);for(const s of[-1,1])L.b(s*(w/2+.1+b/2),.06,b,.07,y-.1-b,y+h+.1+b,F1);for(const q of[y-.1-b,y+h+.1])L.b(0,.06,w+.2,.07,q,q+b,F1);quad(bin(2,'p307'),L,0,.069,w,y,y+h,UV([0,0,1,1]))}
M.nyb=mat('flat',{map:tex(cv(1024,1024,g=>{const W=616,Hh=916,F=(w,s,f=FONT)=>g.font=`${w} ${s}px ${f}`;const q=g.createLinearGradient(0,0,0,Hh);q.addColorStop(0,'#7d1218');q.addColorStop(.55,'#a81d22');q.addColorStop(1,'#5c1424');g.fillStyle=q;g.fillRect(0,0,W,Hh);let s=11;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
 const fl=(x,y,r,c)=>{g.strokeStyle=c;g.lineWidth=Math.max(1.5,r*.11);for(let i=0;i<6;i++){const a=i*1.047;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);for(const e of[-.5,.5]){g.moveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6);g.lineTo(x+Math.cos(a+e)*r*.88,y+Math.sin(a+e)*r*.88)}g.stroke()}};
 for(let i=0;i<120;i++){g.fillStyle=`rgba(255,240,220,${.25+rn()*.6})`;g.beginPath();g.arc(rn()*W,rn()*Hh*.8,1+rn()*3,0,7);g.fill()}for(const [x,y,r] of[[90,70,40],[520,90,46],[310,52,26],[560,300,30],[430,190,20],[190,150,22]])fl(x,y,r,'#ecc877');
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f4d58a';g.shadowColor='#3a0508';g.shadowBlur=10;F('italic 700',84,'Georgia,"Times New Roman",serif');g.fillText('Шинэ',350,190);g.fillText('Жилийн',350,280);g.fillText('мэнд хүргэе',345,370,430);g.shadowBlur=0;
 const pine=(x,y,k,c)=>{for(let i=0;i<4;i++){const w=k*(.62-i*.13),t=y-i*k*.34;g.fillStyle=c;g.beginPath();g.moveTo(x-w,t);g.lineTo(x,t-k*.62);g.lineTo(x+w,t);g.quadraticCurveTo(x,t+k*.14,x-w,t);g.fill();g.fillStyle='#f3f6fa';g.beginPath();g.moveTo(x-w*.42,t-k*.36);g.lineTo(x,t-k*.63);g.lineTo(x+w*.42,t-k*.36);g.quadraticCurveTo(x+w*.1,t-k*.26,x,t-k*.36);g.quadraticCurveTo(x-w*.2,t-k*.26,x-w*.42,t-k*.36);g.fill()}};
 for(const [x,y,k] of[[70,650,110],[170,690,90],[560,650,120],[470,690,80]])pine(x,y,k,'#17344a');pine(110,770,120,'#1d4a3c');pine(570,780,110,'#1d4a3c');
 g.fillStyle='#e9eef7';g.beginPath();g.moveTo(0,760);g.bezierCurveTo(150,700,250,790,380,740);g.bezierCurveTo(480,710,560,770,W,730);g.lineTo(W,Hh);g.lineTo(0,Hh);g.fill();g.fillStyle='#cdd8ea';g.beginPath();g.moveTo(0,860);g.bezierCurveTo(200,810,380,900,W,840);g.lineTo(W,Hh);g.lineTo(0,Hh);g.fill();
 // Дэнлүү
 g.fillStyle='#20140f';g.fillRect(52,300,10,470);g.fillRect(32,762,50,14);g.fillStyle='#ffd98a';g.shadowColor='#ffb84a';g.shadowBlur=40;g.fillRect(32,226,50,72);g.shadowBlur=0;g.strokeStyle='#20140f';g.lineWidth=7;g.strokeRect(32,226,50,72);g.beginPath();g.moveTo(24,226);g.lineTo(57,190);g.lineTo(90,226);g.fillStyle='#20140f';g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(57,206,30,12,0,3.14,6.28);g.fill();
 // Цасан хүн
 const cir=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};cir(420,800,74,'#f7faff');cir(420,700,54,'#fbfdff');cir(420,622,42,'#ffffff');cir(405,614,5,'#1b1b1f');cir(437,614,5,'#1b1b1f');g.fillStyle='#ef8a2f';g.beginPath();g.moveTo(420,622);g.lineTo(458,632);g.lineTo(420,636);g.fill();g.strokeStyle='#1b1b1f';g.lineWidth=4;g.beginPath();g.arc(420,628,20,.5,2.4);g.stroke();for(const y of[690,718,770])cir(420,y,6,'#1b1b1f');g.fillStyle='#b5202a';g.fillRect(378,652,84,18);g.fillRect(436,660,20,62);g.beginPath();g.moveTo(378,604);g.quadraticCurveTo(420,520,462,604);g.fill();g.fillStyle='#f4f0ea';g.fillRect(374,596,92,16);cir(420,556,12,'#f4f0ea');
 // Буга
 g.fillStyle='#a9683a';g.beginPath();g.ellipse(236,760,74,40,0,0,7);g.fill();for(const x of[182,206,268,290])g.fillRect(x-7,780,14,86);g.beginPath();g.moveTo(278,744);g.lineTo(300,640);g.lineTo(334,650);g.lineTo(312,770);g.fill();g.beginPath();g.ellipse(330,636,38,22,.25,0,7);g.fill();cir(366,646,8,'#7a1f1f');cir(330,628,5,'#1b1b1f');g.fillStyle='#8a4f28';g.beginPath();g.ellipse(296,622,18,8,-.5,0,7);g.fill();g.strokeStyle='#e0bd84';g.lineWidth=7;g.lineCap='round';for(const e of[-1,1]){g.beginPath();g.moveTo(312,618);g.quadraticCurveTo(312+e*36,580,304+e*34,530);g.moveTo(312+e*26,580);g.lineTo(312+e*54,552);g.stroke()}g.fillStyle='#2f7a4a';g.save();g.translate(306,700);g.rotate(.3);g.fillRect(-24,-9,48,18);g.restore();for(let i=0;i<5;i++)cir(200+i*16,744+(i%2)*14,4,'#f0dcc0');
 // Бэлэг
 for(const [x,y,w,h,c,d] of[[500,810,92,74,'#c8262e','#f0cf7a'],[548,760,64,52,'#1f6a45','#f3f1ee'],[60,830,96,70,'#c8262e','#f3f1ee'],[128,860,60,46,'#d2a63c','#a81d22']]){g.fillStyle=c;g.fillRect(x,y,w,h);g.fillStyle=d;g.fillRect(x+w*.42,y,w*.16,h);g.fillRect(x,y+h*.4,w,h*.16);g.beginPath();g.ellipse(x+w*.36,y-8,w*.16,9,.4,0,7);g.ellipse(x+w*.64,y-8,w*.16,9,-.4,0,7);g.fill()}
 // Үсгэн зүүлт
 {const t='ШИНЭ ЖИЛИЙН МЭНД ХҮРГЭЕ',n=t.length,w=1024/n;g.fillStyle='#f6f6fa';g.fillRect(0,934,1024,90);g.fillStyle='#2b2f7a';F(800,46);[...t].forEach((c,i)=>g.fillText(c,(i+.5)*w,978))}
 // Гар угаах дараалал
 {const hand=(x,y,k)=>{g.save();g.translate(x,y);g.fillStyle='#cfe4ee';g.beginPath();g.roundRect(-24,-22,48,44,9);g.fill();g.fillStyle='#f3cfae';g.strokeStyle='#3b5568';g.lineWidth=1.6;const h=(a,b,r)=>{g.save();g.translate(a,b);g.rotate(r);g.beginPath();g.roundRect(-7,-3,14,13,4);g.fill();g.stroke();for(let i=0;i<4;i++){g.beginPath();g.roundRect(-7+i*3.6,-13,3.2,12,1.6);g.fill();g.stroke()}g.restore()};h(-6,2,.5-k*.12);h(7,3,-.6+k*.1);g.fillStyle='#5fb4dd';if(k%3==0)for(const a of[-10,0,10]){g.beginPath();g.arc(a,-16,2.4,0,7);g.fill()}g.restore()};
  g.fillStyle='#fbfcfd';g.fillRect(636,505,388,180);g.strokeStyle='#2c3f6b';g.lineWidth=4;g.strokeRect(640,509,380,172);g.fillStyle='#24356b';F(800,25);g.fillText('ГАР УГААХ ДАРААЛАЛ',830,530);g.fillStyle='#b5282e';F(700,12);g.fillText('ӨӨРИЙГӨӨ БОЛОН БУСДЫГ ХАЛДВАРААС ХАМГААЛЪЯ',830,552);for(let i=0;i<12;i++)hand(676+(i%6)*61.6,590+(i>5?56:0),i);
  g.fillStyle='#f6f9fb';g.fillRect(636,690,388,180);g.strokeStyle='#9bb4c4';g.lineWidth=3;g.strokeRect(639,693,382,174);g.fillStyle='#2c6d92';F(700,20);g.fillText('Гар угаах, халдваргүйжүүлэх дараалал',830,714,360);for(let i=0;i<8;i++){hand(690+(i%4)*94,760+(i>3?62:0),i+3);g.fillStyle='#2c86b4';g.beginPath();g.arc(658+(i%4)*94,744+(i>3?62:0),8,0,7);g.fill();g.fillStyle='#fff';F(700,11);g.fillText(i+1,658+(i%4)*94,745+(i>3?62:0))}
  g.fillStyle='#fff';g.fillRect(636,875,200,40);g.fillStyle='#2b2f33';F(700,20);g.fillText('ХАГАРАХ АЮУЛТАЙ',736,896)}
 // Түлхүүрийн самбар
 {const x=636,y=0,w=388,h=500;g.fillStyle='#1f8f4a';g.fillRect(x,y,w,h);F(700,19);g.fillStyle='#d9f0df';['1-р давхар','2-р давхар','3-р давхар'].forEach((c,i)=>g.fillText(c,x+80+i*118,24));const R0=[['101','102','103','104','105','106'],['107','110','112','201','202','203'],['205','206','207','208','209','210'],['301','302','303','304','305','306'],['307','308','309','310','311','']];R0.forEach((r,j)=>r.forEach((c,i)=>{const X0=x+20+i*60,Y0=58+j*88;g.fillStyle='#f4f6f2';g.fillRect(X0,Y0,44,20);g.fillStyle='#22303a';F(700,15);g.fillText(c,X0+22,Y0+11);g.fillStyle='#d5dadd';g.fillRect(X0+19,Y0+24,6,8)}))}
}))});
const ART=((g,w,h)=>{const P=(pts,c)=>{g.beginPath();pts.forEach((p,i)=>p.length==2?(i?g.lineTo(...p):g.moveTo(...p)):p.length==4?g.quadraticCurveTo(...p):g.bezierCurveTo(...p));g.closePath();if(c){g.fillStyle=c;g.fill()}},INK='#101426',st=(lw=4,c=INK)=>{g.lineWidth=lw;g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.stroke()},lg=(x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
 let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 g.fillStyle=lg(0,0,0,h,'#141a4a','#43308c','#c24a86','#ff9a5c');g.fillRect(0,0,w,h);
 // Сар, цацраг, од
 g.save();g.translate(830,330);for(let i=0;i<46;i++){const a=i/46*6.283,b=a+.03+rn()*.05;g.fillStyle='rgba(255,236,190,.13)';g.beginPath();g.moveTo(Math.cos(a)*230,Math.sin(a)*230);g.lineTo(Math.cos(a)*1100,Math.sin(a)*1100);g.lineTo(Math.cos(b)*1100,Math.sin(b)*1100);g.fill()}
 g.fillStyle='#ffe9b8';g.beginPath();g.arc(0,0,222,0,7);g.fill();g.fillStyle='#ffd98a';for(const [x,y,r] of[[-70,-60,44],[60,40,58],[-40,90,26],[95,-85,24]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.restore();
 for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.3+rn()*.6})`;const r=1+rn()*2.4;g.fillRect(rn()*w,rn()*330,r,r)}
 // Уулс, тал нутаг
 P([[0,620],[150,520],[260,590],[420,470],[560,600],[700,520],[860,610],[1010,500],[1200,600],[1200,800],[0,800]],'#4a2a72');P([[0,690],[220,620],[470,690],[760,630],[1010,690],[1200,640],[1200,800],[0,800]],'#241a4c');
 for(const [x,s] of[[960,1],[1075,.7]]){const y=672;P([[x-46*s,y],[x-46*s,y-26*s],[x-30*s,y-44*s,x,y-52*s],[x+30*s,y-44*s,x+46*s,y-26*s],[x+46*s,y]],'#f3ead8');g.fillStyle='#ff9a4a';g.fillRect(x-9*s,y-26*s,18*s,26*s)}
 // Гэрэлтсэн кодын сум: нум
 g.save();g.shadowColor='#4df3ff';g.shadowBlur=30;g.beginPath();g.moveTo(735,70);g.bezierCurveTo(960,190,960,560,735,690);st(13,'#7ff6ff');g.beginPath();g.moveTo(735,70);g.lineTo(560,392);g.lineTo(735,690);st(3,'#d9fdff');g.beginPath();g.moveTo(540,392);g.lineTo(1040,372);st(8,'#eaffff');P([[1100,369],[1030,340],[1046,372],[1034,402]],'#eaffff');g.fillStyle='#c8fbff';g.font='700 34px monospace';g.textAlign='left';[['{ }',950,290],['for( ; ; )',1000,520],['01',1110,330],['</>',1080,438],['if',690,300]].forEach(([t,x,y])=>{const m=Math.hypot(x+25-830,y-10-330)<225;g.shadowBlur=m?0:24;g.fillStyle=m?'#27408f':'#c8fbff';g.fillText(t,x,y)});g.restore();
 // Ар талын гэзэг, ороолт
 P([[230,250],[120,330,60,470,110,640],[150,560,190,560],[170,660,250,720],[300,600,330,420]],'#171c3a');st(5);
 P([[270,560],[150,560,40,470,-20,500],[-20,590],[90,560,150,650,280,650]],'#19b3b0');st(5);P([[280,600],[170,640,90,620,10,700],[60,745],[140,690,220,700,300,650]],'#0f8f93');st(5);
 // Бие: дээл
 P([[190,800],[210,690,290,620],[380,590],[470,615],[590,660,620,800]],'#2456b8');st(6);P([[470,615],[590,660,620,800],[520,800],[520,700,440,620]],'#183d8c');P([[352,604],[400,690],[470,620],[452,596],[400,640],[372,590]],'#f2c14a');st(4);P([[400,690],[470,620],[486,640],[430,730],[430,800],[404,800]],'#f2c14a');st(4);
 // Сум татсан гар
 P([[500,650],[600,600,650,520],[628,440],[590,392],[560,404],[566,470],[520,560,450,620]],'#2456b8');st(6);P([[556,440],[545,400],[556,374],[590,366],[612,384],[606,430]],'#f4c9a6');st(5);P([[548,452],[618,432],[626,462],[556,484]],'#f2c14a');st(4);
 // Хүзүү, нүүр
 P([[352,520],[350,610],[400,640],[450,600],[446,520]],'#e3ab86');st(4);
 P([[262,330],[262,450,310,520],[352,560,398,572],[450,556,486,510],[530,440,526,330],[500,200,390,200],[280,210,262,330]],'#f8d3b2');st(6);
 P([[262,330],[262,450,310,520],[352,560,398,572],[330,500,300,420],[290,360,296,300]],'#e9b592');
 // Нүд
 for(const [x,s] of[[336,1],[458,.92]]){g.save();g.translate(x,408);g.scale(s,1);P([[-44,-14],[-10,-46,40,-18],[42,16],[8,40,-30,26]],'#fff');g.save();g.clip();g.fillStyle=lg(0,-34,0,34,'#0c3f66','#1fb7c4','#8ff7ea');g.beginPath();g.ellipse(4,-2,23,33,0,0,7);g.fill();g.fillStyle='#06182b';g.beginPath();g.ellipse(4,-4,10,17,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-5,-16,8,10,0,0,7);g.fill();g.beginPath();g.arc(13,14,4.5,0,7);g.fill();g.restore();g.beginPath();g.moveTo(-50,-10);g.quadraticCurveTo(-8,-54,46,-18);st(10);g.beginPath();g.moveTo(-26,28);g.quadraticCurveTo(6,40,32,22);st(3.5);g.beginPath();g.moveTo(-46,-52);g.quadraticCurveTo(0,-82,42,-56);st(7,'#171c3a');g.restore()}
 g.beginPath();g.moveTo(408,440);g.lineTo(400,470);g.lineTo(410,474);st(4,'#b87455');g.beginPath();g.moveTo(376,512);g.quadraticCurveTo(404,526,436,506);st(5,'#8a3c3c');for(const x of[308,478]){g.fillStyle='rgba(240,110,100,.35)';g.beginPath();g.ellipse(x,466,24,11,0,0,7);g.fill()}
 // Үс
 const HR=lg(260,120,520,420,'#2b3566','#171c3a');P([[250,430],[205,300,250,200],[310,95,420,110],[530,120,552,250],[570,350,536,450],[520,380,516,330],[500,360,488,372],[492,320,470,280],[462,340,436,366],[438,310,420,276],[392,350,350,374],[362,320,352,290],[320,360,286,380],[280,410,250,430]],HR);st(6);
 g.beginPath();g.moveTo(290,215);g.quadraticCurveTo(380,150,500,200);st(13,'#6f86d6');g.beginPath();g.moveTo(300,246);g.quadraticCurveTo(360,205,420,208);st(6,'#6f86d6');
 // Чихэвч, гэзэгний зүүлт
 P([[228,330],[222,300,250,292],[284,296,288,340],[290,400,262,412],[232,408,228,330]],'#f4f7fb');st(5);P([[244,350],[244,322,260,320],[274,324,274,352],[272,384,260,386],[246,382,244,350]],'#19b3b0');st(3);
 g.beginPath();g.moveTo(254,296);g.bezierCurveTo(260,60,520,50,548,280);st(20,INK);g.beginPath();g.moveTo(254,296);g.bezierCurveTo(260,60,520,50,548,280);st(12,'#f4f7fb');
 // Бичиг
 g.textAlign='right';g.textBaseline='alphabetic';g.font='800 76px "Golos Text",sans-serif';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#141a4a';g.strokeText('КОДЫН ХАРВААЧ',1168,752);g.fillStyle=lg(0,690,0,760,'#fff3c4','#ffc13a');g.fillText('КОДЫН ХАРВААЧ',1168,752);
 g.lineWidth=16;g.strokeStyle='#f7f2e6';g.strokeRect(8,8,w-16,h-16)});M.art=mat('flat',{map:tex(cv(1200,800,ART))});
M.gblk=mat('flat',{map:tex(cv(512,256,(g,w,h)=>{g.fillStyle='#c9d0d2';g.fillRect(0,0,w,h);const a=14,b=7;for(let i=0;i<a;i++)for(let j=0;j<b;j++){const x=i*w/a+2,y=j*h/b+2,s=w/a-4,q=g.createLinearGradient(x,y,x+s,y+s);q.addColorStop(0,'#5a6a76');q.addColorStop(.5,'#39454f');q.addColorStop(1,'#66788a');g.fillStyle=q;g.fillRect(x,y,s,h/b-4);g.fillStyle='rgba(210,228,238,.22)';g.fillRect(x+4,y+4,s*.35,h/b*.3)}}))});
M.gart=mat('flat',{transparent:true,alphaTest:.35,map:tex(cv(2048,512,(g,w,h)=>{// Далбаа
 g.fillStyle='#c4202f';g.fillRect(0,0,204,102);g.fillStyle='#0f5fae';g.fillRect(68,0,68,102);g.fillStyle='#f6cf3a';const X0=34;g.beginPath();g.moveTo(X0,8);g.quadraticCurveTo(X0+10,18,X0,27);g.quadraticCurveTo(X0-10,18,X0,8);g.fill();g.beginPath();g.arc(X0,33,5,0,7);g.fill();g.beginPath();g.arc(X0,37,10,.1,3.04);g.arc(X0,33,9,2.9,.24,true);g.fill();for(const k of[-1,1])g.fillRect(X0+k*17-3,50,6,44);g.beginPath();g.moveTo(X0-12,50);g.lineTo(X0+12,50);g.lineTo(X0,57);g.fill();g.beginPath();g.moveTo(X0-12,88);g.lineTo(X0+12,88);g.lineTo(X0,95);g.fill();g.fillRect(X0-12,59,24,3);g.fillRect(X0-12,83,24,3);g.beginPath();g.arc(X0,72.5,9,0,7);g.fill();g.fillStyle='#c4202f';g.beginPath();g.arc(X0,68,4.5,1.57,4.71);g.arc(X0,77,4.5,4.71,1.57);g.fill();
 // Өнгөт туузан зураг: хөдөлгөөнт хүмүүс (өөрийн зохиомж)
 let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,cs=['#ef5a5f','#58b4e6','#8ed163','#f7d13d','#9b7fd6','#f2915a','#5fd0c0','#4f7fe0'],T0=116,HH=390;g.lineCap=g.lineJoin='round';
 const band=(p,c,l)=>{for(const [lw,co] of[[l+7,'#2f3b46'],[l,c]]){g.lineWidth=lw;g.strokeStyle=co;g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.stroke()}};
 for(let k=0;k<5;k++){const p=[];for(let x=30;x<=w-30;x+=95)p.push([x,T0+HH*(.5+.24*Math.sin(x*.0042+k*1.25)+.1*Math.sin(x*.013+k*2.2))]);band(p,cs[k],24)}
 for(let i=0;i<10;i++){const x=130+i*198,y=T0+HH*(.36+.26*Math.sin(i*1.9)),c=cs[(i*3+1)%8],c2=cs[(i*5+2)%8],a=rn()*1.2-.6,L=(u,v)=>[x+Math.cos(a)*u-Math.sin(a)*v,y+Math.sin(a)*u+Math.cos(a)*v];band([L(0,0),L(-6,30),L(2,62)],c,36);band([L(0,8),L(38,-6),L(66,-40)],c2,19);band([L(0,8),L(-40,12),L(-60,46)],c2,19);band([L(2,62),L(34,86),L(30,128)],c,22);band([L(2,62),L(-28,92),L(-62,100)],cs[(i*5+4)%8],22);const q=L(4,-40);g.beginPath();g.arc(q[0],q[1],21,0,7);g.fillStyle=cs[(i*3+3)%8];g.fill();g.lineWidth=4;g.strokeStyle='#2f3b46';g.stroke()}}))});
const brd=(f,L,k,x,w,h0,h1,fr,z=.03)=>{quad(bin(f,'brd'),L,x,z,w,h0,h1,UV(bx[k]));if(fr){for(const s of[-1,1])L.b(x+s*(w/2+.02),.02,.04,.05,h0-.04,h1+.04,fr);L.b(x,.02,w,.05,h0-.04,h0,fr);L.b(x,.02,w,.05,h1,h1+.04,fr)}};
// Цомын шүүгээ: тавиур, цом, өргөмжлөлийг бодит биетээр
const trophies=L=>{const w=3.1,h0=1.02,h1=2.42,d=.3,G=C('#c9a24a'),B=bin(0,'furn'),S=bin(0,'soft');L.b(0,.015,w,.02,h0,h1,C('#efe6d2'));for(const h of[h0,1.52,h1-.03])L.b(0,d/2,w,d,h,h+.03,C('#8a5a33'));for(let i=0;i<4;i++)L.b(-w/2+i*w/3,d/2,.035,d,h0,h1,C('#8a5a33'));for(const h of[h0-.02,h1-.01])L.b(0,d,w+.04,.03,h,h+.04,G);
 for(const [x,h,q] of[[-1.3,1.09,.9],[-.8,1.09,.9],[-.27,1.09,.9],[.27,1.09,.9],[.78,1.09,.9],[1.28,1.09,.9],[-1.03,1.88,1.05],[0,1.88,1.05],[1.03,1.88,1.05]]){const W=.44*q,k=(x*10|0)%2?'ce1':'ce2';quad(bin(0,'brd'),L,x,h<1.5?.12:.045,W,h,h+W*.7,UV(bx[k]))}
 const cup=(x,z,s,c)=>{const p=L.w(x,z),y=1.55,q=(a,b,r0,r1,k)=>S.cyl(p[0],y+a*s,y+b*s,p[1],r0*s,r1*s,14,k),D=C('#2a1d18');q(0,.16,.13,.12,D);q(.16,.2,.09,.05,c);q(.2,.42,.03,.035,c);q(.42,.5,.04,.13,c);q(.5,.82,.13,.18,c);q(.82,.85,.19,.19,c);for(const t of[-1,1]){const e=u=>{const a=-1.3+u*2.6,o=L.w(x+t*(.15+Math.cos(a)*.1)*s,z);return[o[0],y+(.66+Math.sin(a)*.12)*s,o[1]]};for(let i=0;i<5;i++)B.bar(e(i/5),e((i+1)/5),.02*s,.02*s,c)}};
 const g1=C('#e0b23a'),g2=C('#cfd6da'),g3=C('#b9743a');[[-1.38,.62,g1],[-1.12,.5,g2],[-.86,.7,g1],[-.66,.46,g3],[-.36,.62,g2],[-.05,.92,g1],[.3,.66,g1],[.7,.5,g3],[.92,.74,g1],[1.18,.56,g2],[1.4,.64,g1]].forEach(([x,s,c],i)=>cup(x,.2,s,c))};

/* ---------- Ерөнхий тоног ---------- */
// Хөндий нүднүүд, тус бүр өөрийн хаалгатай
const cells=(f,L,x,z0,z1,W0,H0,H1,nx,ny,bc,dc,hc,odd)=>{const cw=W0/nx,ch=(H1-H0)/ny,t=.014,m=(z0+z1)/2,dd=z1-z0;L.b(x,z0+t/2,W0,t,H0,H1,bc);for(let i=0;i<=nx;i++)L.b(x-W0/2+i*cw,m,t,dd,H0,H1,bc);for(let j=0;j<=ny;j++)L.b(x,m,W0+t,dd,H0+j*ch-t/2,H0+j*ch+t/2,bc);
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const u=x-W0/2+(i+.5)*cw,o=L.w(u,m),a=L.w(u+1,m),b=L.w(u,m+1),cab={f,t:'cell',s:CABS.length,d:[],o,w:cw-t,h:ch-t,dp:dd-.03,y:f*H+H0+j*ch+t/2,u:[a[0]-o[0],a[1]-o[1]],n:[b[0]-o[0],b[1]-o[1]]};cabDoor(L,cab,u-cw/2+.012,z1,cw-.024,1,1,H0+j*ch+.012,H0+(j+1)*ch-.012,odd&&j==1&&i==1?odd:dc,hc,.86,.5);CABS.push(cab)}};
const locker=(f,L,x)=>{const K=C('#23272d');cells(f,L,x,.005,.45,.9,.06,1.84,3,4,K,C('#eceeec'),DARK,C('#d9dad8'));L.b(x,.23,.92,.45,0,.06,K);L.c(x,.23,.92,.46,1.8)};
const cooler=(f,L,x)=>{L.b(x,.2,.34,.36,0,1.12,C('#f2f3f3'));L.b(x,.385,.26,.02,.72,.98,C('#3a4046'));for(const s of[-.06,.06])L.b(x+s,.4,.03,.04,.84,.88,C('#e3e6e8'));L.c(x,.2,.34,.4)};
const plant=(f,x,z,h=1,y0=0)=>{const B=bin(f,'furn'),y=f*H+y0,r=.13+h*.06;B.cyl(x,y,y+.28,z,r*.8,r,9,pick([C('#a2543a'),C('#e8e6df'),C('#6d7a80')]));const n=9+Math.round(h*7);for(let i=0;i<n;i++){const a=rnd()*6.3,q=h*(.45+rnd()*.6),w=.07+rnd()*.06,o=.12+rnd()*.3*h,g=pick(['#3c7a35','#4f9142','#2e6630','#6aa24b'].map(C)),p=[x,y+.26,z],m=[x+Math.cos(a)*o*.55,y+.26+q*.75,z+Math.sin(a)*o*.55],e=[x+Math.cos(a)*o*1.3,y+.26+q*.8,z+Math.sin(a)*o*1.3],s=[-Math.sin(a)*w,0,Math.cos(a)*w],A=(k,d)=>k.map((v,i)=>v+s[i]*d);B.quad(A(p,-.2),A(p,.2),A(m,1),A(m,-1),g);B.quad(A(p,.2),A(p,-.2),A(m,-1),A(m,1),g);B.quad(A(m,-1),A(m,1),e,e,g);B.quad(A(m,1),A(m,-1),e,e,g)}};
const beam=(f,x0,y0,x1,y1,b=2.95,w=.3)=>{const B=bin('c'+f,'paint'),y=f*H,h=w/2;x0==x1?B.box(X(x0)-h,y+b,Z(y0),X(x0)+h,y+CL,Z(y1),WHITE):B.box(X(x0),y+b,Z(y0)-h,X(x1),y+CL,Z(y0)+h,WHITE)};
const mirror=(f,L,x,w,h0,h1)=>{const a=L.w(x,.025),b=L.w(x,1.025);(mat.mir??=[]).push({c:[a[0],L.y+(h0+h1)/2,a[1]],n:[b[0]-a[0],0,b[1]-a[1]],w,h:h1-h0});quad(bin(f,'mirror'),L,x,.025,w,h0,h1,[0,0,1,0,1,1,0,1]);L.b(x,.01,w+.04,.02,h0-.02,h1+.02,C('#c9cdd0'))};
const blind=(f,L,x,w,h0)=>{for(let i=0;i<Math.round((2.75-h0)/.11);i++){const h=2.75-i*.11;L.b(x,-.02,w,.012,h-.075,h,C('#f7f5ef'));L.b(x,-.02,w,.004,h-.11,h-.075,C('#d3dde2'))}L.b(x,-.02,w+.04,.07,2.75,2.84,C('#e8e6df'))};
const xmas=(f,x,z,h,y0=0)=>{const F=bin(f,'fir'),B=bin(f,'soft'),W=bin(f,'glow'),y=f*H+y0;bin(f,'furn').cyl(x,y,y+h*.2,z,.05,.05,7,C('#4a3626'));const n=lite?70:150;for(let i=0;i<n;i++){const t=i/n,a=i*2.4,r=h*.34*(1-t)*(.55+.45*rnd())+.03,yy=y+h*(.12+t*.83),s=h*.085*(1.25-t*.7),q=Math.cos(a),e=Math.sin(a);F.card([x+q*r,yy,z+e*r],[-e*s,0,q*s],[q*s*.75,s*.5,e*s*.75],C('#3d7046').map(v=>v*(.7+.5*rnd())),[q*.7,.7,e*.7])}
 const cc=['#c8262b','#e2b33a','#d9dde2','#2f62b8','#c94f8a'].map(C);for(let i=0;i<34;i++){const t=(i+.5)/36,a=i*2.61,r=h*.35*(1-t)+.02;ball(B,x+Math.cos(a)*r,y+h*(.14+t*.78),z+Math.sin(a)*r,h*.017+.012,pick(cc),7,5)}for(let i=0;i<46;i++){const t=(i+.5)/48,a=i*.83,r=h*.355*(1-t)+.02,p=[x+Math.cos(a)*r,y+h*(.13+t*.8),z+Math.sin(a)*r];W.box(p[0]-.011,p[1]-.011,p[2]-.011,p[0]+.011,p[1]+.011,p[2]+.011,pick(['#fff1b0','#7fd0ff','#ff8a7a','#a8ff9a'].map(C)))}ball(W,x,y+h,z,.06,C('#ffd34d'));solid(x-h*.24,z-h*.24,x+h*.24,z+h*.24,y,y+1.6)};
const garland=(f,a,b)=>{const W=bin(f,'glow'),n=Math.round(Math.hypot(b[0]-a[0],b[2]-a[2],b[1]-a[1])/(lite?.26:.1)),cc=['#ff5a4a','#58b7ff','#6cff7a','#ffd34d','#c98aff'].map(C);for(let i=0;i<n;i++){const t=i/n,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-.32*4*t*(1-t)*.6,a[2]+(b[2]-a[2])*t];W.box(p[0]-.013,p[1]-.013,p[2]-.013,p[0]+.013,p[1]+.013,p[2]+.013,cc[i%5])}};
const balloons=(f,x,y,z,n=6)=>{for(let i=0;i<n;i++)ball(bin(f,'soft'),x+(rnd()-.5)*.4,f*H+y+(rnd()-.5)*.34,z+(rnd()-.5)*.4,.11+rnd()*.05,pick(['#2f7a4a','#e8b0b4','#f4f1ea','#c8372f','#d8b54a'].map(C)),10,7)};

/* ---------- Хаалганы хүрээ будаг, өрөөний дугаарын дэвсгэр ---------- */
const surround=(f,x,z,ux,uz,nx,nz,hw,top,c)=>{const B=bin(f,'paint'),y=f*H,o=.104,e=.27,P=(u,h)=>[x+ux*u+nx*o,y+h,z+uz*u+nz*o],q=(a,b,h0,h1)=>B.quad(P(a,h0),P(b,h0),P(b,h1),P(a,h1),c);q(-hw-e,-hw,.0,CL);q(hw,hw+e,.0,CL);q(-hw,hw,top,CL)};
const portal=(f,ax,p,a,b)=>{const m=(a+b)/2,hw=(b-a)/2*S,c=f?OR:TE;for(const s of[-1,1])ax=='V'?surround(f,X(p),Z(m),0,-s,s,0,hw,2.5,c):surround(f,X(m),Z(p),s,0,0,s,hw,2.5,c)};
portal(0,'V',697,590,614);portal(0,'H',506,817,844);portal(1,'H',505.5,817,843);portal(2,'H',506.5,816,843);portal(1,'V',218,592,610);portal(0,'V',218.5,592,610);portal(1,'H',243,819,837);portal(2,'V',221,593,611);portal(2,'H',243,821,839);

/* ================= 1-Р ДАВХАР: ҮҮДНИЙ ТАНХИМ ================= */
{const W=at(0,'W',716.4,0),w=(py)=>at(0,'W',716.4,py),e=(py)=>at(0,'E',797.1,py);
 {const L=w(684);const BK=C('#14171a'),IN=C('#dfe7ec'),xl=u=>(u/420-.5)*1.03,yv=v=>1.94-v*1.91/780,bx4=(u0,v0,u1,v1,z0,z1,c)=>L.b((xl(u0)+xl(u1))/2,(z0+z1)/2,xl(u1)-xl(u0),z1-z0,yv(v1),yv(v0),c);
  const fr=(u0,v0,u1,v1)=>{const q=bx.vend,U=u=>q[0]+(q[2]-q[0])*u/420,V=v=>q[3]-(q[3]-q[1])*v/780;quad(bin(0,'brd'),L,(xl(u0)+xl(u1))/2,.795,xl(u1)-xl(u0),yv(v1),yv(v0),UV([U(u0),V(v1),U(u1),V(v0)]))};
  for(const a of[[0,0,420,28],[0,28,26,630],[302,28,420,630],[0,630,420,682],[0,682,64,736],[266,682,420,736],[0,736,420,780]])fr(...a);
  // Их бие
  L.b(0,.02,1.05,.04,0,1.95,BK);L.b(-.52,.4,.025,.78,0,1.95,BK);L.b(.52,.4,.025,.78,0,1.95,BK);L.b(0,.4,1.05,.78,1.93,1.95,BK);L.b(0,.4,1.05,.78,0,.13,BK);bx4(302,0,418,780,.05,.79,BK);
  // Дотор тал: хана, тавиур, үнийн шошго
  bx4(4,4,22,776,.05,.79,BK);bx4(22,0,302,24,.05,.79,BK);bx4(22,24,302,634,.26,.29,IN);bx4(20,24,26,632,.27,.785,IN);bx4(299,24,304,632,.27,.785,IN);bx4(22,652,302,660,.05,.7,BK);bx4(26,668,302,740,.44,.46,C('#0c0e10'));
  for(let r=0;r<5;r++){const v=138+r*120;bx4(26,v,302,v+5,.29,.682,C('#c9d2d8'));bx4(26,v-3,302,v+11,.682,.69,C('#eef2f4'));for(let i=0;i<6;i++)bx4(41+i*44,v,67+i*44,v+9,.69,.693,C('#f4c33e'))}L.c(0,.4,1.05,.8,1.9)}
 brd(0,w(650),'board',0,2.9,1.12,2.55,C('#c9ced2'));
 sofa(0,w(668),0,1.12,SY);sofa(0,w(653),0,1.1,SG);sofa(0,w(638),0,1.1,SY);
 {const L=at(0,'S',755,693.6);sofa(0,L,0,1.3,SD)}
 trophies(e(655))
 for(const [p,c] of[[634,SG],[649,SY],[664,SY],[679,SG]])sofa(0,e(p),0,1.1,c);brd(0,e(685),'safe',0,1.1,1.5,2.2,C('#2b3f66'));mirror(0,e(615),0,1.25,.98,2.1);
 // Улаан хивс
 bin(0,'paint').quad([X(767),.012,Z(693)],[X(784),.012,Z(693)],[X(784),.012,Z(650)],[X(767),.012,Z(650)],C('#7d2019'));
 // Жижүүрийн ширээ, ногоон хана, түлхүүрийн шүүгээ, утас (зургаас)
 {const F=bin(0,'furn'),q=(x0,y0,x1,y1,h0,h1,c,b=F)=>b.box(X(x0),h0,Z(y0),X(x1),h1,Z(y1),c),WH=C('#eceae6'),WD=C('#c39a68'),WD2=C('#a57d50'),GRY=C('#c9cac8');
  // Дотор талын ажлын ширээ ба гадна өндөр хаалт
  q(778.6,590.6,785.4,623.4,.72,.76,WH);q(778.6,590.6,785.4,591.2,0,.72,WH);q(778.6,622.8,785.4,623.4,0,.72,WH);q(775.4,590.2,778.6,623.8,0,1.08,WH);q(775,589.8,779,624.2,1.08,1.12,GRY);q(785.4,619,792,623.4,.72,.76,WH);q(785.4,619.4,791.6,623,0,.72,WH);for(const h of[.24,.48])q(785.6,619.2,791.4,619.4,h,h+.012,GRY);
  for(let i=0;i<6;i++)q(775.5+i*.52,589.75,775.8+i*.52,590.2,.02,1.06,i%2?WD2:C('#8c7458'));q(774.9,589.7,779.1,590,1.0,1.08,GRY);
  solid(X(775),Z(589.8),X(785.4),Z(624.2),0,1.12);solid(X(785.4),Z(619),X(792),Z(623.4),0,.9);
  // Камерын дэлгэцтэй компьютер, гар, хулгана, цаас
  const mx=X(780.6),mz=Z(607);F.box(mx-.03,.84,mz-.29,mx,1.21,mz+.29,DARK);F.box(mx-.06,.77,mz-.03,mx-.02,.9,mz+.03,DARK);F.box(mx-.09,.76,mz-.12,mx+.05,.775,mz+.12,DARK);F.box(mx+.13,.76,mz-.2,mx+.27,.78,mz+.18,C('#24272b'));F.box(mx+.16,.76,mz+.25,mx+.24,.785,mz+.3,C('#24272b'));mat.mon=[[mx,mz],[mx+.006,mz]];
  for(let i=0;i<4;i++)F.box(X(780+i*.12),.76+i*.014,Z(613+i*.2),X(783.4+i*.12),.774+i*.014,Z(616.4+i*.2),C(i%2?'#f6f6f2':'#dfe6ee'));F.cyl(X(779.6),.76,.98,Z(594.5),.035,.035,10,C('#d9a7a0'));F.cyl(X(780.4),.76,.96,Z(596.2),.035,.035,10,C('#c9d2d8'));
  // Арьсан эргэдэг сандал
  {const x=X(790.6),z=Z(606),K=C('#1b1c1f'),K2=C('#2a2c30');for(let i=0;i<5;i++){const a=i*1.257;F.bar([x,.09,z],[x+Math.cos(a)*.29,.05,z+Math.sin(a)*.29],.045,.04,K2)}F.cyl(x,.08,.42,z,.03,.03,8,K2);const S2=bin(0,'soft');S2.box(x-.25,.42,z-.26,x+.25,.54,z+.26,K);S2.box(x+.2,.56,z-.25,x+.31,1.18,z+.25,K);for(const e2 of[-1,1]){F.box(x-.14,.66,z+e2*.3-.03,x+.2,.7,z+e2*.3+.03,K2);F.box(x+.0,.5,z+e2*.3-.02,x+.05,.66,z+e2*.3+.02,K2)}solid(x-.25,z-.28,x+.3,z+.28,0,1.1)}
  // Угтах модон ширээ, цагаан сандал
  q(756.4,604.2,774.6,611.6,.73,.77,WD);q(756.8,611,774.2,611.4,.2,.73,WD2);for(const x of[756.6,774])q(x,604.4,x+.5,611.4,0,.73,WD);q(757.2,605.2,774,611,.5,.52,WD2);for(let i=0;i<5;i++)q(760+i*2.3,606,761.8+i*2.3,609.6,.52,.55+i%3*.02,C(['#d9c98a','#7f9cc0','#c9785a','#e8e6df','#8aa86a'][i]));solid(X(756.4),Z(604.2),X(774.6),Z(611.6),0,.8);
  {const x=X(765),z=Z(600.4),S2=bin(0,'soft'),W2=C('#e9e4da'),M2=C('#a9adb0');S2.box(x-.21,.44,z-.2,x+.21,.51,z+.21,W2);S2.box(x-.2,.6,z-.25,x+.2,.98,z-.2,W2);for(const a of[-1,1]){F.bar([x+a*.21,0,z-.27],[x+a*.21,.99,z-.23],.025,.025,M2);F.bar([x+a*.21,0,z+.21],[x+a*.21,.45,z+.19],.025,.025,M2);F.bar([x+a*.21,.45,z-.24],[x+a*.21,.45,z+.2],.02,.02,M2)}solid(x-.22,z-.25,x+.22,z+.22,0,.9)}
  // Зүүн хана: x=797.1 хавтгай дээрх дөрвөлжин (y0 нь хойд тал)
  const E=(y0,y1,a0,a1,b0,b1,c,o=.012)=>bin(0,'paint').quad([X(797.1)-o,a0,Z(y0)],[X(797.1)-o,a1,Z(y1)],[X(797.1)-o,b1,Z(y1)],[X(797.1)-o,b0,Z(y0)],c),GN=C('#8fbd74'),BL=C('#2a78ad'),WS=C('#eeece6');
  E(587.2,607,.1,.1,2.25,2.25,GN);E(607,634,.1,.1,.95,.95,GN);E(634,644,.1,.1,.95,.55,GN);E(587.2,607,2.25,2.25,2.3,2.3,WS);E(607,634,.95,.95,1.0,1.0,WS,.011);
  E(662,693.5,.1,.1,.55,1.72,BL);E(662,693.5,.55,1.72,.61,1.79,WS);
  // Урд хана: цэнхэр будаг, цагаан зурвас, хаалганы дээрх агаарын хөшиг
  for(const [a,b] of[[716.7,722.6],[746.6,763.8],[787.6,796.9]]){const Q=(h0,h1,c)=>bin(0,'paint').quad([X(b),h0,Z(693.6)-.012],[X(a),h0,Z(693.6)-.012],[X(a),h1,Z(693.6)-.012],[X(b),h1,Z(693.6)-.012],c);Q(.1,1.72,BL);Q(1.72,1.79,WS)}
  for(const x of[734.7,775.7]){F.box(X(x)-.62,2.78,Z(693.6)-.24,X(x)+.62,3.02,Z(693.6)-.01,C('#e4e5e2'));for(let i=0;i<3;i++)F.box(X(x)-.56,2.8+i*.03,Z(693.6)-.25,X(x)+.56,2.812+i*.03,Z(693.6)-.24,C('#8f9496'))}
  // Түлхүүрийн шүүгээ
  {const y0=Z(589.4),y1=Z(597.6),x=X(797.1),W2=C('#f1f1ee');F.box(x-.05,.98,y0,x-.005,1.86,y1,W2);for(const [a,b,c,d] of[[y0,y0+.03,.98,1.86],[y1-.03,y1,.98,1.86],[y0,y1,.98,1.02],[y0,y1,1.82,1.86]])F.box(x-.14,c,a,x-.05,d,b,W2);const Q=UV([.63,.52,.99,.99]);bin(0,'nyb').quad([x-.052,1.02,y0+.03],[x-.052,1.02,y1-.03],[x-.052,1.82,y1-.03],[x-.052,1.82,y0+.03],[1,1,1],Q);
   const kc=['#b98a3a','#7a4a2a','#c9ced2','#a83a30','#3a3f44'].map(C);for(let r=0;r<4;r++)for(let i=0;i<6;i++){if((r*5+i*3)%7>3)continue;const z=y0+.075+i*.083,h=1.70-r*.165,k=kc[(r*3+i)%5];F.box(x-.075,h-.02,z-.004,x-.06,h+.01,z+.004,C('#9aa0a4'));F.box(x-.078,h-.085,z-.014,x-.066,h-.015,z+.014,k)}
   // Утас
   const p=Z(600.4),K=C('#17181a');F.box(x-.07,1.2,p-.13,x-.005,1.58,p+.13,W2);F.box(x-.075,1.24,p-.11,x-.07,1.54,p-.03,C('#dcdcd8'));F.bar([x-.1,1.26,p-.07],[x-.1,1.54,p-.07],.045,.04,K);for(const h of[1.27,1.53])F.box(x-.12,h-.03,p-.1,x-.07,h+.03,p-.04,K);for(let r=0;r<4;r++)for(let c=0;c<3;c++)F.box(x-.078,1.46-r*.045,p+.02+c*.032,x-.07,1.485-r*.045,p+.042+c*.032,K);let o=[x-.09,1.24,p-.07];for(let i=1;i<=12;i++){const t=i/12,n=[x-.05,1.24-.42*Math.sin(t*3.14),p-.07+.17*t];F.bar(o,n,.014,.014,K);o=n}}
  // Ханын цаг, баярын үсгэн зүүлт
  {const x=X(797.1),z=Z(615),r=.2,y=2.5,B=bin(0,'paint'),W2=C('#efe6d2');for(let i=0;i<20;i++){const a=i/20*6.283,b=(i+1)/20*6.283;B.quad([x-.02,y,z],[x-.02,y+Math.sin(a)*r,z-Math.cos(a)*r],[x-.02,y+Math.sin(b)*r,z-Math.cos(b)*r],[x-.02,y,z],C('#f7f1e2'));if(i%5==0)F.box(x-.03,y+Math.sin(a)*.165-.012,z+Math.cos(a)*.165-.012,x-.021,y+Math.sin(a)*.165+.012,z+Math.cos(a)*.165+.012,GOLD);F.bar([x-.02,y+Math.sin(a)*r,z+Math.cos(a)*r],[x-.02,y+Math.sin(b)*r,z+Math.cos(b)*r],.025,.025,GOLD)}F.bar([x-.03,y,z],[x-.03,y+.1,z+.05],.014,.008,DARK);F.bar([x-.032,y,z],[x-.032,y-.03,z-.14],.01,.008,DARK)}
  {const z=Z(655),t='ШИНЭ ЖИЛИЙН МЭНД ХҮРГЭЕ',n=t.length,w=.215,xs=X(757)-n*w/2;for(let i=0;i<n;i++){if(t[i]==' ')continue;const a=xs+i*w+.008,b=xs+(i+1)*w-.008,s0=.05*Math.sin(i/(n-1)*3.14*3),h0=2.96-Math.abs(s0),h1=h0+.29,u0=i/n,u1=(i+1)/n;bin(0,'nyb').quad([a,h0,z],[b,h0,z],[b,h1,z],[a,h1,z],[1,1,1],[u0+.004,.012,u1-.004,.012,u1-.004,.082,u0+.004,.082]);bin(0,'paint').quad([b,h0,z-.004],[a,h0,z-.004],[a,h1,z-.004],[b,h1,z-.004],C('#d4d3da'))}F.bar([X(717),3.26,z],[X(797),3.26,z],.008,.008,C('#c9ccd0'))}}
 // Дам нуруу, алсын хараа
 beam(0,716,624,797.5,624,2.62,.36);beam(0,716,586,797.5,586,2.78,.3);{const L=loc(0,X(757),Z(624)+.185,0);txt(0,L,'vision',0,5.7,2.68,3.3,.004)}
 // Шатны доорх бие даан суралцах 4 булан (зургаас)
 {const x0=X(720.6),x1=X(780.4),n=4,w=(x1-x0)/n,L=loc(0,(x0+x1)/2,Z(536),0),YL=C('#e6c67e'),YD=C('#d6b26a'),V=C('#efede7'),WD=C('#dcb47e'),MT=C('#8f969b'),F=bin(0,'furn');const x=i=>(i-n/2)*w;
  L.b(0,.03,n*w,.05,0,2.5,V);L.b(0,.5,n*w,1,0,.03,C('#7d5638'));L.b(0,1.03,n*w+.04,.07,0,.035,C('#22331f'));
  for(let i=0;i<=n;i++)L.b(x(i),.51,.07,1.02,0,2.5,V);
  for(let i=0;i<n;i++){const a=x(i)+.035,b=x(i+1)-.035,m=(a+b)/2,W2=b-a;L.b(m,.06,W2,.012,.03,2.02,YL);for(const s of[a+.006,b-.006])L.b(s,.51,.012,.96,.03,2.02,YD);L.b(m,.52,W2,1.0,2.02,2.06,YL);L.b(m,1.0,W2,.04,2.02,2.1,V);L.b(m,.52,W2,1.0,2.44,2.5,V);L.b(m,1.0,W2,.04,2.42,2.5,V);L.b(m,.12,W2,.02,2.06,2.44,YD);
   // Ханын ширээ, эвхдэг суудалтай хоёр сандал
   L.b(b-.24,.5,.46,.78,.72,.75,C('#efdcae'));for(const z of[.28,.76]){L.b(a+.2,z,.05,.3,0,.04,MT);L.b(a+.2,z,.04,.06,.04,.62,MT);L.b(a+.4,z,.38,.32,.42,.445,WD);L.b(a+.2,z+.0,.05,.34,.5,.86,WD);L.b(a+.3,z,.2,.05,.36,.42,MT)}
   {const p=L.w(m,.55);bin(0,'glow').box(p[0]-.07,2.008,p[1]-.07,p[0]+.07,2.019,p[1]+.07,C('#fff3d6'))}}
  // «Education is knowledge» самбар, дотор камер
  {const m=(x(2)+x(3))/2;L.b(m,1.0,w+.07,.06,2.02,2.86,V);txt(0,L,'edu',m,w,2.2,2.56,1.036);const p=L.w(m+w*.36,1.08);F.box(p[0]-.05,2.8,p[1]-.09,p[0]+.05,2.9,p[1]+.06,WHITE);F.box(p[0]-.035,2.815,p[1]+.06,p[0]+.035,2.885,p[1]+.075,DARK)}
  L.c(0,.5,n*w+.07,1.06,2.6);
  // Баруун талын цагаан хана (арын хана хүртэл)
  bin(0,'paint').box(x1-.035,0,Z(508),x1+.035,2.5,Z(536),V);bin(0,'paint').box(X(762.4),2.44,Z(508.4),x1+.035,2.5,Z(536),V);solid(X(762),Z(508),x1+.035,Z(537),0,2.6);
  // Шинэ жилийн зурагтай самбар, бөмбөлгөн хүрээ
  {const cx=X(746.5),z=Z(554.5),hw=.86,H0=.12,H1=2.08,B=bin(0,'nyb');B.quad([cx-hw,H0,z],[cx+hw,H0,z],[cx+hw,H1,z],[cx-hw,H1,z],[1,1,1],UV([.002,.105,.6,.998]));F.box(cx-hw,H0,z-.04,cx+hw,H1,z-.004,C('#6b1416'));for(const s of[-1,1]){F.box(cx+s*.7-.03,0,z-.3,cx+s*.7+.03,.04,z+.12,DARK)}
   const cc=['#c8262e','#f3f1ee','#1f5a38','#f3f1ee','#c8262e','#c9ccd0','#1f5a38','#d2a63c'].map(C),pts=[],arc=t=>{const a=t*6.283;return[cx+Math.cos(a)*1.04*(1+.1*Math.abs(Math.sin(2*a))),1.17+Math.sin(a)*1.06]};const N2=lite?26:46;for(let i=0;i<N2;i++){const [u,h]=arc(i/N2);for(let k=0;k<2;k++){const j=i*2+k,r=.095+((j*37)%10)*.0065,o=((j*53)%10)/10-.5;ball(bin(0,'soft'),u+o*.2+(k?.07:-.05),Math.max(r+.01,h+(((j*29)%10)/10-.5)*.2),z+.05+(k?.13:.0)+((j*17)%5)*.012,r,cc[(j*5+(j>>2))%8],lite?7:10,lite?5:7)}}
   solid(cx-1.15,z-.12,cx+1.15,z+.28,0,2.2)}}
 // 107 руу орох нүхний модон хаалт: зүүн талдаа жижиг хаалгатай
 {const F=bin(0,'furn'),P2=bin(0,'paint'),a=X(789.3),b=X(805.9),y=Z(508.9),WD=C('#d9ab66'),WD2=C('#c9974f'),LN=C('#b98544'),m=a+.64;P2.box(a-.02,2.3,Z(504.6),b+.02,CL,y,TE);for(const [u,v] of[[a-.27,a+.02],[b-.02,b+.27]])P2.box(u,0,y-.01,v,CL,y+.02,TE);P2.box(a-.27,2.3,y-.01,b+.27,CL,y+.02,TE);
  F.box(m,.02,y-.02,b-.02,2.24,y+.03,WD);for(let i=0;i<9;i++){const x=m+.03+i*(b-m-.08)/9;F.box(x,.03,y+.03,x+.008,2.23,y+.033,i%3?WD2:LN)}F.box(m-.02,2.24,y-.03,b,2.29,y+.04,C('#d9d8dc'));F.box(b-.02,0,y-.03,b+.015,2.29,y+.04,C('#aeb0bb'));
  // Нээлттэй жижиг хаалга
  const o=[m,y+.03],e2=[m-.17,y+.5],pt=(t,h)=>[o[0]+(e2[0]-o[0])*t,h,o[1]+(e2[1]-o[1])*t];F.bar(pt(0,.56),pt(1,.56),.03,1.02,WD);for(const h of[.25,.9])F.box(m-.03,h-.04,y+.03,m+.04,h+.04,y+.045,MET);{const q=pt(.86,.72);F.box(q[0]-.05,.66,q[2]-.03,q[0]-.02,.8,q[2]+.0,MET)}
  solid(m,y-.05,b,y+.05,0,2.3);seg(o[0],o[1],e2[0],e2[1],.02,0,1.1)}
 // Цахилгааны өрөө, номын сангийн өмнөх хэсэг
 {const L=at(0,'S',827.6,583.6);L.b(0,.17,.9,.32,0,1.75,C('#dcb983'));for(let i=0;i<4;i++)L.b(0,.33,.84,.02,.06+i*.42,.1+i*.42+.02,C('#b98f58'));L.c(0,.17,.9,.34,1.7);for(const h of[1.95,2.4])L.b(0,.15,.9,.26,h,h+.03,DARK);const D=at(0,'E',834.2,565);quad(bin(0,'paint'),at(0,'E',834.2,556),0,.012,.24,1.5,1.74,undefined,C('#f2c21b'))}
 sofa(0,at(0,'N',870,509),0,1.3,SGT);sofa(0,at(0,'E',878.8,528),0,1.3,SGT);
 // Коридор: лангуу, ус, хогийн сав, гэрлэн чимэг
 {const L=at(0,'N',637,580.5);L.b(0,.16,1.7,.3,1.0,1.06,C('#e4e4e2'));L.b(0,.14,1.65,.03,0,1.0,WHITE);L.c(0,.16,1.7,.32,1.05);cooler(0,at(0,'S',664,623.6),0);const K=at(0,'N',607.6,580.4);for(let i=0;i<3;i++){K.b(.05+i*.42,.22,.36,.4,0,.68,C(['#2b2f33','#3a3f44','#8a9196'][i]));K.b(.05+i*.42,.22,.38,.42,.68,.74,C(['#17191b','#7d1f1f','#c9ced1'][i]))}K.c(.47,.22,1.25,.42)}
 for(let i=0;i<11;i++){const x=X(226+i*42),z=[Z(581),Z(622.5)];garland(0,[x,3.3,z[i%2]],[x+42*S,3.3,z[1-i%2]]);if(i%3==1)balloons(0,x,2.95,z[i%2]+(i%2?-.25:.25))}
 balloons(0,X(699.5),2.75,Z(589));balloons(0,X(699.5),2.75,Z(615));for(let i=0;i<4;i++)beam(0,300+i*110,581,300+i*110,623,3.12,.28);
 beam(0,808,330,851,330,3.05);beam(0,808,420,851,420,3.05)}
for(const [f,s,px,py,h] of[[0,'N',446,580.4,2.62]])brd(f,at(f,s,px,py),'wc',0,.62,h,h+.31,C('#dfe5ea'));
/* Шатны хана: сурлагын хүрд зургууд */
for(const f of[0,1]){const L=at(f,'W',695.2,522);txt(f,L,'w1',-.48,.92,2.55,3.47,.02);txt(f,L,'w2',.48,.92,2.55,3.47,.02);const K=at(f,'N',741,509.2);txt(f,K,'w3',0,1.45,3.75,5.2,.02)}

/* ================= 2-Р ДАВХАР: МОНГОЛ УЛАМЖЛАЛ ================= */
{const L=at(1,'S',849,623.6),O=C('#b9481c'),O2=C('#d9702c'),B=bin(1,'furn'),P=(x,h,z)=>{const p=L.w(x,z);return[p[0],L.y+h,p[1]]};
 L.b(0,.008,3.5,.012,0,3.35,C('#eae7de'));L.b(0,.03,2.9,.02,.03,.72,C('#47602f'));
 for(const s of[-1,1]){L.b(s*1.5,.09,.13,.13,0,2.95,O);L.b(s*1.5,.17,.05,.02,.2,2.6,C('#d9a93b'));for(let i=0;i<4;i++)L.b(s*(1.42-i*.07),.1+i*.05,.1,.1,2.35+i*.13,2.5+i*.13,O2)}
 // Хана: модон тор
 for(let i=-16;i<30;i++)for(const s of[-1,1]){let a=-1.42+i*.13,b=a+s*1.0,h0=.05,h1=1.75;if(s<0){a=1.42-i*.13;b=a-1.0}const cl=(x,h,X2,h2,lim)=>{if(x<-lim){const t=(-lim-x)/(X2-x);return[-lim,h+(h2-h)*t]}if(x>lim){const t=(lim-x)/(X2-x);return[lim,h+(h2-h)*t]}return[x,h]};if(Math.max(a,b)<-1.42||Math.min(a,b)>1.42)continue;const p=cl(a,h0,b,h1,1.42),q=cl(b,h1,a,h0,1.42);if(Math.abs(p[0]-q[0])<.03)continue;B.bar(P(p[0],p[1],s>0?.055:.07),P(q[0],q[1],s>0?.055:.07),.026,.012,C(s>0?'#a9743f':'#b98350'))}
 L.b(0,.06,2.9,.03,1.74,1.79,O);
 // Унь
 for(const s of[-1,1])for(let i=0;i<4;i++){const a=s*(1.32-i*.2),b=s*(.86-i*.1),m=[(a+b)/2,2.32];B.bar(P(a,1.82,.05),P(m[0],m[1],.05),.035,.02,C('#a8251f'));B.bar(P(m[0],m[1],.05),P(b,2.86,.05),.035,.02,C('#27507a'))}
 txt(1,L,'clock',0,.86,1.9,2.76,.05);L.b(0,.025,.92,.03,1.87,2.79,C('#1a140f'));
 // Тооно: хагас дугуй сийлбэр
 const ring=(r,y0,y1,t,c,n=20)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI,b=(i+1)/n*Math.PI,q=(k,R)=>[Math.cos(k)*R,Math.sin(k)*R*.78+.06],E=(v,h)=>P(v[0],h,v[1]),o0=q(a,r),o1=q(b,r),i0=q(a,r-t),i1=q(b,r-t),k=c.map(v=>v*(i%2?1:.8));B.quad(E(o0,y0),E(o1,y0),E(o1,y1),E(o0,y1),k);B.quad(E(o1,y0),E(o0,y0),E(o0,y1),E(o1,y1),k);B.quad(E(i1,y0),E(i0,y0),E(i0,y1),E(i1,y1),k);B.quad(E(i0,y0),E(i1,y0),E(i1,y1),E(i0,y1),k);B.quad(E(i0,y0),E(i1,y0),E(o1,y0),E(o0,y0),k);B.quad(E(i1,y0),E(i0,y0),E(o0,y0),E(o1,y0),k)}};
 ring(1.56,2.92,3.2,.16,O);ring(1.58,2.98,3.03,.02,C('#d9a93b'));ring(.5,2.96,3.16,.1,O2,12);for(let i=1;i<6;i++){const a=i/6*Math.PI;B.bar(P(Math.cos(a)*.45,3.06,Math.sin(a)*.35+.06),P(Math.cos(a)*1.45,3.06,Math.sin(a)*1.13+.06),.08,.08,O)}for(let i=1;i<6;i++){const a=i/6*Math.PI,p=P(Math.cos(a)*1.47,2.91,Math.sin(a)*1.15+.06);bin(1,'glow').box(p[0]-.04,p[1]-.012,p[2]-.04,p[0]+.04,p[1],p[2]+.04,C('#fff6dc'))}
 // Сийлбэртэй ширээ, авдар
 const chest=(x,z,w,d,y0,h)=>{L.b(x,z,w,d,y0+h-.05,y0+h,O2);L.b(x,z,w*.92,d*.9,y0+h*.6,y0+h-.05,O);for(const i of[-1,1])for(const j of[-1,1]){L.b(x+i*(w/2-.05),z+j*(d/2-.05),.08,.08,y0+.05,y0+h*.62,O2);L.b(x+i*(w/2-.025),z+j*(d/2-.025),.1,.1,y0,y0+.06,C('#8f3314'))}for(let i=0;i<Math.round(w/.13);i++){const u=x-w*.42+(i+.5)*w*.84/Math.round(w/.13);L.b(u,z+d*.455,.07,.012,y0+h*.68,y0+h*.84,C(i%2?'#e0b23a':'#3f7f5a'))}};
 chest(-.25,.52,1.35,.52,0,.5);for(let i=0;i<3;i++)chest(-.72+i*.44,.5,.38,.34,.5,.34);L.c(0,.45,3.1,.75,1.6);
 txt(1,at(1,'S',823,623.6),'zod',0,.8,2.15,2.95,.02);{const K=at(1,'S',803,623.6);locker(1,K,.47);locker(1,K,-.47)}
 // Багана, монгол бичгийн самбар
 {const x=X(800),z=Z(566),h=.23;bin(1,'paint').box(x-h,H,z-h,x+h,H+CL,z+h,TE);bin(1,'paint').box(x-h-.02,H,z-h-.02,x+h+.02,H+.12,z+h+.02,OR);solid(x-h,z-h,x+h,z+h,H,2*H);for(const [s,k] of[['N',0],['W',1],['S',0],['E',1]]){const K=loc(1,x,z,SIDE[s]);K.b(0,h+.008,.43,.016,1.045,2.505,C('#6b3a24'));quad(bin(1,'pil'),K,0,h+.018,.42,1.05,2.5,[k/2,0,k/2+.5,0,k/2+.5,1,k/2,1])}}
 // Цонхны ширээ, сандал
 for(const f of[1,2])for(const py of[526,564,602]){const K=at(f,'E',878.9,py);if(f==1){const c=K.w(-.125,.26),a=K.w(.875,.26),b=K.w(-.125,1.26);CHT.push({k:CHT.length,f,y:H+.96,h:.62,c,u:[a[0]-c[0],a[1]-c[1]],v:[b[0]-c[0],b[1]-c[1]],s:[K.w(-.6,.72),K.w(.35,.72)]})}K.b(0,.25,2.4,.45,.92,.96,C('#d9b27a'));K.b(0,.03,2.4,.02,.96,1.12,C('#cfa56b'));for(const s of[-1,1]){K.b(s*1.12,.42,.05,.05,0,.92,WHITE);K.b(s*1.12,.08,.05,.05,0,.92,WHITE)}K.c(0,.25,2.4,.46,1);for(const u of[-.6,.35]){K.b(u,.72,.3,.3,.62,.65,C('#ecd9b4'));for(const s of[-1,1])for(const t of[-1,1])K.b(u+s*.12,.72+t*.12,.03,.03,0,.62,WHITE)}}
 for(const f of[1,2]){for(const c of[524.5,564.5,604.5]){const K=at(f,'E',883.5-4.6,c);blind(f,K,0,1.75,f==1?1.75:2.1)}for(let i=0;i<4;i++)plant(f,X(880.6),Z(556+i*5.5),.32,.93)}
 cooler(1,at(1,'E',878.9,545),0);
 // Шатны хашлагыг тойрсон ширээ
 {const a=[X(766),H+.96,Z(540)],b=[X(727),H+.96,Z(564)],B=bin(1,'furn');B.bar(a,b,.42,.05,C('#dcb884'));for(const t of[.04,.5,.96]){const p=[a[0]+(b[0]-a[0])*t,0,a[2]+(b[2]-a[2])*t];B.box(p[0]-.03,H,p[2]-.03,p[0]+.03,H+.94,p[2]+.03,WHITE)}seg(a[0],a[2],b[0],b[2],.2,H,H+1)}
 mirror(1,at(1,'N',795,507.8),0,1.25,.55,2.1);sofa(1,at(1,'N',868,509),0,1.5,SGT);
 for(const f of[1,2]){beam(f,770,566,879,566);beam(f,800,508,800,566);beam(f,800,566,800,623);for(let i=0;i<4;i++)beam(f,300+i*110,581,300+i*110,623,3.12,.28);beam(f,808,300,851,300,3.0);beam(f,808,400,851,400,3.0)}}
/* Хашлагын ногоон тор */
for(const f of[1,2]){const N=(a,b)=>{const B=bin(f,'net'),y=f*H,L=Math.hypot(b[0]-a[0],b[1]-a[1])*S;const p=[X(a[0]),Z(a[1])],q=[X(b[0]),Z(b[1])];B.quad([p[0],y+.05,p[1]],[q[0],y+.05,q[1]],[q[0],y+.93,q[1]],[p[0],y+.93,p[1]],[1,1,1],[0,0,L,0,L,.9,0,.9])};N([762,536.3],[721,560.8]);if(f==2)N([694,560.8],[721,560.8])}

/* ---------- Төв шатны хажуугийн нойлын үүд, 3 давхарт ижил ---------- */
for(const f of[0,1,2]){const y=f*H,cx=[693.5,693,693.5][f],wy=[560,559,559.5][f],sy=[579,578.5,579][f],wx=[623,621.5,622.5][f],UP=[OR,TE,TE3][f],b=(x0,y0,x1,y1,h0,h1,c,m='furn')=>bin(f,m).box(X(x0),y+h0,Z(y0),X(x1),y+h1,Z(y1),c),W=C('#f1f1ee'),e=1.35;
 // Шавар угаах цагаан тосгуур
 const L=at(f,'N',685.5,wy+1.4);for(const s of[-1,1])L.b(s*.34,.33,.07,.62,0,.64,W);L.b(0,.62,.75,.05,0,.64,W);L.b(0,.03,.75,.05,0,.64,W);L.b(0,.33,.66,.6,0,.22,C('#8e9294'));for(const s of[-1,1])L.b(s*.34,.33,.1,.66,.64,.67,C('#fbfbf9'));L.b(0,.62,.78,.1,.64,.67,C('#fbfbf9'));L.b(0,.04,.78,.08,.64,.67,C('#fbfbf9'));L.c(0,.33,.75,.66,.9);
 L.b(.2,.05,.34,.03,.67,1.0,W);L.b(.2,.09,.03,.08,.8,.83,C('#c2a14a'));L.b(.2,.09,.09,.03,.85,.87,C('#2d4fae'));
 const T1=at(f,'N',677.5,wy+1.4);for(const [x,c] of[[0,'#c9ced1'],[.06,'#aeb5b9']]){T1.b(x,.07,.022,.022,.05,1.2,C(c));T1.b(x,.07,.03,.03,1.2,1.42,C('#7fc0b8'))}T1.b(.03,.12,.32,.1,0,.05,C('#6fa9b5'));
 brd(f,at(f,'N',672.5,wy+1.4),'warn',0,.5,1.33,1.83,C('#e6e6e0'));
 // TOILET тэмдэг: буланг тойрсон
 txt(f,at(f,'N',689.4,wy+1.4),'wcS',0,.62,1.72,2.42,.012);txt(f,f?at(f,'W',cx+1.45,555):at(0,'W',698.45,571),'wcE',0,.72,1.72,2.42,.012);
 // Эмэгтэй, эрэгтэй өрөөний тэмдэг: хаалга бүрийн зүүн талд
 for(const [k,px,w] of[['wcW',[628.2,627.4,627.8][f],.21],['wcM',656,.16]]){const K=at(f,'N',px,[545,544,544.5][f]+1.4);K.b(0,.02,.34,.03,1.42,1.94,W);K.b(0,.008,.38,.02,1.4,1.96,C(k=='wcW'?'#b14ac0':'#2f78bd'));txt(f,K,k,0,w,1.47,1.88,.05)}
 // Цагаан булангийн хүрээ, суурь
 const tr=(px,py,h=2.95)=>b(px-.55,py-.55,px+.55,py+.55,0,h,W);if(f)tr(cx+1.4,wy+1.4,CL);tr(668.9,sy-1.3);tr(668.9,sy+1.4);b(652,sy+1.3,659,sy+3.2,0,CL,[1,1,1],'wall');tr(659,sy+3.2,CL);tr(652,sy+3.2,CL);
 // Дээд дам нуруу, хувин, хяналтын хуудас
 b(666.5,wy+1.4,670.5,sy-1.3,2.75,CL,WHITE,'paint');b(wx+1.5,wy-1.4,668,wy+1.4,2.8,CL,UP,'paint');
 bin(f,'furn').cyl(X(661),y,y+.27,Z(573),.11,.14,12,C('#a9b83a'));
 {const K=at(f,'W',wx+1.4,573.3);K.b(0,.01,.72,.012,1.25,1.72,C('#232634'));for(const h of[1.32,1.5])for(let i=0;i<7;i++)for(let j=0;j<2;j++)K.b(-.29+i*.097,.02,.082,.006,h+j*.062,h+j*.062+.05,W);K.b(0,.02,.64,.006,1.64,1.69,W)}
 // Коридорын намхан цагаан шүүгээ
 if(f==2){const K=at(f,'S',681,623.2);for(const s of[-1,1]){const x=s*.46;cells(f,K,x,.005,.435,.9,.05,1.19,3,3,C('#d3d6d6'),C('#f3f4f2'),DARK);K.b(x,.22,.9,.43,0,.05,C('#d3d6d6'));K.b(x,.22,.94,.48,1.2,1.24,W)}K.c(0,.22,1.86,.46,1.25)}}

/* ================= 209.б ДУУ БИЧЛЭГИЙН СТУДИ (зургаас) ================= */
// x+ зүүн зүг, z- цонхтой хойд хана. Зүүн гар талд бичлэгийн бүхээг, баруун талд ажлын өрөө
{const f=1,L=loc(f,X(351.5),Z(543.5),0),y=f*H,B=bin(f,'furn'),PT=bin(f,'paint'),SF=bin(f,'soft'),GW=bin(f,'glow'),x0=-1.598,x1=2.375,zN=-2.553,zS=2.486,zf=.05,
  WH=C('#f3f3f1'),W2=C('#e7e8e7'),RB=C('#d5d8d9'),GRN=C('#6fae48'),DG=C('#1f6b57'),LG=C('#7fc2a6'),SEAM=C('#174f41'),BK=C('#17181b'),BK2=C('#26282c'),MT2=C('#9aa1a6'),NV=C('#1b2a58'),BLU=C('#20319a'),PVC=C('#f4f5f5'),OG=C('#e79a4e'),BR=C('#4d2a22');
 const bb=(a,b,c,d,h0,h1,k,q=PT)=>{const p=L.w(a,c),e=L.w(b,d);q.box(p[0],y+h0,p[1],e[0],y+h1,e[1],k)},P=(x,z,h)=>{const p=L.w(x,z);return[p[0],y+h,p[1]]},hit=(a,b,c,d,h=2.4)=>{const p=L.w(a,c),e=L.w(b,d);solid(p[0],p[1],e[0],e[1],y,y+h)},
  Z4=(z,a,b,h0,h1,k,u,q=PT)=>q.quad(P(a,z,h0),P(b,z,h0),P(b,z,h1),P(a,z,h1),k,u), // урагш харсан
  N4=(z,a,b,h0,h1,k,u,q=PT)=>q.quad(P(b,z,h0),P(a,z,h0),P(a,z,h1),P(b,z,h1),k,u), // хойш харсан
  E4=(x,a,b,h0,h1,k,u,q=PT)=>q.quad(P(x,b,h0),P(x,a,h0),P(x,a,h1),P(x,b,h1),k,u), // зүүн тийш (+x) харсан
  O4=(x,a,b,h0,h1,k,u,q=PT)=>q.quad(P(x,a,h0),P(x,b,h0),P(x,b,h1),P(x,a,h1),k,u), // баруун тийш (-x) харсан
  S1=[1,1,1],tv=(a,b,c,d)=>UV([a/1024,1-d/1024,c/1024,1-b/1024]),sd=bin(f,'std');
 // Саарал банзан шал
 {const T=['#b9b8b5','#a9a8a5','#c5c4c1','#b1b0ad','#9f9e9b'].map(C),dz=.2,n=Math.ceil((zS-zN)/dz);bb(x0,x1,zN,zS,0,.034,C('#8b8a87'));for(let i=0;i<n;i++){const o=-(i*.47%1.25);for(let j=0;j<5;j++){const a=Math.max(x0,x0+o+j*1.25+.003),b=Math.min(x1,x0+o+(j+1)*1.25-.003);if(b>a)bb(a,b,zN+i*dz+.002,Math.min(zS,zN+(i+1)*dz-.002),.01,.042,T[(i*3+j*2)%5])}}}
 // Орох хэсэг: зүүн гар талын ногоон хана
 bb(x0,x0+.02,zf,zS,.03,1.95,GRN);bb(x0,x0+.02,zf,zS,1.95,CL,WH);bb(x0,x0+.035,zf,zS,.03,.12,MT2);
 // Урд хана: хаалганы дээгүүр, хажуугаар цагаан; ажлын өрөөний талд хөх даавуу
 bb(x0,-1.26,zS-.02,zS,0,CL,WH);bb(-1.26,-.22,zS-.02,zS,2.17,CL,WH);bb(-.22,.27,zS-.02,zS,0,CL,WH);bb(.27,x1,zS-.03,zS,.03,2.72,BLU);for(let i=0;i<14;i++)bb(.4+i*.14,.41+i*.14,zS-.035,zS-.03,2.67,2.68,WH);
 // Баруун хана, цонхтой хана: судалтай цагаан хавтан
 bb(x1-.014,x1,zN,zS,0,CL,RB);{const n=lite?21:42,s=(zS-zN)/n;for(let i=0;i<n;i++)bb(x1-.032,x1-.014,zN+i*s+.014,zN+(i+1)*s-.014,.1,3.3,WH)}bb(x1-.045,x1,zN,zS,3.3,3.36,WH);bb(x1-.04,x1,zN,zS,.03,.1,MT2);
 {const wa=.42,wb=2.025,rib=(a,b,h0,h1)=>{bb(a,b,zN,zN+.014,h0,h1,RB);const n=Math.max(1,Math.round((b-a)/.12)),s=(b-a)/n;for(let i=0;i<n;i++)bb(a+i*s+.012,a+(i+1)*s-.012,zN+.014,zN+.032,h0,h1,WH)};rib(.05,x1,2.68,3.3);rib(.05,x1,.03,.88);rib(wb,x1,.88,2.68);rib(.05,wa,.88,2.68);bb(.05,x1,zN,zN+.045,3.3,3.36,WH);bb(wa-.02,wb+.02,zN,zN+.16,.86,.9,C('#e9e8e4'))}
 drape(f,'x',Z(509)+.1,X(351.5)+.1,X(351.5)+.5,y+.9,y+3.24,C('#1f4d70'),{amp:.03,fr:60});bb(.05,x1,zN+.06,zN+.09,3.24,3.27,MT2,B);
 // Дам нуруу
 bb(-.05,.27,zf,zS,2.78,CL,WH);bb(.27,x1,zS-.3,zS,2.72,CL,WH);
 /* ---------- Бүхээгийн нүүр: ногоон дуу шингээгч ---------- */
 const fx0=-1.56,fx1=-.4,th=2.12;bb(x0,.05,-.05,zf-.012,th,CL,W2);bb(fx1,.05,-.05,zf-.012,0,th,W2);bb(x0,fx0,-.05,zf-.012,0,th,W2);
 const tri=(a,b,h0,h1,m)=>{PT.quad(P(a,zf,h0),P(b,zf,h0),P(b,zf,h1),P(a,zf,h1),DG);const z=zf+.006;m?PT.quad(P(b,z,h0),P(b,z,h1),P(a,z,h1),P(a,z,h1),LG):PT.quad(P(a,z,h0),P(b,z,h0),P(b,z,h1),P(b,z,h1),LG)};
 bb(x0,.05,zf-.012,zf,th,2.62,DG);{const n=3,s=(.05-x0)/n;for(let i=0;i<n;i++){tri(x0+i*s,x0+(i+1)*s,2.62,CL,1);if(i)bb(x0+i*s-.004,x0+i*s+.004,zf,zf+.008,2.62,CL,SEAM)}bb(x0,.05,zf,zf+.008,2.616,2.624,SEAM)}
 {const n=6,s=th/n;for(let i=0;i<n;i++){tri(fx1,.05,i*s,(i+1)*s,0);bb(fx1,.05,zf,zf+.008,(i+1)*s-.004,(i+1)*s+.004,SEAM)}}bb(.05,.065,-.05,zf+.01,0,2.78,WH);
 // Цагаан хүрээ, шилэн хаалт, анхааруулга
 for(const [a,b,h0,h1] of[[fx0-.03,fx0+.03,0,th],[fx1-.05,fx1+.01,0,th],[fx0,fx1,th-.07,th],[fx0+.03,fx0+.09,0,th-.07],[-1.13,-1.07,0,th-.07],[fx0+.09,-1.13,.03,.1],[fx0+.09,-1.13,.86,.93],[fx0+.09,-1.13,th-.14,th-.07]])bb(a,b,-.03,zf+.025,h0,h1,PVC,B);
 quad(bin(f,'glassIn'),L,(fx0+.09-1.13)/2,.0,-1.13-fx0-.09,.1,.86);quad(bin(f,'glassIn'),L,(fx0+.09-1.13)/2,.0,-1.13-fx0-.09,.93,th-.14);Z4(.012,-1.39,-1.21,1.42,1.67,S1,tv(822,172,998,418),sd);for(const h of[.5,1.7])bb(fx0-.045,fx0-.02,zf+.02,zf+.05,h-.05,h+.05,PVC,B);
 hit(x0,-1.07,-.06,.07);hit(fx1-.05,.06,-.06,.07);hit(-.05,.05,zN,0);
 /* ---------- Бүхээг дотор ---------- */
 const bx1=-.05,zb=-.05;Z4(zN+.17,x0,bx1,0,CL,BR);bb(x0,bx1,zN,zN+.165,0,CL,BR);Z4(zN+.174,-1.32,-.32,1.3,2.3,S1,tv(2,2,418,418),sd);bb(x0,bx1,zN+.165,zN+.176,1.16,1.166,C('#371c16'));
 {const RD=C('#c4473f'),BU=C('#8497cd'),rows=[[1.0,1.32],[1.32,1.64],[1.64,1.96],[1.96,2.28],[2.28,2.6],[2.6,2.92],[2.92,CL]];E4(x0+.022,zN+.17,zb,0,1.0,BK);O4(bx1-.004,zN+.17,zb,0,1.0,BK);rows.forEach(([a,b],i)=>{E4(x0+.022,zN+.17,zb,a,b,i%2?BU:RD);O4(bx1-.004,zN+.17,zb,a,b,i%2?BU:RD);for(const k of[x0+.022,bx1-.012])bb(k,k+.008,zN+.17,zb,b-.004,b+.004,C('#5a3a4a'))})}
 N4(zb-.004,x0,bx1,th,CL,BR);
 // Бичлэгийн ширээ, дэлгэц, чанга яригч, микшер
 {const TP=C('#d9b98e'),dx=x0+.32,c=-1.45;bb(x0+.03,x0+.6,c-.6,c+.6,.71,.745,TP,B);for(const z of[c-.56,c+.53])bb(x0+.05,x0+.56,z,z+.03,.03,.71,WH,B);hit(x0,x0+.6,c-.6,c+.6,.9);
  bb(x0+.09,x0+.12,c-.36,c+.36,.9,1.33,BK,B);bb(x0+.08,x0+.11,c-.03,c+.03,.76,.95,MT2,B);bb(x0+.06,x0+.2,c-.12,c+.12,.745,.757,MT2,B);E4(x0+.123,c-.34,c+.34,.92,1.31,S1,UV(bx.daw),bin(f,'scr'));
  for(const s of[-1,1]){const z=c+s*.47;bb(x0+.07,x0+.25,z-.085,z+.085,.745,1.05,BK2,B);const o=L.w(x0+.252,z);for(const [h,r,k] of[[.85,.058,'#d8b23c'],[.98,.028,'#c9ced3']])for(let i=0;i<14;i++){const a=i*.4488,b=a+.4488;B.quad([o[0],y+h,o[1]],[o[0],y+h+Math.sin(a)*r,o[1]-Math.cos(a)*r],[o[0],y+h+Math.sin(b)*r,o[1]-Math.cos(b)*r],[o[0],y+h,o[1]],C(k))}}
  bb(x0+.28,x0+.52,c-.26,c+.16,.745,.785,BK2,B);for(let i=0;i<8;i++){const z=c-.23+i*.05;for(let j=0;j<3;j++)bb(x0+.31+j*.035,x0+.328+j*.035,z,z+.018,.785,.8,C(['#e8503a','#f0b72f','#4fb0e8'][j]),B);bb(x0+.44+(i*3%4)*.012,x0+.462+(i*3%4)*.012,z-.004,z+.022,.785,.8,WH,B)}
  // Чихэвч ширээний буланд
  const h=L.w(x0+.42,c+.4);for(const s of[-1,1])SF.cyl(h[0]+s*.075,y+.75,y+.79,h[1],.038,.038,12,BK);for(let i=0;i<8;i++){const a=i*.3927,b=a+.3927;B.bar([h[0]+Math.cos(a)*.078,y+.765,h[1]-Math.sin(a)*.1],[h[0]+Math.cos(b)*.078,y+.765,h[1]-Math.sin(b)*.1],.016,.012,BK)}}
 // Хар сандал (хойд хананд), тавиуртай микрофон
 const vis=(x,z,d,sx=0)=>{const q=(u,v)=>sx?[x+v*sx,z+u]:[x+u,z+v*d],b2=(u0,u1,v0,v1,h0,h1,k,t=SF)=>{const a=q(u0,v0),e=q(u1,v1);bb(Math.min(a[0],e[0]),Math.max(a[0],e[0]),Math.min(a[1],e[1]),Math.max(a[1],e[1]),h0,h1,k,t)};b2(-.22,.22,-.2,.22,.42,.48,BK2);b2(-.21,.21,-.24,-.2,.6,.95,BK2);for(const s of[-1,1]){b2(s*.21-.012,s*.21+.012,-.23,-.205,0,.92,MT2,B);b2(s*.21-.012,s*.21+.012,.19,.215,0,.43,MT2,B)}hit(x-.22,x+.22,z-.23,z+.23,.9)};
 vis(-.72,-2.12,1);
 {const m=L.w(-.32,-1.55),Q=(u,h,v)=>[m[0]+u,y+h,m[1]+v];B.cyl(m[0],y+.03,y+.055,m[1],.13,.12,16,BK);B.cyl(m[0],y+.055,y+1.5,m[1],.012,.012,8,MT2);B.bar(Q(0,1.48,0),Q(-.22,1.58,0),.016,.016,MT2);SF.cyl(m[0]-.24,y+1.36,y+1.47,m[1],.028,.028,12,C('#c9ced3'));SF.cyl(m[0]-.24,y+1.47,y+1.57,m[1],.032,.027,12,C('#5f676d'));for(let i=0;i<14;i++){const a=i*.4488,b=a+.4488;B.bar(Q(-.38,1.47+Math.sin(a)*.075,Math.cos(a)*.075),Q(-.38,1.47+Math.sin(b)*.075,Math.cos(b)*.075),.009,.009,BK)}B.bar(Q(-.38,1.395,0),Q(0,1.25,0),.008,.008,MT2);hit(-.42,-.22,-1.65,-1.45,1.5)}
 // Цагаан төмөр шүүгээ
 bb(-.39,-.07,-.72,-.1,.03,1.7,C('#e9e7e0'),B);bb(-.396,-.39,-.415,-.41,.06,1.67,C('#b9b7b0'),B);for(const z of[-.45,-.37])bb(-.41,-.39,z-.008,z+.008,.85,.97,MT2,B);hit(-.39,-.05,-.72,-.1,1.7);
 /* ---------- Ажлын өрөө ---------- */
 // Бүхээгийн гадна тал: улбар шар мэдээллийн хана
 bb(.05,.062,zN,-.05,.03,2.72,OG);bb(.05,.06,zN,-.05,2.72,CL,WH);bb(.05,.075,zN,-.05,.03,.11,MT2);PT.quad(P(.066,-1.75,2.72),P(.066,zN+.03,2.72),P(.066,zN+.03,1.75),P(.066,-2.05,1.95),NV);PT.quad(P(.066,-2.05,1.95),P(.066,zN+.03,1.75),P(.066,zN+.03,2.72),P(.066,-1.75,2.72),NV);E4(.068,-1.42,-.2,1.0,1.72,S1,tv(2,652,1022,1022),sd);
 // Хар модон шилтэй шүүгээ
 {const V=C('#2b1614'),V2=C('#3b1f1b'),a=.066,b=.4,c=-2.42,d=-1.68;bb(a,b,c,d,.03,.72,V,B);bb(a,b,c,d,1.9,1.96,V,B);bb(a,a+.02,c,d,.72,1.9,V,B);for(const z of[c,d-.025])bb(a,b,z,z+.025,.72,1.9,V,B);for(const h of[1.1,1.5])bb(a,b-.03,c,d,h,h+.02,V2,B);const m=(c+d)/2;for(const [p,q] of[[c,m],[m,d]]){bb(b,b+.015,p+.006,q-.006,.06,.7,V2,B);for(const [u,v,h0,h1] of[[p+.006,p+.045,.74,1.9],[q-.045,q-.006,.74,1.9],[p+.006,q-.006,.74,.79],[p+.006,q-.006,1.85,1.9]])bb(b,b+.015,u,v,h0,h1,V2,B)}for(const s of[-1,1])for(const h of[.5,1.25])bb(b+.015,b+.03,m+s*.025-.006,m+s*.025+.006,h,h+.1,MT2,B);
  const bk=['#2f6fa8','#d8a53a','#e9e6dc','#2f8a5a','#b8402f','#7a5aa0'].map(C);for(let j=0;j<3;j++)for(let i=0;i<10;i++){const z=c+.05+i*.063,h=[.72,1.12,1.52][j];bb(a+.05,b-.07,z,z+.05,h,h+.22+((i*7+j)%4)*.02,bk[(i*5+j*2)%6],B)}hit(.05,b,c,d,2)}
 // Хар ажлын ширээ: компьютер, хэвлэгч
 {const a=.95,b=1.6,c=-2.3,d=-.85;bb(a,b,c,d,.71,.75,BK2,B);for(const x of[a,b-.05])for(const z of[c,d-.05])bb(x,x+.05,z,z+.05,.03,.71,BK2,B);for(const z of[c,d-.05])bb(a,b,z+.01,z+.04,.14,.18,BK2,B);bb(b-.04,b-.01,c,d,.14,.18,BK2,B);hit(a,b,c,d,.9);
  bb(1.1,1.42,-2.26,-1.9,.75,.93,C('#e8e9e8'),B);bb(1.09,1.12,-2.2,-1.96,.79,.82,BK2,B);bb(1.16,1.4,-2.2,-1.96,.93,.945,C('#cfd2d3'),B);
  bb(1.0,1.22,-1.82,-1.48,.75,.765,C('#b9bfc4'),B);{const p=(h,z,o)=>P(1.22+o,z-.2,h);B.quad(p(.765,-1.28,0),p(.765,-1.62,0),p(.99,-1.62,.07),p(.99,-1.28,.07),C('#1d2733'));B.quad(p(.765,-1.62,.006),p(.765,-1.28,.006),p(.99,-1.28,.076),p(.99,-1.62,.076),C('#b9bfc4'));GW.quad(p(.785,-1.295,-.003),p(.785,-1.605,-.003),p(.98,-1.605,.063),p(.98,-1.295,.063),C('#3f78b5'))}bb(1.03,1.12,-1.78,-1.52,.765,.768,BK,B);
  for(let i=0;i<3;i++)bb(1.0,1.21,-1.3+i*.004,-1.0+i*.004,.75+i*.006,.755+i*.006,WH,B);const q=L.w(1.08,-.93);B.cyl(q[0],y+.75,y+.86,q[1],.035,.04,12,C('#a83232'));const e=L.w(1.45,-1.78);B.cyl(e[0],y+.75,y+.85,e[1],.035,.035,12,C('#2f6fa8'));for(let i=0;i<4;i++)B.bar([e[0]+(i-1.5)*.012,y+.8,e[1]],[e[0]+(i-1.5)*.022,y+.95,e[1]+.01],.007,.007,C(['#d9a520','#c0392b','#2f8a55','#1f3f9a'][i]));
  const t=L.w(1.28,-1.1);B.cyl(t[0],y+.03,y+.36,t[1],.1,.12,14,C('#a89a8c'))}
 // Ажлын эргэдэг сандал
 for(const [qx,qs] of[[.68,1],[1.87,-1]]){const c=L.w(qx,-1.45),bq=(u,v,...o)=>bb(Math.min(qx+qs*u,qx+qs*v),Math.max(qx+qs*u,qx+qs*v),...o);B.cyl(c[0],y+.1,y+.43,c[1],.025,.025,8,MT2);for(let i=0;i<5;i++){const a=i*1.2566+.3;B.bar([c[0],y+.1,c[1]],[c[0]+Math.cos(a)*.22,y+.06,c[1]+Math.sin(a)*.22],.035,.03,BK)}bq(-.21,.22,-1.66,-1.24,.43,.51,BK2,SF);bq(-.23,-.17,-1.64,-1.26,.58,1.08,BK2,SF);for(const z of[-1.69,-1.21])bq(-.08,.16,z-.02,z+.02,.68,.71,BK,B);hit(qx-.2,qx+.2,-1.64,-1.26,1)}
 // Нөгөө талд суух хүний зөөврийн компьютер
 bb(1.31,1.53,-1.46,-1.12,.75,.765,C('#3a3f46'),B);B.quad(P(1.31,-1.12,.765),P(1.31,-1.46,.765),P(1.24,-1.46,.99),P(1.24,-1.12,.99),C('#3a3f46'));B.quad(P(1.316,-1.46,.765),P(1.316,-1.12,.765),P(1.246,-1.12,.99),P(1.246,-1.46,.99),C('#1d2733'));GW.quad(P(1.317,-1.445,.785),P(1.317,-1.135,.785),P(1.253,-1.135,.98),P(1.253,-1.445,.98),C('#4f9a7a'));
 // Цаг, хөх уулын зураг
 {const x=x1-.036,o=L.w(x,-.35),r=.15,h=1.98;for(let i=0;i<16;i++){const a=i*.3927,b=a+.3927,g=(t,k)=>[o[0]-.01,y+h+Math.sin(t)*k,o[1]+Math.cos(t)*k];PT.quad(g(a,.001),g(a,r),g(b,r),g(b,.001),WH);PT.quad(g(b,.001),g(b,r),g(a,r),g(a,.001),WH);SF.box(o[0]-.012,y+h+Math.sin(a)*r-.028,o[1]+Math.cos(a)*r-.028,o[0]-.001,y+h+Math.sin(a)*r+.028,o[1]+Math.cos(a)*r+.028,C('#ddd8cc'))}for(let i=0;i<12;i++){const a=i*.5236;B.box(o[0]-.014,y+h+Math.sin(a)*.115-.006,o[1]+Math.cos(a)*.115-.006,o[0]-.011,y+h+Math.sin(a)*.115+.006,o[1]+Math.cos(a)*.115+.006,BK)}B.bar([o[0]-.016,y+h,o[1]],[o[0]-.016,y+h+.06,o[1]-.04],.01,.006,BK);B.bar([o[0]-.018,y+h,o[1]],[o[0]-.018,y+h-.02,o[1]+.095],.008,.006,BK);
  bb(x-.03,x,-.02,.56,1.76,2.18,WH,B);O4(x-.032,.02,.52,1.8,2.14,S1,tv(442,172,798,418),sd)}
 // Зуйван ширээ, хоёр сандал
 {const c=L.w(1.62,.78),n=20,rx=.31,rz=.4,q=(t,k,h)=>[c[0]+Math.cos(t)*rx*k,y+h,c[1]+Math.sin(t)*rz*k];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832;B.quad(q(b,.0001,.75),q(b,.95,.75),q(a,.95,.75),q(a,.0001,.75),C('#a8623a'));B.quad(q(b,.95,.75),q(b,1,.745),q(a,1,.745),q(a,.95,.75),BK);B.quad(q(a,1,.71),q(b,1,.71),q(b,1,.745),q(a,1,.745),BK);B.quad(q(b,1,.71),q(a,1,.71),q(a,1,.745),q(b,1,.745),BK);B.quad(q(a,.0001,.71),q(a,1,.71),q(b,1,.71),q(b,.0001,.71),BK)}bb(1.59,1.65,.51,1.05,.03,.71,BK2,B);bb(1.45,1.79,.56,.62,.03,.06,BK2,B);bb(1.45,1.79,.94,1.0,.03,.06,BK2,B);hit(1.34,1.91,.42,1.14,.9);
  vis(1.62,.2,1);vis(1.62,1.36,-1)}
 // «Алтан хонх» нуман хаалга
 {const a=1.5,b=2.22,m=(a+b)/2,z0=2.24,z1=2.4,n=lite?18:34,op=x=>{const d=Math.abs(x-m);return d<.12?1.42+Math.sqrt(.0144-d*d):0},tp=x=>{const d=Math.abs(x-m);return d>.27?1.92:1.92+.27*Math.sqrt(1-d*d/.0729)*1.0};for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n,x=(p+q)/2;bb(p,q,z0,z1,op(x)||.03,tp(x),WH,B)}bb(a-.02,b+.02,z0-.03,z1,.03,.05,W2,B);for(const s of[a,b-.012])bb(s,s+.012,z0-.004,z0,.05,1.92,W2,B);N4(z0-.006,a+.03,b-.03,1.6,1.84,S1,tv(442,6,1022,162),sd);hit(a,b,z0,z1,2)}
 // Товхимолын тавиур
 {const a=.7,b=1.1,F=(h,z)=>z-(h-.2)*0+((h-.2)*.13);for(const x of[a,b-.02])B.bar(P(x+.01,2.0,.16),P(x+.01,2.24,1.5),.022,.022,BK);for(const x of[a,b])B.bar(P(x,1.86,.05),P(x,2.3,.05),.025,.025,BK);B.bar(P(a,2.06,.12),P(b,2.06,.12),.02,.02,BK);for(let j=0;j<4;j++){const h=.34+j*.3,z=2.0+(h-.16)*.179-.03;for(let i=0;i<3;i++){const x=a+.025+i*.12,k=(i+j*2)%6,u=k*170;sd.quad(P(x+.112,z,h),P(x,z,h),P(x,z+.045,h+.25),P(x+.112,z+.045,h+.25),S1,tv(u+3,442,u+167,638))}bb(a,b,z-.03,z-.02,h-.02,h+.07,C('#d9dcde'),B);bb(a,b,z-.03,z+.03,h-.03,h-.02,BK,B)}hit(a-.02,b+.02,1.88,2.4,1.5)}
 // Зааглагч цагаан шүүгээ
 {const a=-.09,b=.25,c=1.38,d=zS-.03,m=(c+d)/2,hs=[.03,.45,.87,1.29,1.71,2.12];bb(a,b,c-.02,c,.03,2.14,WH,B);bb(a,a+.018,c,d,.03,2.14,WH,B);bb(a,b,m-.01,m+.01,.03,2.12,W2,B);bb(a,b,d-.02,d,.03,2.12,WH,B);for(const h of hs)bb(a,b,c,d,h-.01,h+.01,W2,B);for(let k=0;k<2;k++)for(let j=0;j<5;j++){const p=k?m+.01:c,q=k?d-.02:m-.01;if((j+k)%2==0){bb(b,b+.016,p,q,hs[j]+.012,hs[j+1]-.012,WH,B);const z=k?p+.05:q-.05;bb(b+.016,b+.035,z-.006,z+.006,hs[j]+.1,hs[j]+.22,MT2,B)}else{const n=6,cl=['#2f6fa8','#e2a13a','#f0efe9','#3f9a6a','#c9553f'].map(C);if(j==3)plant(f,...L.w((a+b)/2,(p+q)/2),.22,.2,y+hs[j]+.01);else for(let i=0;i<n;i++)bb(a+.06,b-.05,p+.03+i*.055,p+.078+i*.055,hs[j]+.01,hs[j]+.27+(i*3%4)*.018,cl[(i+j)%5],B)}}hit(a-.01,b+.02,c-.02,zS,2.2)}
 // Таазны хос гэрэл
 for(const [x,z] of[[1.27,-1.4],[1.4,.75],[-.85,1.35],[-.8,-1.3]]){bb(x-.05,x+.05,z-.03,z+.03,CL-.09,CL,WH,B);for(const s of[-1,1]){const p=L.w(x+s*.13,z);SF.cyl(p[0],y+CL-.06,y+CL,p[1],.1,.1,18,WH);GW.cyl(p[0],y+CL-.075,y+CL-.06,p[1],.09,.095,18,C('#fff7e6'))}}
 // Коридор дахь хаяг
 {const K=at(f,'N',341.5,579.95);brd(f,K,'stu',0,1.15,2.92,3.18,C('#b07a45'))}}
/* ================= 202-ын наад буланд: шилэн хана, ширээтэй өрөө ================= */
// Орон нутгийн координат: x=0 шилэн хана, x+ цонхтой зүүн хана, z- 202 анги
{const f=1,L=loc(f,X(853),Z(285),0),y=f*H,B=bin(f,'furn'),W=C('#f5f6f6'),W2=C('#dfe3e5'),MT2=C('#8f979d'),TP=C('#d9b78a'),BL=C('#2c6f9f'),z0=-3.06,z1=3.06,n=6,s=(z1-z0)/n,dr=4,top=3.32,hs=[.08,.95,2.12,top];
 // Цагаан вакум хүрээ
 L.b(0,0,.08,z1-z0,top,CL,W);for(let i=0;i<=n;i++)L.b(0,z0+i*s,.075,.075,0,top,W);
 for(let i=0;i<n;i++){const a=z0+i*s+.0375,b=z0+(i+1)*s-.0375,m=(a+b)/2,l=b-a,D=i==dr;for(const h of hs){if(D&&h<2)continue;L.b(0,m,.07,l,h-.035,h+.035,W)}if(!D)L.b(0,m,.09,l,0,.05,W2);
  for(let j=0;j<3;j++){if(D&&j<2)continue;const h0=hs[j]+.035,h1=hs[j+1]-.035;for(const q of[-1,1]){L.b(0,q<0?a+.012:b-.012,.05,.024,h0,h1,W2);L.b(0,m,.05,l,q<0?h0:h1-.02,q<0?h0+.02:h1,W2)}const P=(z,h)=>{const p=L.w(0,z);return[p[0],y+h,p[1]]};bin(f,'glassIn').quad(P(b,h0),P(a,h0),P(a,h1),P(b,h1),[1,1,1])}}
 {const p=L.w(0,z0-.05),q=L.w(0,z0+dr*s+.03),u=L.w(0,z0+(dr+1)*s-.03),v=L.w(0,z1+.05);seg(p[0],p[1],q[0],q[1],.05,y,y+3.3);seg(u[0],u[1],v[0],v[1],.05,y,y+3.3)}
 // Дотогш нээлттэй цагаан шилэн хаалга
 {const h=z0+(dr+1)*s-.03,w=s-.09;L.b(.03+w/2,h,w,.045,.02,.1,W);L.b(.03+w/2,h,w,.045,.9,.98,W);L.b(.03+w/2,h,w,.045,2.0,2.08,W);for(const x of[.065,w-.005])L.b(x,h,.07,.045,.02,2.08,W);const P=(x,k)=>{const p=L.w(x,h);return[p[0],y+k,p[1]]};for(const [a,b] of[[.1,.9],[.98,2.0]])bin(f,'glassIn').quad(P(.1,a),P(w-.04,a),P(w-.04,b),P(.1,b),[1,1,1]);L.b(w-.005,h-.045,.03,.05,1.0,1.03,MT2);L.b(w-.05,h-.065,.12,.018,1.0,1.03,MT2)}
 // Урт ширээ, 8 сандал
 {const cx=3.25,cz=.25;for(const e of[-1,1]){const m=cz+e*.78;L.b(cx,m,.9,1.54,.71,.75,TP);for(const a of[-.4,.4])for(const b of[-.7,.7])L.b(cx+a,m+b,.05,.05,0,.71,W);L.b(cx,m,.8,1.4,.64,.71,W)}L.c(cx,cz,.9,3.12,.8);
  for(const e of[-1,1]){for(let i=0;i<4;i++){const x=cx+e*.66,z=cz-1.17+i*.78;L.b(x,z,.4,.4,.42,.455,BL);L.b(x+e*.19,z,.03,.38,.56,.84,BL);for(const a of[-1,1]){L.b(x+e*.19,z+a*.17,.028,.028,0,.84,MT2);L.b(x-e*.17,z+a*.17,.028,.028,0,.42,MT2)}}L.c(cx+e*.66,cz,.4,2.8,.8)}
  for(const [x,z,c] of[[3.02,-.9,'#e9e6dc'],[3.47,-.15,'#8fc2dd'],[3.02,.65,'#f3d36b'],[3.47,1.4,'#a9d29b']])L.b(x,z,.2,.28,.75,.76,C(c))}
 {const p=L.w(4.6,-2.6);plant(f,p[0],p[1],1)}}
/* ================= 304.а ЗАХИРЛЫН ӨРӨӨ ================= */
// Орон нутгийн координат: -z нь урд хана (захирлын ард), +x нь цонхтой баруун хана
{const f=2,L=loc(f,X(771),Z(436),2),V=C('#5a3018'),V2=C('#6e3d20'),V3=C('#43230f'),GD=C('#d2a63f'),CR=C('#f1e6cf'),LE=C('#241b18'),GR=C('#1f4a38'),B=bin(f,'furn'),SF=bin(f,'soft'),w=2.49,d=2.775,y=f*H;
 // Хананы модон хавтан, бор шар өнгийн ханын цаас, алтлаг хүрээ
 const wall=(K,len,skip=[])=>{const free=(a,b)=>!skip.some(s=>b>s[0]&&a<s[1]);const parts=[];let k=-len/2;for(const s of[...skip,[len/2,len/2]]){if(s[0]>k)parts.push([k,s[0]]);k=s[1]}
  for(const [a,b] of parts){const m=(a+b)/2,l=b-a;K.b(m,.012,l,.024,.95,CL,CR);K.b(m,.018,l,.036,0,.95,V2);K.b(m,.035,l,.07,.95,1.0,V);K.b(m,.03,l,.06,0,.12,V3);const n=Math.max(1,Math.round(l/.62)),q=l/n;for(let i=0;i<n;i++){const c=a+q*(i+.5);K.b(c,.04,q-.12,.016,.2,.87,V);K.b(c,.05,q-.2,.012,.24,.83,V2)}}
  K.b(0,.05,len,.1,CL-.1,CL-.004,C('#fbf6ea'));K.b(0,.08,len,.02,CL-.13,CL-.1,GD)};
 wall(at(f,'S',771,473.6),2*w);wall(at(f,'E',805.6,436),2*d);wall(at(f,'N',771,397.9),2*w,[[X(795)-X(771)-.585,X(795)-X(771)+.585]]);
 {const K=at(f,'W',736.1,436);K.b(0,.035,2*d,.07,0,.82,V2);K.b(0,.045,2*d,.09,0,.12,V3);K.b(0,.05,2*d,.1,CL-.1,CL-.004,C('#fbf6ea'))}
 // Хивс
 const rug=(x0,z0,x1,z1,h,c)=>{const p=L.w(x0,z0),q=L.w(x1,z1);B.box(p[0],y+.004,p[1],q[0],y+h,q[1],c)};rug(-1.45,-1.1,1.25,1.75,.012,C('#5c1420'));rug(-1.36,-1.01,1.16,1.66,.0145,GD);rug(-1.32,-.97,1.12,1.62,.017,C('#74202b'));rug(-1.12,-.77,.92,1.42,.0195,C('#c9a566'));rug(-1.09,-.74,.89,1.39,.022,C('#5c1420'));
 // Ажлын ширээ
 const cx=-.1,dz=-1.12;L.b(cx,dz,2.1,.92,.72,.78,V3);L.b(cx,dz,2.14,.96,.78,.8,V);L.b(cx,dz-.03,1.0,.56,.8,.804,GR);for(const s of[-1,1]){L.b(cx+s*.78,dz,.48,.82,.06,.72,V2);for(let i=0;i<3;i++){L.b(cx+s*.78,dz-.415,.42,.02,.12+i*.2,.29+i*.2,V);L.b(cx+s*.78,dz-.435,.12,.02,.2+i*.2,.215+i*.2,GD)}}
 L.b(cx,dz+.4,1.1,.04,.1,.72,V2);for(const s of[-1,0,1]){L.b(cx+s*.7,dz+.425,.6,.02,.16,.64,V);L.b(cx+s*.7,dz+.44,.48,.012,.22,.58,V2)}L.c(cx,dz,2.1,.92);
 // Хурлын ширээ, 6 сандал
 L.b(cx,.42,.95,2.1,.7,.75,V3);L.b(cx,.42,.99,2.14,.75,.765,V);for(const z of[-.3,1.1]){L.b(cx,z,.5,.12,.05,.7,V2);L.b(cx,z,.7,.2,0,.06,V3)}L.c(cx,.42,.95,2.1);
 const arm=(x,z,s)=>{L.b(x,z,.46,.46,.42,.5,LE);for(const t of[-1,1]){L.b(x+s*.2,z+t*.2,.04,.04,0,.98,V3);L.b(x-s*.2,z+t*.2,.04,.04,0,.42,V3)}L.b(x+s*.21,z,.06,.4,.56,1.0,LE);L.b(x+s*.21,z,.05,.46,.98,1.03,V);L.c(x,z,.46,.46)};for(const s of[-1,1])for(const z of[-.2,.45,1.1])arm(cx+s*.72,z,s);
 // Захирлын сандал: өндөр арьсан түшлэг
 {const q=L.w(cx,-2.02);B.cyl(q[0],y+.08,y+.42,q[1],.035,.035,10,MET);for(let i=0;i<5;i++){const a=i*1.2566;B.bar([q[0],y+.08,q[1]],[q[0]+Math.cos(a)*.32,y+.05,q[1]+Math.sin(a)*.32],.05,.04,DARK)}
  L.b(cx,-2.0,.6,.56,.42,.54,LE);L.b(cx,-2.27,.58,.11,.54,.96,LE);L.b(cx,-2.3,.56,.11,.97,1.28,LE);L.b(cx,-2.31,.48,.12,1.29,1.46,LE);L.b(cx,-2.35,.5,.03,.6,1.4,V3);
  for(const s of[-1,1]){L.b(cx+s*.33,-2.0,.07,.42,.68,.73,V);L.b(cx+s*.33,-2.02,.04,.05,.46,.68,MET)}L.c(cx,-2.05,.6,.6)}
 // Ширээн дээр: дэлгэц, утас, ном, гэрэл, нэрийн хавтан, жижиг туг
 L.b(cx+.62,dz+.05,.58,.03,.94,1.28,DARK);L.b(cx+.62,dz+.05,.06,.05,.8,.96,MET);L.b(cx+.62,dz+.05,.24,.16,.8,.812,MET);L.b(cx+.55,dz-.24,.42,.14,.8,.82,DARK);
 L.b(cx-.7,dz-.22,.2,.22,.8,.84,DARK);L.b(cx-.76,dz-.22,.06,.24,.84,.88,C('#15171a'));for(const [i,c] of[[0,'#7a2320'],[1,'#234a6e'],[2,'#c9a227']])L.b(cx-.585,dz+.16,.3-i*.02,.22,.8+i*.035,.835+i*.035,C(c));L.b(cx-.05,dz-.05,.23,.32,.804,.809,C('#fbfaf5'));
 {const q=L.w(cx-.98,dz+.2);B.cyl(q[0],y+.8,y+.83,q[1],.09,.09,16,GD);B.cyl(q[0],y+.83,y+1.12,q[1],.013,.013,8,GD);SF.cyl(q[0],y+1.12,y+1.27,q[1],.14,.08,18,GR);bin(f,'glow').cyl(q[0],y+1.105,y+1.12,q[1],.11,.11,14,C('#fff0c4'))}
 {const K=loc(f,...L.w(cx,dz+.38),0);K.b(0,0,.46,.06,.8,.9,GD);quad(bin(f,'brd'),K,0,.032,.44,.806,.894,UV(bx.npl))}
 // Захирлын ард: сургуулийн нэртэй модон хана
 {const K=at(f,'S',771,473.6);K.b(0,.04,3.3,.05,1.0,2.95,V2);for(let i=0;i<=11;i++)K.b(-1.65+i*.3,.07,.035,.02,1.0,2.95,V3);K.b(0,.07,3.34,.03,2.93,2.98,GD);quad(bin(f,'brd'),K,0,.092,2.7,2.02,2.62,UV(bx.dname));for(const [a,b] of[[2.62,2.65],[1.99,2.02]])K.b(0,.09,2.76,.03,a,b,GD);for(const s of[-1,1])K.b(s*1.365,.09,.03,.03,1.99,2.65,GD);
  bin(f,'glow').box(...(p=>[p[0]-1.6,y+2.99,p[1]-.01,p[0]+1.6,y+3.005,p[1]+.01])(K.w(0,.05)),C('#ffdf9a'));
  // Намхан тавиур, цом, төрийн далбаа
  K.b(0,.2,1.9,.32,0,.8,V2);K.b(0,.2,1.96,.36,.8,.84,V3);for(let i=0;i<4;i++){K.b(-.71+i*.475,.365,.43,.02,.08,.74,V);K.b(-.71+i*.475+(i%2?-.16:.16),.385,.02,.03,.36,.48,GD)}K.c(0,.2,1.9,.34);
  for(const [x,s] of[[-.75,.3],[-.52,.38],[.52,.38],[.75,.3]]){const q=K.w(x,.2),c=(a,b,r0,r1,k)=>SF.cyl(q[0],y+.84+a*s,y+.84+b*s,q[1],r0*s,r1*s,14,k);c(0,.16,.16,.15,DARK);c(.16,.45,.05,.05,GD);c(.45,.9,.08,.24,GD);c(.9,.95,.25,.25,GD)}
  const q=K.w(-2.05,.36);B.cyl(q[0],y,y+.06,q[1],.17,.17,16,GD);B.cyl(q[0],y+.06,y+2.35,q[1],.016,.016,8,GD);SF.cyl(q[0],y+2.35,y+2.45,q[1],.035,.002,8,GD);const FR=C('#c8202f'),FB=C('#1a5fb4');[[FR,0],[FB,.15],[FR,.3]].forEach(([c,o])=>drape(f,'x',q[1],q[0]+.02+o,q[0]+.17+o,y+1.0,y+2.28,c,{amp:.03,fr:26}))}
 // Шилтэй номын шүүгээ (зүүн хана)
 {const K=at(f,'E',805.6,440),W=2.7;K.b(0,.03,W,.03,0,2.35,V);for(const h of[0,.72,1.12,1.52,1.92,2.32])K.b(0,.19,W,.36,h,h+.035,V);for(let i=0;i<=4;i++)K.b(-W/2+i*W/4,.19,.04,.36,0,2.35,V2);K.b(0,.2,W+.08,.42,2.35,2.42,V3);K.b(0,.41,W+.08,.02,2.33,2.35,GD);
  for(let i=0;i<4;i++){const c=-W/2+(i+.5)*W/4;K.b(c,.375,W/4-.05,.02,.05,.71,V2);K.b(c,.39,W/4-.2,.012,.13,.63,V);K.b(c+(i%2?-.24:.24),.4,.02,.03,.36,.46,GD);
   for(let r=0;r<4;r++){let u=c-W/8+.05;const e=c+W/8-.06,h=.755+r*.4;if((i+r)%4==1){const q=K.w(c,.2);SF.cyl(q[0],y+h,y+h+.05,q[1],.07,.06,12,DARK);SF.cyl(q[0],y+h+.05,y+h+.12,q[1],.015,.015,8,GD);SF.cyl(q[0],y+h+.12,y+h+.26,q[1],.03,.08,14,GD);quad(bin(f,'brd'),K,c-.18,.12,.2,h,h+.14,UV(bx.ce1));quad(bin(f,'brd'),K,c+.18,.12,.2,h,h+.14,UV(bx.ce2));continue}while(u<e){const t=.028+rnd()*.03;K.b(u+t/2,.17,t-.004,.2,h,h+.22+rnd()*.1,pick(['#6b1f1f','#1f3f5f','#2f5a3c','#8a6a2a','#3a2a4a','#d8cba8'].map(C)));u+=t}}
   quad(bin(f,'glassIn'),K,c,.385,W/4-.05,.76,2.31)}K.c(0,.2,W,.42,2.2)}
 // Цонхны дэргэд: арьсан буйдан, кофены ширээ, зузаан хөшиг
 {const K=at(f,'W',736.4,437);sofa(f,K,0,1.05,LE);for(const s of[-1,1])K.b(s*.6,.42,.16,.72,.02,.6,LE);K.b(0,1.12,.8,.4,.38,.42,V);for(const s of[-1,1])K.b(s*.34,1.12,.05,.34,0,.38,V3);const q=K.w(.15,1.12);SF.cyl(q[0],y+.42,y+.52,q[1],.035,.05,12,WHITE);K.c(0,1.12,.8,.4,.5);
  for(const c of[417,457])for(const s of[-1,1])drape(f,'z',X(736.1)+.13,Z(c+s*12),Z(c+s*17.5),y+.03,y+2.9,C('#6b1530'),{amp:.035,fr:42});for(const c of[417,457]){drape(f,'z',X(736.1)+.17,Z(c-18),Z(c+18),t=>y+2.62-.16*Math.abs(Math.sin(t*9.42)),y+2.98,C('#a8842f'),{amp:.02,fr:42})}}
 // Лааны хэлбэртэй зүүлтэт гэрэл
 {const q=L.w(cx,.42),R0=.42;B.cyl(q[0],y+2.78,y+CL,q[1],.012,.012,8,GD);SF.cyl(q[0],y+2.62,y+2.8,q[1],.05,.03,14,GD);SF.cyl(q[0],y+3.36,y+CL,q[1],.05,.1,16,GD);for(let i=0;i<8;i++){const a=i*.7854,c=Math.cos(a),s=Math.sin(a),P=(r,h)=>[q[0]+c*r,y+h,q[1]+s*r];B.bar(P(.04,2.68),P(R0*.55,2.58),.018,.018,GD);B.bar(P(R0*.55,2.58),P(R0,2.68),.018,.018,GD);const p=P(R0,0);SF.cyl(p[0],y+2.68,y+2.7,p[2],.05,.05,10,GD);SF.cyl(p[0],y+2.7,y+2.78,p[2],.014,.014,8,WHITE);ball(bin(f,'glow'),p[0],y+2.82,p[2],.034,C('#ffe2a0'),8,6)}}
 // Зураг, цэцэг, хаяг
 {const K=at(f,'N',757,397.9);for(const [a,b] of[[1.42,1.48],[2.3,2.36]])K.b(0,.045,1.75,.05,a,b,GD);for(const s of[-1,1])K.b(s*.845,.045,.06,.05,1.42,2.36,GD);txt(f,K,'mural',0,1.64,1.48,2.3,.05);const J=at(f,'N',743,399);plant(f,...J.w(0,.35),1.25)}plant(f,X(801),Z(468.5),1.35);
 {const K=at(f,'S',795,394.95);brd(f,K,'dir',0,.95,2.9,3.12,GD)}brd(f,at(f,'W',808.2,398),'dir',0,1.1,1.5,1.76,GD)}
/* ================= 3-Р ДАВХАР: БАЙГАЛИЙН УХААН ================= */
{const L=at(2,'S',842,623);txt(2,L,'mural',0,5.0,.55,2.75,.02);L.b(0,.012,5.1,.02,.5,.55,C('#4a3a2a'));L.b(0,.012,5.1,.02,2.75,2.8,C('#4a3a2a'));for(let i=0;i<13;i++){const p=L.w(-2.4+i*.4,.3+(i%2)*.25);plant(2,p[0],p[1],.55+rnd()*.75)}L.b(0,.62,5.1,.06,0,.14,C('#5b4a3a'));L.c(0,.35,5.1,.7,1.2);
 const K=at(2,'W',808.2,428);brd(2,K,'plan1',0,2.2,.85,2.55,C('#b98a45'));brd(2,at(2,'W',808.2,455),'plan2',0,1.55,.85,2.55,C('#b98a45'));txt(2,at(2,'W',808.2,345),'info',0,1.5,1.2,2.3,.025);
 locker(2,at(2,'W',808.2,486),0);{const D=at(2,'E',850.6,288);D.b(0,.25,1.5,.5,.06,.44,C('#241d1e'));D.b(-.375,.25,.73,.5,.44,.5,C('#2f2627'));D.b(.375,.25,.73,.5,.44,.5,C('#2f2627'));D.c(0,.25,1.5,.5)}
 {const x=X(800),z=Z(566),h=.23;bin(2,'paint').box(x-h,2*H,z-h,x+h,2*H+CL,z+h,TE3);bin(2,'paint').box(x-h-.02,2*H,z-h-.02,x+h+.02,2*H+.12,z+h+.02,OR);solid(x-h,z-h,x+h,z+h,2*H,3*H)}
 for(const [px,py] of[[812,512],[870,512],[772,618]])plant(2,X(px),Z(py),1.1)}

/* 309: ханын зураг */
{const L=at(2,'W',330.4,543.5),c=C('#2a2430');quad(bin(2,'art'),L,0,.035,2.5,1.36,3.027,UV([0,0,1,1]));for(const s of[-1,1])L.b(s*1.27,.02,.04,.05,1.32,3.067,c);L.b(0,.02,2.5,.05,1.32,1.36,c);L.b(0,.02,2.5,.05,3.027,3.067,c)}
/* ================= 210.д БАГШ ХӨГЖЛИЙН ӨРӨӨ: голд нь зуйван том ширээ ================= */
{const f=1,y=H,B=bin(1,'furn'),cx=X(260),cz=Z(661),a=1.75,b=.8,n=36,WD=C('#b9824c'),WE=C('#8f5f33'),DK=C('#2b2f33'),BL=C('#2f7d8f'),WH=C('#f1efe9');
 const P=(t,k,h)=>[cx+Math.cos(t)*a*k,y+h,cz+Math.sin(t)*b*k];
 for(let i=0;i<n;i++){const t=i/n*6.28319,u=(i+1)/n*6.28319;B.quad(P(u,1,.76),P(t,1,.76),[cx,y+.76,cz],[cx,y+.76,cz],WD);B.quad(P(t,1,.71),P(u,1,.71),P(u,1,.76),P(t,1,.76),WE);B.quad(P(u,1,.71),P(t,1,.71),P(t,1,.76),P(u,1,.76),WE);B.quad(P(u,.6,.763),P(t,.6,.763),[cx,y+.763,cz],[cx,y+.763,cz],C('#c99560'))}
 for(const s of[-1,1]){B.box(cx+s*.85-.07,y+.03,cz-.3,cx+s*.85+.07,y+.71,cz+.3,WE);B.box(cx+s*.85-.12,y,cz-.42,cx+s*.85+.12,y+.03,cz+.42,DK)}B.box(cx-.85,y+.3,cz-.03,cx+.85,y+.42,cz+.03,WE);
 solid(cx-1.2,cz-.72,cx+1.2,cz+.72,y,y+.8);solid(cx-1.65,cz-.35,cx+1.65,cz+.35,y,y+.8);
 // Тойруулан 10 сандал, ширээ рүү харсан
 for(const [ux,uz,rr] of[[-1.05,-1.12,0],[-.35,-1.2,0],[.35,-1.2,0],[1.05,-1.12,0],[-1.05,1.12,1],[-.35,1.2,1],[.35,1.2,1],[1.05,1.12,1],[-2.1,0,2],[2.1,0,3]]){const x=cx+ux,z=cz+uz,l=Math.hypot(ux*(rr<2?.35:1),uz),dx=ux*(rr<2?.35:1)/l,dz=uz/l,O=(u,v,w2,d2,h0,h1,c)=>B.obox([x-dz*u+dx*v,y+(h0+h1)/2,z+dx*u+dz*v],[-dz*w2/2,0,dx*w2/2],[0,(h1-h0)/2,0],[dx*d2/2,0,dz*d2/2],c);
  O(0,0,.44,.42,.43,.49,BL);O(0,.2,.42,.04,.56,.92,BL);O(0,.2,.05,.03,.44,.6,DK);O(0,0,.05,.05,.06,.43,DK);O(0,0,.42,.05,.03,.06,DK);O(0,0,.05,.42,.03,.06,DK);solid(x-.18,z-.18,x+.18,z+.18,y,y+.9)}
 // Ширээн дээр: зөөврийн компьютер, дэвтэр, цэцэг, аяга
 for(const [u,v,s] of[[-.7,-.42,1],[.7,.42,-1]]){B.box(cx+u-.17,y+.763,cz+v-.11,cx+u+.17,y+.778,cz+v+.11,DK);B.box(cx+u-.17,y+.778,cz+v+s*.11-.008,cx+u+.17,y+.99,cz+v+s*.11+.008,DK)}
 for(const [u,v,c] of[[-.1,-.5,'#c46a5a'],[.35,-.48,'#e0b23a'],[-.5,.46,'#3f8f6b'],[.05,.5,'#4a78a8'],[1.15,-.2,'#8a6aa8'],[-1.2,.12,'#e8e2d2']])B.box(cx+u-.1,y+.763,cz+v-.075,cx+u+.1,y+.78,cz+v+.075,C(c));
 B.cyl(cx,y+.763,y+.9,cz,.07,.09,14,WH);for(let i=0;i<7;i++){const t=i*.9,k=.09+(i%3)*.03;ball(B,cx+Math.cos(t)*k,y+1.0+(i%2)*.06,cz+Math.sin(t)*k,.055,C(['#e86f8a','#f2c14e','#f7f3ea'][i%3]),7,5)}
 for(const [u,v] of[[.55,-.2],[-.85,.25]])B.cyl(cx+u,y+.763,y+.85,cz+v,.03,.038,10,WH);
 // Дэлгэц, номын тавиур, кофены булан, ургамал
 {const L=at(1,'W',219.2,661);L.b(0,.035,2.36,.05,1.18,2.12,DK);L.quad('board',0,.064,2.26,1.22,2.08,[0,0,1,0,1,1/9,0,1/9])}
 {const L=at(1,'N',240,627.6);for(const x of[-.75,.35]){L.b(x,.16,1.05,.3,0,1.9,C('#c79a62'));for(let i=0;i<4;i++){L.b(x,.305,.97,.02,.1+i*.45,.48+i*.45,C('#6e4d2a'));for(let k=0;k<9;k++){const h=.22+((k*7+i*3)%5)*.025;L.b(x-.42+k*.105,.32,.075,.02,.11+i*.45,.11+i*.45+h,C(['#a33b32','#2c5d8f','#d9a93b','#3e7d57','#e6dfcf','#6a4a86','#c46a34'][(k+i*2)%7]))}}L.c(x,.16,1.05,.32,1.9)}}
 {const L=at(1,'N',281,627.6);L.b(0,.24,1.2,.45,0,.88,WH);L.b(0,.24,1.24,.48,.88,.92,WD);L.b(-.35,.24,.24,.3,.92,1.26,DK);L.b(-.35,.4,.14,.02,1.1,1.18,C('#5ec8d8'));L.b(.12,.22,.18,.18,.92,1.18,C('#d8dde0'));for(let i=0;i<3;i++)L.b(.34+i*.09,.3,.06,.06,.92,1.0,C(['#e8b79a','#8fb7a3','#f0d27a'][i]));L.c(0,.24,1.24,.48,.95)}
 plant(1,X(223),Z(688),1.2);plant(1,X(296),Z(688),1.0)}
/* ================= СЭТГЭЛ ЗҮЙЧИЙН ӨРӨӨ (хуучин 112) ================= */
{const f=0,B=bin(0,'furn'),Wl=py=>at(0,'W',343.9,py),El=py=>at(0,'E',382.1,py),SG=C('#8fb7a3'),PE=C('#e8b79a'),WD=C('#c79a62'),CR=C('#f4efe4');
 // Зөөлөн хивс, буйдан, түшлэгтэй сандал
 B.box(X(351),.004,Z(657),X(375),.016,Z(684),C('#7f9f94'));B.box(X(352.5),.016,Z(658.5),X(373.5),.02,Z(682.5),C('#b9cfc2'));
 sofa(0,Wl(670),0,1.6,SG);sofa(0,El(674),0,.85,PE);
 {const L=Wl(670);for(const [x,c] of[[-.5,'#f0d27a'],[.5,'#e8b79a']])L.b(x,.42,.3,.12,.46,.76,C(c))}
 // Бөөрөнхий ширээ: салфетка, цэцэг
 {const L=El(662),p=L.w(0,.34);B.cyl(p[0],.5,.53,p[1],.27,.27,20,WD);B.cyl(p[0],.02,.5,p[1],.03,.03,10,WD);B.cyl(p[0],0,.02,p[1],.16,.16,16,WD);L.b(-.08,.32,.2,.12,.53,.61,C('#a9cfe0'));L.b(-.08,.32,.08,.03,.61,.68,C('#ffffff'));L.c(0,.34,.5,.5,.6)}
 // Ажлын ширээ
 {const L=El(645);L.b(0,.3,1.15,.56,.72,.76,WD);for(const s of[-1,1])L.b(s*.55,.3,.04,.5,0,.72,WD);L.b(-.05,.2,.36,.02,.77,1.0,C('#22262a'));L.b(-.05,.33,.36,.24,.76,.775,C('#3a3f44'));L.b(.42,.3,.2,.28,.76,.79,C('#c46a5a'));L.b(0,.72,.42,.42,.42,.47,C('#5a6f86'));L.b(0,.92,.42,.04,.5,.88,C('#5a6f86'));for(const a of[-1,1])for(const b of[-1,1])L.b(a*.17,.72+b*.17,.03,.03,0,.42,C('#6b7378'));L.c(0,.32,1.15,.6,.9)}
 // Намхан тавиур: ном, тоглоом
 {const L=Wl(645);L.b(0,.17,1.2,.32,0,.86,CR);for(let i=0;i<3;i++)for(let j=0;j<2;j++)L.b(-.39+i*.39,.32,.35,.03,.06+j*.4,.42+j*.4,C(['#bcd7cc','#f2d9a8','#d8c8e6','#f0c2b4','#c4dbea','#e4e0b4'][i+j*3]));for(const [x,c,h] of[[-.45,'#e0823d',.16],[-.3,'#3f82c0',.12],[-.18,'#e8c23a',.2]])L.b(x,.17,.11,.11,.86,.86+h,C(c));const q=L.w(.3,.17),K=bin(0,'soft');for(const [dy,rr] of[[.1,.1],[.26,.075]])K.cyl(q[0],.86+dy-rr,.86+dy+rr,q[1],rr*.9,rr*.75,14,C('#b98455'));L.c(0,.17,1.2,.34,.9)}
 // Ханын зураг: нар жаргах тал, дулаан өнгө
 {const L=Wl(670),st=['#5f7f9c','#8fa9bd','#e9c79c','#f2b27a','#7fa07a','#5d8464'];L.b(0,.02,1.5,.04,1.32,2.18,CR);st.forEach((c,i)=>L.b(0,.045,1.38,.012,2.12-(i+1)*.123,2.12-i*.123,C(c)));for(let i=0;i<9;i++){const h=(i-4)/4.5*.1;L.b(.22,.055,2*Math.sqrt(.0101-h*h),.008,1.8+h-.0112,1.8+h+.0112,C('#fff0b8'))}}
 brd(0,El(674),'safe',0,.8,1.45,1.98,CR);plant(0,X(377.5),Z(688),1.0)}
/* ================= 113 СПОРТ ЗААЛ ================= */
{const f=0,x0=X(138),x1=X(320.4),z0=Z(236.5),z1=Z(576),cx=(X(138)+X(326))/2,EV=5.5,RD=6.85,WD=C('#b0703a'),WDD=C('#8c5426'),REDS=C('#a3201f'),BLU=C('#3f82e0'),RDM=C('#b3202c'),GR=C('#7f8587'),mx=(x0+x1)/2,B=bin(0,'furn'),W=C('#f3f4f3');
 // Тааз: хоёр налуу хавтан, төмөр дам нуруу
 const c1=bin('c1','paint'),PN=C('#ece4da'),hy=x=>RD-(RD-EV)*Math.abs(x-mx)/((x1-x0)/2),n=16;for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n-.025;c1.quad([x0,EV,a],[mx,RD,a],[mx,RD,b],[x0,EV,b],PN);c1.quad([mx,RD,a],[x1,EV,a],[x1,EV,b],[mx,RD,b],PN);c1.quad([x0,EV+.02,b],[mx,RD+.02,b],[mx,RD+.02,b+.03],[x0,EV+.02,b+.03],GR);c1.quad([mx,RD+.02,b],[x1,EV+.02,b],[x1,EV+.02,b+.03],[mx,RD+.02,b+.03],GR)}
 for(let i=0;i<=9;i++){const x=x0+(x1-x0)*(i+.5)/10;c1.box(x-.03,hy(x)-.13,z0,x+.03,hy(x)-.01,z1,GR)}
 for(const py of[247,311,375,439,503,567]){const z=Z(py);for(const [a,b] of[[x0,mx],[mx,x1]])c1.bar([a,hy(a)-.22,z],[b,hy(b)-.22,z],.16,.24,GR);for(const [a,b] of[[x0,x0+.14],[x1-.14,x1]])if(!(py<290&&b==x1))bin(0,'wall').box(a,0,z-.2,b,EV,z+.2)}
 for(const k of[-.52,.52])for(const py of[263,319,375,431,487,543]){const x=mx+k*(x1-x0)/2,y=hy(x)-.34,z=Z(py);c1.box(x-.02,y+.05,z-.02,x+.02,y+.3,z+.02,GR);c1.cyl(x,y+.02,y+.12,z,.2,.12,16,GR);bin('c1','lamp').box(x-.19,y-.03,z-.19,x+.19,y+.02,z+.19)}
 // Цонх: доод эгнээ шилэн блок, дээд эгнээ цагаан хонгил
 for(const c of[279,343,407,471,535]){const a=Z(c-20),b=Z(c+20),px=X(136.4);const q=(m,y0,y1,col,uv)=>bin(0,m).quad([px,y0,b],[px,y0,a],[px,y1,a],[px,y1,b],col,uv);q('gblk',.95,2.52,[1,1,1],[0,0,1,0,1,1,0,1]);q('paint',4.2,5.95,C('#e9ebea'));B.box(px-.02,.72,a-.05,px+.03,.95,b+.05,W);if(c==279||c==471)B.box(px,1.45,Z(c)-.33,px+.05,1.85,Z(c)+.33,W)}
 // Улаан шат, модон хамгаалалттай халаагуур
 for(const [a,b,s,pa] of[[x0,x0+.42,1,239],[x1-.42,x1,-1,276]]){const za=Z(pa),zb=Z(s<0?526:574);B.box(a,0,za,b,.3,zb,REDS);surf.push({x0:a,z0:za,x1:b,z1:zb,ax:'x',h0:.3,h1:.3});
  for(const c of[279,343,407,471,535]){if(s<0&&(c==279||c==535))continue;const L=at(0,s>0?'W':'E',s>0?138:320.4,c),w=1.9;for(let i=0;i<13;i++)L.b(-w/2+.17+i*.13,.13,.085,.08,.4,.98,W);for(const k of[-1,1])L.b(k*w/2,.16,.06,.32,.3,1.08,WD);L.b(0,.16,w+.12,.36,1.08,1.13,WD);for(const h of[.32,.53,.74,.98])L.b(0,.31,w,.025,h,h+.05,h>.9||h<.4?WD:WDD);for(const k of[-.32,.32])L.b(k*w/2*1.05,.32,.05,.02,.32,1.05,WD);L.c(0,.16,w+.1,.34,1.1)}}
 // Хоёр төгсгөлийн хана: зөөлөвч, шийдийн тулгуур
 for(const [z,d] of[[Z(236),1],[Z(577),-1]]){const e=z+d*.07,Q=(a,b,h0,h1,c,t=.06)=>B.box(cx+a,h0,Math.min(e,e+d*t),cx+b,h1,Math.max(e,e+d*t),c);if(d>0||1){for(let i=0;i<4;i++)Q(-1.2+i*.6+.008,-.6+i*.6-.008,.06,2.35,BLU,.08);Q(-1.56,-1.21,.06,2.35,RDM,.08);Q(1.21,1.56,.06,2.35,RDM,.08)}
  for(const k of[-.45,.45])B.box(cx+k-.025,3.25,Math.min(z,z+d*1.2),cx+k+.025,3.3,Math.max(z,z+d*1.2),GR);B.box(cx-.025,3.9,Math.min(z,z+d*.08),cx+.025,4.7,Math.max(z,z+d*.08),GR)}
 quad(bin(0,'gart'),at(0,'N',X?(cx-2.5)/.074+510:0,236.9),0,.03,1.56,3.0,3.78,UV([0,.801,.0996,1]));
 quad(bin(0,'gart'),at(0,'E',320.35,428),0,.02,17.5,3.05,5.2,UV([0,0,1,.78]))}
/* ================= 201 УРЛАГ ЗААЛ ================= */
{const f=1,B=bin(1,'furn'),y=H,b=(x0,y0,x1,y1,h0,h1,c,m='furn')=>bin(1,m).box(X(x0),y+h0,Z(y0),X(x1),y+h1,Z(y1),c),TOP=6.55;
 // Тайз
 b(661,268,736,313,0,.76,C('#6f7f8a'));b(661,267.6,736,313,.76,.8,C('#b9935a'));surf.push({x0:X(661),z0:Z(268),x1:X(736),z1:Z(313),ax:'x',h0:y+.8,h1:y+.8});
 for(const [i,h] of[[0,.53],[1,.27]]){b(736+i*5,284,741+i*5,302,0,h,C('#d1a73a'));surf.push({x0:X(736+i*5),z0:Z(284),x1:X(741+i*5),z1:Z(302),ax:'x',h0:y+h,h1:y+h})}
 const zf=Z(267),dr=(a,c,y0,y1,col,o)=>drape(1,'x',o?.z??zf,X(a),X(c),typeof y0=='function'?t=>y+y0(t):y+y0,y+y1,col,o);
 dr(661,804,t=>3.55+.25*Math.sin(t*3.14),TOP,MAR,{amp:.06,fr:30});dr(661,804,t=>3.33+.25*Math.sin(t*3.14),3.62,FRN,{amp:.03,fr:60,z:zf-.05});
 dr(661,668,.8,3.7,MAR,{z:zf+.12});dr(726,737,.0,3.7,MAR,{z:zf+.12});
 dr(738,803.5,2.0,3.6,LB,{z:zf+.03});dr(738,803.5,.12,2.15,LB,{z:zf+.1});
 dr(661,676,.8,4.6,GOLD,{z:Z(306)});dr(716,736,.8,4.6,GOLD,{z:Z(306)});dr(661,736,t=>3.7+.35*Math.sin(t*3.14),4.8,GOLD,{z:Z(284),amp:.04});dr(661,736,t=>3.45+.4*Math.sin(t*3.14),4.1,LB,{z:Z(285.5),amp:.04});dr(668,673,.8,4.6,LB,{z:Z(300)});dr(719,724,.8,4.6,LB,{z:Z(300)});
 b(661,309,736,313,.8,5.2,C('#2a2224'));{const K1=C('#0c0e10'),K2=C('#2a2e33');b(667.1,296.8,729.9,300.4,.98,3.66,K1);for(const [x0,x1] of[[667.1,667.5],[729.5,729.9]])b(x0,296.2,x1,296.9,.98,3.66,K1);b(667.1,296.2,729.9,296.9,.98,1.03,K1);b(667.1,296.2,729.9,296.9,3.61,3.66,K1);b(667.1,295.2,729.9,300.8,.8,.98,K2);
 for(const x of[676,698.5,721]){b(x-.7,300.4,x+.7,301.8,.8,3.6,K2);b(x-.7,300.4,x+.7,308,.8,.86,K2)}solid(X(667),Z(295),X(730),Z(303),y+.8,y+3.6)}
 for(const x of[665.5,731]){for(const h of[.8,1.42])b(x-3.6,270,x+3.6,277.5,h,h+.6,C('#17191b'));for(const h of[1.1,1.72])for(const o of[-.0])bin(1,'furn').cyl(X(x),y+h-.17,y+h-.17+.001,Z(269.9),.17,.17,12,C('#2b2e31'))}
 b(670,279,728,279.5,4.05,4.09,C('#d8dcde'));for(let i=0;i<8;i++){const x=674+i*7;b(x-1,277.6,x+1,280.6,3.78,4.02,C('#17181a'));b(x-.8,277.3,x+.8,277.6,3.82,3.98,C('#fff2c8'),'glow')}
 // Хана: цонхыг далдалсан хавтан, LED, модон хаяавч нь шэйдэрт
 const w=(x0,y0,x1,y1,h0,h1)=>bin(1,'wall').box(X(x0),y+h0,Z(y0),X(x1),y+h1,Z(y1));w(659.9,154,661,279,0,TOP);w(659.9,279,661,313,2.75,TOP);w(661,153.1,805,154.3,2.75,TOP);
 for(const h of[2.76,3.32]){b(661,155,661.4,266,h-.015,h+.015,WHITE,'lamp');b(661,154.3,805,154.7,h-.015,h+.015,WHITE,'lamp');b(804.7,155,805.1,246,h-.015,h+.015,WHITE,'lamp')}
 b(661,234,805,239,TOP-.5,TOP,C('#d8c08a'));b(661,234,665,239,0,TOP-.5,C('#dcc074'));solid(X(661),Z(234),X(665),Z(239),y,y+3);
 // Тааз
 {const c=[[659,153],[806,153],[806,265],[760,311],[754,314],[659,314]].map(p=>[X(p[0]),y+TOP,Z(p[1])]),q=[0,0,0,0,0,0,0,0],G=bin('c2','grid'),u=(...p)=>p.flatMap(v=>[v[0]/.6,v[2]/.6]);G.quad(c[0],c[1],c[2],c[3],[1,1,1],u(c[0],c[1],c[2],c[3]));G.quad(c[0],c[3],c[4],c[5],[1,1,1],u(c[0],c[3],c[4],c[5]));for(let i=0;i<4;i++)for(const py of[178,212,252])for(let k=-1;k<2;k++){const x=X(678+i*34),z=Z(py);bin('c2','lamp').box(x-.27,y+TOP-.03,z+k*.19-.05,x+.27,y+TOP-.01,z+k*.19+.05)}}
 // Ханын зургууд
 const W=py=>at(1,'W',661.05,py);pic(1,W(291),'mur1',0,2.2,3.75,6.25);brd(1,W(257),'cls',0,1.25,1.35,2.1,C('#e3c46a'));brd(1,W(222),'goal',0,1.6,1.15,2.6,C('#8a5a33'));txt(1,W(192),'ach',0,2.6,1.15,2.55,.02);pic(1,at(1,'N',722,154.35),'mur2',0,3.1,3.75,6.2);
 blind(1,at(1,'W',656+4.6,293.5),0,1.8,1.1);for(const c of[750,787])blind(1,at(1,'N',c,149+4.6),0,1.8,1.2);
 {const N=at(1,'N',676,154.4);for(let i=0;i<3;i++)locker(1,N,-.92+i*.93);const K=at(1,'E',805,205);mirror(1,K,0,5.2,.35,2.2)}
 // Үзэгчдийн сандал: тайз руу харсан 6 эгнээ, голдоо болон хажуудаа гарцтай
 {const RED=C('#9c2436'),RD2=C('#7c1a2a'),SH=C('#2b2f34'),ARM=C('#7a4b2a'),PL=C('#e8c766'),PW=.55;
 for(let j=0;j<6;j++)for(const [px,n] of[[701.5,7],[766.5,6]]){const py=171+j*13.6,L=loc(1,X(px),Z(py),2),w=n*PW;
  for(let i=0;i<n;i++){const x=(i-(n-1)/2)*PW;L.b(x,-.03,.46,.44,.37,.47,RED);L.b(x,-.245,.46,.03,.39,.45,RD2);L.b(x,0,.44,.38,.33,.37,SH);
   L.b(x,.2,.46,.1,.44,.74,RED);L.b(x,.235,.46,.1,.74,1.0,RED);L.b(x,.292,.42,.016,.5,.95,SH);L.b(x,.303,.09,.01,.82,.88,PL)}
  for(let i=0;i<=n;i++){const x=(i-n/2)*PW;L.b(x,.12,.05,.3,0,.6,SH);L.b(x,.02,.06,.44,.6,.64,ARM)}
  L.c(0,.12,w+.06,.36)}}
 {const L=loc(1,X(775),Z(258),0);L.b(0,0,1.8,.04,.95,2.05,C('#f4f6f6'));L.b(0,0,1.86,.03,.9,.95,C('#c3c9cc'));for(const s of[-1,1]){L.b(s*.4,0,.05,.05,.1,.95,DARK);L.b(s*.4,0,.06,.6,.04,.1,DARK)}L.c(0,0,1.8,.3)}
 {const L=loc(1,X(700),Z(228),0);L.b(0,.3,.05,.05,TOP-1.1,TOP,DARK);L.b(0,.3,.42,.34,TOP-1.25,TOP-1.08,C('#eef0f0'));L.b(0,.48,.1,.02,TOP-1.2,TOP-1.12,DARK)}}

/* ================= ҮҮДНИЙ САРАВЧ (гадна) ================= */
{const B=bin('out','paint'),BRN=C('#3a2a26'),x0=X(713),x1=X(840),z0=Z(698)+TH/2,z1=z0+3.9,mx=(x0+x1)/2,h=t=>2.75+1.0*Math.sin(Math.PI*(.04+.92*t)),K=bin('out','turf');
 K.quad([x0,.016,z1+1.6],[x1,.016,z1+1.6],[x1,.016,z0-.3],[x0,.016,z0-.3],[1,1,1],[x0,0,x1,0,x1,z1+1.6-z0,x0,z1+1.6-z0]);K.quad([-15.5,.014,z0+6.2],[-.4,.014,z0+6.2],[-.4,.014,z0+.15],[-15.5,.014,z0+.15],[1,1,1],[-15.5,0,-.4,0,-.4,6,-15.5,6]);
 // Урд тавцан: боржин өнгөлгөө, хиймэл зүлэг, модон тавиурууд, төмөр хүрээ, шат (зургаас)
 {const E=bin('env','paint'),TA=.4,TB=x0-1.95,ZA=z0+.08,ZB=z0+5,TT=.62,WD=['#9c8768','#8a765a','#a89274','#7b684e'].map(C),SL=['#b8a599','#b19d91','#bfaca0'].map(C),WE=C('#e3e6e8'),TR=C('#b4562f'),OG=C('#e2552f');
  E.box(TA+.02,0,ZA,TB-.02,TT-.02,ZB-.02,C('#8c8f90'));const n=11,w=(TB-TA)/n;for(let i=0;i<n;i++)E.box(TA+i*w+.004,.0,ZB-.03,TA+(i+1)*w-.004,TT-.05,ZB+.015,SL[i%3]);for(let i=0;i<4;i++){const d=(ZB-ZA)/4;E.box(TB-.03,0,ZA+i*d+.004,TB+.015,TT-.05,ZA+(i+1)*d-.004,SL[(i+1)%3]);E.box(TA-.015,0,ZA+i*d+.004,TA+.03,TT-.05,ZA+(i+1)*d-.004,SL[i%3])}
  E.box(TA-.03,TT-.05,ZB-.05,TB+.03,TT+.012,ZB+.035,WE);E.box(TB-.05,TT-.05,ZA,TB+.03,TT+.012,ZB,WE);E.box(TA-.03,TT-.05,ZA,TA+.05,TT+.012,ZB,WE);
  K.quad([TA+.05,TT+.004,ZB-.05],[TB-.05,TT+.004,ZB-.05],[TB-.05,TT+.004,ZA],[TA+.05,TT+.004,ZA],[1,1,1],[TA,0,TB,0,TB,5,TA,5]);surf.push({x0:TA-.03,z0:ZA-.1,x1:TB+.03,z1:ZB+.03,ax:'x',h0:TT,h1:TT});
  // Гишгүүр, улбар шар бариул
  for(let i=0;i<3;i++)E.box(TB+.03,0,z0+.35,TB+.78-i*.25,TT*(i+1)/4+.0,z0+1.75,C(i%2?'#7d8284':'#8c9193'));surf.push({x0:TB+.03,z0:z0+.35,x1:TB+.8,z1:z0+1.75,ax:'x',h0:TT,h1:0});
  for(const z of[z0+1.8]){const a=[TB-.15,TT+.85,z],b=[TB+.85,.88,z];E.bar(a,b,.05,.05,OG);E.bar([a[0],TT+.4,z],[b[0],.42,z],.04,.04,OG);for(const t of[0,.5,1]){const x=a[0]+(b[0]-a[0])*t;E.box(x-.025,t==0?TT:0,z-.025,x+.025,a[1]+(b[1]-a[1])*t,z+.025,OG)}seg(a[0],z,b[0],z,.04,-1,3)}
  // Модон тавиур: дээр нь банз, доор нь хүрээ
  const pal=(cx,cz,w,d,y,h,k)=>{const c=WD[k%4],c2=WD[(k+1)%4],m=Math.max(3,Math.round(d/.16));for(let i=0;i<m;i++){const z=cz-d/2+d*i/m;E.box(cx-w/2,y+h-.03,z+.006,cx+w/2,y+h,z+d/m-.006,WD[(i+k)%4])}for(const s of[-1,1]){E.box(cx-w/2,y+h-.09,cz+s*(d/2-.03)-.03,cx+w/2,y+h-.03,cz+s*(d/2-.03)+.03,c);E.box(cx-w/2,y,cz+s*(d/2-.03)-.03,cx+w/2,y+.05,cz+s*(d/2-.03)+.03,c2);for(const t of[-1,1])E.box(cx+t*(w/2-.03)-.03,y+.05,cz-d/2,cx+t*(w/2-.03)+.03,y+.1,cz+d/2,c2);for(let i=0;i<3;i++){const x=cx-w/2+.04+(w-.08)*i/2;E.box(x-.035,y+.05,cz+s*(d/2-.03)-.03,x+.035,y+h-.09,cz+s*(d/2-.03)+.03,c2)}}solid(cx-w/2,cz-d/2,cx+w/2,cz+d/2,0,y+h)};
  pal(4.5,ZB-.75,1.5,1.05,TT,.3,0);pal(6.4,ZB-.8,1.6,1.1,TT,.36,1);pal(8.15,ZB-.7,1.35,.95,TT,.32,2);pal(9.95,ZB-.72,1.9,1.15,TT,.42,3);pal(12,ZB-.72,1.9,1.15,TT,.42,1);pal(6.9,ZB-.95,2.1,1.0,TT+.36,.34,3);pal(9.8,ZB-.9,1.35,.85,TT+.42,.4,0);pal(12,ZB-.95,1.4,.9,TT+.42,.42,2);
  {const c=WD[0],y=TT+.02;for(const s of[-1,1])E.bar([2.9,y+.02,ZB-.75+s*.45],[4.2,y+.62,ZB-.75+s*.45],.06,.07,c);for(let i=0;i<7;i++){const t=i/7;E.obox([2.9+1.3*(t+.07),y+.07+.6*(t+.07),ZB-.75],[.085,.039,0],[-.006,.013,0],[0,0,.5],WD[i%4])}solid(2.9,ZB-1.25,3.8,ZB-.25,0,1.2);E.box(5.0,TT+.3,ZB-1.0,5.6,TT+.72,ZB-.45,WD[3]);E.box(5.06,TT+.36,ZB-.449,5.54,TT+.66,ZB-.44,C('#4a3626'))}
  // Төмөр дам нуруун хүрээ
  const zt=z0+.75,XA=5.1,XB=11.9,YT=3.45,W1=.34,tr=(a,b,nx,ny,k)=>{const A2=[a[0]+nx,a[1]+ny,a[2]],B2=[b[0]+nx,b[1]+ny,b[2]],L=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t);for(const dz of[0,.26]){const o=p=>[p[0],p[1],p[2]+dz];E.bar(o(a),o(b),.045,.045,TR);E.bar(o(A2),o(B2),.045,.045,TR);if(dz&&lite)continue;for(let i=0;i<k;i++){const p=L(a,b,i/k),q=L(A2,B2,(i+.5)/k),r=L(a,b,(i+1)/k);E.bar(o(p),o(q),.022,.022,TR);E.bar(o(q),o(r),.022,.022,TR)}}for(let i=0;i<=k;i+=2){const p=L(a,b,i/k),q=L(A2,B2,i/k);E.bar(p,[p[0],p[1],p[2]+.26],.022,.022,TR);E.bar(q,[q[0],q[1],q[2]+.26],.022,.022,TR)}};
  tr([XA,YT,zt],[XB,YT,zt],0,-W1,14);tr([XA,TT,zt],[XA,YT,zt],W1,0,6);tr([XB,TT,zt],[XB,YT,zt],-W1,0,6);for(const x of[XA,XB-W1])solid(x-.03,zt-.03,x+W1+.03,zt+.3,0,3.4)}
 const n=14,a=x0-.35,b=x1+.35,zz=[z0+.02,z0+1.3,z0+2.6,z1+.25];for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,p=[a+(b-a)*t,h(t)],q=[a+(b-a)*u,h(u)];bin('out','poly').quad([p[0],p[1]+.05,zz[3]],[q[0],q[1]+.05,zz[3]],[q[0],q[1]+.05,zz[0]],[p[0],p[1]+.05,zz[0]],[1,1,1],[t*3,0,u*3,0,u*3,1.3,t*3,1.3]);for(const z of zz)B.bar([p[0],p[1],z],[q[0],q[1],z],.08,.08,BRN);if(i%2==0)B.bar([p[0],p[1],zz[0]],[p[0],p[1],zz[3]],.07,.07,BRN)}B.bar([b,h(1),zz[0]],[b,h(1),zz[3]],.08,.08,BRN);
 const orn=(p,q,y0,y1,big)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),k=Math.max(2,Math.round(L/(big?.17:.24)));for(let i=1;i<k;i++){const x=p[0]+(q[0]-p[0])*i/k,z=p[1]+(q[1]-p[1])*i/k;B.box(x-.009,y0,z-.009,x+.009,y1,z+.009,BRN);if(!big)ball(bin('out','paint'),x,(y0+y1)/2,z,.035,BRN,5,3);else if(i%3==1){const dx=(q[0]-p[0])/L,dz=(q[1]-p[1])/L;for(const [cy,s] of[[.62,1],[.36,-1]])for(let m=0;m<9;m++){const a0=m/9*5.2,a1=(m+1)/9*5.2,r=t=>.1-.012*t,P=t=>[x+dx*Math.cos(t)*r(t)*s,cy+Math.sin(t)*r(t),z+dz*Math.cos(t)*r(t)*s];B.bar(P(a0),P(a1),.014,.014,BRN)}}}};
 for(const s of[-1,1]){const X0=s<0?x0:x1,X2=X0-s*1.15,post=(x,z)=>{B.box(x-.06,0,z-.06,x+.06,2.72,z+.06,BRN);solid(x-.06,z-.06,x+.06,z+.06,-1,3)};post(X0,z1);post(X2,z1);
  B.bar([X0,2.72,z0],[X0,2.72,z1],.09,.09,BRN);B.bar([X0,2.36,z0],[X0,2.36,z1],.05,.05,BRN);orn([X0,z0],[X0,z1],2.36,2.72);B.bar([X0,2.36,z1],[X2,2.36,z1],.05,.05,BRN);orn([X0,z1],[X2,z1],2.36,2.72);
  B.bar([X0,.95,z0],[X0,.95,z1],.07,.06,BRN);B.bar([X0,.12,z0],[X0,.12,z1],.04,.04,BRN);orn([X0,z0],[X0,z1],.12,.95,1);B.bar([X0,.95,z1],[X2,.95,z1],.07,.06,BRN);B.bar([X0,.12,z1],[X2,.12,z1],.04,.04,BRN);orn([X0,z1],[X2,z1],.12,.95,1);seg(X0,z0,X0,z1,.05,-1,3);seg(X0,z1,X2,z1,.05,-1,3);
  B.bar([X2,.95,z1],[X2,.75,z1+1.4],.06,.05,BRN);B.box(X2-.04,0,z1+1.36,X2+.04,.78,z1+1.44,BRN);for(let i=1;i<9;i++){const z=z1+i*.155;B.box(X2-.009,0,z-.009,X2+.009,.95-.2*i*.155/1.4,z+.009,BRN)}seg(X2,z1,X2,z1+1.4,.05,-1,3);
  for(let i=0;i<6;i++){const t0=i/6*1.57,t1=(i+1)/6*1.57,P=t=>[X2-s*(.75-Math.cos(t)*.75),1.95+Math.sin(t)*.75,z1];B.bar(P(t0),P(t1),.05,.05,BRN)}
  // Шар сандал
  const L=loc(0,X0-s*.42,z0+2,s<0?3:1),Y=C('#d8a522');for(let i=0;i<4;i++)L.b(0,-.12+i*.11,1.9,.09,.43,.46,Y);for(let i=0;i<3;i++)L.b(0,-.26-i*.02,1.9,.03,.55+i*.13,.65+i*.13,Y);for(const u of[-.85,.85]){L.b(u,-.18,.05,.05,0,.92,DARK);L.b(u,.22,.05,.05,0,.45,DARK);L.b(u,0,.05,.45,.62,.66,DARK)}solid(X0-s*.1,z0+1,X0-s*.7,z0+3,-1,1)}
 B.bar([x0,2.72,z1],[x1,2.72,z1],.09,.09,BRN);{const x=x0+.55,z=z1-.45;B.box(x-.22,0,z-.22,x+.22,.85,z+.22,C('#6d7276'));B.box(x-.25,.85,z-.25,x+.25,.92,z+.25,C('#d8dcde'));solid(x-.22,z-.22,x+.22,z+.22,-1,1)}
 bin('out','lamp').box(mx-.6,h(.5)-.12,z0+1.9,mx+.6,h(.5)-.07,z0+2)}
/* Давхар хоорондын хананы завсрыг битүүлнэ */
{const g=(f,x0,y0,x1,y1)=>bin(f,'wall').box(X(x0),(f+1)*H-.22,Z(y0),X(x1),(f+1)*H+.02,Z(y1)),h=1.35;for(const f of[0,1]){g(f,806.5-h,149,806.5+h,f?266:213);g(f,853-h,149,853+h,213);g(f,135,578.7-h,f?197:326,578.7+h);g(f,135,625-h,197,625+h);g(f,693.3-h,508,693.3+h,560)}g(1,659,317.5-h,807,317.5+h);bin(1,'wall').bar([X(806.5),2*H-.1,Z(265)],[X(760),2*H-.1,Z(311.5)],.2,.24,[1,1,1])}
return{surround,OR,TE,TE3,plant}};
