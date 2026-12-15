/* Lantern Below: transparent, clock-driven upper-right field vignettes. */
(function () {
  'use strict';
  const tau=Math.PI*2, dark='#132032', ink='#293052', S=Math.sin, C=Math.cos;
  const colors=[
    ['#ffcd9d','#9de1c6'],['#b5fbef','#73a0e6'],['#f9d284','#b880c0'],['#f4bec7','#afa1e8'],
    ['#f3d898','#6ad8ae'],['#b7df93','#d88f80'],['#fbd784','#73e1f6'],['#efaa79','#91e4cd'],
    ['#fff3b5','#b5adff'],['#f9a88e','#aee8a7'],['#c5c8ff','#9cf0dd'],['#9df3d9','#faafab'],
    ['#ffdd87','#e8a6d6'],['#c5de8e','#ffae9c'],['#f7d185','#c394d6'],['#f7c890','#f7a599'],
    ['#e4c6fd','#99e6df'],['#ddf7aa','#a7d9bc'],['#c9f8ff','#91aeef'],['#bde8ff','#d2b6ff'],
    ['#f4d6a0','#bd97e1'],['#b0f1e0','#fa9cb0'],['#92eccd','#d8a4fa'],['#ffcf92','#d3aaf2']
  ];
  const path=(g,xy,cl)=>{g.beginPath();xy.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(cl)g.closePath();};
  const poly=(g,xy,c,edge=dark,w=2)=>{path(g,xy,true);g.fillStyle=c;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke();}};
  const line=(g,xy,c,w=1.5)=>{path(g,xy,false);g.strokeStyle=c;g.lineWidth=w;g.stroke();};
  const ellipse=(g,x,y,rx,ry,c,edge=null,w=1.5)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,tau);if(c){g.fillStyle=c;g.fill();}if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke();}};
  const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  const curve=(g,x,y,ax,ay,bx,by,cx,cy,color,w=1.5)=>{g.beginPath();g.moveTo(x,y);g.bezierCurveTo(ax,ay,bx,by,cx,cy);g.strokeStyle=color;g.lineWidth=w;g.stroke();};
  const spark=(g,x,y,h,c)=>poly(g,[[x-h,y],[x-1,y-1],[x,y-h],[x+1,y-1],[x+h,y],[x+1,y+1],[x,y+h],[x-1,y+1]],c,null);
  const local=(g,x,y,a,fn)=>{g.save();g.translate(x,y);if(a)g.rotate(a);fn();g.restore();};
  const ground=(g,c,y=38,w=51)=>{ellipse(g,0,y,w,5,'rgba(9,16,29,.67)');line(g,[[-w,y],[w,y]],c,1);};
  const leaf=(g,x,y,d,c)=>local(g,x,y,d,()=>{poly(g,[[0,5],[-7,0],[-5,-6],[0,-11],[6,-5],[7,0]],c,dark,1);line(g,[[0,4],[0,-8]],dark,1);});
  const wing=(g,x,y,rot,span,c,b)=>local(g,x,y,rot,()=>{
    poly(g,[[0,0],[-span,-9],[-span+2,3],[-span+10,8],[0,4],[span-10,8],[span-2,3],[span,-9]],c,dark,1.4);
    line(g,[[-span+3,-3],[-2,2],[span-3,-3]],b,1.2);ellipse(g,0,1,2,6,dark);
  });
  const diamond=(g,x,y,w,h,c,b)=>{poly(g,[[x-w,y],[x,y-h],[x+w,y],[x,y+h]],c);line(g,[[x-w+2,y],[x+w-2,y],[x,y-h+2],[x,y+h-2]],b,1.2);};
  const waves=(g,a,b,q,y=31)=>{for(let i=0;i<3;i++){const x=3*S(q+i), z=y+5*i;curve(g,-57+x,z,-37+x,z-7,33+x,z+8,55+x,z,i%2?a:b,1);}};
  const p=[
    // Shell hatch: a crown-shaped crack opens onto a floating pearl.
    (g,q,a,b)=>{ground(g,b);const r=(1+S(q))/2;
      poly(g,[[-37,10],[-27,-5],[-18,2],[-8,-7],[0,3],[10,-6],[20,2],[29,-4],[37,10],[30,26],[19,34],[-20,34],[-32,26]],a);
      line(g,[[-25,13],[-16,26],[-5,30],[-9,15],[3,28],[12,28],[19,13],[25,24]],b,2);
      local(g,-2,-18-r*10,-.12*r,()=>poly(g,[[-36,6],[-23,-13],[-6,-19],[12,-18],[28,-9],[36,5],[26,11],[18,5],[8,13],[-1,5],[-12,12],[-22,5]],a));
      ellipse(g,0,3-r*9,7,7,b,dark);spark(g,17,-15-r*10,4,'#fff4cc');},
    // Mirror ripple.
    (g,q,a,b)=>{ellipse(g,0,19,51,22,ink,a,2);for(let i=0;i<4;i++){const k=((q/tau+i*.25)%1+1)%1;g.globalAlpha=.88-.56*k;ellipse(g,0,20,9+40*k,3+17*k,null,i%2?a:b,1.6);}g.globalAlpha=1;diamond(g,0,-6+S(q)*5,11,22,a,b);spark(g,-24,-8,4,b);spark(g,31,0,3,a);},
    // Fallen bell.
    (g,q,a,b)=>{ground(g,a);local(g,-4,1,-.47+S(q)*.12,()=>{
      line(g,[[-34,-34],[0,-34],[12,-23],[0,-14]],b,4);ellipse(g,0,-20,5,6,a,dark);
      poly(g,[[-10,-16],[11,-16],[19,6],[33,20],[26,27],[-26,27],[-32,20],[-18,6]],a);
      ellipse(g,0,25,26,5,dark,b);ellipse(g,S(q)*15,26,5,4,b);
      for(let i=0;i<2;i++)line(g,[[-11-i*7,-6],[-14-i*7,10]],b,2);
    });for(let i=0;i<3;i++)line(g,[[31+i*7,3],[41+i*8,3+S(q)*4],[43+i*8,6]],b,1.4);},
    // Moth swarm.
    (g,q,a,b)=>{ellipse(g,0,20,39,16,null,b,1);ellipse(g,0,20,23,10,null,a,1);spark(g,0,19,11,a);
      for(let i=0;i<7;i++){const z=q+i*2.4,x=C(z)*((i%3)*13+24),y=S(z*.83)*28-6;wing(g,x,y,S(z)*.6,11+2*S(q*5+i),i%2?a:b,i%2?b:a);}
    },
    // Seed flood.
    (g,q,a,b)=>{waves(g,a,b,q);for(let i=0;i<12;i++){const y= -39+((i*15+q*14)%74+74)%74;const x=(i*39%103)-51+S(y*.11+i)*7;
      local(g,x,y,-.4+.2*S(y),()=>{poly(g,[[0,-6],[-4,0],[0,6],[5,-1]],i%3?a:b,dark,1);line(g,[[0,4],[0,-3]],dark,1);});}
      leaf(g,-28,27,-.4,b);leaf(g,23,31,.4,b);},
    // Root door.
    (g,q,a,b)=>{ground(g,a);const open=(S(q)+1)*5;
      poly(g,[[-37,33],[-34,-2],[-23,-24],[-9,-35],[11,-35],[23,-23],[35,-3],[37,33]],a);
      poly(g,[[-27,32],[-20,-3],[-10,-20],[5,-25],[18,-13],[25,1],[26,31]],dark,null);
      poly(g,[[-18-open,28],[-15-open,-4],[-5-open,-16],[5-open,-17],[5-open,30]],b);
      rect(g,10+open,3,5,3,a);spark(g,8+open,-4,5,a);
      for(let i=0;i<5;i++)curve(g,-24+12*i,22,-30+11*i,25,-39+16*i,37,-52+25*i,40,a,3);
    },
    // Loose conduit.
    (g,q,a,b)=>{line(g,[[-54,-26],[-24,-26],[-24,-2]],b,9);line(g,[[-54,-26],[-24,-26],[-24,-2]],a,2);
      line(g,[[49,27],[28,27],[25,12]],b,9);line(g,[[49,27],[28,27],[25,12]],a,2);
      local(g,-24,-2,S(q)*.23,()=>{rect(g,-8,-4,16,11,dark);rect(g,-6,-2,12,7,a);rect(g,-4,6,2,8,b);rect(g,3,6,2,8,b);});
      local(g,25,12,-1.1+S(q+.83)*.25,()=>{rect(g,-8,-4,16,11,dark);rect(g,-6,-2,12,7,b);rect(g,-4,6,2,8,a);rect(g,3,6,2,8,a);});
      const x=5+S(q)*6;line(g,[[-13,9],[x,2],[x-3,13],[17,5]],a,2);spark(g,x,3,10,b);},
    // Copper ferry.
    (g,q,a,b)=>{waves(g,a,b,q);local(g,S(q)*10,S(q*2)*4,S(q)*.06,()=>{poly(g,[[-41,10],[-25,8],[28,8],[45,1],[35,22],[23,28],[-21,28]],a);
      poly(g,[[-9,8],[-10,-10],[6,-13],[21,-11],[23,8]],ink,a);rect(g,1,-7,5,7,b);rect(g,11,-7,5,7,b);
      line(g,[[-16,6],[-16,-25]],a,2);poly(g,[[-16,-26],[-34,-13],[-16,-12]],b);line(g,[[25,15],[34,12]],b,2);});},
    // Relay storm bolt.
    (g,q,a,b)=>{line(g,[[-55,35],[-35,4],[-17,36]],b,3);line(g,[[17,37],[35,0],[55,37]],b,3);ellipse(g,-35,4,4,6,b);ellipse(g,35,0,4,6,b);
      const x=S(q)*6;poly(g,[[x-3,-32],[x+25,-32],[x+6,-9],[x+18,-9],[x-15,27],[x-5,1],[x-22,1]],a,dark,3);
      for(let i=0;i<4;i++){const z=q+i*1.5;line(g,[[22*C(z),12*S(z)],[38*C(z),27*S(z)]],b,1.5);}},
    // Orchard glitch fruit.
    (g,q,a,b)=>{curve(g,-49,-19,-14,-36,9,-23,45,-30,b,4);for(let i=0;i<3;i++){
      const x=-26+i*25, y= -4+i%2*4+3*S(q+i);line(g,[[x,-23],[x-2,y-10]],b,2);leaf(g,x+6,y-11,.8,b);
      poly(g,[[x-11,y-6],[x-3,y-12],[x+8,y-8],[x+13,y+3],[x+4,y+17],[x-8,y+11]],a);
      rect(g,x-5+(Math.floor(q*3+i)%3)*3,y+1,15,3,b);rect(g,x+6,y+8,13,2,a);
      }spark(g,-47,22,5,b);spark(g,48,16,4,a);},
    // Reef cloud.
    (g,q,a,b)=>{for(let i=0;i<6;i++){const x=-48+i*20,t=17+(i*13%18);curve(g,x,39,x-16,27,x+10,15,x+S(q+i)*5,t,b,3);}
      const h=S(q)*4;ellipse(g,1,-4+h,42,20,b,dark,2);ellipse(g,-23,-9+h,19,15,a,dark);ellipse(g,11,-12+h,25,16,a,dark);ellipse(g,37,0+h,12,11,a,dark);
      for(let i=0;i<6;i++)ellipse(g,-42+i*17,-22+(i*7%11)+h,2+i%2,2+i%2,null,b,1);},
    // Tide creature.
    (g,q,a,b)=>{waves(g,a,b,q);local(g,S(q)*12,S(q*2)*4,S(q)*.11,()=>{
      poly(g,[[-45,-1],[-23,-15],[-1,-19],[14,-16],[33,-7],[27,8],[6,14],[-17,12],[-45,7],[-39,3]],b);
      poly(g,[[-31,0],[-55,-14+S(q*3)*7],[-50,1],[-57,14-S(q*3)*7]],b);poly(g,[[-7,-16],[-1,-31],[12,-14]],a);poly(g,[[5,10],[-4,25],[-9,12]],a);
      ellipse(g,20,-4,4,4,dark);ellipse(g,21,-5,1.7,1.7,a);line(g,[[30,3],[22,5]],dark,1.3);
      for(let i=0;i<3;i++)line(g,[[-25+i*6,-7],[-21+i*6,-3]],a,1.7);
    });},
    // Canopy kite.
    (g,q,a,b)=>{const xx=S(q)*13,yy=S(q+.8)*7;curve(g,-39,39,-18,43,18+xx,41,19+xx,7+yy,b,1.6);
      local(g,17+xx,-11+yy,S(q)*.3,()=>{diamond(g,0,0,24,25,a,b);poly(g,[[0,-25],[0,26],[24,0]],b,null);line(g,[[-22,0],[22,0],[0,-23],[0,24]],a,1);});
      for(let i=0;i<3;i++)poly(g,[[7+i*6+xx,13+i*8],[18+i*6+xx,19+i*8],[20+i*6+xx,12+i*8]],i%2?a:b,dark,1);
      leaf(g,-48,31,-.68,b);leaf(g,-57,34,-.95,a);
    },
    // Bramble shelter.
    (g,q,a,b)=>{ground(g,b);poly(g,[[-40,31],[-29,7],[-15,-13],[0,-25],[18,-10],[31,10],[43,33]],a);
      poly(g,[[-23,31],[-17,10],[-5,-3],[8,-4],[21,10],[27,32]],dark,null);
      for(let i=0;i<7;i++){const x=-39+i*13,y=11-Math.floor(22*S(i*Math.PI/6));leaf(g,x,y,S(q+i)*.3+(i-3)*.31,i%2?a:b);}
      rect(g,-12,22,27,6,b);ellipse(g,1,19+S(q)*1.5,6,5,a);spark(g,5,14,4,b);},
    // Sand clock.
    (g,q,a,b)=>{ground(g,b);local(g,0,0,S(q)*.1,()=>{
      poly(g,[[-27,-35],[27,-35],[19,-16],[6,0],[19,16],[27,35],[-27,35],[-19,16],[-6,0],[-19,-16]],ink,a,2);
      rect(g,-32,-36,64,6,b);rect(g,-32,31,64,6,b);
      poly(g,[[-20,-26],[-11,-14],[0,-4],[11,-14],[20,-26]],a,null);
      poly(g,[[-20,27],[-9,17],[0,15+S(q)*4],[12,22],[20,27]],a,null);
      for(let i=0;i<5;i++)rect(g,i%2-1,((i*5+q*8)%24)-5,2,2,a);
    });},
    // Dune procession.
    (g,q,a,b)=>{poly(g,[[-63,19],[-37,3],[-18,1],[11,18],[32,9],[60,18],[60,38],[-63,38]],ink,b);
      const adv=S(q)*6;for(let i=0;i<4;i++){const x=-39+i*24+adv,y=8+(i%2)*4;const hop=S(q*3+i)*4;ellipse(g,x,y+20,10,3,dark);
      line(g,[[x-4,y+6],[x-10+hop,y+22],[x+2,y+22],[x+5-hop,y+6]],a,2.4);
      poly(g,[[x-11,y+5],[x-5,y-3],[x+8,y-3],[x+12,y+6]],i%2?a:b);
      rect(g,x-1,y-10,11,10,a);rect(g,x+6,y-12,4,3,b);}
      sparkleTrail(g,-41,-16,a);},
    // Fen prism trap.
    (g,q,a,b)=>{ground(g,b);const z=(1+S(q))/2;
      line(g,[[-51,29],[-27,7],[-6,10]],a,3);line(g,[[47,30],[29,11],[9,10]],a,3);
      poly(g,[[-38,-22],[-30,-30],[-21,-23],[-24,-14],[-33,-14]],b);line(g,[[-26,-22],[-1,-6+z*5]],a,2);
      diamond(g,0,-4+5*z,19,29,b,a);line(g,[[14,-7],[39,-18],[50,-18]],'#f9acc9',2);line(g,[[17,1],[45,2]],'#dccdff',2);line(g,[[14,7],[35,15],[55,14]],a,2);
      spark(g,52,-18,4,b);},
    // Frog chorus.
    (g,q,a,b)=>{waves(g,a,b,q);for(let i=0;i<3;i++){const x=-35+i*35, y=18-3*(i%2), r=(1+S(q*2-i))*3;ellipse(g,x,y+12,17,4,b,dark);
      ellipse(g,x,y,13,10,a,dark);ellipse(g,x-6,y-8,4,5,a,dark);ellipse(g,x+6,y-8,4,5,a,dark);
      ellipse(g,x-5,y-9,1.6,2,dark);ellipse(g,x+5,y-9,1.6,2,dark);ellipse(g,x,y+3,5+r*.45,2+r*.55,dark,b);
      const n=-19-r-i*3;line(g,[[x+7,n],[x+7,n-13],[x+14,n-11]],b,1.7);ellipse(g,x+4,n,3,2,b);}
    },
    // Ice tremor.
    (g,q,a,b)=>{const k=S(q*4)*2;poly(g,[[-56,18],[-30,9],[-2,11],[17,7],[53,16],[48,28],[54,33],[23,38],[-27,38],[-52,31]],b);
      line(g,[[-6,9],[-2,18],[12,20],[7,26],[22,32],[17,38]],dark,2.6);
      line(g,[[-2,18],[-15,20],[-32,29],[-48,27]],dark,1.8);
      for(let i=0;i<4;i++){const d=i*3;line(g,[[-49,-15+d],[-41-k,-19+d],[-32+k,-14+d],[-23,-20+d],[-17,-16+d],[-8,-19+d],[1,-16+d],[10+k,-25+d],[20-k,-14+d],[36,-18+d],[46,-15+d]],i===0?a:b,1);}
      spark(g,6,6,4,a);},
    // Glacier shard.
    (g,q,a,b)=>{ground(g,b);local(g,0,S(q)*4,S(q)*.23,()=>{
      poly(g,[[-26,22],[-22,-3],[-12,-33],[10,-40],[26,-16],[28,11],[12,29]],a);
      poly(g,[[-22,-3],[-12,-33],[-4,-8],[12,29],[-26,22]],b,dark,1.2);
      poly(g,[[-12,-33],[10,-40],[26,-16],[5,-2],[-4,-8]],'#e7f9fc',dark,1.3);
      line(g,[[5,-2],[12,29],[28,11]],ink,1.2);
    });spark(g,-39,-11+S(q)*3,6,b);spark(g,39,5+S(q)*3,5,a);},
    // Archive teeth gate: architecture, not anatomy.
    (g,q,a,b)=>{ground(g,b);const d=(S(q)+1)*5;
      poly(g,[[-50,33],[-50,-17],[-40,-25],[-17,-25],[-13,-33],[12,-33],[17,-25],[40,-25],[50,-17],[50,33]],a);
      rect(g,-36,-16,72,49,dark);for(let i=0;i<6;i++){const x=-31+i*12;
        poly(g,[[x,-15],[x+9,-15],[x+7,-d],[x+2,-d-1]],b,dark,1);
        poly(g,[[x,32],[x+9,32],[x+7,15+d],[x+2,17+d]],b,dark,1);}
      rect(g,-5,1,10,16,a);rect(g,-2,4,4,10,ink);spark(g,0,9,7,b);},
    // Errant code.
    (g,q,a,b)=>{line(g,[[-35,-24],[-52,-2],[-36,19]],a,4);line(g,[[35,-24],[52,-2],[36,19]],a,4);line(g,[[11,-24],[-9,22]],b,3);
      for(let i=0;i<9;i++){const x=(i*27%65)-32+5*S(q+i),y=(i*15%57)-28;
      if(i%2)line(g,[[x-3,y-3],[x-3,y+3],[x+3,y+3],[x+3,y-3],[x-3,y-3]],b,1.25);
      else {rect(g,x-1,y-4,2,8,a);rect(g,x+3,y-1,5+i%3,2,b);}}
      for(let i=0;i<3;i++)rect(g,-47+i*30,-34+S(q+i)*3,12,2,b);},
    // Aurora courier.
    (g,q,a,b)=>{for(let i=0;i<4;i++)curve(g,-63,-14+i*5,-31,-42+i*3+5*S(q+i),16,22+i*5,60,-22+i*3,i%2?a:b,1.8);
      const x=S(q)*16;local(g,x,9+S(q*2)*4,-.12+S(q)*.2,()=>{
       poly(g,[[-33,-1],[-5,-7],[-8,-19],[5,-16],[20,-4],[33,0],[20,6],[9,18],[3,15],[-7,8],[-25,10]],a);
       poly(g,[[-5,1],[5,-6],[12,4],[4,10]],b);ellipse(g,24,0,2,2,ink);
      });spark(g,-48,26,5,b);spark(g,49,18,4,a);},
    // Crown eclipse.
    (g,q,a,b)=>{for(let i=0;i<12;i++){const z=i*tau/12;line(g,[[C(z)*30,S(z)*30],[C(z)*(36+S(q+i)*2),S(z)*(36+S(q+i)*2)]],b,1.5);}
      const r=S(q)*5+4;ellipse(g,0,0,27,27,a,dark);ellipse(g,r,-3,24,24,ink,dark);
      poly(g,[[-28,-19],[-34,-40],[-19,-30],[-10,-44],[0,-29],[12,-44],[21,-29],[33,-39],[29,-18]],a);
      rect(g,-26,-26,51,3,b);spark(g,0,-33,6,b);spark(g,41,8,6,a);spark(g,-38,18,5,b);}
  ];
  function sparkleTrail(g,x,y,c){for(let i=0;i<4;i++)spark(g,x+i*27,y-(i%2)*9,i%2?2:4,c);}
  function draw(g,options) {
    const {eventIndex,t,reduced,weather}=options||{};
    if(!Number.isInteger(eventIndex)||eventIndex<0||eventIndex>=p.length||!g)return;
    const phase=reduced?1.15:(((Number.isFinite(t)?t:0)%4000+4000)%4000)*tau/4000;
    const [a,b]=colors[eventIndex];g.save();
    try{
      g.translate(392,70);g.lineCap='round';g.lineJoin='round';g.globalAlpha=1;
      // Four registration marks provide context but leave the live field visible.
      g.globalAlpha=.66;
      for(const [x,y] of [[-70,-48],[70,-48],[-70,47],[70,47]]){
        const sx=x>0?-1:1,sy=y>0?-1:1;line(g,[[x+sx*10,y],[x,y],[x,y+sy*9]],b,1.2);
      }
      g.globalAlpha=.2;
      const wet=/rain|storm|wet|drizzle|snow/i.test(String(weather||''));
      for(let i=0;i<5;i++){const x=-62+i*29,y=-38+((i*19)%71);
        if(wet)line(g,[[x+S(phase+i)*4,y],[x-5+S(phase+i)*4,y+5]],b,1);
        else rect(g,x+S(phase+i)*4,y,2,2,b);}
      g.globalAlpha=1;
      p[eventIndex](g,phase,a,b);
    } finally {g.restore();}
  }
  window.FieldEvents=Object.freeze({draw});
}());
