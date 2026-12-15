const {chromium}=require('playwright-core'), assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const old=fs.readFileSync(process.env.ATELIER_BASELINE), now=fs.readFileSync('Lantern-Pocket-Night-Watch.html');
const frames=async p=>p.evaluate(async ()=>{
 let result=[],last=0;for(let x=0;x<72;x++){const now=await new Promise(requestAnimationFrame);if(x>=5)result.push(now-last);last=now;}
 result.sort((a,b)=>a-b);return {median:+result[Math.floor(result.length/2)].toFixed(1),p95:+result[Math.floor(result.length*.95)].toFixed(1)};
});
(async()=>{
 const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(req.url==='/baseline'?old:now);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
 try{
  const p=await b.newPage({viewport:{width:1100,height:830},reducedMotion:'no-preference'});
  const errors=[],external=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith(url))external.push(r.url());});
  await p.goto(url+'/baseline');await p.locator('#hatch').click();
  const expected=await p.evaluate(()=>{
   s.team[0].nick='Atlas';s.seed=98;s.day=19;s.relics=[3,7];s.nightAid='trail';s.nightSky=[{key:'trail',family:0,day:16,name:'Atlas',run:1,week:3,weather:'Aurora',text:'Crossed the ferry together.'}];put();
   return {name:active().nick,seed:s.seed,day:s.day,relics:s.relics,aid:s.nightAid,sky:s.nightSky.length};
  });
  const base=await frames(p);
  await p.goto(url+'/build');
  assert.deepEqual(await p.evaluate(()=>({name:active().nick,seed:s.seed,day:s.day,relics:s.relics,aid:s.nightAid,sky:s.nightSky.length})),expected);
  const candidate=await frames(p);
  await p.locator('#tab-Journal').click();await p.locator('#night-watch').click();
  await p.waitForTimeout(80);await p.screenshot({path:'evidence/atelier-watch.png'});
  await p.locator('#tab-Home').click();await p.locator('#greet').click();
  await p.waitForTimeout(75);await p.screenshot({path:'evidence/atelier-home.png'});
  const view=await p.evaluate(async ()=>{
   const c=document.createElement('canvas');c.width=480;c.height=240; const g=c.getContext('2d');
   const variants=new Set(),weather=['Clear','Rain','Static','Fog','Aurora'],base=[];
   for(let r=0;r<12;r++){for(const w of weather){A.draw(g,{region:r,weather:w,mode:'Map',t:1800,reduced:false});variants.add(c.toDataURL());}
    A.draw(g,{region:r,weather:'Clear',mode:'Map',t:1800,reduced:true});base.push(c.toDataURL());}
   const compare=document.createElement('canvas');compare.width=960;compare.height=1440;const cg=compare.getContext('2d');
   await Promise.all(base.map((data,i)=>new Promise(resolve=>{const im=new Image();im.onload=()=>{cg.drawImage(im,i%2*480,(i>>1)*240);cg.fillStyle='#ffeacf';cg.font='bold 14px monospace';cg.fillText((i+1)+'. '+places[i][0],12+i%2*480,23+(i>>1)*240);resolve()};im.src=data;})));
   A.draw(g,{region:3,weather:'Rain',mode:'Map',t:1000,reduced:true});const calm1=c.toDataURL();
   A.draw(g,{region:3,weather:'Rain',mode:'Map',t:2800,reduced:true});const calm2=c.toDataURL();
   A.draw(g,{region:3,weather:'Rain',mode:'Map',t:1000,reduced:false});const move1=c.toDataURL();
   A.draw(g,{region:3,weather:'Rain',mode:'Map',t:2800,reduced:false});const move2=c.toDataURL();
   const before=A.stats().built;
   for(let i=0;i<90;i++)A.draw(g,{region:3,weather:'Rain',mode:'Map',t:i*16.6,reduced:false,lite:true});
   const stats=A.stats();
   return {atlas:compare.toDataURL(),scenes:new Set(base).size,variants:variants.size,calm:calm1===calm2,animated:move1!==move2,bounded:stats.plates<=6,cached:stats.built===before};
  });
  fs.writeFileSync('evidence/atelier-atlas.png',Buffer.from(view.atlas.split(',')[1],'base64'));delete view.atlas;
  assert.equal(view.scenes,12);assert.equal(view.variants,60);assert.ok(view.calm&&view.animated&&view.bounded&&view.cached);
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log(JSON.stringify({baselineFrameMs:base,candidateFrameMs:candidate,sameOriginSave:true,errors:errors.length,external:external.length,...view}));
 }finally{await b.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
