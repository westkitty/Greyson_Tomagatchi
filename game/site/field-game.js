'use strict';
const $=id=>document.getElementById(id), P=$('panel'), cv=$('field'), ctx=cv.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const SK='lantern-expedition-v3', modeNames=['Home','Map','Lab','Board','Cup','Journal','Satchel'],L=window.FieldLedger,N=window.FieldNight,A=window.FieldAtelier;
const eggs=[
 ['Bristle','Cloud lynx','Static','Wind','Bold','Hates being carried. Will confront a thunderhead for you.','Bristlekit','Arc Prowler','Stormmane','Flashgorge','Skybreaker'],
 ['Veil','Copper moth','Light','Static','Shy','Hides behind its own wings, then makes an entrance anyway.','Veilgrub','Signal Silker','Dawnloom','Coilmoth','Halo Atlas'],
 ['Gill','Glass axolotl','Stone','Tide','Gentle','Returns dropped things to the exact place you dropped them.','Gillbud','Glass Skater','Flintgill','Floodmason','Deepglass'],
 ['Orchid','Orchid mantis','Root','Light','Proud','Accepts applause as a natural feature of the weather.','Orchidpin','Bladepetal','Graftblade','Prism Orchid','Crown Mantid'],
 ['Cairn','Basalt tortoise','Stone','Root','Steady','Won’t hurry for a crowd. Will hurry for a friend.','Cairnlet','Bastionback','Terravault','Thorn Crawler','Worldshell'],
 ['Wake','Flying shoal ray','Tide','Wind','Curious','Inspects each open door twice, from opposite sides.','Wakelet','Kitefoil','Tidespan','Windwake','Horizon Ray']
];
const roots=[['Scout','Vanguard','Keeper'],['Seeker','Striker','Warden']];
const talent=['Focus','Force','Flow'], move=['Ward','Drive','Feint'], weatherList=['Clear','Rain','Static','Fog','Aurora'];
const places=[
 ['Silt Nursery','Quiet Hatching','sensor','Rain','Root','The mud remembers the last shape that stood in it.'],
 ['Glass Choir','Chord Ladder','memory','Static','Light','Each empty arch hums a different note.'],
 ['Root Archive','Root Weave','route','Rain','Root','A library grows downward into a second sky.'],
 ['Copper Rapids','Copper Ferry','balance','Rain','Tide','Ride the slack water between old copper pilings.'],
 ['Relay Orchard','Clean the Bus','sort','Static','Static','Glitch fruit goes dark when you wire it backwards.'],
 ['Hollow Reef','Pressure Dive','charge','Fog','Tide','Below the foam, light is a finite thing.'],
 ['Static Canopy','Kite Intercept','timing','Static','Wind','The safest branch is never the first one you see.'],
 ['Bell Dunes','Sandglass Ledger','budget','Clear','Stone','Glass clocks fall out of the dunes at noon.'],
 ['Prism Fens','Refraction Lock','toggle','Fog','Light','Each lever redirects two beams. The fog bends a third.'],
 ['Iron Glacier','Ice Traverse','ice','Fog','Stone','Echo twice before trusting a white bridge.'],
 ['Archive of Teeth','Bitwise Gate','cipher','Static','Root','A gate grown from code now thinks it is an animal.'],
 ['Aurora Crown','Catch the Dawn','ensemble','Aurora','Wind','The sky opens its smallest window here.']
];
const events=[
 ['The Shell Knocks Back','A second heartbeat answers from the mud.','Listen first','Lift it into the light'],
 ['Mirror with No Keeper','The water reflects your partner as someone it hasn’t grown into.','Wave to it','Follow its outline'],
 ['The Fallen Bell','A bell has fallen, but its note is still hanging in the arch.','Recover the note','Carry back the bell'],
 ['Moths at the Windows','A whole migrating swarm paints the arch in copper.','Guide them out','Trace their patterns'],
 ['The Seed Flood','The nursery ferns fill with seeds the size of teaspoons.','Save the smallest','Build a runoff bed'],
 ['The Root Door','A root asks a question by tapping three times.','Tap an answer','Wait for a second knock'],
 ['Conduit in the Current','A loose cable is writing bright lines in the water.','Call a partner over','Mark the hazard from shore'],
 ['Copper Ferry Stuck','The ferryman forgot to shore up the last plank.','Share the load','Make a second crossing'],
 ['Bolt on a Leash','A small lightning bolt follows a ranger’s whistle.','Lead it to a relay','Give it back to the sky'],
 ['Fruit Out of Bounds','A fallen fruit keeps returning to the orchard grid.','Catch its rhythm','Make a place for it'],
 ['Cloud Inside a Reef','A cloud slips out of a sunken house, still full of rain.','Shelter it','Follow its shadow'],
 ['The Undertow Blinks','A living eye opens in the current and holds perfectly still.','Watch beside it','Slide a light across'],
 ['Kite on an Antler','A stranded kite hums like a generator.','Untangle it together','Let it fly free'],
 ['Under One Bramble','A squall sends three travelers to the same thorn shelter.','Make room for them','Brace the entrance'],
 ['Hourglass Leak','Silver sand climbs out of a crack instead of falling.','Save some sand','Trace the hour it skipped'],
 ['The Procession Returns','The same procession returns, older by a season.','Walk a way with them','Ring them onward'],
 ['Prism in a Trap','A prism has woven a net of light around itself.','Redirect the beams','Shade the whole net'],
 ['The Frog Choir Objects','Five frogs cut off at once when they spot you.','Join quietly','Give them a stage'],
 ['A Tremor in the Ice','A tremor carries a warning one heartbeat ahead.','Relay the warning','Read the fracture'],
 ['The Glacier Gives Back','The ice pushes a long-lost keepsake into the sun.','Return the keepsake','Ask how it got there'],
 ['The Tooth Gate','The teeth of a gate retract when you say a partner’s name.','Call the whole team','Wait until it opens'],
 ['Errant Code','An obsolete line of code wants a body.','Give it a seed','Teach it a signal'],
 ['Courier of the Aurora','A letter falls from a ribbon of light without burning.','Carry it home','Read the heading'],
 ['Crown Eclipse','The sky briefly has a missing arc. Your team can hold it open.','Share the full light','Let the dawn arrive slowly']
];
const cut=(n,m=100)=>Math.max(0,Math.min(m,n)), choiceName=(c)=>c.nick||eggs[c.family][0];
const species=(c)=>{const f=eggs[c.family];if(c.stage===1)return f[6];if(c.stage===2)return f[7]+' · '+roots[0][c.branch%3];return f[8+c.branch%3]+' '+['Harmonic','Forged','Nightbound'][Math.floor(c.branch/3)];};
const elements=c=>[eggs[c.family][2],...(c.stage>=2?[eggs[c.family][3]]:[])];
const stateMood=c=>c.grudge>=32?'Resentful':c.trust>=77?'Attached':c.trust<34?'Wary':c.joy<32?'Low':eggs[c.family][4];
function pet(f,n){return {family:f,nick:n,stage:1,branch:0,trust:50,grudge:0,joy:62,food:78,energy:83,mess:0,age:0,stats:[1,1,1],aff:[0,0,0],last:0,xp:0,mem:[]};}
function blank(){return {v:3,day:1,bell:0,team:[],active:0,preview:0,loc:0,visited:[],mastered:[],events:[],pending:null,alerts:[],sound:false,weekState:{},cup:null,cups:[],eggsUnlocked:1,forms:[],marks:0,trace:[],legacy:null,seed:47,run:1,summaries:[],pack:{},relics:[],cacheDays:[],fieldLog:[],earned:0};}
let s=blank(),saveOK=true;
try{const o=JSON.parse(localStorage.getItem(SK));if(o?.v===3&&Array.isArray(o.team)&&Array.isArray(o.forms)&&Number.isFinite(o.day))s=o;else{const p=JSON.parse(localStorage.getItem('lantern-pocket-v2'));if(p?.n)s.legacy={name:String(p.n).slice(0,20),form:String(p.form).slice(0,8)};}}catch{saveOK=false;}
s.run??=1;s.summaries??=[];L.ensure(s);N.ensure(s);
let endQueued=false, watchPick=null, watchReveal=-Infinity;
let m=s.cup?'Cup':'Home', game=null, note=s.team.length?'The tide map is up. Pick a trail, or check on your crew.':'Choose an egg. Shape and element don’t always agree here.';
let pose='idle',actionAt=0,activeNode=0,crewFX=null,outcomeFX=null;
const active=()=>s.team[s.active], count=(a)=>a.length, week=()=>Math.floor((s.day-1)/7)+1, month=()=>Math.floor((s.day-1)/30)+1, date=()=>((s.day-1)%30)+1;
const wx=(d=s.day)=>weatherList[(Math.floor(d*3/2)+s.seed)%5];
function put(){try{localStorage.setItem(SK,JSON.stringify(s));}catch{saveOK=false;}}
function mood(c,t){c.trust=cut(c.trust+t);if(t<0)c.grudge=cut(c.grudge-t);if(t>=4)c.grudge=cut(c.grudge-2);}
function remember(c,t){c.mem=[...c.mem,t].slice(-5);}
function trace(text){s.trace=[...s.trace,text].slice(-12);}
function act(p){pose=p;actionAt=performance.now();}
function say(text,p){note=text;if(p)act(p);put();render();}
function mark(c,i,n){c.stats[i]=cut(c.stats[i]+n,45);c.aff[i]+=n;c.last=i;c.xp++;}
function best(c){const hi=Math.max(...c.aff);return c.aff[c.last]===hi?c.last:c.aff.indexOf(hi);}
function rememberForm(c){const k=c.family+':'+c.stage+':'+c.branch;if(!s.forms.includes(k))s.forms.push(k);}
function ready(c){return c.stage<3&&c.xp>=(c.stage===1?5:7);}
function egg(f){s.preview=f;put();render();}
function hatch(){
 if(s.team.length>=3||s.team.length>=s.eggsUnlocked)return;
 const f=s.preview;
 if(s.team.some(c=>c.family===f)){say('This lineage already shares the nest. Choose another egg.');return;}
 const n=$('pet-name')?.value.trim().slice(0,19)||eggs[f][0];
 const c=pet(f,n);if(!s.team.length){L.gain(s,'ration',2);L.gain(s,'battery');}s.hatchTray=false;s.team.push(c);s.active=s.team.length-1;rememberForm(c);trace(n+' hatched on day '+s.day);ping(488);
 say(n+' breaks the shell and tests the world with '+['both paws','one antenna','a glassy toe','a folded petal','a stubborn snout','the tip of a wing'][f]+'.','evolve');
}
function grow(){
 const c=active();if(!c||!ready(c))return;
 const b=best(c);
 if(c.stage===1){c.stage=2;c.branch=b;}
 else {c.stage=3;c.branch=b+3*(c.grudge>=32?2:c.trust>=76&&c.joy>=62?0:1);}
 c.aff=[0,0,0];c.xp=0;rememberForm(c);remember(c,'Grew into '+species(c)+'.');trace(choiceName(c)+' grew on day '+s.day);ping(615);
 say(choiceName(c)+' became '+species(c)+'. '+(c.stage===3?['It trusts the hand that kept showing up.','Its strongest habit is written into its body.','It wears the distance it learned to keep.'][Math.floor(c.branch/3)]:'The first training trait took the lead.'),'evolve');
}
function dayTick(n=1){
 s.bell+=n;if(s.bell<3)return;s.bell=0;const oldWeek=week();s.day++;if(week()>oldWeek)weekData();
 for(const c of s.team){
  c.food=cut(c.food-12);c.energy=cut(c.energy-2);c.joy=cut(c.joy-4);
  if(c.food>22&&s.day%2===0)c.mess=cut(c.mess+1,3);
  if(c.mess&&++c.age>=2){mood(c,-7);c.joy=cut(c.joy-6);if(c.age===2)remember(c,'Remembers being left in a dirty nest.');}
  if(c.food<16){mood(c,-3);c.joy=cut(c.joy-3);}
  if(wx()==='Static')c.joy=cut(c.joy+(elements(c).includes('Static')?9:-5));
  if(wx()==='Rain')c.joy=cut(c.joy+(elements(c).includes('Tide')||elements(c).includes('Root')?6:-3));
  if(wx()==='Fog')c.joy=cut(c.joy+(c.family===1?7:-2));
  if(wx()==='Aurora')c.joy=cut(c.joy+5);
 }
}
function next(){
 if(!s.team.length||game||s.cup)return;dayTick(3-s.bell);
 for(const c of s.team)c.energy=cut(c.energy+29);
 const late=s.team.find(c=>c.mess&&c.age>=2);
 say(late?choiceName(late)+' backs away. An old mess is starting to matter.':'Day '+date()+' rolls in with '+wx().toLowerCase()+'. The route forecast has changed.','sleep');
}
function care(k){
 const c=active();if(!c||game||s.cup)return;
 const style=eggs[c.family];const foodText=['cracks the shell loudly on purpose.','hides a piece under its wing.','returns the pits to an empty dish.','sorts the pieces by color before eating.','savors each bite and refuses to hurry.','holds the berry up to the light before eating.'][c.family];
 if(k==='Feed'){if(c.food>83){say('They refuse a second serving.');return;}c.food=cut(c.food+37);c.joy=cut(c.joy+4);mood(c,2);say(choiceName(c)+' '+foodText+bondMoment(c,'feed','You brought food when it was hungry.'),'feed');}
 if(k==='Rest'){const was=c.energy, aid=was<100&&N.spend(s,'hearth');c.energy=cut(c.energy+45+(aid?18:0));if(aid)c.joy=cut(c.joy+8);
  say(choiceName(c)+' tucks itself against the warm battery hatch.'+(was<70?bondMoment(c,'rest','You stopped to rest before pushing on.') : '')+(aid?' Hearthlight warms the nest.':''),'sleep');}
 if(k==='Clean'){if(!c.mess){say('This nest is already clean.');return;}c.mess=0;c.age=0;mood(c,9);c.joy=cut(c.joy+9);remember(c,'You cleaned its nest.');s.marks++;say('Clean nest. Trust rises; grudge eases.'+bondMoment(c,'care','You took care of the nest.'),'clean');}
 if(k==='Bond'){if(c.age>=3||c.food<15){say('They won’t settle. Tend to the basics first.');return;}const response=['pushes against your elbow and pretends it didn’t.','waits for your hand to stop moving, then climbs on.','returns a pebble it’s been keeping for you.','offers its favorite petal without looking at you.','moves one inch closer. That’s a lot, coming from them.','brings something shiny and wants to know what you think.'][c.family];mood(c,7+(c.family===1||c.family===4?2:0));c.joy=cut(c.joy+8);remember(c,response);const bondText=bondMoment(c,'sit','You made time to sit together.');dayTick();say(choiceName(c)+' '+response+bondText,'bond');}
}
const gestures=[
 ['taps one paw against the window.','backs up and pounces on your shadow.','pushes its forehead into your hand.'],
 ['flicks an antenna toward you.','draws a little spiral with its wings.','lands so softly you barely feel it.'],
 ['blows you two uneven bubbles.','pushes a pebble toward your finger.','tucks its gills and settles nearby.'],
 ['waves a leaf like a tiny flag.','opens one petal, then another.','puts its favorite petal against the glass.'],
 ['peers out from one side of its shell.','leans just far enough to touch your shadow.','drops its nose onto your waiting palm.'],
 ['traces a sunbeam around your finger.','turns and shows you its bright side.','floats beside you until you both go still.']
];
let gestureCount=0, greetedAt=-Infinity, trainingPick=0;
function greet(){
 const c=active(), now=performance.now();if(m!=='Home'||!c||s.hatchTray||game||s.cup||now-greetedAt<450)return;
 greetedAt=now;const shy=c.grudge>=32||c.trust<34||c.food<15;
 const k=(gestureCount++ + c.family+s.day)%3;
 const msg=shy?'watches from a step back. Give it room.':gestures[c.family][c.trust>=77?k:Math.min(k,1)];
 say(choiceName(c)+' '+msg+(shy?'':bondMoment(c,'hello','Came to the window to say hello.')),shy?'shy':k===2?'bond':'greet');
}
function bondMoment(c,key,description){
 const b=L.bond(s,c,key,description);
 if(!b.up)return '';
 const title=L.ranks[b.level];
 remember(c,'Became '+title.toLowerCase()+'.');
 L.log(s,'Day '+s.day+' · '+choiceName(c)+' became '+title.toLowerCase()+'.');
 return ' Bond milestone: '+title+'.'+award(['','ribbon','battery','seal'][b.level]);
}
function award(k,n=1){
 const given=L.gain(s,k,n);
 if(given)L.log(s,'Day '+s.day+' · Found '+L.items[k][0]+' ×'+given+'.');
 return given?' Satchel +'+given+' '+L.items[k][0]+'.':' Satchel is full for '+L.items[k][0]+'.';
}
const weatherDrop={Clear:'ration',Rain:'dew',Static:'battery',Fog:'prism',Aurora:'ribbon'};
function routeCache(r,w,stage){
 L.ensure(s);const d=s.day;
 s.cacheDays=s.cacheDays.filter(x=>x.d>=d-1);
 if(s.cacheDays.some(x=>x.d===d&&x.r===r)||s.cacheDays.filter(x=>x.d===d).length>=2)return '';
 s.cacheDays.push({d,r});return award(w===places[r][3]?weatherDrop[w]:['ration','battery','dew','prism'][(r+d+stage)%4]);
}
function available(i){return i<3||s.visited.length>=i-2;}
function totalElements(){return new Set(s.team.flatMap(elements));}
const pairs=[
 ['Static','Light','Circuit Choir','Two lights coax a bridge from the dark.'],
 ['Stone','Tide','Breakwater Pair','One holds the rock while one rides the current.'],
 ['Wind','Root','Canopy Pact','One scouts a route while one grows an anchor.']
];
function pairList(){return pairs.filter(([a,b])=>s.team.some((c,i)=>elements(c).includes(a)&&s.team.some((d,j)=>i!==j&&elements(d).includes(b))));}
function routeCost(i,c=active(),w=wx()){return (w===places[i][3]?9:13)-(L.bondRank(c)>=2?2:0)-(s.nightAid==='trail'?4:0);}
function routeText(i){const p=places[i];return p[5]+' · '+routeCost(i)+' energy'+(L.bondRank(active())>=2?' (crew rhythm saves 2)':'')+'. '+(wx()===p[3]?'Prime conditions.':wx(s.day+1)===p[3]?'Prime weather tomorrow.':'Prime in '+p[3]+'.');}
function expedition(i){
 const c=active();if(!c||game||!available(i))return;
 if(s.pending){say('Resolve the current encounter before setting out again.');return;}
 const surge=wx()===places[i][3], cost=routeCost(i,c);
 if(c.energy<cost||c.food<14){say('Rest or feed before leaving.');return;}
 if(i>=9&&!totalElements().has(places[i][4])&&s.team.length<3){say('Deep expedition: bring '+places[i][4]+' or a full three-partner crew.');return;}
 s.loc=i;s.visited=s.visited.includes(i)?s.visited:[...s.visited,i];
 const wayfinder=N.spend(s,'trail');c.energy-=cost;c.food=cut(c.food-8);c.joy=cut(c.joy+(surge?12:5));mark(c,i%3,1);
 const activeWeather=wx(), base=i*2, first=s.events.some(x=>x.i===base), second=s.events.some(x=>x.i===base+1);
 if(!first)s.pending={i:base,weather:activeWeather};
 else if(!second&&(surge||pairList().length||c.stage>=2))s.pending={i:base+1,weather:activeWeather};
 if(s.team.length>=2&&pairList().length&&s.day%3===0&&!s.alerts.some(a=>a.d===s.day)) {
  const combo=pairList()[0];s.alerts.push({d:s.day,k:combo[2]});crewFX={id:combo[2],t:performance.now()};
  s.team.forEach(p=>{mood(p,4);p.joy=cut(p.joy+9);remember(p,combo[2]+' in '+places[i][0]+'.');});s.marks++;
  note=combo[3]+' Crew trust and joy rose.';
 } else if(s.team.length>=2&&s.day%3===1&&!s.alerts.some(a=>a.d===s.day)&&s.team.some(p=>p.grudge>=24)){
  s.alerts.push({d:s.day,k:'Split Signal'});crewFX={id:'Split Signal',t:performance.now()};s.team.forEach(p=>p.joy=cut(p.joy-7));note='Split Signal: two partners argued over the route. Rest or mend trust before the next outing.';
 } else if(s.team.length===3&&s.day%3===2&&!s.alerts.some(a=>a.d===s.day)){
  s.alerts.push({d:s.day,k:'Three Lights'});crewFX={id:'Three Lights',t:performance.now()};s.team.forEach(p=>{p.energy=cut(p.energy+8);remember(p,'Shared a Three Lights lookout.');});s.marks+=2;note='Three Lights: your third partner spots a safe return path. The crew regains energy.';
 } else note='You reached '+places[i][0]+'.'+(s.pending?' An encounter has opened.':' The local challenge is ready.');
 if(wayfinder)note+=' Wayfinder opens a shorter trail.';
 note+=routeCache(i,activeWeather,c.stage)+bondMoment(c,'travel','You explored '+places[i][0]+' together.');
 dayTick();ping(366+i*9);say(note,'play');
}
function respond(i){
 if(!s.pending)return;const {i:j,weather}=s.pending,c=active(), r=j>>1, f=places[r], good=weather===f[3], synergy=pairList().length>0;
 if(i===0){mood(c,6+(synergy?2:0));c.energy=cut(c.energy-(good?1:5));s.marks+=1;if(good)c.joy=cut(c.joy+10);}
 else{mark(c,(r+1)%3,good?3:1);c.joy=cut(c.joy+(good?8:-2));s.marks+=good?2:1;}
 const found=!s.events.some(x=>x.i===j)?award(i===0?'ribbon':weatherDrop[weather]||'battery',good?2:1):'';
 const outcome=events[j][2+i]+'. '+(i===0?'Stayed and helped. Trust rose.':'Investigated. Training improved.')+(good?' The '+weather.toLowerCase()+' opened an extra reward.':i===1?' The weather limited the yield.':'')+(synergy&&i===0?' Your crew’s affinity helped.':'')+found;
 outcomeFX={i:j,t:performance.now(),weather,choice:i};s.events.push({i:j,c:i,d:s.day,w:weather,partner:s.active});s.pending=null;const bondText=bondMoment(c,'encounter','You faced '+events[j][0]+' together.');remember(c,events[j][0]+': '+outcome);trace(events[j][0]+' · '+events[j][2+i]);ping(i?510:440);say(outcome+bondText,'play');
}
const fieldRule={
 sensor:['Tap the hollow nest, not the active ones.','sequence'],memory:['Read the chord, then repeat it from memory.','memory'],
 route:['Lay a route around the rock. Each correct segment extends it.','sequence'],balance:['Keep sway near center as gusts push the deck.','balance'],
 sort:['Send warm crystals left, green center, and cold right.','sort'],charge:['Build pressure without overshooting the target.','charge'],
 timing:['Catch the passing kite when the gate lights up.','timing'],budget:['Spend exactly the supplied number of sand beads.','budget'],
 toggle:['Flip the beams until all three match the target.','toggle'],ice:['Test each tile, then cross on the one that rings true.','ice'],
 cipher:['Invert each code digit before returning it.','cipher'],ensemble:['Answer the chord in order, rotating colors between beats.','ensemble']
};
const drills=[
 ['Nose Tap','sensor','Focus'],['Pebble Roll','balance','Force'],['Echo Call','memory','Flow'],
 ['Magnet Pull','charge','Force'],['Mirror Step','cipher','Focus'],['Twin Relay','ensemble','Flow']
];
function startGame(kind,i){
 const c=active();if(!c||game||s.cup||c.energy<11||c.food<12){say('Feed or rest before starting a challenge.');return;}
 const isLab=kind==='Lab';if(isLab&&i>=c.stage*2)return;
 const type=isLab?drills[i][1]:places[i][2], rule=fieldRule[type], level=c.stage+(isLab?0:i>=8?1:0);
 const phase=type==='memory'?'preview':'live', count=4+level;
 const seq=Array.from({length:count},(_,j)=>(j*j+i+Math.floor(j/2)+s.day*3+s.events.length)%3);
 const t=performance.now();game={kind,i,type,level,phase,seq,p:0,hits:0,errors:0,limit:count,t,aim:1,target:8+level,cur:0,bits:0,last:'',meter:0,colors:0};
 if(type==='budget')game.target=7+level;
 if(type==='charge')game.target=6+2*level;
 if(type==='toggle'){game.target=[3,5,6][(i+s.day)%3];game.bits=0;}
 if(type==='ice')game.peek=-1;
 if(type==='balance')game.sway=3+level;
 if(type==='sensor')game.last='Listen for the quiet slot.';
 say((isLab?drills[i][0]:places[i][1])+' at difficulty '+level+'. '+rule[0],'train');
}
function done(success){
 if(!game)return;const k=game,c=active(),lab=k.kind==='Lab';game=null;
 c.energy=cut(c.energy-11);c.food=cut(c.food-6);
 if(success){
  const i=lab?[0,1,2,1,0,2][k.i]:k.i%3;let payoff='';
  const preference=[1,2,0,0,1,2][c.family];
  const resolve=N.spend(s,'brave'), gain=(lab?Math.min(4,k.level+1):wx()===places[k.i][3]?4:2)+(i===preference?1:0)+(resolve?2:0);if(resolve)payoff+=' Bright Resolve adds 2.';mark(c,i,gain);mood(c,2);c.joy=cut(c.joy+10);
  if(!lab&&!s.mastered.includes(k.i)){s.mastered.push(k.i);s.marks+=2;if(L.relic(s,k.i)){payoff=' Relic: '+L.relics[k.i]+'.';L.log(s,'Earned the '+L.relics[k.i]+'.');}payoff+=award('seal');trace('Mastered '+places[k.i][1]);if(s.mastered.length===12){crewFX={id:'Three Lights',t:performance.now()};trace('Opened the Aurora Crown: all 12 challenges cleared.');}}
  s.marks++;if(s.mastered.length>=3||s.cups.some(c=>c.gold))s.eggsUnlocked=Math.max(s.eggsUnlocked,2);
  if(s.mastered.length>=8&&Object.values(s.weekState).some(q=>q.claims?.length))s.eggsUnlocked=3;
  payoff+=bondMoment(c,'training','Together you cleared '+(lab?drills[k.i][0]:places[k.i][1])+'.');
  dayTick();ping(615);say('Clear! '+talent[i]+' +'+gain+'.'+(ready(c)?' Evolution is ready.':'')+(!lab&&s.mastered.length===12?' The Aurora Crown is open; start a new weather seed from the journal whenever you’re ready.':'')+payoff,payoff?'gift':'play');
 }else{c.joy=cut(c.joy-2);dayTick();say('Not cleared. Your partner can try again with what it learned.','hurt');}
}
const words=['LEFT','MID','RIGHT'];
function onBeat(t=performance.now()){return ((t-(game?.t??t))/11)%100;}
function gameHelp(k){
 const cur=k.seq[k.p]??0, type=k.type;
 if(k.phase==='preview')return 'Memorize: '+k.seq.map(n=>words[n]).join(' · ');
 if(type==='memory')return 'From memory: note '+(k.p+1)+' of '+k.limit;
 if(type==='sensor')return 'Quiet nest: '+words[cur]+'.';
 if(type==='route')return 'Open segment: '+words[cur]+'. The other paths hit stone.';
 if(type==='sort')return 'Sort this crystal: '+['warm → left','green → mid','cold → right'][cur]+'.';
 if(type==='cipher')return 'Code from the gate: '+['0 · LEFT','1 · MID','2 · RIGHT'][cur]+'. Invert 0↔2. Leave 1 unchanged.';
 if(type==='ensemble')return 'Play '+words[cur]+' shifted '+(k.p%2?'two positions':'one position')+' right (wrap at the edge).';
 if(type==='balance')return 'Deck sway '+k.sway+' / limit ±'+(7+k.level)+'. Aim for 0.';
 if(type==='charge')return 'Pressure '+k.cur+' / target '+k.target+'. Vent −2, pump +3, seal when exact.';
 if(type==='timing')return 'Catch inside the bright band. Hit '+k.hits+'/'+Math.max(2,k.level)+'. Misses '+k.errors+'/4.';
 if(type==='budget')return k.cur+' / '+k.target+' sand beads. Spend 1, 2, or 4. Exact or bust.';
 if(type==='toggle')return 'Beams '+k.bits.toString(2).padStart(3,'0')+' → '+k.target.toString(2).padStart(3,'0')+'. Toggle flips a pair.';
 if(type==='ice')return (k.peek<0?'Test a tile first.':k.peek===cur?'That tile rings clear. Test it again to cross.':'That tile sounds brittle. Try another.')+' Span '+(k.p+1)+'/'+k.limit+'.';
}
function inGame(i){
 const k=game;if(!k||k.phase==='preview')return;
 const t=k.type, cur=k.seq[k.p]??0;
 let yes=false, step=true;
 if(t==='sensor'||t==='route'||t==='memory'||t==='sort')yes=i===cur;
 if(t==='cipher')yes=i===2-cur;
 if(t==='ensemble')yes=i===(cur+(k.p%2?2:1))%3;
 if(t==='ice'){
  if(k.peek!==i){k.peek=i;render();return;}yes=i===cur;k.peek=-1;
 }
 if(t==='timing'){
  const target=k.p%2?38:68,tol=Math.max(8,17-2*k.level);
  yes=Math.abs(onBeat()-target)<=tol;if(yes)k.hits++;else k.errors++;k.p++;k.t=performance.now();if(k.errors>=4||k.hits>=Math.max(2,k.level))done(k.hits>=Math.max(2,k.level));else render();return;
 }
 if(t==='balance'){
  k.sway+=([ -3,0,3 ][i])+(cur-1);k.p++;
  if(Math.abs(k.sway)>7+k.level||k.p>=k.limit)done(k.p>=k.limit&&Math.abs(k.sway)<=2);else render();return;
 }
 if(t==='charge'){
  if(i===2){done(k.cur===k.target);return;}
  k.cur=Math.max(0,k.cur+(i===0?-2:3));k.p++;if(k.cur>k.target+3||k.p>14)done(false);else render();return;
 }
 if(t==='budget'){k.cur+=[1,2,4][i];if(k.cur>=k.target)done(k.cur===k.target);else render();return;}
 if(t==='toggle'){
  k.bits^=[3,5,6][i];k.p++;if(k.bits===k.target||k.p>=7)done(k.bits===k.target);else render();return;
 }
 if(!step)return;k.hits+=Number(yes);k.errors+=Number(!yes);k.p++;
 if(k.p===k.limit)done(k.hits>=k.limit-1);else{ping(yes?431:210);render();}
}
function weekData(){
 const n=week(), id=String(n);
 if(!s.weekState[id])s.weekState[id]={seen:s.visited.length,clear:s.mastered.length,event:s.events.length,marks:s.marks,claims:[],accept:[]};
 return s.weekState[id];
}
function quests(){
 const q=weekData(), w=week();
 return [
  ['Map the shifting tide',Math.max(0,s.visited.length-q.seen),w%2?2:1,'new places','Trail Rations'],
  ['Witness what the tide brings',Math.max(0,s.events.length-q.event),2,'encounters','Trust Ribbon'],
  ['Train beyond the nest',Math.max(0,s.marks-q.marks),5+w%3,'field marks','Ranger Seal']
 ];
}
function quest(k){
 const data=weekData(), q=quests()[k];if(data.claims.includes(k))return;
 if(!data.accept.includes(k)){data.accept.push(k);say('Pinned: '+q[0]+'.');return;}
 if(q[1]<q[2])return;
 data.claims.push(k);const c=active();
 if(k===0)s.team.forEach(p=>{p.food=cut(p.food+28);p.energy=cut(p.energy+20);});
 if(k===1&&c){mood(c,12);remember(c,'Wore the weekly Trust Ribbon.');}
 if(k===2){s.marks+=2;s.team.forEach(p=>{p.energy=cut(p.energy+18);});}
 if(s.mastered.length>=8)s.eggsUnlocked=3;
 const present=award(['ration','ribbon','seal'][k],2);trace('Week '+week()+': '+q[0]);ping(575);say('Bulletin reward claimed: '+q[4]+'.'+present,'gift');
}
function enterCup(){
 if(date()!==30||s.cup||s.cups.some(x=>x.m===month())||!s.team.some(c=>c.stage>=2))return;
 s.cup={month:month(),stage:0,turn:0,p:0,e:0,done:[]};
 say('Tide Cup check-in. Choose a lead and a counter.','attack');
}
function bout(i){
 const c=active(),q=s.cup;if(!c||!q)return;
 const foe=(q.month+q.stage+q.turn*2)%3, adv=i===(foe+1)%3?6:i===foe?1:-2;
 const force=c.stats[i]+adv+Math.floor(c.trust/19)-Math.floor(c.grudge/23)+(c.energy<18?-3:0)+(pairList().length?2:0)+(c.stage===3?2:0)+(elements(c).includes(places[s.loc][4])?1:0);
 const opp=5+q.stage*3+Math.min(13,q.month)+(wx()==='Static'?1:0);
 c.energy=cut(c.energy-4);
 const win=force>=opp;q.p+=Number(win);q.e+=Number(!win);q.turn++;
 if(q.p>=2||q.e>=2){
  const cleared=q.p>q.e;q.done.push(cleared);
  if(!cleared||q.stage===2){
   s.cups.push({m:q.month,gold:cleared&&q.stage===2,wins:q.done.filter(Boolean).length});
   if(cleared){s.eggsUnlocked=Math.max(s.eggsUnlocked,2);s.team.forEach(x=>mood(x,6));}
   let prize=cleared?award('seal',2)+award('ribbon',2):'';s.cup=null;trace(cleared?'Won Tide Cup M'+q.month:'Exited Tide Cup M'+q.month);say(cleared?'Tide Cup champion. Your crew hears its names in the rafters.'+prize:'Eliminated; you can enter next month.',cleared?'gift':'hurt');return;
  }
  q.stage++;q.turn=0;q.p=0;q.e=0;note='Next rival steps in.';
 }else note=move[i]+' against '+move[foe]+': '+(win?'won that round.':'lost that round.');
 say(note,win?'attack':'guard');
}
let ac=null;
function ping(f=400){if(!s.sound)return;try{ac??=new AudioContext();ac.resume().catch(()=>{});const t=ac.currentTime;[1,1.49].forEach((n,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f*n;g.gain.setValueAtTime(.036/(i+1),t+i*.035);g.gain.exponentialRampToValueAtTime(.001,t+.19);o.connect(g);g.connect(ac.destination);o.start(t+i*.035);o.stop(t+.22);});}catch{}}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(id,t,a='')=>'<button id="'+id+'" '+a+'>'+esc(t)+'</button>', rows=(a,k='keys')=>'<div class="'+k+'">'+a.join('')+'</div>', metric=(k,v)=>'<span>'+k+' <b>'+esc(v)+'</b></span>';
const canHatch=()=>s.team.length<s.eggsUnlocked&&s.team.length<3;
function eggPanel(){
 const f=eggs[s.preview];
 return '<h2>Choose an egg</h2><p class="muted">Six origins. Each carries one element at hatching and may express a second when it grows.</p>'+rows(eggs.map((e,i)=>'<button id="egg-'+i+'" aria-pressed="'+(s.preview===i)+'" '+(s.team.some(c=>c.family===i)?'disabled':'')+'>'+esc(e[0])+'<span>'+esc(e[2]+' → '+e[3])+'</span></button>'),'eggs')+'<p class="prompt"><b>'+esc(f[1])+' · '+esc(f[4])+'</b><br>'+esc(f[5])+'</p><label class="muted" for="pet-name">Name your partner</label><input id="pet-name" maxlength="19" placeholder="'+esc(f[0])+'">'+rows([btn('hatch','Warm egg','class="bright"'),...(s.team.length?[btn('hide-eggs','Back to crew')]:[])]);
}
function bindEgg(){
 eggs.forEach((_,i)=>$('egg-'+i).onclick=()=>egg(i));
 $('hatch').onclick=hatch;$('pet-name').onkeydown=e=>{if(e.key==='Enter')hatch();};
 if($('hide-eggs'))$('hide-eggs').onclick=()=>{s.hatchTray=false;render();};
}
function giveItem(k){
 const c=active();if(m!=='Satchel'||!c||game||s.cup||!L.canUse(s,c,k,trainingPick))return;
 const d=L.items[k], status=d[2];if(!L.spend(s,k))return;
 if(status==='train')mark(c,trainingPick,d[3]);else if(status==='trust')mood(c,d[3]);else c[status]=cut(c[status]+d[3]);
 if(k==='ration')c.joy=cut(c.joy+3);
 remember(c,'Shared '+d[0].toLowerCase()+'.');L.log(s,choiceName(c)+' used '+d[0]+'.');ping(527);
 say(choiceName(c)+' used '+d[0]+'. '+d[1],k==='ration'?'feed':'gift');
}
function showSatchel(c){
 const full=Object.keys(L.items).map(k=>[k,L.stock(s,k)]).filter(([,n])=>n);
 P.innerHTML='<span class="panel-eyebrow">Ranger kit / '+full.length+' stocked</span><h2>Satchel</h2><p class="muted">Use supplies on '+esc(choiceName(c))+'. Ordinary supplies cap at nine per kind.</p>'+
  (full.some(([k])=>k==='seal')?'<label class="training-pick" for="seal-stat">Train <select id="seal-stat">'+talent.map((t,i)=>'<option value="'+i+'" '+(i===trainingPick?'selected':'')+'>'+t+'</option>').join('')+'</select></label>':'')+
  (full.length?full.map(([k,n])=>'<div class="satchel-row"><div><strong>'+esc(L.items[k][0])+' ×'+n+'</strong><br><span class="muted">'+esc(L.items[k][1])+'</span></div>'+btn('use-'+k,'Use',L.canUse(s,c,k,trainingPick)?'':'disabled')+'</div>').join(''):'<p class="prompt">Empty. Explore the tide trails or check the notice board.</p>')+
  '<h3>Field relics '+s.relics.length+'/12</h3><div class="relic-grid">'+s.relics.filter(i=>L.relics[i]).map(i=>'<span class="relic-chip">'+esc(L.relics[i])+'</span>').join('')+'</div>';
 if($('seal-stat'))$('seal-stat').onchange=e=>{trainingPick=Number(e.target.value);showSatchel(c);$('seal-stat').focus();};
 full.forEach(([k])=>$('use-'+k).onclick=()=>giveItem(k));
}
function watchRecord(c){
 if(!c)return null;
 N.ensure(s);return [...s.nightSky].reverse().find(x=>x.run===s.run&&x.family===c.family)??null;
}
function watchChoices(c){return N.signals(s,c);}
function openWatch(){
 if(!active()||game||s.cup)return;watchPick=null;watchReveal=-Infinity;endQueued=false;m='Watch';
 say('The water goes still. Pick a memory worth keeping.');
}
function revealWatch(){
 const c=active();if(m!=='Watch'||!c||!watchPick||game||s.cup)return;
 const item=N.seal(s,c,watchPick,week(),wx(),choiceName(c));if(!item)return;
 watchReveal=performance.now();watchPick=null;
 L.log(s,'Night Watch · '+item.name+' lit '+N.types[item.key].name+'.');
 ping(523);ping(659);ping(784);
 say(choiceName(c)+' lifts the lantern. '+N.types[item.key].name+' remembers. '+N.types[item.key].effect,'gift');
}
function showWatch(c){
 const choices=watchChoices(c), item=watchRecord(c), chosen=choices.find(x=>x.key===watchPick), pending=s.nightAid;
 P.innerHTML='<span class="panel-eyebrow">Twilight interlude / Week '+week()+'</span><h2>The Night Watch</h2>'+
 '<p class="watch-story">'+esc(choiceName(c))+' presses a little story into the lantern glass. What should the sky remember?</p>'+
 (pending?'<p class="watch-aid"><b>'+esc(N.types[pending].name)+' is ready.</b> '+esc(N.types[pending].effect)+'</p>':'')+
 (s.nightUsed[week()]?'<p class="muted">This week’s light has been lit. You can still revisit it.</p>':'')+
 (choices.length?'<div class="watch-moments">'+choices.map(x=>'<button id="star-'+x.key+'" type="button" aria-pressed="'+(x.key===watchPick)+'"><b>'+esc(N.types[x.key].name)+'</b><span>'+esc(x.text)+'</span></button>').join('')+'</div>':'<p class="prompt">Make a few shared memories: say hello, explore an encounter, or grow together.</p>')+
 (chosen?'<p class="watch-aid">'+esc(N.types[chosen.key].effect)+'</p>':'')+
 (item?'<p class="muted">In the sky now: '+esc(N.types[item.key].name)+' · '+esc(item.name)+' · '+esc(item.weather)+'.</p>':'')+
 rows([btn('seal-watch','Lift the lantern','class="bright" '+(chosen&&N.canSeal(s,c,chosen.key,week())?'':'disabled')),btn('leave-watch','Back to journal')]);
 choices.forEach(x=>$('star-'+x.key).onclick=()=>{watchPick=x.key;render();});
 $('seal-watch').onclick=revealWatch;$('leave-watch').onclick=()=>setMode('Journal');
}
function showGame(){
 const k=game;
 const labels=k.type==='balance'?['Port','Hold','Starboard']:k.type==='charge'?['Vent −2','Pump +3','Seal']:k.type==='timing'?['Catch']:k.type==='budget'?['1 bead','2 beads','4 beads']:k.type==='toggle'?['Flip 011','Flip 101','Flip 110']:words;
 const title=k.kind==='Lab'?drills[k.i][0]:places[k.i][1];
 P.innerHTML='<h2>'+esc(title)+'</h2><p class="muted">Difficulty '+k.level+' · '+esc(fieldRule[k.type][0])+'</p><p class="prompt" id="game-hint" data-step="'+k.p+'">'+esc(gameHelp(k))+'</p>'+
  (k.phase==='preview'?btn('memorized','I have the chord','class="bright"'):rows(labels.map((l,i)=>btn('game-'+i,l,k.type==='sensor'&&k.seq[k.p]===i?'class="hot"':'')),'gamepad'))+
  '<p class="muted">Move '+Math.min(k.p+1,k.limit)+' · Hits '+k.hits+' · Misses '+k.errors+'</p>'+btn('cancel','End challenge');
 if(k.phase==='preview')$('memorized').onclick=()=>{game.phase='live';render();};
 else labels.forEach((_,i)=>$('game-'+i).onclick=()=>inGame(i));
 $('cancel').onclick=()=>{game=null;say('You ended the challenge before it counted.');};
}
function newFieldRun(){
 if(s.mastered.length<12&&!s.cups.some(x=>x.gold))return;
 if(!endQueued){endQueued=true;render();return;}
 const old=s, n=blank();
 n.run=old.run+1;n.seed=old.seed+Math.max(1,old.visited.length)+3;n.forms=[...old.forms];n.relics=[...old.relics];n.nightSky=[...(old.nightSky??[])];n.legacy=old.legacy;n.sound=old.sound;
 n.summaries=[...old.summaries,{run:old.run,names:old.team.map(c=>choiceName(c)+' / '+species(c)),places:old.mastered.length,cups:old.cups.filter(c=>c.gold).length}];
 s=n;activeNode=0;m='Home';endQueued=false;put();say('Your previous crew is in the journal. A fresh weather seed rolls over Brackenwire.','evolve');
}
function setMode(k){
 if(k!=='Journal')endQueued=false;
 if(!modeNames.includes(k)||(!s.team.length&&k!=='Home'))return;
 if(game&&k!==m){say('Finish or end the challenge before changing tabs.');return;}
 if(s.cup&&k!=='Cup'){say('Finish the active tournament or withdraw.');return;}
 if(m==='Map'&&k!=='Map'&&s.pending)note='Encounter waiting in Explore.';
 m=k;if(m!=='Home')s.hatchTray=false;activeNode=s.loc;render();
}
function render(){
 const old=document.activeElement, scope=old&&[P,$('team')].find(p=>p.contains(old)), id=old?.id;
 renderView();
 if(scope&&old&&!old.isConnected){
   const replacement=id&&$(id);
   if(replacement&&!replacement.disabled)replacement.focus({preventScroll:true});
   else if(scope===P)P.focus({preventScroll:true});
 }
}
function renderView(){
 const c=active(), forecast=wx()+' now · '+wx(s.day+1)+' next';
 $('scene-legend').textContent=!c||s.hatchTray?'Egg watch · pick an origin to change the scene.':game?'Challenge in progress · the quick controls are below.':m==='Home'?'Nest camera · tap the scene or choose Say hello.':m==='Watch'?'Twilight camera · a real memory draws the constellation.':m==='Map'?'Trail camera · '+(s.pending?'Resolve the encounter to continue.':'Select a place to preview its conditions.'):'Crew camera · '+stateMood(c)+' · '+wx()+' outside.';
 $('screen-clock').textContent='W'+week()+' · M'+month()+' D'+date()+' · '+wx();
 $('screen-name').textContent=!c?'FIRST LIGHT':m==='Map'?places[activeNode][0].toUpperCase():m==='Cup'?'TIDE CUP':choiceName(c)+' · '+species(c);
 $('greet').disabled=!c||m!=='Home'||!!game||!!s.cup||!!s.hatchTray;cv.classList.toggle('tappable',!$('greet').disabled);
 $('note').textContent=note;$('day').disabled=!c||!!game||!!s.cup;
 $('sound').textContent='Sound '+(s.sound?'on':'off');$('sound').setAttribute('aria-pressed',s.sound);
 $('save-text').textContent=saveOK?'Saves on this device. The in-game clock pauses when you leave. Reduced motion follows your device setting.':'Browser storage unavailable. Save lasts for this open tab.';
 for(const k of modeNames){$('tab-'+k).setAttribute('aria-pressed',k===m||(m==='Watch'&&k==='Journal'));$('tab-'+k).disabled=!c&&k!=='Home';}
 cv.setAttribute('aria-label',c?m==='Watch'?'Night Watch with '+choiceName(c):choiceName(c)+' in '+places[m==='Map'?activeNode:s.loc][0]+', '+wx()+(s.pending?', encounter waiting':''):'Animated '+eggs[s.preview][1]+' egg');
 $('team').innerHTML='<h2>Companion crew <span class="mood">'+s.team.length+'/3</span></h2>'+
  (s.team.length?'<div class="crew">'+s.team.map((p,i)=>btn('select-'+i,choiceName(p)+' · '+p.stage,'aria-pressed="'+(s.active===i)+'"')).join('')+'</div>':'<p class="muted">No partners yet.</p>')+
  '<p class="muted">'+esc(forecast)+(s.eggsUnlocked>s.team.length&&s.team.length?' · Egg unlocked':!c?' · First egg available':'')+'</p>'+
  (s.team.length&&canHatch()&&!s.cup&&!game?btn('show-eggs','Choose next egg'):'');
 s.team.forEach((_,i)=>$('select-'+i).onclick=()=>{if(game||!s.team[i])return;if(s.cup&&s.active!==i){if(s.cup.tag===s.cup.stage){say('One tag per bout; the new lead stays in.');return;}s.cup.tag=s.cup.stage;s.team[i].energy=cut(s.team[i].energy-2);}
 s.active=i;say(choiceName(active())+' takes the lead.','play');});
 if($('show-eggs'))$('show-eggs').onclick=()=>{m='Home';s.hatchTray=true;s.preview=eggs.findIndex((_,i)=>!s.team.some(p=>p.family===i));render();};
 if(!c||s.hatchTray){P.innerHTML=eggPanel();bindEgg();return;}
 if(game){showGame();return;}
 if(m==='Watch'){showWatch(c);return;}
 if(m==='Home'){
  const f=eggs[c.family], att=stateMood(c), bond=L.bondRank(c);
  P.innerHTML='<h2>'+esc(choiceName(c))+' · '+esc(att)+'</h2><p class="muted">'+esc(f[1]+' / '+elements(c).join(' + '))+' · '+esc(f[5])+'</p>'+
   '<p class="bond-chip">'+esc(L.ranks[bond])+' · '+(c.bond?.points??0)+'/24 shared moments'+(bond>=2?' · Trail energy −2':'')+'</p>'+
   '<div class="metrics">'+[metric('Food',c.food),metric('Energy',c.energy),metric('Joy',c.joy),metric('Trust',c.trust),metric('Grudge',c.grudge),metric('Mess',c.mess+(c.age>=2?' · overdue':''))].join('')+'</div>'+
   rows([btn('care-Feed','Feed'),btn('care-Rest','Rest'),btn('care-Clean','Clean'),btn('care-Bond','Sit together'),btn('grow','Evolve','class="bright" '+(ready(c)?'':'disabled'))])+
   '<p class="muted">'+(c.stage<3?'Growth '+Math.min(c.xp,c.stage===1?5:7)+'/'+(c.stage===1?5:7)+' · '+talent[best(c)]+' influence.':esc(species(c))+' · fully grown.')+(c.stage===2?' Mood is steering toward '+(c.grudge>=32?'Nightbound':c.trust>=76&&c.joy>=62?'Harmonic':'Forged')+'.':'')+'</p>';
  for(const k of ['Feed','Rest','Clean','Bond'])$('care-'+k).onclick=()=>care(k);$('grow').onclick=grow;
 }else if(m==='Map'){
  const w=s.pending, i=activeNode,p=places[i];
  P.innerHTML='<h2>Ranger map</h2><p class="muted">'+s.visited.length+'/12 visited · '+s.mastered.length+'/12 challenges cleared · '+s.events.length+'/24 encounters.</p>'+
   rows(places.map((p,j)=>btn('region-'+j,(s.mastered.includes(j)?'✓ ':'')+p[0],(available(j)?'':'disabled ')+'aria-pressed="'+(j===i)+'"')),'regions')+
   (w?'<div class="prompt"><h3>'+esc(events[w.i][0])+'</h3><p>'+esc(events[w.i][1])+'</p><p class="muted">Found in '+esc(w.weather)+' · '+esc(places[w.i>>1][0])+'</p></div>'+
   rows([btn('event-0',events[w.i][2]),btn('event-1',events[w.i][3])]):'<p class="prompt">'+esc(routeText(i))+'</p>'+
   rows([btn('travel','Set out','class="bright" '+(available(i)?'':'disabled')),btn('start-field',p[1],s.visited.includes(i)?'':'disabled')]))+
   '<p class="muted">New routes open as you visit places. Up to two trail caches per day. Deep routes need their element or three partners.</p>';
  places.forEach((_,j)=>$('region-'+j).onclick=()=>{activeNode=j;render();});
  if(w){$('event-0').onclick=()=>respond(0);$('event-1').onclick=()=>respond(1);}
  else{$('travel').onclick=()=>expedition(i);$('start-field').onclick=()=>{s.loc=i;startGame('Map',i);};}
 }else if(m==='Lab'){
  P.innerHTML='<h2>Ranger training</h2><div class="metrics">'+talent.map((k,i)=>metric(k,c.stats[i])).join('')+'</div>'+
    rows(drills.map((q,i)=>btn('drill-'+i,q[0],i<c.stage*2?'':'disabled')))+'<p class="muted">Two drills per stage; earlier drills get longer or less forgiving. '+(c.stage<3?'Next pair opens on evolution.':'All six drills unlocked.')+'</p>';
  drills.forEach((_,i)=>$('drill-'+i).onclick=()=>startGame('Lab',i));
 }else if(m==='Satchel'){
  showSatchel(c);
 }else if(m==='Board'){
  const q=weekData();
  P.innerHTML='<h2>Notice board · Week '+week()+'</h2><p class="muted">Fresh requests every seven in-game days. Pin work before claiming rewards.</p>'+
   quests().map(([t,p,g,unit,reward],i)=>'<div class="quest"><div><b>'+esc(t)+'</b><div class="muted">'+Math.min(p,g)+'/'+g+' '+esc(unit)+' · '+esc(reward)+'</div></div>'+btn('quest-'+i,q.claims.includes(i)?'Claimed':q.accept.includes(i)?'Claim':'Pin',q.claims.includes(i)||q.accept.includes(i)&&p<g?'disabled':'')+'</div>').join('')+
   '<p class="muted">Nest slot 2: clear three local challenges or win a Cup. Slot 3: clear eight and claim any weekly reward.</p>';
  quests().forEach((_,i)=>$('quest-'+i).onclick=()=>quest(i));
 }else if(m==='Cup'){
  const q=s.cup;
  P.innerHTML='<h2>Tide Cup · Month '+month()+'</h2>'+
   (q?'<p class="prompt">Rival '+['Glass Finch','Iron Silt','Prism Marshal'][q.stage]+' · '+(q.stage+1)+'/3 · '+q.p+'–'+q.e+'</p>'+
    rows(move.map((a,i)=>btn('bout-'+i,a+' · '+c.stats[i])))+'<p class="muted">Drive beats Ward. Feint beats Drive. Ward beats Feint. One crew tag per rival.</p>'+btn('withdraw','Withdraw'):
    '<p class="prompt">'+(date()===30?'The gates are open today.':(30-date())+' in-game days until the next Cup.')+'</p>'+btn('enter','Enter the Cup','class="bright" '+(date()===30&&!s.cups.some(x=>x.m===month())&&s.team.some(x=>x.stage>=2)?'':'disabled')))+
   '<p class="muted">Open day 30 each month. Trophies '+s.cups.filter(x=>x.gold).length+' / '+s.cups.length+' entries.</p>';
  if(q){move.forEach((_,i)=>$('bout-'+i).onclick=()=>bout(i));$('withdraw').onclick=()=>{s.cups.push({m:q.month,gold:false,wins:q.done.filter(Boolean).length});s.cup=null;say('Withdrawn. The next Cup will accept a fresh entry.');};}
  else $('enter').onclick=enterCup;
 }else{
  P.innerHTML='<h2>Field journal</h2>'+btn('night-watch','Visit the Night Watch','class="bright watch-entry"')+'<p class="muted">'+s.forms.length+'/78 possible forms recorded · '+s.events.length+'/24 events · '+s.visited.length+'/12 places.</p><div class="journal">'+
   (pairList().length?'<p>'+pairList().map(q=>esc(q[2]+': '+q[3])).join('<br>')+'</p>':'<p>Complementary elements on different partners create field team effects.</p>')+
   s.forms.map(k=>{const [family,stage,branch]=k.split(':').map(Number);return '<p>'+esc(species({family,stage,branch}))+'</p>';}).join('')+
   '<h3>Shared moments</h3>'+((c.bond?.moments??[]).slice().reverse().map(x=>'<p>Day '+esc(x.day)+' · '+esc(x.text)+'</p>').join('')||'<p>Say hello or set out together to make the first memory.</p>')+
   '<h3>Pack and relic ledger</h3>'+L.ensure(s).fieldLog.slice(-8).reverse().map(x=>'<p>'+esc(x)+'</p>').join('')+
   (s.nightSky?.length?'<h3>Lights in the sky</h3>'+s.nightSky.slice(-6).reverse().map(x=>'<p>'+esc(x.name)+' · '+esc(N.types[x.key]?.name??'Remembered light')+' · Week '+esc(x.week)+'</p>').join(''):'')+
   c.mem.slice().reverse().map(t=>'<p class="muted">'+esc(choiceName(c)+': '+t)+'</p>').join('')+
   s.trace.slice().reverse().map(t=>'<p class="muted">'+esc(t)+'</p>').join('')+
   (s.legacy?'<p class="muted">Previous handheld partner: '+esc(s.legacy.name)+'. Visit the previous edition to continue that save.</p>':'')+
   s.summaries.map(k=>'<p class="muted">Expedition '+k.run+' · '+esc(k.names.join(', '))+' · '+k.places+'/12 mastered · '+k.cups+' Cups</p>').join('')+'</div>'+
   (s.mastered.length===12||s.cups.some(x=>x.gold)?'<p>'+btn('new-run',endQueued?'Confirm: archive crew and hatch anew':'Archive crew and start a new expedition')+'</p>':'');
  if($('night-watch'))$('night-watch').onclick=openWatch;
  if($('new-run'))$('new-run').onclick=newFieldRun;
 }
}
$('greet').onclick=greet;cv.onclick=greet;
for(const k of modeNames)$('tab-'+k).onclick=()=>setMode(k);
$('day').onclick=next;$('back').onclick=()=>{if(game){game=null;say('Challenge ended.');}else if(s.hatchTray){s.hatchTray=false;render();}else setMode('Home');};
$('sound').onclick=()=>{s.sound=!s.sound;ping(376);put();$('sound').textContent='Sound '+(s.sound?'on':'off');$('sound').setAttribute('aria-pressed',s.sound);};
document.addEventListener('keydown',e=>{if(!game||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;const index=['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key);if(index>=0){e.preventDefault();inGame(game.type==='timing'?0:index);}else if(e.key==='Escape'){game=null;say('Challenge ended.');}});
const deliberateLite=(navigator.hardwareConcurrency??4)<=4;
function timerFrame(t){
 const c=active(), r=m==='Map'?(s.pending?s.pending.i>>1:activeNode):s.loc;
 const calm=reduced.matches, w=wx();
 if(m==='Watch'&&c){
  const record=watchRecord(c), u=calm?1:Math.max(0,Math.min(1,(t-watchReveal)/2000));
  N.silhouette(ctx,{t,reduced:calm,record,progress:u,weather:record?.weather??w});
  A.folio(ctx,{t,reduced:calm,color:N.types[record?.key]?.color??'#e4bb8b'});
  A.stage(ctx,240,211,1.44,true,c.family,'Watch',w);
  window.FieldCreature.draw(ctx,{x:240,y:210,scale:c.stage===1?1.69:1.34,t:t/1000,egg:c.family,stage:c.stage,branch:c.branch,pose:u<1?'evolve':'idle',mood:'happy',reduced:calm});
  requestAnimationFrame(timerFrame);return;
 }
 A.draw(ctx,{region:r,t,weather:w,mode:m,reduced:calm,lite:deliberateLite});
 const base=s.cup?108:s.team.length<=1?221:132,gap=s.cup?55:s.team.length===2?140:102;
 const age=t-actionAt,p=age<1150?pose:'idle';
 if(!c||s.hatchTray){
  A.stage(ctx,234,202,1.37,true,s.preview,m,w);
  window.FieldCreature?.draw(ctx,{x:234,y:202,scale:1.56,t:t/1000,egg:s.preview,branch:0,stage:0,pose:'idle',mood:'neutral',reduced:calm});
 }else s.team.forEach((q,i)=>{
  const x=s.cup&&i===s.active?125:base+i*gap,y=s.cup&&i!==s.active?222:i===s.active?199:207;
  A.stage(ctx,x,y,i===s.active?1.42:1.02,i===s.active,q.family,m,w);
  const current=stateMood(q), tone=current==='Resentful'?'angry':current==='Wary'||current==='Low'?'wary':current==='Attached'?'happy':'neutral';
  window.FieldCreature?.draw(ctx,{x,y,scale:i===s.active?(s.team.length===1?(m==='Home'?2.36:1.90):1.45):s.cup?.72:1.08,t:t/1000+i*.58,egg:q.family,branch:q.branch,stage:q.stage,pose:i===s.active?p:'idle',elapsed:i===s.active?age:1e4,mood:tone,reduced:calm});
  if(i===s.active)window.FieldLiving.trail(ctx,{t,age,x,y,pose:p,family:q.family,region:r,reduced:calm});
  if(q.mess&&m==='Home'){ctx.fillStyle='#7e6b65';for(let j=0;j<q.mess;j++)ctx.fillRect(x+20+j*6,y-1,5,3+(((calm?0:Math.floor(t/400))+j)%2));}
 });
 if(s.cup){
  const q=s.cup, rival=[3,4,5][q.stage];A.stage(ctx,345,196,1.30,true,rival,'Cup',w);const impact=performance.now()-actionAt<650;
  ctx.save();ctx.translate(690,0);ctx.scale(-1,1);
  window.FieldCreature?.draw(ctx,{x:345,y:196,scale:1.63,t:t/1000+.5,egg:rival,branch:q.stage*3+q.month%3,stage:Math.min(3,q.stage+2),pose:impact?(p==='attack'?'hurt':p==='guard'?'attack':'idle'):'idle',mood:'angry',reduced:calm});ctx.restore();
  ctx.fillStyle='#15162be8';ctx.fillRect(175,16,130,29);ctx.strokeStyle='#f4bd81';ctx.strokeRect(175.5,16.5,129,28);ctx.fillStyle='#fff0d6';ctx.font='bold 11px monospace';ctx.textAlign='center';ctx.fillText('BOUT '+(q.stage+1)+'   '+q.p+'–'+q.e,240,34);ctx.textAlign='start';
 }
 if(m==='Map'&&(s.pending||outcomeFX&&t-outcomeFX.t<1050)){
  const e=s.pending||outcomeFX;
  window.FieldEvents?.draw(ctx,{eventIndex:e.i,t,reduced:calm,weather:e.weather});
  if(!s.pending&&outcomeFX)window.FieldLiving.trail(ctx,{t,age:t-outcomeFX.t,x:345,y:153,pose:'gift',family:c?.family??0,region:r,reduced:calm,choice:outcomeFX.choice});
 }
 if(m==='Map'&&crewFX&&t-crewFX.t<1700){
  const d=calm?480:t-crewFX.t, palette={'Circuit Choir':'#b9f2ff','Breakwater Pair':'#a0e0b8','Canopy Pact':'#e0f4a1','Split Signal':'#f791a1','Three Lights':'#ffe998'}, fc=palette[crewFX.id];
  ctx.save();ctx.fillStyle=fc;ctx.strokeStyle=fc;
  for(let i=0;i<15;i++){const k=i*Math.PI*2/15+d*.001, x=244+Math.cos(k)*(48+d*.034), y=164+Math.sin(k)*(14+d*.019);ctx.fillRect(x|0,y|0,2+i%3,2);}
  if(crewFX.id==='Circuit Choir'){ctx.beginPath();for(let x=0;x<7;x++){const xx=120+x*35,yy=130+(x%2?7:-9);x?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();}
  if(crewFX.id==='Breakwater Pair')for(let x=0;x<9;x++)ctx.fillRect(108+x*30,184-((x+(d/90|0))%4)*3,22,2);
  if(crewFX.id==='Canopy Pact')for(let x=0;x<5;x++)ctx.fillRect(155+x*41,120+x%2*13-(d/160|0),4,18);
  if(crewFX.id==='Split Signal')for(let x=0;x<5;x++)ctx.fillRect(220+x*11,145+(x%2?8:-8),4,10);
  if(crewFX.id==='Three Lights')for(let x=0;x<3;x++){ctx.fillRect(150+x*90,118,2,42);ctx.fillRect(147+x*90,122,8,2);}
  ctx.font='bold 11px monospace';ctx.fillText(crewFX.id.toUpperCase(),185,96);ctx.restore();
 }
 if(game){
  ctx.fillStyle='#0f2435';ctx.fillRect(27,211,426,18);ctx.fillStyle='#d1ffe4';
  const k=game, x=k.type==='timing'?onBeat(t)/100:k.p/k.limit;
  if(k.type==='timing'){const a=(k.p%2?38:68)/100;ctx.fillStyle='#558f83';ctx.fillRect(32+(a-.17)*414,215,141,10);ctx.fillStyle='#ffe29b';}
  ctx.fillRect(32+Math.min(1,Math.max(0,x))*410,214,4,12);
 }
 requestAnimationFrame(timerFrame);
}
activeNode=s.loc;
weekData();render();requestAnimationFrame(timerFrame);
