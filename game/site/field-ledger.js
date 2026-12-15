/* Save-compatible, finite economy: no RNG, timers, network, or reward per click. */
window.FieldLedger=(()=>{
 const items=Object.freeze({
  ration:['Trail rations','A warm parcel. Feed +22 and joy +3.','food',22,100],
  battery:['Glow battery','A pulse of stored dawn. Energy +26.','energy',26,100],
  dew:['Rain dew','A cool drop from a rainy route. Joy +15.','joy',15,100],
  prism:['Prism polish','Clears old worries. Grudge −10.','grudge',-10,0],
  ribbon:['Trust ribbon','A quiet promise. Trust +11.','trust',11,100],
  seal:['Ranger seal','Choose your Focus, Force or Flow training. +2 to that stat.','train',2,45]
 });
 const relics=Object.freeze(['Mooncap imprint','Glass choir key','Barkglass seed','Copper compass','Relay blossom','Reef bell','Storm feather','Dune hourglass','Prism lens','Glacier lantern','Archive tooth','Aurora crown']);
 const keyset=new Set(Object.keys(items));
 function ensure(s){
  if(!s.pack||typeof s.pack!=='object'||Array.isArray(s.pack))s.pack={};
  if(!Array.isArray(s.relics))s.relics=[];
  if(!Array.isArray(s.cacheDays))s.cacheDays=[];
  if(!Array.isArray(s.fieldLog))s.fieldLog=[];
  if(!Number.isFinite(s.earned))s.earned=0;
  return s;
 }
 function stock(s,k){ensure(s);return keyset.has(k)?Math.max(0,Math.min(9,Math.floor(Number(s.pack[k])||0))):0;}
 function gain(s,k,n=1){
  if(!keyset.has(k)||n<1)return 0;
  const before=stock(s,k),give=Math.min(n,9-before);s.pack[k]=before+give;s.earned+=give;return give;
 }
 function spend(s,k){const n=stock(s,k);if(n<=0)return false;s.pack[k]=n-1;return true;}
 function canUse(s,c,k,stat=0){
  const d=items[k];if(!d||!stock(s,k)||!c)return false;
  return d[2]==='train'?(Number.isInteger(stat)&&stat>=0&&stat<3&&c.stats[stat]<45):d[3]<0?c[d[2]]>d[4]:c[d[2]]<d[4];
 }
 function relic(s,i){
  ensure(s);if(!Number.isInteger(i)||i<0||i>=relics.length||s.relics.includes(i))return false;
  s.relics.push(i);return true;
 }
 function log(s,txt){ensure(s);s.fieldLog=[...s.fieldLog,String(txt).slice(0,140)].slice(-28);}
 const ranks=['Getting acquainted','Traveling friends','Lantern companions','Brackenwire family'];
 const milestones=[4,10,19];
 function bondRank(c){return milestones.filter(n=>(Number(c?.bond?.points)||0)>=n).length;}
 function bond(s,c,key,description){
  if(!c)return {gained:0,level:0};
  if(!c.bond||typeof c.bond!=='object')c.bond={points:0,day:0,seen:[],moments:[]};
  const b=c.bond;
  if(b.day!==s.day){b.day=s.day;b.seen=[];}
  if(b.seen.includes(key)||b.seen.length>=3)return {gained:0,level:bondRank(c)};
  const prior=bondRank(c);b.seen.push(key);b.points=Math.min(24,b.points+1);
  const level=bondRank(c);
  b.moments=[...b.moments,{day:s.day,text:String(description).slice(0,120)}].slice(-8);
  return {gained:1,level,up:level>prior};
 }
 return Object.freeze({items,relics,ensure,stock,gain,spend,canUse,relic,log,bond,bondRank,ranks});
})();
