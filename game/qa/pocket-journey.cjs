const assert=require('node:assert/strict');
exports.journey=async (page,touch)=>{
 const hit=id=>page.locator('#'+id)[touch?'tap':'click']();
 const txt=id=>page.locator('#'+id).textContent();
 await page.fill('#pet-name','Mote');await hit('hatch');
 assert.match(await txt('form'),/Mote · Wickling/);
 await hit('nap');await hit('nap');await hit('nap');
 assert.match(await txt('notice'),/old mess/);
 const get=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lantern-pocket-v2')));
 const dirty=await get();assert.ok(dirty.grudge>=7&&dirty.trust<48);
 await hit('clean');const clean=await get();assert.ok(!clean.mess&&clean.trust>dirty.trust&&clean.grudge<dirty.grudge);
 await hit('tab-train');await hit('drill-1');
 for(let n=0;n<7;n++){const m=(await txt('view')).match(/Cue: (LEFT|UP|RIGHT)/);await hit('mini-'+['LEFT','UP','RIGHT'].indexOf(m[1]));}
 assert.match(await txt('notice'),/7\/7/);
 await hit('drill-2');
 const seq=(await txt('view')).match(/Remember: ((?:LEFT|UP|RIGHT)(?: · (?:LEFT|UP|RIGHT)){4})/)[1].split(' · ');await hit('remember');
 for(const x of seq)await hit('mini-'+['LEFT','UP','RIGHT'].indexOf(x));
 assert.match(await txt('notice'),/5\/5/);
 await hit('drill-0');for(let n=0;n<3;n++)await hit('mini-0');
 assert.match(await txt('notice'),/Pulse Timing: \d\/3/);
 await hit('tab-care');await hit('feed');await hit('rest');await hit('clean');
 await hit('tab-roam');if(await page.locator('#event-0').count())await hit('event-0');
 await hit('roam-0');assert.ok(await page.locator('#event-0').count());await hit('event-0');
 await hit('roam-0');if(await page.locator('#event-1').count())await hit('event-1');
 await hit('tab-care');assert.ok((await get()).xp>=5,JSON.stringify(await get()));await hit('evolve');assert.match(await txt('form'),/Rootbell|Coilsprite|Kitefin/);
 for(let i=0;i<35&&!/DAY 30\//.test(await txt('date'));i++){await hit('feed');await hit('clean');await hit('nap');}
 assert.match(await txt('date'),/M1 · DAY 30/);
 await hit('tab-cup');await hit('register');
 let n=0;while(await page.locator('#bout-0').count()&&n++<15){const s=await get(),j=(s.match.r+s.match.t*2+s.match.m+1)%3;await hit('bout-'+j);}
 assert.match(await txt('notice'),/wins the Tide Cup/);
 for(let i=0;i<30;i++){await hit('tab-care');await hit('feed');await hit('rest');await hit('clean');await hit('nap');}
 assert.match(await txt('date'),/M2 · DAY 30/);await hit('tab-cup');assert.equal(await page.locator('#register').isEnabled(),true);
 await page.reload();const s=await get();assert.equal(s.n,'Mote');assert.equal(s.cups[0].gold,true);assert.ok(s.history.length>=1);
};
