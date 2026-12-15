const {chromium}=require('playwright-core'), a=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{resolve}=require('node:path');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_PATH??'/tmp/chromium'});try{
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(pathToFileURL(resolve('site/index.html')).href);
 const test=await p.evaluate(()=>{
   const picked=[];
   for(const alpha of [0,1,2,'X','B'])for(let beta=0;beta<3;beta++){
    s=blank();Object.assign(s,{n:'Specimen',stage:2,form:typeof alpha==='number'?groups[alpha]:'R',kin:typeof alpha==='number'?alpha:0,xp:7,trust:alpha==='B'?89:52,joy:alpha==='B'?82:63,grudge:alpha==='X'?40:0});
    s.phase[beta]=4;s.last=beta;evolve();
    const expect=(typeof alpha==='number'?groups[alpha]:alpha)+groups[beta];
    if(s.form!==expect||!$('form').textContent.includes(species[expect][0]))throw Error('wrong form '+expect);
    picked.push(s.form);
   }
   let outcomes=0;
   for(let i=0;i<events.length;i++)for(let c=0;c<2;c++){
    s=blank();Object.assign(s,{n:'Specimen',stage:1,form:'Wick',event:i});screen='roam';render();
    $('event-'+c).click();
    if(s.history[0]?.i!==i||s.history[0]?.c!==c||s.event!==null||!Number.isFinite(s.trust)||!s.trained.every(Number.isFinite)||$('notice').textContent!==events[i][4+c])throw Error('bad outcome '+i+':'+c);outcomes++;
   }
   s=blank();Object.assign(s,{n:'Oar',stage:1,form:'Wick'});s.day=8;
   while(maybeEvent(true))chooseEvent(0);
   if(new Set(s.history.map(x=>x.i)).size!==24)throw Error('repeat or missing event');
   return {forms:picked,events:events.length,outcomes};
 });
 a.equal(new Set(test.forms).size,15);a.equal(test.outcomes,48);a.deepEqual(errs,[]);console.log(test);
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
