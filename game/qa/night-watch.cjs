const {chromium}=require('playwright-core');
const assert=require('node:assert/strict'),{resolve,join}=require('node:path'),{tmpdir}=require('node:os'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
(async()=>{
 const dir=fs.mkdtempSync(join(tmpdir(),'lantern-night-alone-'));fs.copyFileSync(resolve('Lantern-Pocket-Night-Watch.html'),join(dir,'index.html'));
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium'});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'});
  const errors=[],request=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))request.push(r.url());});
  const go=async id=>p.locator('#'+id).tap();
  await p.goto(pathToFileURL(join(dir,'index.html')).href);
  await go('hatch');await go('tab-Journal');await go('night-watch');
  assert.equal(await p.locator('#seal-watch').isDisabled(),true);
  assert.match(await p.locator('#panel').innerText(),/Make a few shared memories/);
  await go('tab-Home');await go('greet');await go('care-Feed');await go('care-Bond');
  assert.equal(await p.evaluate(()=>active().bond.points),3);
  await go('tab-Map');await go('travel');await go('event-0');
  await go('tab-Journal');await go('night-watch');await go('star-hearth');
  const before=await p.locator('#field').evaluate(c=>c.toDataURL());
  const gameDay=await p.evaluate(()=>s.day);
  await go('seal-watch');
  assert.equal(await p.evaluate(()=>s.day),gameDay,'ceremony does not eat a day');
  assert.equal(await p.evaluate(()=>s.nightAid),'hearth');
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const after=await p.locator('#field').evaluate(c=>c.toDataURL());
  assert.notEqual(before,after,'actual canvas shows newly earned constellation');
  await p.waitForTimeout(110);
  assert.ok(after===await p.locator('#field').evaluate(c=>c.toDataURL()),'reduced motion draws a stable, legible reveal');
  await go('star-trail');assert.equal(await p.locator('#seal-watch').isDisabled(),true);
  assert.equal(await p.evaluate(()=>s.nightSky.length),1);
  await p.reload();assert.equal(await p.evaluate(()=>s.nightAid),'hearth');
  const energy=await p.evaluate(()=>{active().energy=24;return active().energy});
  await go('care-Rest');assert.equal(await p.evaluate(()=>active().energy),energy+45+18);
  assert.equal(await p.evaluate(()=>s.nightAid),null);await go('care-Rest');assert.equal(await p.evaluate(()=>s.nightSky.length),1);
  const proof=await p.evaluate(()=>{
   const eq=(x,m)=>{if(!x)throw Error(m);}, base=s.day;
   // Drive actual domain routes with controlled weather/week fixture; only this fixture skips calendar days.
   s.day=8;m='Journal';render();openWatch();watchPick='trail';revealWatch();
   eq(s.nightAid==='trail','seal second week');active().energy=0;m='Map';expedition(0);eq(s.nightAid==='trail','blocked route preserved aid');
   active().energy=80;active().food=80;
   const cost=routeCost(0);expedition(0);
   eq(s.nightAid===null&&active().energy<=80-cost,'successful route spent wayfinder');
   if(s.pending)respond(0);
   s.day=15;active().stage=2;m='Journal';render();openWatch();watchPick='brave';revealWatch();
   eq(s.nightAid==='brave','sealed training aid');
   m='Lab';startGame('Lab',0);done(false);eq(s.nightAid==='brave','failure preserved aid');
   startGame('Lab',0);const before=active().stats[0];done(true);
   eq(s.nightAid===null&&active().stats[0]>=before+4,'success spent training reward');
   const drawings=[];for(let f=0;f<6;f++){
    const c=document.createElement('canvas');c.width=480;c.height=240;
    N.silhouette(c.getContext('2d'),{t:0,weather:'Fog',record:{family:f,key:'hearth'},progress:1,reduced:true});
    drawings.push(c.toDataURL());
   }
   eq(new Set(drawings).size===6,'each family draws a different constellation');
   s.cups.push({m:1,gold:true,wins:3});m='Journal';render();$('new-run').click();eq(endQueued,'armed');
   $('tab-Home').click();$('tab-Journal').click();$('new-run').click();
   eq(s.run===1&&endQueued,'navigation revoked stale reset');
   $('new-run').click();eq(s.run===2&&s.team.length===0&&s.nightSky.length===3,'confirmed restart preserves constellation archive');
   return {firstDay:base,distinctSilhouettes:6,history:s.nightSky.length,allThreeAids:true,staleResetRevoked:true};
  });
  assert.deepEqual(request,[]);assert.deepEqual(errors,[]);
  console.log(JSON.stringify({...proof,standaloneOffline:true,touchViewport:390,reducedMotion:true,reloaded:true}));
 }finally{await b.close();fs.rmSync(dir,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1});
