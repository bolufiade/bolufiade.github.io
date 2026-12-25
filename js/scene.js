/* Draws the house and the world around it, in any season and at any time of day.
   Everything is drawn in "world" units; the camera decides how close we are.   */
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rgba=(c,a)=>`rgba(${hex(c).join(',')},${a})`;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SKY={
 day:{winter:['#9CBCE5','#C3D7EF','#E3ECF7'],spring:['#A4C5EE','#D3E2F6','#F6F1F2'],summer:['#8FB8EC','#C2DAF6','#F1F5FA'],fall:['#AFC8E8','#DDE5EF','#F7EBD6']},
 evening:{winter:['#0E1A2C','#2C4F85','#D9B98C'],spring:['#111E36','#3F5F9A','#EBC0A6'],summer:['#0E1D36','#2C5490','#EDC27C'],fall:['#101A2E','#3A5080','#E0A050']},
 night:{winter:['#060B13','#0C1728','#1D3455'],spring:['#060B13','#0D192C','#203558'],summer:['#060B13','#0C1A2E','#1E3B60'],fall:['#070B13','#0F1929','#2A3450']}};
const DIM='#3B5682'; // keeps daytime soft instead of bright
const AMB={day:[DIM,.14],evening:['#152742',.46],night:['#0A1424',.7]};
const LEAF={spring:['#D9A9B8','#EBC5CF','#F7E3E6'],summer:['#2F6B5A','#44836B','#6CA284'],fall:['#A5692F','#CD8F45','#E8BE72'],winter:[]};
const GROUND={spring:'#7FA383',summer:'#4F8468',fall:'#A08A56',winter:'#DDE6F2'};
/* The tree is a trunk plus separate branches, so each branch can swing on its own. */
let treeCache;
function tree(){if(treeCache)return treeCache;const r=rng(11),trunk=[],limbs=[];
 (function grow(x,y,a,l,w,d,limb){if(d==3)limbs.push(limb={x,y,br:[],tips:[]});
  const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l,b=(r()-.5)*l*.28;
  (limb?limb.br:trunk).push([x,y,(x+x2)/2-Math.sin(a)*b,(y+y2)/2+Math.cos(a)*b,x2,y2,w,d]);
  if(d>=4)limb.tips.push([x2,y2]);if(d==8)return;
  const n=d<1?3:(r()<.35?3:2),sp=d<1?1.25:.95;
  for(let i=0;i<n;i++){let na=a+(i/(n-1)-.5)*sp+(r()-.5)*.35;na+=(-Math.PI/2-na)*.06;grow(x2,y2,na,l*(.72+r()*.16),w*.64,d+1,limb)}
 })(1503,812,-Math.PI/2-.04,101,28,0,null);
 for(const m of limbs){const all=m.br.flatMap(b=>[[b[0],b[1]],[b[4],b[5]]]),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);m.box=[Math.min(...xs)-42,Math.min(...ys)-42,Math.max(...xs)+42,Math.max(...ys)+42];m.cx=(m.box[0]+m.box[2])/2;m.cy=(m.box[1]+m.box[3])/2;m.reach=Math.hypot(m.cx-m.x,m.cy-m.y)}
 return treeCache={trunk,limbs}}
const lerpN=(a,b,t)=>a+(b-a)*t;
const topOfBank=i=>768-22*Math.sin((i+150)/480)-((i>1000)?16*Math.sin(Math.min(1,(i-1000)/400)*1.57):0);
const tools=(time,season)=>{const[ac,aa]=AMB[time];return{A:(k,e=0)=>mix(k,ac,Math.max(0,Math.min(1,aa+e))),sk:time=='day'?SKY.day[season].map(k=>mix(k,DIM,.17)):SKY[time][season],night:time=='night',day:time=='day',eve:time=='evening',gr:season=='winter'&&time!='day'?'#A9C1E6':GROUND[season]}};
const glower=c=>(x,y,r,k,a)=>{if(r<=0)return;const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,rgba(k,a));q.addColorStop(1,rgba(k,0));c.fillStyle=q;c.fillRect(x-r,y-r,2*r,2*r)};

