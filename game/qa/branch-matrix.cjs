const {chromium}=require('playwright-core'), assert=require('node:assert/strict'), {pathToFileURL}=require('node:url'), {resolve}=require('node:path');
(async()=>{
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'});
 try {
  const cases=[['Grovewarden','Thunderbloom','Reedglass'],['Kilnheart','Stormdrum','Glasswing'],['Tidemantle','Prism Ray','Farcurrent']];
  const moves=['garden','play','explore'];
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){
   const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(resolve('site/index.html')).href);
   const click=id=>page.locator('#'+id).click();
   await click('hatch');
   async function habit(n,k){for(let i=0;i<n;i++){await click(moves[k]);if(i%2||i===n-1){await click('feed');await click('rest');}}}
   await habit(5,a);await click('evolve');await habit(6,b);await click('evolve');assert.match(await page.locator('#form').textContent(),new RegExp(cases[a][b]));
   await click('place-'+a);await click('expedition');
   const target=a===b?(a+1)%3:b;
   await click('place-'+target);
   if(a===b){await click('expedition');assert.match(await page.locator('#expedition-log').textContent(),/matching second ability/);await click('bond');}
   await click('expedition');await click('finish');assert.match(await page.locator('#world-note').textContent(),/is awake/);
   assert.deepEqual(errors,[]);await page.close();console.log('Verified',cases[a][b]);
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
