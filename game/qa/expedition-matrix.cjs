const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{resolve}=require('node:path');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_PATH??'/tmp/chromium'});try{
 const p=await b.newPage({reducedMotion:'reduce'}), errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(pathToFileURL(resolve('site/index.html')).href);
 const proof=await p.evaluate(()=>{
 const eq=(v,k)=>{if(!v)throw Error(k);};
 s=blank();s.team=[pet(0,'Trace'),pet(1,'Beacon')];s.eggsUnlocked=2;
 s.team[0].stage=3;s.team[0].branch=0;weekData();s.weekState[1].claims=[2];
 const forms=new Set();for(let f=0;f<6;f++)for(let j=1;j<=3;j++)for(let k=0;k<(j===1?1:j===2?3:9);k++)forms.add(species({family:f,stage:j,branch:k}));
 eq(forms.size===78,'Form collisions');
 const visited=[];
 for(let r=0;r<12;r++){
  if(r===8){eq(s.eggsUnlocked===3,'Third slot not unlocked');$('show-eggs').click();$('egg-2').click();$('pet-name').value='Glass';$('hatch').click();eq(s.team.length===3,'Third egg not hatched');$('select-0').click();}
  const c=active();c.energy=100;c.food=100;
  m='Map';activeNode=r;expedition(r);eq(s.visited.includes(r),'Reach '+r);if(s.pending)respond(0);c.energy=100;c.food=100;
  startGame('Map',r);eq(game?.i===r,'Start '+r);
  if(game.type==='memory')game.phase='live';
  for(let i=0;game&&i<40;i++){
   const k=game,q=k.seq[k.p]??0,t=k.type;
   if(t==='charge'){if(k.cur===k.target)inGame(2);else if(k.cur<k.target)inGame(1);else inGame(0);}
   else if(t==='budget')inGame(k.target-k.cur>=4?2:k.target-k.cur>=2?1:0);
   else if(t==='toggle')inGame([3,5,6].indexOf(k.target));
   else if(t==='timing'){k.t=performance.now()-(k.p%2?38:68)*11;inGame(0);}
   else if(t==='balance')inGame(k.sway>1?0:k.sway< -1?2:1);
   else if(t==='ice'){inGame(q);inGame(q);}
   else if(t==='cipher')inGame(2-q);
   else if(t==='ensemble')inGame((q+(k.p%2?2:1))%3);
   else inGame(q);
  }
  eq(s.mastered.includes(r),'Clear '+r);visited.push(places[r][0]);
 }
 let branches=0;
 for(let f=0;f<6;f++)for(let d=0;d<9;d++){
  s.team[0]=pet(f,'Test');let c=s.team[0];Object.assign(c,{stage:2,xp:7,trust:d<3?90:58,joy:84,grudge:d>=6?38:0});c.aff[d%3]=9;grow();eq(c.branch===d&&c.stage===3,'Evolution '+d);branches++;
 }
 let outcomes=0;
 for(let i=0;i<24;i++)for(let j=0;j<2;j++){
  const c=active();c.trust=48;c.grudge=0;c.energy=75;s.pending={i,weather:places[i>>1][3]};respond(j);
  eq(s.events.at(-1).i===i&&s.events.at(-1).c===j&&Number.isFinite(c.energy),'Event '+i);outcomes++;
 }
 s.day=30;s.cups=[];s.cup=null;s.team[0].stats=[25,25,25];s.team[1].stats=[25,25,25];s.team[2].stats=[25,25,25];m='Cup';enterCup();
 $('select-1').click();$('select-2').click();eq(s.active===1,'Tag once');
 for(let i=0;s.cup&&i<8;i++){const q=s.cup;bout((q.month+q.stage+q.turn*2+1)%3);}
 eq(s.cups[0]?.gold,'Cup win');
 s.day=60;enterCup();eq(s.cup.month===2,'Month two re-entry');
 s.cup=null;const oldseed=s.seed;m='Journal';render();$('new-run').click();$('new-run').click();eq(s.run===2&&!s.team.length&&s.seed!==oldseed&&s.summaries[0].places===12&&s.forms.length>0,'Preserved old crew and forms on replay');
 return {forms:forms.size,visited,branches,outcomes};
 });assert.equal(proof.branches,54);assert.equal(proof.outcomes,48);assert.deepEqual(errors,[]);console.log(JSON.stringify(proof));
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