/* The slow parts (tree, grass, stars) are painted once and reused while you scroll. */
function sprite(x0,y0,x1,y1,k,paint){const cv=document.createElement('canvas');cv.width=(x1-x0)*k;cv.height=(y1-y0)*k;paint(cv.getContext('2d'),x=>(x-x0)*k,y=>(y-y0)*k,k);return{cv,x0,y0,w:x1-x0,h:y1-y0}}
function paintTree(season,time,k){const{A,day,eve}=tools(time,season),{trunk,limbs}=tree(),bark=day?'#5A4A42':eve?'#2A2530':'#0D1626',frost=day?'#DCE5F1':eve?'#B9C6DE':'#8399BD',lf=LEAF[season];
 const wood=(c,X,Y,s,br)=>{c.lineCap='round';for(const[a,b,m,n,e,f,w]of br){c.strokeStyle=bark;c.lineWidth=Math.max(w,1.1)*s;c.beginPath();c.moveTo(X(a),Y(b));c.quadraticCurveTo(X(m),Y(n),X(e),Y(f));c.stroke();
  if(season=='winter'&&Math.abs(e-a)>Math.abs(f-b)*.55){c.strokeStyle=rgba(frost,.85);c.lineWidth=Math.max(w*.38,1.1)*s;c.beginPath();c.moveTo(X(a),Y(b-w*.4));c.quadraticCurveTo(X(m),Y(n-w*.4),X(e),Y(f-w*.4));c.stroke()}}};
 return{trunk:sprite(1290,480,1720,850,k,(c,X,Y,s)=>{c.fillStyle=rgba('#060B13',.2);c.beginPath();c.ellipse(X(1506),Y(815),170*s,11*s,0,0,7);c.fill();wood(c,X,Y,s,trunk)}),
  limbs:limbs.map((m,i)=>({...m,art:sprite(...m.box,k,(c,X,Y,s)=>{const R=rng(100+i);
   const blobs=(k,off,n,sz,al)=>{c.fillStyle=rgba(k,al);for(const[tx,ty]of m.tips)for(let i=0;i<n;i++){const a=R()*6.3,d=R()*26;c.beginPath();c.ellipse(X(tx+Math.cos(a)*d+off),Y(ty+Math.sin(a)*d*.8+off),(sz*(.6+R()*.7))*s,(sz*(.4+R()*.5))*s,a,0,7);c.fill()}};
   if(lf.length)blobs(A(lf[0]),5,season=='summer'?4:2,9,.85);wood(c,X,Y,s,m.br);if(lf.length){blobs(A(lf[1]),0,season=='summer'?4:3,7,.85);blobs(A(lf[2],-.1),-6,2,5,.8)}})}))}}
function paintGrass(season,time,k){if(season=='winter')return null;const{A,gr}=tools(time,season);let R;const top=topOfBank;return sprite(-300,720,1900,910,k,(c,X,Y,s)=>{
 R=rng(31);if(season!='winter')for(let i=0;i<420;i++){const gx=R()*2200-300,gy=top(gx)+2+R()**1.6*140;c.strokeStyle=rgba(A(mix(gr,R()<.5?'#FFFFFF':'#0E1A2C',.25)),.5);c.lineWidth=1.3*s;c.beginPath();c.moveTo(X(gx),Y(gy));c.lineTo(X(gx+R()*5-2),Y(gy-5-R()*8));c.stroke();if(season=='spring'&&R()<.3){c.fillStyle=A(R()<.6?'#F7E3E6':'#E8C98A',-.15);c.beginPath();c.arc(X(gx),Y(gy-9),2.3*s,0,7);c.fill()}}
 })}
