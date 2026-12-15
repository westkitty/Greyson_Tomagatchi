/* Brackenwire Atelier: fixed 480×240 plates; presentation only. */
window.FieldAtelier=(()=>{
const W=480,H=240,TAU=2*Math.PI;
const schemes=[
 ['#1c4360','#80618c','#de937b','#ffe3a6','#173b44','#75b5a3','#12272f','#b4f0bf'],
 ['#161f4a','#524c90','#967abc','#debbfc','#253662','#a7aaf0','#182147','#e7eaff'],
 ['#22243d','#4e3860','#bc825d','#ffc786','#334647','#98bb79','#1a2b34','#d2f59b'],
 ['#342447','#a64d48','#df8061','#ffdc95','#4c4156','#d28d61','#302d43','#f7b9a3'],
 ['#162d3f','#406a64','#88914f','#ffdc96','#2d5450','#9ab960','#173035','#e2fc99'],
 ['#122755','#415a80','#6ca7bd','#c1fff3','#274867','#70b7bc','#112842','#c8fdff'],
 ['#19264b','#4c427f','#a363a2','#ffd2ad','#404971','#a7a4d5','#24264c','#d6c5ff'],
 ['#302843','#8e4953','#dd925b','#ffe7a0','#78555c','#d39765','#423244','#fff0b5'],
 ['#142949','#436078','#7999aa','#d7c3ff','#375569','#a7a3d6','#192e40','#83ffe7'],
 ['#142d50','#426a9a','#7cabca','#d4f2ff','#386285','#9ecced','#162e4f','#f8fcff'],
 ['#231942','#684057','#a86970','#ffd698','#593d56','#c28977','#2a213e','#ffe4a7'],
 ['#0e2343','#342b6a','#6666a0','#b9fff0','#334968','#7fafbf','#161a37','#f3b8ef']
];
const surfaces=['water','glass','roots','current','grass','water','leaves','sand','prism','ice','shard','water'];
const cast=['#ffe3a6','#f1dbff','#a9fff6','#c7f7ba','#ffd195','#a1e9ff'];
const cache=new Map(), cap=6;let made=0;
function rnd(i){let x=Math.sin(i*129.3+41.69)*18427.387;return x-Math.floor(x);}
function poly(c,col,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.closePath();c.fillStyle=col;c.fill();}
function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function stroke(c,col,w,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(Math.round(x)+.5,Math.round(y)+.5):c.moveTo(Math.round(x)+.5,Math.round(y)+.5));c.strokeStyle=col;c.lineWidth=w;c.stroke();}
function beam(c,x,y,a,b,color){let g=c.createLinearGradient(x,y,a,b);g.addColorStop(0,color+'af');g.addColorStop(1,color+'00');poly(c,g,[[x-2,y],[x+2,y],[a+17,b],[a-19,b]]);}
function diamond(c,x,y,rx,ry,col){poly(c,col,[[x,y-ry],[x+rx,y],[x,y+ry],[x-rx,y]]);}
function disk(c,x,y,r,col){c.beginPath();c.ellipse(x,y,r,r*.96,0,0,TAU);c.fillStyle=col;c.fill();}
function halo(c,x,y,rx,ry,color,strength=1){
 c.save();c.translate(x,y);c.scale(rx,ry);const h=c.createRadialGradient(0,0,0,0,0,1);
 h.addColorStop(0,color);h.addColorStop(1,color+'00');c.globalAlpha=strength;c.fillStyle=h;c.fillRect(-1,-1,2,2);c.restore();
}
function offset(c,x,y,z,fn){c.save();c.translate(x,y);c.scale(z,z);fn(c);c.restore();}
function frame(c,x,y,h,w,p){stroke(c,p[6],6,[[x,y],[x,y-h+16],[x+16,y-h],[x+w-16,y-h],[x+w,y-h+16],[x+w,y]]);stroke(c,p[5],1,[[x-2,y],[x-2,y-h+15],[x+15,y-h-2],[x+w-14,y-h-2],[x+w-2,y-h+15],[x+w-2,y]]);}
function crystal(c,x,y,h,w,p){poly(c,p[4],[[x-w,y],[x-w*.72,y-h*.7],[x+4,y-h],[x+w,y-h*.65],[x+w*.76,y]]);poly(c,p[5],[[x+4,y-h],[x+w,y-h*.65],[x+w*.76,y],[x+2,y-6]]);stroke(c,p[7],1,[[x+4,y-h],[x+3,y-h*.67],[x+w-2,y-h*.63]]);}
function lantern(c,x,y,p){halo(c,x,y,15,13,p[3],.4);rect(c,p[6],x-4,y-5,8,9);rect(c,p[3],x-2,y-3,4,5);rect(c,p[7],x-1,y-3,1,3);}
const ornaments=[
 (c,p)=>{for(const [x,y,s] of [[44,148,1.0],[96,143,.64],[385,154,1.15],[438,146,.82]])offset(c,x,y,s,c=>{
  poly(c,p[6],[[-6,0],[1,-43],[5,-43],[8,2]]);poly(c,p[4],[[-33,-41],[-23,-55],[-4,-62],[16,-58],[31,-43],[22,-39],[-29,-38]]);
  poly(c,p[5],[[-33,-41],[-23,-46],[0,-47],[13,-44],[31,-43],[15,-39],[-20,-38]]);
  for(let j=0;j<6;j++)rect(c,p[7],-22+j*8,-43+(j%2),2,1);});},
 (c,p)=>{for(let i=0;i<5;i++){const x=20+i*97,y=144+(i%2)*8,h=64+(i%3)*12;frame(c,x,y,h,66,p);
  for(let k=0;k<3;k++)stroke(c,p[5]+'80',1,[[x+13+k*18,y-h+8],[x+14+k*18,y-12]]);diamond(c,x+33,y-h+14,9,17,p[7]+'8f');}},
 (c,p)=>{for(const x of [15,60,430,462]){poly(c,p[6],[[x-18,171],[x-8,103],[x-5,37],[x+24,0],[x+37,0],[x+14,65],[x+14,108],[x+29,164]]);
  stroke(c,p[5],2,[[x+14,5],[x+4,60],[x+2,125],[x-14,161]]);for(let y=31;y<136;y+=15)rect(c,p[3],x+7,y,3,2);}
  frame(c,173,147,84,116,p);for(let i=0;i<6;i++)rect(c,p[5],185+i*15,115,7,2);},
 (c,p)=>{for(let i=0;i<6;i++){const x=20+i*88;rect(c,p[6],x,87-i%2*13,13,73);rect(c,p[5],x+2,89-i%2*13,3,62);
  for(let j=0;j<3;j++)rect(c,p[3],x-5,95+j*14-i%2*13,21,3);}
  stroke(c,p[6],6,[[23,90],[128,83],[272,101],[459,79]]);stroke(c,p[3],1,[[24,85],[128,78],[272,96],[460,74]]);},
 (c,p)=>{for(const x of [29,88,406,468]){stroke(c,p[6],6,[[x,150],[x+1,88],[x+14,65]]);stroke(c,p[5],1,[[x-3,146],[x-2,87],[x+11,66]]);
  for(let j=0;j<5;j++){const xx=x-22+j*11,yy=76+Math.abs(j-2)*6;stroke(c,p[4],2,[[x+13,65],[xx,yy]]);diamond(c,xx,yy+3,5,9,p[7]+'ae');}}},
 (c,p)=>{for(let j=0;j<9;j++){const x=14+55*j, y=150+j%3*4;for(let i=0;i<5;i++){const dx=(i-2)*8,h=34+12*(1-Math.abs(i-2)/3)+(j%2)*8;
  stroke(c,p[4],4,[[x,y],[x+dx*.44,y-h*.52],[x+dx,y-h]]);disk(c,x+dx,y-h,3,p[5]);}halo(c,x,y-37,29,23,p[7],.18);}},
 (c,p)=>{for(let j=0;j<4;j++){const x=37+j*133;stroke(c,p[6],5,[[x-28,142],[x-7,51],[x+10,8]]);stroke(c,p[5],1,[[x-28,142],[x-9,51],[x+6,8]]);
  diamond(c,x+35,65+j%2*21,21,14,p[5]);stroke(c,p[7],1,[[x+35,51+j%2*21],[x+34,79+j%2*21],[x+17,112+j%2*13]]);}},
 (c,p)=>{for(const x of [36,111,391,451]){const y=145,h=x%3===0?68:54;
  frame(c,x-14,y,h,36,p);poly(c,p[5]+'aa',[[x-8,y-h+8],[x+15,y-h+8],[x+4,y-h/2],[x+12,y-9],[x-9,y-9],[x+2,y-h/2]]);
  rect(c,p[3],x+1,y-h/2,2,h*.20);}},
 (c,p)=>{for(let j=0;j<6;j++)crystal(c,14+j*90,149+j%2*5,54+j%3*11,13+j%2*5,p);
  beam(c,70,79,296,156,p[7]);beam(c,282,89,156,155,p[3]);beam(c,443,71,254,152,p[5]);},
 (c,p)=>{poly(c,p[5],[[0,153],[45,43],[82,53],[108,24],[152,75],[213,149]]);poly(c,p[4],[[108,24],[147,55],[216,153],[142,145],[120,75]]);
  poly(c,p[7],[[52,61],[82,53],[108,24],[147,55],[117,51],[104,65],[92,59],[76,74]]);
  for(let j=0;j<5;j++)crystal(c,351+j*33,161,45+j%2*22,10,p);},
 (c,p)=>{for(let j=0;j<10;j++){const x=j*43+40,y=153,h=30+Math.sin(j*.4)*40;
   poly(c,p[6],[[x-21,y],[x-14,y-h],[x,y-h-9],[x+15,y-h+2],[x+20,y]]);poly(c,p[5],[[x-1,y-h-8],[x+15,y-h+2],[x+4,y-11]]);}
  stroke(c,p[3],1,[[125,71],[168,56],[238,61],[315,49],[360,77]]);},
 (c,p)=>{for(let i=0;i<6;i++){const x=40+i*81;crystal(c,x,156,31+(i%3)*17,15,p);}
  for(let k=0;k<3;k++){const pts=[];for(let x=-8;x<494;x+=9)pts.push([x,40+15*k+Math.sin(x*.013+k)*24+Math.cos(x*.031)*5]);
  stroke(c,p[k===1?7:5]+'95',k===1?6:3,pts);}}
];
function plate(i,w,mode){
 const key=i+'|'+w+'|'+(mode==='Cup'?'cup':mode==='Home'?'nest':'field');
 if(cache.has(key)){const old=cache.get(key);cache.delete(key);cache.set(key,old);return old;}
 const p=schemes[i], el=document.createElement('canvas');el.width=W;el.height=H;const c=el.getContext('2d');c.imageSmoothingEnabled=false;made++;
 const d=c.createLinearGradient(0,0,0,163);d.addColorStop(0,p[0]);d.addColorStop(.50,p[1]);d.addColorStop(.88,p[2]);d.addColorStop(1,p[4]);rect(c,d,0,0,W,H);
 const moonX=139+(i*71)%223,moonY=36+(i*13)%42,moonR=15+(i%4)*5;
 halo(c,moonX,moonY,78,67,p[3],w==='Fog'?.49:.63);disk(c,moonX,moonY,moonR,p[3]+'ee');
 disk(c,moonX+moonR*.29,moonY-moonR*.17,moonR*.82,p[7]+'47');
 for(let n=0;n<130;n++){
  const x=rnd(i*179+n*113)*480,y=8+rnd(i*73+n*21)*121,ww=2+rnd(n*31)*18;
  rect(c,n%4===0?p[3]+'69':p[7]+'25',x,y,n%5===0?ww:1,n%11===0?2:1);
 }
 for(let tier=0;tier<3;tier++){
  const pts=[[0,240]];for(let x=-8;x<=487;x+=7){const h=95+tier*19+Math.sin(x*.0097+i*.72+tier)*12+Math.sin(x*.021+tier)*7+rnd(x+i*61+tier*131)*6;pts.push([x,h]);}
  pts.push([480,240]);poly(c,[p[4]+'63',p[4]+'c4',p[4]][tier],pts);
  if(tier===2)stroke(c,p[5]+'75',1,pts.slice(1,-1));
 }
 ornaments[i](c,p);
 const surface=surfaces[i], wet=surface==='water'||surface==='current'||surface==='prism';
 const water=c.createLinearGradient(0,151,0,240);water.addColorStop(0,p[4]);water.addColorStop(.55,p[6]);water.addColorStop(1,'#101328');
 rect(c,water,0,151,W,89);halo(c,moonX,158,96,19,p[3],wet?.53:.28);halo(c,228,192,111,31,p[5],.34);
 for(let j=0;j<116;j++){
  const y=153+rnd(j*201+i)*82,x=rnd(j*31+i*19)*480,l=(2+rnd(j*61)*34)*(y-138)/100;
  const shade=j%6===0?p[3]+'a1':j%3===0?p[5]+'84':p[7]+'4d';
  if(wet)rect(c,shade,x,y,l,1);
  else if(surface==='sand'){rect(c,shade,x,y,l*.7,1);if(j%4===0)rect(c,p[6]+'d8',x+4,y+2,l*.8,1);}
  else if(surface==='ice'||surface==='glass'){if(j%4===0)stroke(c,shade,1,[[x,y],[x+5,y-4],[x+12,y-4],[x+16,y-7]]);else rect(c,shade,x,y,j%3+1,1);}
  else if(surface==='grass'||surface==='leaves'||surface==='roots'){stroke(c,shade,1,[[x,y],[x+(j%4-2),y-2-j%4]]);}
  else {if(j%4===0)diamond(c,x,y,1+j%4,2+j%5,shade);else rect(c,shade,x,y,2,1);}

 }
 if(surface==='current'||surface==='sand'||surface==='roots'){
  for(let band=0;band<4;band++){const pts=[];for(let x=-8;x<491;x+=8)pts.push([x,170+band*8+Math.sin(x*.014+band*.26+i)*5+Math.sin(x*.044+band)*2]);
  stroke(c,p[5]+(band%2?'4a':'88'),1,pts);}
 }
 if(mode==='Home'){
  frame(c,39,172,113,402,p);frame(c,46,168,104,388,p);rect(c,p[6],31,172,418,7);rect(c,p[5]+'95',32,171,416,1);
  for(const x of [54,425]){stroke(c,p[6],3,[[x,61],[x,103]]);lantern(c,x,107,p);}
 }else if(mode==='Cup'){
  frame(c,55,159,118,370,p);frame(c,91,152,101,297,p);
  for(let j=0;j<27;j++){const x=56+j*14;rect(c,p[j%3===0?7:5],x,153+j%2*4,2,2);if(j%4===0)rect(c,p[3],x-1,145,5,4);}
  stroke(c,p[3],1,[[59,173],[163,157],[329,157],[420,173]]);
 }
 if(w==='Fog'){const fog=c.createLinearGradient(0,83,0,163);fog.addColorStop(0,p[5]+'00');fog.addColorStop(.67,p[5]+'3d');fog.addColorStop(1,p[5]+'00');rect(c,fog,0,83,W,81);}
 for(const [x,y,s] of [[12,232,1],[36,237,.8],[449,237,.93],[474,232,1.12]])offset(c,x,y,s,c=>{
  poly(c,p[6],[[-22,5],[-12,-11],[9,-19],[22,-12],[32,6]]);stroke(c,p[5]+'91',1,[[-13,-11],[6,-19],[10,-18]]);
  for(let k=0;k<4;k++)stroke(c,k%2?p[4]:p[5],k===0?2:1,[[-k*4,5],[5+k*4,-16-k*3],[k*4,-26-k*4]]);
 });
 cache.set(key,el);while(cache.size>cap)cache.delete(cache.keys().next().value);return el;
}
function draw(c,{region,weather,mode,t,reduced,lite}){
 const i=Math.max(0,Math.min(11,region|0)), p=schemes[i], q=reduced?0:t/1000;
 c.save();c.drawImage(plate(i,weather,mode),0,0);
 const n=reduced?0:lite?10:26;
 for(let j=0;j<n;j++){
   const v=rnd(j*43+i*911), x=(v*W+q*(weather==='Rain'?-31:4+j%6)+W*1000)%W;
   if(weather==='Rain'){const y=(rnd(j*18)*216+q*(105+j%5*12))%233;stroke(c,p[7]+'70',1,[[x,y],[x-4,y+9]]);if(j%4===0)rect(c,p[3]+'95',x,175+(j*13)%44,3+Math.sin(q*9+j)*2,1);}
   else if(weather==='Static'){const y=rnd(j*31)*162+15;const f=(Math.sin(q*3+j*1.1)*.5+.5);if(f>.45)diamond(c,x,y,1+j%2,1+j%3,p[7]+'a0');}
   else if(weather==='Aurora'){const y=32+j*2+Math.sin(x*.018+q)*15;rect(c,p[j%2?7:3]+'a5',x,y,5+j%4,1);}
   else if(weather==='Fog'){const y=120+j%7;rect(c,p[7]+'20',x,y,20+j%6*7,1);}
   else {const y=18+rnd(j*17)*140+Math.sin(q+j)*3;rect(c,p[j%3===0?3:7]+'80',x,y,j%5===0?2:1,1);}
 }
 for(let j=0;j<(reduced?0:lite?5:12);j++){
  const x=(rnd(j*97)*480+q*(8+j%5))%480,y=159+rnd(j*13)*73, material=surfaces[i];
  if(material==='water'||material==='current'||material==='prism')rect(c,p[7]+'9c',x,y,6+j%12,1);
  else if(material==='sand')rect(c,p[3]+'89',x,y-2-(q*3+j)%3,2+j%3,1);
  else if(j%2===0)diamond(c,x,y-1-(q*2+j)%7,1+j%2,1,p[7]+'7e');
 }
 c.restore();
}
function stage(c,x,y,scale,active,family,mode,weather){
 const col=cast[family%cast.length];c.save();
 const width=mode==='Watch'?66:68, big=active?1:.66;
 halo(c,x,y-23,width*big,29*big,col,active?.19:.08);
 c.translate(x,y+1);c.scale(scale,scale*.40);
 c.fillStyle='#111222ba';c.beginPath();c.ellipse(0,0,33,11,0,0,TAU);c.fill();
 c.strokeStyle=col+(active?'9c':'36');c.lineWidth=1.2;c.beginPath();c.ellipse(0,-1,32,10,0,0,TAU);c.stroke();
 c.fillStyle=col+'25';c.beginPath();c.ellipse(0,-1,22,7,0,0,TAU);c.fill();c.restore();
}
function folio(c,{t,reduced,color}){
 const q=reduced?0:t/1000;c.save();
 for(const edge of [-1,1])for(let i=0;i<9;i++){
   const x=240+edge*(184+rnd(i*45)*42), y=89+rnd(i*9)*124;
   const d=reduced?0:Math.sin(q*.8+i)*2;diamond(c,x+d,y,1+i%2,2,color+'95');
 }
 for(const x of [45,435]){stroke(c,color+'86',1,[[x-9,179],[x-9,117],[x,106],[x+9,117],[x+9,179]]);diamond(c,x,99,3,5,color);}
 c.restore();
}
return Object.freeze({draw,stage,folio,stats:()=>({plates:cache.size,built:made,max:cap})});
})();
