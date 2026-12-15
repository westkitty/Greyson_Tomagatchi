/* Presentational state is deliberately independent of game rewards and weather RNG. */
window.FieldLiving=(()=>{
const W=480,H=240, GOLD='#ffd588', MINT='#baf7d4';
const sky=['#ffd181','#f9b8db','#94dcfb','#daa5f4','#ffe2b7','#9feadc','#ffd0a0','#ffce8c','#ddb6fb','#91e6ff','#e5a6f7','#8ff4dc'];
const frac=x=>x-Math.floor(x), rnd=n=>frac(Math.sin(n*127.1+47.9)*43758.54), clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
function spark(g,x,y,r,c){g.fillStyle=c;g.fillRect(Math.round(x-r),Math.round(y),2*r+1,1);g.fillRect(Math.round(x),Math.round(y-r),1,2*r+1);}
function glow(g,x,y,rx,ry,alpha,color){
  g.save();g.translate(x,y);g.scale(rx,ry);g.globalAlpha=alpha;const h=g.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,color);h.addColorStop(1,color+'00');g.fillStyle=h;g.fillRect(-1,-1,2,2);g.restore();
}
function room(g,{t,region,weather,mode,reduced}){
 const z=sky[region%sky.length], q=reduced?0:t/1000, home=mode==='Home';
 g.save();
 const v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'#10082450');v.addColorStop(.4,'#150c2800');v.addColorStop(1,'#0a061369');g.fillStyle=v;g.fillRect(0,0,W,H);
 glow(g,home?232:104,home?167:57,home?190:260,home?91:90,weather==='Fog'?.39:.29,z);
 glow(g,425,62,94,66,.29,z);
 const ground=g.createLinearGradient(0,186,0,H);ground.addColorStop(0,'#30202700');ground.addColorStop(.35,'#24192325');ground.addColorStop(1,'#100d1890');g.fillStyle=ground;g.fillRect(0,186,W,54);
 for(let i=0;i<13;i++){const x=(rnd(i+region*43)*W+q*(3+i%4))%W,y=12+rnd(i*12+region)*162+Math.sin(q+i)*2;g.globalAlpha=.2+(.5+.5*Math.sin(q*1.45+i))*.58;g.fillStyle=z;g.fillRect(x|0,y|0,1+(i%4===0),1);if(i%6===0)spark(g,x,y,2,z);}
 g.restore();
}
function perch(g,x,y,scale,live){
 g.save();g.translate(x,y);g.scale(scale,scale*.42);
 g.fillStyle='#140b1ac4';g.beginPath();g.ellipse(0,0,32,11,0,0,Math.PI*2);g.fill();
 g.fillStyle=live?'#ffbf8438':'#ab9a8c31';g.beginPath();g.ellipse(0,-1.7,25,7,0,0,Math.PI*2);g.fill();g.restore();
}
const themes={evolve:['#ffe5a4','rise'],greet:['#f1d6ff','ping'],shy:['#aabbf2','mote'],bond:['#ffb4b4','heart'],gift:['#ffe09d','rise'],feed:['#ffcd9a','crumb'],clean:['#b7f5ed','mote'],attack:['#ffad82','dash'],guard:['#c2d7f7','mote'],hurt:['#ffada5','mote'],sleep:['#cec0fa','mote'],train:['#a5f1c1','dash']};
function trail(g,{t,age,x,y,pose,family=0,region=0,reduced=false,choice=null}){
 if(age<0||age>1080||!themes[pose])return;
 let [color,kind]=themes[pose];if(choice!==null){kind=choice===0?'heart':'rise';color=sky[region%sky.length];}
 const u=reduced?.53:clamp(age/1080), a=Math.min(1,(1-u)*2.8), p=1-Math.pow(1-u,2);
 g.save();g.globalAlpha=a;const count=reduced?3:7+family%3;
 glow(g,x,y-19,40,19,.21*a,color);
 for(let i=0;i<count;i++){
  const k=rnd(12+i*31+family),side=i%2?1:-1;
  const xx=x+side*(10+k*15+p*(kind==='dash'?44:32))+(kind==='dash'?18:0), yy=y-7-k*30-p*(kind==='rise'?43:kind==='crumb'?-8:24)+(reduced?0:Math.sin(t*.008+i)*4);
  g.fillStyle=color;
  if(kind==='heart'&&i%3===0){g.fillRect(xx-3,yy-1,7,3);g.fillRect(xx-2,yy-2,2,1);g.fillRect(xx+1,yy-2,2,1);g.fillRect(xx-1,yy+2,3,1);g.fillRect(xx,yy+3,1,1);}
  else if(kind==='dash'){g.fillRect(xx,yy,5+i%3,1);}
  else if(kind==='crumb'){g.fillRect(xx,yy,2+i%3,2);}
  else if(i%3===0)spark(g,xx,yy,2+i%2,color);
  else g.fillRect(xx,yy,2,2);
 }
 if(kind==='ping'&&!reduced){g.strokeStyle=color;g.globalAlpha=a*.6;g.beginPath();g.ellipse(x,y-16,12+p*36,4+p*11,0,0,Math.PI*2);g.stroke();}
 g.restore();
}
return {room,perch,trail,glow,spark,clamp,sky,GOLD,MINT};
})();