function paintStars(W,H,time,u,quietZones){if(time=='day')return null;const night=time=='night',day=false,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),hz=H*.95;let R=rng(5);const quiet=(x,y)=>quietZones.some(q=>x>q[0]*W&&x<q[2]*W&&y>q[1]*H&&y<q[3]*H);
 if(!day){ if(night){c.save();c.translate(W*.42,H*.2);c.rotate(-.42);for(let i=0;i<5;i++){c.save();c.translate((i-2)*W*.2,(R()-.5)*30*u);c.scale(3,.55);const q=c.createRadialGradient(0,0,0,0,0,170*u);q.addColorStop(0,'rgba(111,160,222,.10)');q.addColorStop(1,'rgba(111,160,222,0)');c.fillStyle=q;c.beginPath();c.arc(0,0,170*u,0,7);c.fill();c.restore()}
   for(let i=0;i<500;i++){const a=(R()-.5)*W*1.3,b=(R()+R()+R()-1.5)*150*u;c.fillStyle=`rgba(200,216,240,${R()*.4})`;c.fillRect(a,b,1.3*u,1.3*u)}c.restore()}
  const n=night?330:60;for(let i=0;i<n;i++){const y=R()*hz*(night?.92:.42),z=R(),xx=R()*W,q=quiet(xx,y);if(q&&z>.8)continue;const rr=(z>.96?2.3:z>.8?1.4:.85)*u*(q?.55:1);c.fillStyle=z>.93?`rgba(232,201,138,${.9})`:`rgba(237,241,248,${(night?.35:.2)+R()*.5})`;c.beginPath();c.arc(xx,y,rr,0,7);c.fill()}}
 return cv}

