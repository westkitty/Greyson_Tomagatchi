/* The watch never advances game time or touches the economy directly. */
window.FieldNight=(()=>{
 const paths=[
  [[-.98,.22],[-.61,-.1],[-.28,.05],[.08,-.52],[.26,-.12],[.53,-.6],[.78,-.05],[.62,.38],[.23,.52],[-.27,.39],[-.74,.54]],
  [[0,.48],[-.22,.05],[-.92,-.37],[-.52,-.66],[-.14,-.32],[0,-.09],[.14,-.32],[.52,-.66],[.92,-.37],[.22,.05],[0,.48]],
  [[-.94,.17],[-.56,-.12],[-.52,-.55],[-.19,-.25],[.13,-.52],[.15,-.21],[.61,-.16],[.91,.14],[.34,.38],[-.08,.45],[-.51,.22]],
  [[-.68,.50],[-.28,.14],[-.17,-.13],[-.69,-.27],[-.85,-.54],[-.33,-.48],[-.12,-.63],[.12,-.42],[.76,-.58],[.62,-.14],[.22,.09],[.43,.52]],
  [[-.91,.33],[-.69,-.11],[-.44,-.41],[0,-.59],[.46,-.37],[.61,-.05],[.93,-.07],[.89,.27],[.4,.41],[-.12,.48],[-.65,.40]],
  [[-.97,-.19],[-.66,-.45],[-.3,-.31],[0,-.62],[.24,-.29],[.72,-.49],[.97,-.15],[.42,.05],[.20,.39],[0,.75],[-.16,.36],[-.48,.01]]
 ];
 const types=Object.freeze({
  hearth:{name:'Hearthlight',color:'#ffd095',shape:'round',effect:'Your next rest restores an extra 18 energy and 8 joy.'},
  trail:{name:'Wayfinder',color:'#92f3e9',shape:'kite',effect:'Your next successful expedition costs 4 less energy. No bonus on a blocked route.'},
  brave:{name:'Bright Resolve',color:'#edafff',shape:'flare',effect:'Your next successful drill or field challenge adds 2 to the trained stat.'}
 });
 const weatherTint={Clear:'#ffbd85',Rain:'#8bcbff',Fog:'#aebce9',Static:'#f4adff',Aurora:'#98f5c6'};
 const n=v=>v==null?0:Number(v);
 function ensure(s){
  if(!Array.isArray(s.nightSky))s.nightSky=[];
  if(!s.nightUsed||typeof s.nightUsed!=='object'||Array.isArray(s.nightUsed))s.nightUsed={};
  if(!Object.hasOwn(s,'nightAid')||!Object.hasOwn(types,s.nightAid??''))s.nightAid=null;
 }
 function signals(s,c){
  if(!c)return [];
  const i=s.team.indexOf(c), m=c.bond?.moments??[];
  const out=[];
  if(n(c.bond?.points)>=3){
   const bit=[...m].reverse().find(x=>!/^You explored |^Together you cleared /i.test(x.text??''));
   out.push({key:'hearth',text:bit?.text??'You kept showing up at the nest.'});
  }
  const recent=[...s.events].reverse().find(x=>x.partner===i)||[...m].reverse().find(x=>/^You explored |^You faced /i.test(x.text??''));
  if(recent)out.push({key:'trail',text:recent.text??('We stayed together through a '+String(recent.w).toLowerCase()+' encounter.')});
  const earned=[...m].reverse().find(x=>/^Together you cleared /i.test(x.text??''));
  if(earned||c.stage>=2)out.push({key:'brave',text:earned?.text??'You gave me room to grow into this form.'});
  return out;
 }
 function canSeal(s,c,key,week){
  ensure(s);return !s.nightUsed[week]&&!s.nightAid&&signals(s,c).some(x=>x.key===key);
 }
 function seal(s,c,key,week,weather,caption){
  if(!canSeal(s,c,key,week))return null;
  const memory=signals(s,c).find(x=>x.key===key);
  const record={key,name:String(caption).slice(0,20),family:c.family,stage:c.stage,branch:c.branch,weather,
    text:String(memory.text).slice(0,120),week,run:s.run,day:s.day};
  s.nightUsed[week]=true;s.nightAid=key;s.nightSky=[...s.nightSky,record].slice(-30);
  return record;
 }
 function spend(s,key){ensure(s);if(s.nightAid!==key)return false;s.nightAid=null;return true;}
 const f=x=>x-Math.floor(x),random=i=>f(Math.sin(i*91.7+41.13)*43858.547);
 function stroke(g,color,w,points){
   g.strokeStyle=color;g.lineWidth=w;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
 }
 function diamond(g,x,y,r){g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.76,y);g.lineTo(x,y+r);g.lineTo(x-r*.76,y);g.closePath();g.fill();}
 function silhouette(g,cfg){
   const {t,reduced,record,progress,weather}=cfg,type=types[record?.key]??types.hearth,tone=weatherTint[weather]??weatherTint.Clear,q=reduced?0:t/1100;
   const k=Math.max(0,Math.min(5,record?.family??0)),route=paths[k],p=Math.max(0,Math.min(1,progress??1)),cx=240,cy=94;
   g.save();g.clearRect(0,0,480,240);
   let sky=g.createLinearGradient(0,0,0,224);
   sky.addColorStop(0,'#070b22');sky.addColorStop(.6,'#221338');sky.addColorStop(1,'#231a3490');g.fillStyle=sky;g.fillRect(0,0,480,224);
   const mist=g.createRadialGradient(240,89,1,240,89,167);mist.addColorStop(0,tone+'60');mist.addColorStop(.51,tone+'26');mist.addColorStop(1,tone+'00');g.fillStyle=mist;g.fillRect(0,0,480,224);
   for(let band=0;band<3;band++){
    g.beginPath();for(let x=-12;x<=494;x+=7){const y=54+band*23+Math.sin(x*.022+q*.36+band)*20+Math.cos(x*.012+band)*17;x===-12?g.moveTo(x,y):g.lineTo(x,y);}
    g.strokeStyle=tone;g.lineWidth=8-band*2;g.globalAlpha=.085-band*.023;g.stroke();
   }
   g.globalAlpha=1;
   for(let i=0;i<94;i++){const x=9+random(i)*462,y=10+random(i+199)*158,pulse=reduced?.6:(Math.sin(q*(1.1+i%5*.17)+i)+1)*.35+.22;
    g.fillStyle=i%9===0?tone:'#ffeeda';g.globalAlpha=pulse;g.fillRect(x|0,y|0, i%13===0?2:1,1);}
   g.globalAlpha=1;g.fillStyle='#142438';g.fillRect(0,178,480,62);
   for(let i=0;i<24;i++){const x=random(i+790)*480,y=183+random(i+241)*55,w=4+random(i+98)*42;g.globalAlpha=.09+random(i+41)*.34;g.fillStyle=i%3?type.color:tone;g.fillRect((x+Math.sin(q+i)*2)|0,y|0,w|0,1);}
   g.globalAlpha=1;
   if(record){
    const points=route.map(([u,v])=>[cx+u*132,cy+v*76]);
    const w=p*(points.length-1),i=Math.min(points.length-2,Math.floor(w)),d=w-i;
    const trail=[...points.slice(0,i+1),[points[i][0]+(points[i+1][0]-points[i][0])*d,points[i][1]+(points[i+1][1]-points[i][1])*d]];
    if(p>0){g.shadowColor=type.color;g.shadowBlur=9;stroke(g,type.color+'68',5,trail);stroke(g,type.color,1.15,trail);g.shadowBlur=0;}
    points.forEach(([x,y],i)=>{if(i>w+0.01)return;g.fillStyle=type.color;g.globalAlpha=.48;diamond(g,x,y,5);g.globalAlpha=1;g.fillStyle='#fff9e4';diamond(g,x,y,2.4);});
    if(!reduced&&p>0&&p<1){const [x,y]=trail.at(-1);g.strokeStyle=type.color;g.lineWidth=1;g.beginPath();g.moveTo(cx,213);g.bezierCurveTo(cx+22,181,x+13,y+54,x,y);g.globalAlpha=.34;g.stroke();g.globalAlpha=1;g.fillStyle='#fff3ca';diamond(g,x,y,5);}
   }
   const ground=g.createRadialGradient(cx,207,4,cx,207,56);ground.addColorStop(0,type.color+'50');ground.addColorStop(1,type.color+'00');g.fillStyle=ground;g.fillRect(cx-56,151,112,89);
   g.fillStyle='#f2d7b5';g.font='bold 9px monospace';g.letterSpacing='1px';g.textAlign='center';g.fillText(record&&p>=1?type.name.toUpperCase():'THE MEMORY LANTERN',cx,22);
   g.restore();
 }
 return Object.freeze({types,ensure,signals,canSeal,seal,spend,silhouette});
})();
