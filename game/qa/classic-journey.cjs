const assert = require('node:assert/strict');
exports.journey=async(page,touch)=>{
 const hit=(id)=>page.locator('#'+id)[touch?'tap':'click']();
 const read=id=>page.locator('#'+id).textContent();
 await page.fill('#name','Mote'); await hit('hatch');
 assert.match(await read('form'),/Mote.*Wickling/);
 for(let n=0;n<5;n++){await hit('garden');if(n===2)await hit('feed');}
 await hit('evolve');assert.match(await read('form'),/Rootbell/);
 await hit('rest');for(let n=0;n<6;n++){await hit('play');if(n%2===1){await hit('rest');await hit('feed');}}
 await hit('evolve');assert.match(await read('form'),/Thunderbloom/);
 await hit('place-0');await hit('expedition');assert.match(await read('expedition-log'),/First lantern/);
 await hit('place-1');await hit('expedition');await hit('finish');
 assert.match(await read('world-note'),/Lantern Below is awake/);
 await page.reload();assert.match(await read('form'),/Mote.*Thunderbloom/);
 assert.match(await read('world-note'),/Lantern Below is awake/);
 await hit('journal');assert.match(await read('journal-list'),/Thunderbloom/);
 await hit('lineage');await hit('confirm-lineage');
 assert.match(await read('form'),/Unlit Egg/);
 await hit('journal');assert.match(await read('journal-list'),/Sheltered partners: Mote \(Thunderbloom\)/);await hit('close-journal');
};