function drawScene(c,W,H,o){const{season,time,cam,siding=0,art={}}=o,{s,ox,oy}=cam,X=x=>x*s+ox,Y=y=>y*s+oy,{A,sk,night,day,eve,gr}=tools(time,season),glow=glower(c),stamp=p=>p&&c.drawImage(p.cv,X(p.x0),Y(p.y0),p.w*s,p.h*s);
 let R,hz=Y(655),g;
 if(siding<1){
 g=c.createLinearGradient(0,Math.min(0,hz-H),0,hz);g.addColorStop(0,sk[0]);g.addColorStop(eve?.62:.55,sk[1]);g.addColorStop(1,sk[2]);c.fillStyle=g;c.fillRect(0,0,W,H);
 if(art.stars)c.drawImage(art.stars,0,0,W,H);
 const sunk=Math.max(0,s/cam.unit-1.06)*190; // in the evening, the sun sets as you come closer
 // sun or moon
 if(night){const x=X(1240),y=Y(150+(cam.drop||0)),r=34*s**.5*(cam.disc||1);glow(x,y,r*6,'#E8C98A',.14);c.save();c.beginPath();c.rect(x-2*r,y-2*r,4*r,4*r);c.arc(x-r*.48,y-r*.2,r*.95,0,Math.PI*2);c.clip('evenodd');c.fillStyle='#F1DDB0';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
 if(eve){const x=X(690),y=Y(622+sunk),r=58*s;glow(x,y,r*9,'#F2CE8C',.6);c.fillStyle='#F8E2B4';c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 if(day){const x=X(1235),y=Y(165+(cam.drop||0)),r=44*s**.5*(cam.disc||1);glow(x,y,r*6,'#FFF0CC',.5);c.fillStyle='#FBE9BE';c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 // clouds: long flat bands, Gulf Coast style
 const cl=(x,y,w,a)=>{const k=day?'#FFFFFF':eve?'#E9C6A4':'#6FA0DE';for(let i=0;i<5;i++){const ww=w*(1-.17*i),hh=11*s;c.fillStyle=rgba(k,a);c.beginPath();c.roundRect(X(x+(i*37%60)-ww/2+i*12),Y(y-i*10),ww*s,hh*1.25,hh);c.fill()}};
 const ca=(day?.34:eve?.16:.035)*(cam.narrow?Math.max(0,1-(s/cam.unit-1)*3):1);cl(1010,265,330,ca);cl(1500,330,300,ca*.8);
 // evenings: a little dusk behind the words so they stay readable
 if(eve&&!cam.narrow){const q=c.createLinearGradient(0,0,W*.6,0);q.addColorStop(0,'rgba(14,26,44,.74)');q.addColorStop(.55,'rgba(14,26,44,.6)');q.addColorStop(1,'rgba(14,26,44,0)');c.fillStyle=q;c.fillRect(0,0,W,Y(660));glow(X(690),Y(622+sunk),230*s,'#F2CE8C',.42);c.fillStyle='#F8E2B4';c.beginPath();c.arc(X(690),Y(622+sunk),58*s,0,7);c.fill()}
 // far tree line
 const haze=day?mix('#7D9CC8',sk[2],.35):eve?mix('#24406E','#C99A72',.22):'#13233C';
 for(const[k,base,amp,sd]of[[.55,628,16,2],[0,642,13,8]]){R=rng(sd);c.fillStyle=mix(haze,sk[2],k);c.beginPath();c.moveTo(X(-700),Y(660));for(let i=-700;i<2400;){const w=26+R()*46,h=base-R()*amp-8*Math.sin(i/170);c.quadraticCurveTo(X(i+w/2),Y(h-20),X(i+w),Y(base+6));i+=w}c.lineTo(X(2400),Y(660));c.fill()}
 // bayou
 const wt=c.createLinearGradient(0,Y(655),0,Y(780));wt.addColorStop(0,mix(sk[2],day?'#6FA0DE':'#0E1A2C',day?.22:.35));wt.addColorStop(1,day?'#6F9AD2':eve?'#1F3A66':'#0B1626');c.fillStyle=wt;c.fillRect(0,Y(655),W,130*s);
 R=rng(9);for(let i=0;i<120;i++){const y=662+R()*100,xx=R()*1900-100,near=eve?Math.max(0,1-Math.abs(xx-690)/170):night?Math.max(0,1-Math.abs(xx-1240)/110):0;c.fillStyle=near>0?rgba('#F1D79F',.6*near):rgba(day?'#FFFFFF':'#6FA0DE',day?.28:.1);c.fillRect(X(xx),Y(y),(18+R()*60)*s,1.7*s)}
 // far bank
c.fillStyle=mix(A(gr,.05),haze,.45);c.beginPath();c.moveTo(0,Y(656));for(let i=0;i<=1900;i+=30)c.lineTo(X(i-150),Y(650-3*Math.sin(i/90)));c.lineTo(W,Y(662));c.lineTo(0,Y(662));c.fill();
 // near bank
 const top=topOfBank;
 for(const[dy,e]of[[-26,.18],[0,0]]){const q=c.createLinearGradient(0,Y(740),0,Y(900));q.addColorStop(0,A(mix(gr,day?'#FFFFFF':'#6FA0DE',e*.5),e*.4));q.addColorStop(1,A(mix(gr,'#2C5490',season=='winter'?.3:.38),.08));c.fillStyle=q;c.beginPath();c.moveTo(0,H+9);for(let i=-600;i<2300;i+=20)c.lineTo(X(i),Y(top(i*(dy?1.18:1))+dy));c.lineTo(W,H+9);c.fill()}
 stamp(art.grass);
 }
 // the house: brick and limestone with steep roofs, like the homes around Cypress, TX.
 // his window is the arched one at the very top
 {const pick=(d,e,n)=>day?mix(d,DIM,.15):eve?e:n,brick=pick('#C39A7D','#6A6480','#36425F'),brick2=pick('#AD8166','#575370','#2C3752'),stone=pick('#ECE1CC','#5F6A8C','#4C5D80'),stone2=pick('#DCCDB1','#535E80','#435374'),joint=pick('#C9B998','#46506F','#374667'),
 trim=pick('#FFFFFF','#A7B2CB','#7F93B7'),roof=pick('#3A4861','#1F2A44','#121E33'),roof2=pick('#4A5A76','#2A3654','#1B2942'),wood=pick('#7A5233','#5E4537','#5A4331'),wood2=pick('#8F6442','#6E5241','#6B5039'),brass=pick('#CDA35C','#C39A58','#A98548'),snow=pick('#FFFFFF','#B9C6DE','#93A9CD'),win=season=='winter',L=day?0:1;
 const P=(k,...p)=>{c.fillStyle=k;c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](X(q[0]),Y(q[1])));c.closePath();c.fill()},B=(k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(X(x),Y(y),w*s,h*s)};
 const pane=(y,h,lit)=>{if(!lit)return pick('#7F9FCB','#2A3856','#0E1A2C');const q=c.createLinearGradient(0,Y(y),0,Y(y+h));q.addColorStop(0,lit>1?'#FFF0C8':'#E9C681');q.addColorStop(1,lit>1?'#F8D48A':'#C7984F');return q};
 const arch=(k,x,y,w,h)=>{const r=w/2;c.fillStyle=k;c.beginPath();c.moveTo(X(x),Y(y+h));c.lineTo(X(x),Y(y+r));c.arc(X(x+r),Y(y+r),r*s,Math.PI,0);c.lineTo(X(x+w),Y(y+h));c.closePath();c.fill()};
 const W1=(x,y,w,h,lit,n=1)=>{B(trim,x-2.4,y-2.4,w+4.8,h+4.8);B(pane(y,h,lit),x,y,w,h);for(let q=1;q<=n;q++)B(trim,x+w*q/(n+1)-.7,y,1.4,h);B(trim,x,y+h*.42,w,1.3);B(stone2,x-4.5,y+h+2.4,w+9,3.4);if(win)B(snow,x-4.5,y+h+1.4,w+9,2)};
 const WA=(x,y,w,h,lit)=>{arch(trim,x-2.6,y-2.6,w+5.2,h+5.2);arch(pane(y,h,lit),x,y,w,h);B(trim,x+w/2-.7,y,1.4,h);B(trim,x,y+w/2+1,w,1.3);B(stone2,x-5,y+h+2.6,w+10,3.6);if(win)B(snow,x-5,y+h+1.6,w+10,2.2)};
 const shut=(x,y,h)=>{B(roof2,x,y-1,8,h+2);B(rgba(roof,.7),x+1.6,y+2,4.8,h/2-3);B(rgba(roof,.7),x+1.6,y+h/2+1,4.8,h/2-3)};
 const bricks=(x,y,w,h,seed)=>{B(brick,x,y,w,h);const r=rng(seed);c.fillStyle=rgba(brick2,.42);for(let i=0;i<w*h/95;i++){const row=r()*h/4|0;c.fillRect(X(x+Math.min(w-8,(r()*w/8|0)*8+(row%2?4:0))),Y(y+row*4),Math.min(8,w)*s,3.4*s)}c.fillStyle=rgba(brick2,.3);for(let q=y+4;q<y+h;q+=4)c.fillRect(X(x),Y(q-.5),w*s,Math.max(.5,.5*s))};
 const stones=(x0,y0,x1,y1,fade)=>{for(let r=Math.floor(y0/8);r*8<y1;r++)for(let q=Math.floor((x0-(r%2?8:0))/16);q*16+(r%2?8:0)<x1;q++){const a=Math.max(x0,q*16+(r%2?8:0)),b=Math.min(x1,q*16+(r%2?8:0)+16),t=Math.max(y0,r*8),u=Math.min(y1,r*8+8),n=Math.abs(Math.sin(r*12.9898+q*78.233)*43758.5453)%1,f=fade?fade(X((a+b)/2)):1;if(b<=a||f<=0)continue;if(n<.5){c.fillStyle=rgba(n<.25?stone2:trim,(n<.25?.75:.16)*f);c.fillRect(X(a),Y(t),(b-a)*s,(u-t)*s)}c.fillStyle=rgba(joint,.55*f);c.fillRect(X(a),Y(u)-.35*s,(b-a)*s,.7*s);c.fillRect(X(b)-.35*s,Y(t),.7*s,(u-t)*s)}};
 const hip=(x0,x1,y,r0,r1,ry,k=roof)=>{P(k,[x0,y],[x1,y],[r1,ry],[r0,ry]);if(win)P(snow,[x0+3,y-5],[x1-3,y-5],[r1,ry-3],[r0,ry-3]);else{c.fillStyle=rgba(roof2,.55);for(let q=y-7;q>ry;q-=7){const f=(y-q)/(y-ry);c.fillRect(X(lerpN(x0,r0,f)+1),Y(q),(lerpN(x1,r1,f)-lerpN(x0,r0,f)-2)*s,Math.max(.6,.8*s))}}B(trim,x0,y,x1-x0,3.4)};
 const rake=(x,half,y,top,t=9)=>{P(roof,[x,top-t*1.25],[x+half+9,y+1],[x+half-1,y+5],[x,top+1],[x-half+1,y+5],[x-half-9,y+1]);if(win)P(snow,[x,top-t*1.25-5],[x+half+11,y-1],[x+half+3,y+1],[x,top-t*.8],[x-half-3,y+1],[x-half-11,y-1]);P(trim,[x,top+1],[x+half-1,y+5],[x+half-4,y+5],[x,top+5],[x-half+4,y+5],[x-half+1,y+5])};
 // driveway and front walk
 const pave=(k,...p)=>{c.fillStyle=k;c.beginPath();c.moveTo(X(p[0]),Y(p[1]));c.bezierCurveTo(X(p[2]),Y(p[3]),X(p[4]),Y(p[5]),X(p[6]),Y(p[7]));c.lineTo(X(p[6]-30),Y(1010));c.lineTo(X(p[8]-30),Y(1010));c.lineTo(X(p[8]),Y(p[9]));c.bezierCurveTo(X(p[10]),Y(p[11]),X(p[12]),Y(p[13]),X(p[14]),Y(p[15]));c.fill()};
 const pv=A(win?'#C4CFE2':'#D9D3C6',.04);pave(pv,797,764,792,800,744,830,700,905,840,905,858,840,886,806,888,764);pave(A(win?'#B9C6DA':'#D8C6A2',.02),1000,766,998,800,938,824,900,905,972,905,986,846,1030,812,1030,766);
 if(!day){c.save();c.translate(X(1015),Y(780));c.scale(1,.2);glow(0,0,150*s,'#F2CE8C',.34);c.restore();c.save();c.translate(X(842),Y(778));c.scale(1,.18);glow(0,0,90*s,'#F2CE8C',.2);c.restore()}
 // chimney
 bricks(1096,428,26,70,5);B(stone,1092,424,34,8);B(roof,1099,416,8,9);B(roof,1111,416,8,9);if(win)B(snow,1092,420,34,5);
 // main body and its big roof
 bricks(898,580,300,184,3);hip(884,1212,578,966,1122,462);B(stone2,898,742,300,22);B(joint,898,741,300,1.2);
 // garage wing
 bricks(790,682,112,82,7);hip(782,908,680,826,872,612,roof);
 B(stone,790,748,112,16);
 {const x=846;P(brick,[x-24,650],[x+24,650],[x,626]);B(brick,x-24,649,48,10);WA(x-7,634,14,17,L);rake(x,24,650,626,5)}
 arch(stone,798,694,94,70);B(stone,798,694,94,40);B(trim,803,700,84,64);for(const x of[805,846]){B(wood,x,702,39,62);for(let q=0;q<4;q++)B(wood2,x+1.5+q*9.4,718,7.6,45);for(let q=0;q<3;q++)B(pane(704,11,L),x+3+q*12,705,9.5,10)}B(brass,842,734,2,6);B(brass,847,734,2,6);
 // left stack of windows
 shut(902,602,42);W1(912,602,22,42,L);shut(936,602,42);W1(909,686,28,46,L);
 // right front gable: brick, twin arched windows, bay with a metal roof
 bricks(1104,556,96,208,11);P(brick,[1104,558],[1200,558],[1152,488]);rake(1152,48,556,488);
 c.fillStyle=stone;c.beginPath();c.arc(X(1152),Y(531),8*s,0,7);c.fill();c.fillStyle=pane(524,14,L);c.beginPath();c.arc(X(1152),Y(531),5.5*s,0,7);c.fill();
 WA(1124,584,22,48,L);WA(1158,584,22,48,season=='summer'?0:L);
 B(stone,1114,686,76,78);stones(1114,686,1190,764);P(brass,[1108,686],[1196,686],[1186,668],[1118,668]);for(let q=0;q<7;q++)P(rgba(roof,.25),[1112+q*13,686],[1113.4+q*13,686],[1120.6+q*11,668],[1119.6+q*11,668]);if(win)P(snow,[1110,683],[1194,683],[1186,666],[1118,666]);
 W1(1121,696,16,42,L,0);W1(1141,696,22,42,L);W1(1167,696,16,42,L,0);
 // covered side porch
 B(rgba('#0A1220',day?.2:.34),1198,690,48,74);W1(1206,700,26,38,L);hip(1194,1258,688,1206,1236,646,roof);for(const x of[1240,1250])B(trim,x-3,691,5,73);
 // limestone entry, tall and arched
 B(stone,950,548,130,216);P(stone,[950,549],[1080,549],[1015,458]);
 c.save();c.beginPath();c.moveTo(X(950),Y(764));c.lineTo(X(950),Y(549));c.lineTo(X(1015),Y(458));c.lineTo(X(1080),Y(549));c.lineTo(X(1080),Y(764));c.clip();stones(950,456,1080,764);c.restore();
 rake(1015,65,549,458,11);
 B(trim,946,570,138,5);B(stone2,946,575,138,2.5);if(win)B(snow,946,567,138,3.6);
 arch(trim,972,594,86,172);arch(stone2,976,598,78,168);arch(pick('#8F7B62','#3B3A50','#1C2740'),982,604,66,162);
 if(!day)glow(X(1015),Y(672),70*s,'#F2CE8C',.6);
 arch(trim,990,628,50,138);arch(pane(630,30,L),993,631,44,135);B(trim,993,656,44,3);B(trim,1014.2,631,1.6,26);
 B(wood,993,660,44,104);for(const x of[995,1016]){B(wood2,x,662,19,100);B(pane(668,46,L),x+4,668,11,48);B(trim,x+9,668,1,48)}B(brass,1011.4,722,1.8,10);B(brass,1016.8,722,1.8,10);
 B(roof,1014.3,604,1.4,12);B(roof,1009,616,12,14);B(day?'#FBE9BE':'#FFE7A8',1011,618,8,10);if(!day)glow(X(1015),Y(623),26*s,'#F8D893',.8);
 for(const x of[964,1066]){B(roof,x-3,668,6,11);B(day?'#FBE9BE':'#FFE7A8',x-2,670,4,7);if(!day)glow(X(x),Y(674),24*s,'#F2CE8C',.6)}
 B(stone2,968,762,94,4);B(trim,962,766,106,3.4);
 // flower beds, boxwoods and two little cypress trees by the door
 const bk=win?mix(A('#DDE6F2'),A('#5C7A78'),.42):A(season=='fall'?'#6F7A45':'#3F7560'),bloom={spring:['#EBC5CF','#FFFFFF','#E8C98A'],summer:['#FFFFFF','#E8C98A','#E3A48F'],fall:['#CD8F45','#E8BE72','#A5692F']}[season];
 for(const[x0,x1]of[[904,962],[1070,1196]]){B(stone2,x0,768,x1-x0,3.4)}
 for(const x of[955,1075]){const top=686;c.fillStyle=mix(bk,'#0E1A2C',.22);c.beginPath();c.moveTo(X(x),Y(top));c.bezierCurveTo(X(x+12),Y(top+28),X(x+12),Y(752),X(x+6),Y(764));c.lineTo(X(x-6),Y(764));c.bezierCurveTo(X(x-12),Y(752),X(x-12),Y(top+28),X(x),Y(top));c.fill();if(win){c.fillStyle=rgba(snow,.8);c.beginPath();c.moveTo(X(x),Y(top-1));c.quadraticCurveTo(X(x+9),Y(top+20),X(x+4),Y(top+36));c.quadraticCurveTo(X(x),Y(top+26),X(x-5),Y(top+32));c.quadraticCurveTo(X(x-7),Y(top+16),X(x),Y(top-1));c.fill()}}
 R=rng(14);for(const x of[910,926,941,1092,1108,1124,1141,1158,1175,1190,1214,1236]){for(let i=0;i<4;i++){c.fillStyle=mix(bk,'#0E1A2C',.05+R()*.18);c.beginPath();c.ellipse(X(x+R()*12-6),Y(760+R()*4),(8+R()*4)*s,(7+R()*4)*s,0,0,7);c.fill()}if(win){c.fillStyle=snow;c.beginPath();c.ellipse(X(x),Y(753),8*s,3.6*s,0,0,7);c.fill()}else for(let i=0;i<4;i++){c.fillStyle=A(bloom[R()*3|0],-.12);c.beginPath();c.arc(X(x+R()*18-9),Y(764+R()*4),2.1*s,0,7);c.fill()}}
 // last few steps: the limestone fills the view so only the top window is left
 if(siding>0){c.save();c.globalAlpha=siding;c.fillStyle=stone;c.fillRect(0,0,W,H);const n=cam.narrow,a=W*.42,b=W*.66;stones(-ox/s-1,-oy/s-1,(W-ox)/s+1,(H-oy)/s+1,x=>n?.4:Math.max(0,Math.min(1,(x-a)/(b-a))));c.restore()}
 glow(X(1015),Y(521),(day?46:95)*Math.min(s,8*cam.unit),'#F2CE8C',day?.75:.55);WA(1003,503,24,36,2);
 }
}
