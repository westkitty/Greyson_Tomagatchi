const assert=require('node:assert/strict');
exports.journey=async(page,touch)=>{
 const hit=id=>page.locator('#'+id)[touch?'tap':'click']();
 const read=id=>page.locator('#'+id).textContent();
 const st=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lantern-expedition-v3')));
 await hit('egg-0');await page.locator('#pet-name').fill('Tempest');await hit('hatch');
 assert.match(await read('screen-name'),/Tempest · Bristlekit/);
 await hit('tab-Lab');assert.equal(await page.locator('#drill-1').isEnabled(),true);assert.equal(await page.locator('#drill-2').isEnabled(),false);
 await hit('drill-0');for(let i=0;i<5;i++){const k=(await read('game-hint')).match(/nest: (LEFT|MID|RIGHT)/)[1];await hit('game-'+['LEFT','MID','RIGHT'].indexOf(k));}
 await hit('tab-Board');await hit('quest-0');
 for(let i=0;i<3;i++){
  await hit('tab-Home');await hit('care-Rest');await hit('care-Feed');await hit('tab-Map');
  await hit('region-'+i);await hit('travel');
  await hit('event-0');await hit('start-field');
  if(i===1){const chord=(await read('game-hint')).replace('Memorize: ','').split(' · ');await hit('memorized');for(const x of chord)await hit('game-'+['LEFT','MID','RIGHT'].indexOf(x));}
  else for(let j=0;j<5;j++){const k=(await read('game-hint')).match(/(LEFT|MID|RIGHT)/)[1];await hit('game-'+['LEFT','MID','RIGHT'].indexOf(k));}
  assert.match(await read('note'),/Clear!/);
 }
 await hit('tab-Board');await hit('quest-0');assert.match(await read('note'),/Trail Rations/);
 await hit('show-eggs');await hit('egg-1');await page.locator('#pet-name').fill('Halo');await hit('hatch');
 assert.equal((await st()).team.length,2);
 await hit('select-0');await hit('grow');assert.equal((await st()).team[0].stage,2);
 await hit('tab-Lab');assert.equal(await page.locator('#drill-3').isEnabled(),true);assert.equal(await page.locator('#drill-4').isEnabled(),false);
 await hit('tab-Journal');assert.match(await read('panel'),/Circuit Choir/);
 await hit('day');await hit('day');await hit('day');await hit('day');
 const before=await st();assert.ok(before.team[0].grudge>0);await hit('tab-Home');await hit('care-Clean');assert.equal((await st()).team[0].mess,0);
 await page.reload();assert.equal((await st()).team.length,2);assert.equal((await st()).mastered.length,3);
};
