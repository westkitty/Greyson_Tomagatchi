/* Hand-painted pixel silhouettes, local canvas only. Anchor at soles/belly shadow. */
(() => {
  "use strict";
  const PI=Math.PI, TAU=PI*2;
  const ink="#141624", black="#0e1020", shine="#fff1cf";
  const palettes=[
    ["#70609a","#c08aa5","#f8c99b","#ffd989","#473b70","#ffe6ad"],
    ["#42787c","#71bf9d","#c2e0a0","#b6ffde","#274a66","#e5ffe3"],
    ["#3f65a4","#6db1d9","#b5e4e8","#89eafd","#283861","#e5fbf7"],
    ["#715886","#ac7fbd","#e4bdd5","#f8b1ed","#3f305c","#fef3ff"],
    ["#8a623e","#c39155","#efd697","#ffcb7e","#534337","#fff2bc"],
    ["#775180","#a78fd6","#e2c6ef","#fbc6ff","#44416a","#f4e7ff"],
    ["#60567d","#867dbe","#c2bde7","#c1caff","#383755","#e6ebff"],
    ["#3c7e8b","#70bbc2","#aadddf","#a0ffe8","#2a485e","#e3fff6"],
    ["#8d5058","#d78472","#ffc49c","#fbb47a","#58334f","#ffe4c4"],
  ];
  const names=["Ridge Lynx","Lantern Moth","Ribbon Axolotl","Orchid Mantis","Terrace Tortoise","Shoal Ray"];
  const names2=["First Light","Sporegrove","Rimewater","Bloomglass","Amberstone","Eventide","Nightglass","Tidewire","Coalfruit"];
  const fx=["cross","leaf","flake","petal","shard","star","ring","drop","ember"];
  let sheet, g;
  const ri=Math.round;
  function poly(points,color){
    g.fillStyle=color;g.beginPath();
    for (let i=0;i<points.length;i+=2){
      if(i===0)g.moveTo(ri(points[i]),ri(points[i+1]));else g.lineTo(ri(points[i]),ri(points[i+1]));
    }
    g.closePath();g.fill();
  }
  function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(ri(x),ri(y),ri(w),ri(h));}
  function lozenge(x,y,w,h,c){
    poly([x-w+2,y-h,x+w-2,y-h,x+w,y-h+2,x+w,y+h-2,x+w-2,y+h,x-w+2,y+h,x-w,y+h-2,x-w,y-h+2],c);
  }
  function eye(x,y,t,mood,sleep){
    if(sleep||t%4.9>4.77){rect(x-2,y+1,4,1,ink);return;}
    rect(x-2,y-2,5,4,ink);
    rect(x-1,y-2,3,3,mood==="angry"?"#ff9b80":shine);
    rect(x+1,y-2,1,1,"#fffefa");
    if(mood==="angry"||mood==="wary")poly([x-2,y-3,x+3,y-3,x+2,y-1],ink);
  }
  function pip(x,y,c){rect(x,y,1,1,c);}
  function glint(x,y,color){
    rect(x-2,y,5,1,color);rect(x,y-2,1,5,color);pip(x,y,"#fff8dc");
  }
  function limb(x,y,side,q,c){
    poly([x-4,y-8,x+3,y-7,x+2+q,y-2,x+5+q+side,y-2,x+5+q+side,y,x-5+q,y,x-5+q,y-3],ink);
    poly([x-3,y-7,x+2,y-7,x+1+q,y-1,x-4+q,y-1],c);
    rect(x+1+q,y-1,3,1,c);
  }
  function lynx(t,P,state){
    const [d,m,l,h,dd,hl]=P, run=state.moving?3:0, q=Math.sin(t*7)*run;
    const ears=state.sleep?3:0;
    const tail=Math.sin(t*2.8)*2, head=state.head;
    limb(-18,0,1,-q,dd);limb(7,0,0,q,dd);
    poly([-25,-18,-34,-21-tail,-37,-27-tail,-34,-30-tail,-30,-29-tail,-30,-25-tail,-23,-24],ink);
    poly([-25,-19,-34,-23-tail,-35,-27-tail,-32,-28-tail,-32,-25-tail,-25,-23],d);
    poly([-29,-21,-24,-32,-12,-37,4,-36,15,-27,17,-17,10,-9,-11,-7,-24,-10],ink);
    poly([-27,-20,-22,-31,-13,-35,4,-34,14,-27,15,-18,11,-13,-5,-10,-20,-13],d);
    poly([-24,-23,-17,-31,0,-33,9,-27,4,-21,-8,-20,-16,-16],m);
    poly([-20,-15,-11,-20,1,-16,12,-14,7,-10,-13,-10],m);
    limb(-13,0,1,q,m);limb(12,0,1,-q,l);
    g.save();g.translate(head, state.sleep?5:0);
    poly([4,-41+ears,7,-50+ears,12,-46+ears,17,-50+ears,19,-43+ears,24,-45+ears,27,-53+ears,29,-52+ears,30,-39,34,-34,30,-22,23,-19,13,-19,7,-23,3,-22,-1,-30,3,-34],ink);
    poly([5,-40,8,-47+ears,12,-43+ears,18,-44+ears,20,-39,26,-42+ears,28,-49+ears,29,-38,32,-33,29,-24,22,-21,14,-21,8,-25,4,-24,2,-31],m);
    poly([7,-38,9,-44+ears,12,-40,8,-33],d);
    poly([24,-40,28,-46+ears,28,-37,25,-35],d);
    poly([5,-31,11,-35,16,-34,14,-29,21,-31,26,-32,31,-30,29,-25,22,-22,15,-23,10,-27,6,-26],l);
    rect(17,-27,4,2,dd);rect(18,-26,2,2,ink);
    const v=t%8;
    eye(12,-33,v,state.mood,state.sleep);eye(25,-33,v,state.mood,state.sleep);
    rect(15,-24,2,1,h);rect(22,-24,2,1,h);
    g.restore();
    for(const [x,y,w] of [[-21,-26,3],[-14,-31,4],[-6,-29,3],[-11,-25,2],[0,-29,3],[5,-25,2],[-19,-21,2],[-15,-19,3]]) rect(x,y,w,1,dd);
    for(const [x,y] of [[-18,-29],[-5,-33],[7,-33],[-23,-24],[9,-19]])pip(x,y,hl);
  }
  function moth(t,P,state){
    const [d,m,l,h,dd,hl]=P, f=state.sleep?.35:state.reduced?.83:.77+Math.sin(t*(state.moving?16:7))*.22;
    for(const si of [-1,1]){
      g.save();g.scale(si*f,1);
      poly([1,-19,6,-38,18,-49,31,-47,42,-42,43,-38,38,-29,30,-25,38,-22,41,-15,35,-9,27,-7,19,-9,11,-14,6,-11],ink);
      poly([4,-21,7,-37,18,-47,31,-45,41,-41,40,-36,36,-29,27,-25,37,-21,39,-15,35,-11,27,-9,18,-11,11,-16,6,-13],d);
      poly([6,-23,10,-36,21,-43,34,-43,39,-39,36,-32,26,-25,22,-27,29,-34,24,-36,14,-31],m);
      poly([8,-25,14,-37,23,-41,33,-40,36,-37,33,-33,28,-30,29,-35,23,-38,15,-34],l);
      poly([10,-20,19,-23,28,-21,36,-17,34,-13,29,-11,21,-13,17,-18],m);
      poly([19,-20,26,-18,30,-14,28,-12,23,-14,22,-17],dd);
      rect(26,-17,3,2,h);rect(30,-37,3,2,h);rect(31,-38,2,1,hl);
      for(const [x,y] of [[11,-35],[17,-40],[35,-42],[37,-38],[31,-28],[33,-18],[30,-12],[19,-14],[14,-26]])pip(x,y,hl);
      g.restore();
    }
    poly([-5,-28,-3,-31,4,-31,7,-26,8,-17,5,-9,3,-5,-3,-5,-6,-9,-8,-17],ink);
    poly([-4,-28,3,-29,6,-25,6,-16,3,-8,-3,-8,-6,-17],m);
    for(let i=0;i<5;i++)rect(-4+(i>2?1:0),-22+i*3,8-(i>2?2:0),1,i%2?d:l);
    poly([-6,-31,-5,-37,-2,-39,3,-39,7,-35,7,-30,3,-26,-3,-27],ink);
    poly([-4,-34,-2,-37,3,-37,6,-33,3,-29,-3,-30],l);
    eye(-3,-33,t,state.mood,state.sleep);eye(4,-33,t,state.mood,state.sleep);
    poly([-4,-37,-6,-44,-12,-49,-11,-50,-5,-47,-2,-38],l);
    poly([4,-37,6,-44,12,-49,11,-50,5,-47,2,-38],l);
    pip(-12,-50,hl);pip(11,-50,hl);
  }
  function gill(t,P,x,y,side,k){
    const [d,m,l,h,dd,hl]=P, a=Math.sin(t*(k+2)+k)*1.9;
    const xx=x+side*(12+k*2), yy=y-8+k*3+a;
    poly([x,y,xx,yy-1,xx+side*2,yy,xx-2*side,yy+2,x-side,y+3],ink);
    poly([x,y+1,xx,yy,xx-2*side,yy+1,x,y+2],m);
    for(let i=0;i<3;i++){
      const fx=x+(xx-x)*(.35+i*.23), fy=y+(yy-y)*(.35+i*.23);
      poly([fx,fy,fx+side,fy-4+k,fx+side*2,fy-4+k,fx+side*2,fy-1,fx,fy+1],l);
    }
  }
  function axo(t,P,state){
    const [d,m,l,h,dd,hl]=P, w=Math.sin(t*5)*3, k=state.moving?Math.sin(t*8)*2:0;
    poly([-14,-10,-24,-11,-35,-16-w,-44,-22-w,-47,-25-w,-49,-22-w,-45,-15-w,-36,-10-w,-24,-6,-14,-7],ink);
    poly([-16,-12,-28,-14,-38,-19-w,-47,-24-w,-45,-19-w,-34,-12-w,-23,-8,-15,-8],m);
    poly([-33,-18-w,-38,-22-w,-44,-25-w,-47,-29-w,-49,-27-w,-47,-24-w,-44,-20-w],d);
    for(const [x,y] of [[-37,-17-w],[-32,-15-w],[-28,-13],[-24,-12],[-21,-11]])pip(x,y,l);
    limb(-13,0,1,k,dd);limb(7,0,1,-k,d);
    poly([-24,-16,-18,-23,-7,-26,10,-26,20,-23,29,-20,30,-12,26,-7,11,-5,-8,-6,-21,-9],ink);
    poly([-22,-16,-17,-22,-4,-24,10,-24,20,-21,27,-19,28,-12,25,-8,10,-7,-8,-8,-21,-11],m);
    poly([-19,-11,-9,-15,12,-14,25,-17,28,-14,25,-8,11,-7,-11,-8],l);
    limb(-10,0,1,-k,m);limb(14,0,1,k,l);
    g.save();g.translate(state.head, state.sleep?4:0);
    for(let i=0;i<3;i++){gill(t,P,11,-32+i*4,-1,i);gill(t+1.3,P,27,-32+i*4,1,i);}
    poly([7,-29,10,-35,17,-38,23,-38,30,-35,34,-29,35,-22,31,-18,10,-18,5,-22],ink);
    poly([10,-29,13,-34,18,-36,24,-36,30,-33,32,-28,32,-23,28,-20,11,-20,7,-23],l);
    poly([8,-28,12,-34,18,-35,25,-34,29,-31,28,-28,23,-27,16,-27],m);
    eye(13,-27,t,state.mood,state.sleep);eye(26,-27,t,state.mood,state.sleep);
    rect(10,-24,3,1,h);rect(28,-24,3,1,h);poly([17,-23,20,-22,24,-23,23,-21,18,-21],dd);
    for(const x of [12,15,25,28])pip(x,-31,hl);
    g.restore();
  }
  function mantis(t,P,state){
    const [d,m,l,h,dd,hl]=P, w=state.sleep?4:Math.sin(t*3)*2, p=state.pose==="attack"?8:state.pose==="guard"?4:0;
    for(const s of [-1,1]){
      const x=s*4, q=state.moving?Math.sin(t*7+s)*2:0;
      poly([x,-18,17*s,-12,20*s+q,-3,24*s+q,-2,24*s+q,0,18*s+q,0,14*s,-11,x,-11],ink);
      poly([x,-16,16*s,-11,20*s+q,-2,22*s+q,-1,19*s+q,-1,15*s,-11,x,-12],d);
    }
    poly([-17,-5,-25,-10,-26,-16,-20,-22,-11,-23,-5,-31,3,-34,13,-28,16,-22,11,-13,6,-6,-6,-3],ink);
    poly([-16,-7,-23,-11,-23,-16,-18,-20,-9,-21,-4,-30,3,-32,12,-27,13,-22,9,-14,4,-8,-7,-5],m);
    poly([-21,-14,-16,-18,-10,-19,-13,-13,-6,-16,-4,-13,-11,-9,-19,-9],l);
    poly([-18,-16,-15,-19,-8,-19,-10,-16],hl);
    for(const s of [-1,1]){
      const a=p+w*s;
      poly([6*s,-29,17*s,-34-a,22*s,-44-a,26*s,-45-a,28*s,-40-a,26*s,-35-a,21*s,-31-a,15*s,-28-a,8*s,-23],ink);
      poly([7*s,-28,17*s,-32-a,23*s,-43-a,26*s,-43-a,26*s,-39-a,23*s,-35-a,18*s,-31-a,14*s,-29-a,9*s,-25],m);
      poly([18*s,-33-a,20*s,-38-a,24*s,-43-a,27*s,-43-a,28*s,-39-a,25*s,-36-a,22*s,-35-a],l);
      rect(23*s-1,-40-a,3,1,hl);
    }
    poly([-2,-35,-9,-39,-11,-46,-6,-50,-1,-50,4,-52,10,-52,15,-47,14,-41,7,-36,6,-31,1,-31],ink);
    poly([-2,-36,-7,-41,-9,-46,-6,-48,-1,-48,4,-50,10,-50,13,-46,12,-42,6,-37,5,-33,2,-33],l);
    poly([-7,-43,-3,-45,3,-43,9,-46,11,-43,6,-39,2,-40,-3,-40],m);
    eye(-4,-43,t,state.mood,state.sleep);eye(9,-44,t,state.mood,state.sleep);
    rect(1,-37,5,1,dd);
    poly([-6,-48,-11,-55,-15,-58-w,-15,-60-w,-12,-58-w,-6,-53,-4,-48],m);
    poly([10,-50,13,-56,17,-59+w,18,-58+w,15,-54,12,-48],m);
    for (let i=0;i<3;i++) rect(-1,-29+i*4,6,1,h);
  }
  function tortoise(t,P,state){
    const [d,m,l,h,dd,hl]=P, q=state.moving?Math.sin(t*6)*2:0, a=state.sleep?-6:state.head;
    limb(-22,0,1,q,dd);limb(14,0,1,-q,dd);
    poly([-30,-9,-34,-11,-39,-9,-37,-12,-31,-15,-26,-15],ink);
    poly([-33,-11,-30,-13,-26,-13,-29,-11],m);
    poly([-30,-17,-26,-31,-20,-40,-8,-45,5,-44,17,-38,24,-29,26,-18,21,-9,11,-6,-10,-6,-22,-9,-30,-13],ink);
    poly([-28,-17,-24,-30,-18,-38,-8,-43,4,-42,16,-37,22,-28,24,-18,20,-11,11,-8,-9,-8,-21,-11,-28,-14],d);
    poly([-24,-26,-18,-36,-8,-41,4,-40,13,-35,16,-30,11,-24,0,-23,-8,-19,-19,-20],m);
    poly([-15,-34,-7,-39,4,-38,8,-34,4,-30,-3,-31,-7,-28,-13,-30],l);
    poly([-26,-17,-19,-19,-9,-16,2,-18,10,-16,20,-20,23,-18,21,-13,10,-9,-9,-9,-20,-12],l);
    for(const k of [[-25,-25,-17,-22,-13,-29],[-15,-34,-10,-32,-8,-24,-12,-19],[-3,-41,-4,-34,2,-30,1,-24,-5,-22], [8,-37,11,-31,9,-24,17,-20,21,-23],[-24,-16,-18,-14,-12,-15,-8,-12],[-8,-12,4,-13,8,-10,15,-12,21,-14]]) {
      const p=[];for(let i=0;i<k.length;i+=2)p.push(k[i],k[i+1]);g.strokeStyle=dd;g.lineWidth=1.35;g.beginPath();p.forEach((n,i)=>{if(i%2===0)(i===0?g.moveTo(n,p[i+1]):g.lineTo(n,p[i+1]));});g.stroke();
    }
    for(const [x,y] of [[-20,-30],[-17,-33],[-14,-35],[-12,-36],[-8,-37],[-5,-37],[3,-36],[5,-34],[12,-29],[-21,-16],[-16,-15],[1,-12],[13,-13]])pip(x,y,hl);
    limb(-17,0,1,-q,m);limb(18,0,1,q,l);
    g.save();g.translate(a,0);
    poly([17,-16,20,-24,26,-29,32,-29,38,-25,39,-20,36,-15,25,-13,21,-8,16,-9],ink);
    poly([19,-16,22,-23,27,-27,32,-27,37,-24,37,-20,34,-16,25,-15,21,-10,18,-10],m);
    poly([25,-23,29,-26,33,-25,37,-22,35,-17,27,-17,25,-19],l);
    eye(31,-22,t,state.mood,state.sleep);rect(33,-18,4,1,dd);pip(35,-21,h);g.restore();
  }
  function ray(t,P,state){
    const [d,m,l,h,dd,hl]=P, wave=state.sleep?1.5:Math.sin(t*5)*4;
    const w2=Math.sin(t*4+1.8)*3, rush=state.moving?2:0;
    poly([-12,-12,-22,-9,-34,-10-w2,-45,-6-w2,-53,-8-w2,-55,-10-w2,-51,-10-w2,-45,-8-w2,-35,-12-w2,-22,-12,-13,-16],ink);
    poly([-13,-13,-22,-10,-34,-11-w2,-45,-7-w2,-51,-9-w2,-46,-9-w2,-35,-13-w2,-22,-13],m);
    poly([-11,-20,-25,-27,-39,-34-wave,-44,-33-wave,-41,-25-wave,-33,-17,-21,-13,-9,-8,4,-7,15,-10,27,-13,36,-19+wave,44,-28+wave,45,-33+wave,39,-33+wave,28,-28,17,-25,9,-28,0,-29],ink);
    poly([-11,-19,-25,-26,-40,-33-wave,-42,-32-wave,-39,-26-wave,-30,-18,-20,-14,-8,-10,4,-9,15,-12,26,-15,35,-20+wave,43,-29+wave,43,-31+wave,39,-31+wave,28,-26,17,-24,9,-26,0,-27],d);
    poly([-39,-31-wave,-35,-30-wave,-23,-23,-14,-21,-9,-24,0,-27,11,-25,20,-23,27,-24,42,-30+wave,40,-27+wave,32,-22+wave,23,-19,13,-16,8,-18,-4,-18,-12,-16,-20,-18,-29,-23],m);
    poly([-26,-20,-14,-18,-6,-23,3,-23,12,-20,21,-20,18,-16,9,-13,2,-15,-8,-14,-16,-15],l);
    poly([1,-24,5,-28,10,-28,15,-25,18,-20,14,-15,8,-13,2,-16,-1,-20],m);
    poly([5,-25,13,-24,16,-21,13,-18,7,-17,3,-19],l);
    eye(5+rush,-22,t,state.mood,state.sleep);eye(13+rush,-21,t,state.mood,state.sleep);
    rect(8,-17,5,1,dd);
    for(const [x,y] of [[-20,-22],[-16,-21],[-11,-24],[-28,-25],[-32,-27],[-35,-28],[21,-21],[26,-22],[31,-24],[36,-25+wave],[-21,-17],[22,-18]])pip(x,y,hl);
    if(Math.sin(t*2)>0.2){rect(-18,-13,2,1,h);rect(27,-16,2,1,h);}
  }
  function egg(t,P,state,kind){
    const [d,m,l,h,dd,hl]=P, bob=state.reduced?0:Math.sin(t*2.4), w=[1,3,2,-2,4,-3][kind];
    poly([-17,-6,-20,-15,-19-w,-23,-14,-32,-8,-41,0,-45,8,-42,16,-33,20+w,-23,21,-13,17,-6,11,-2,-10,-2],ink);
    poly([-16,-7,-18,-15,-17-w,-23,-12,-31,-7,-39,0,-43,7,-40,14,-32,18+w,-23,19,-14,15,-7,10,-4,-10,-4],d);
    poly([-15,-14,-13,-28,-7,-37,0,-41,7,-37,12,-32,14,-22,12,-12,4,-7,-7,-8],m);
    poly([-9,-31,-4,-37,1,-39,2,-37,-2,-34,-4,-30,-6,-26,-10,-25],l);
    poly([-13,-11,-6,-9,7,-9,16,-14,15,-8,9,-5,-9,-5],dd);
    const stamps=[
      [[-11,-22],[-3,-16],[5,-27],[10,-19]],
      [[-11,-26],[-8,-29],[-4,-31],[1,-31],[6,-29],[9,-26],[12,-22]],
      [[-11,-11],[-9,-15],[-7,-19],[-5,-23],[-3,-27],[-1,-31]],
      [[-9,-18],[-5,-22],[0,-24],[5,-22],[9,-18],[0,-15]],
      [[-7,-19],[-3,-23],[3,-23],[7,-19],[4,-15],[-4,-15]],
      [[-10,-28],[-5,-23],[0,-20],[5,-23],[10,-28]],
    ][kind];
    for(const [i,[x,y]] of stamps.entries()){
      const wave=Math.sin(t*3+i*.68);
      rect(x,y,i%3===0?3:2,2,wave>.1?h:l);pip(x+1,y,hl);
    }
    if(!state.sleep&&t%5.4>4.1){poly([-1,-42,2,-35,1,-30,6,-27,3,-25,6,-22,2,-23,0,-27,2,-28,-1,-30,0,-35,-3,-40],dd);}
    if(!state.reduced&&bob>.2)glint(-13,-31,bob>.65?hl:l);
  }
  // Adult growths change the edge, not just the size and palette.
  function growth(k,t,P,stage){
    if(stage<3)return;
    const [d,m,l,h,dd,hl]=P;
    const flutter=Math.sin(t*5)*2;
    if(k===0){
      poly([-26,-30,-24,-35,-18,-37,-14,-42,-12,-42,-11,-38,-3,-41,3,-40,7,-37,5,-33,-22,-32],ink);
      poly([-24,-32,-20,-35,-16,-36,-14,-40,-12,-37,-4,-39,1,-38,4,-35,-7,-34,-20,-32],l);
    }else if(k===1){
      for (const s of [-1,1]){
        poly([s*19,-13,s*30,-10,s*32,-5+flutter,s*28,-2+flutter,s*25,-3+flutter,s*27,-6+flutter,s*22,-7],ink);
        poly([s*20,-13,s*29,-10,s*30,-6+flutter,s*28,-4+flutter,s*28,-7+flutter,s*23,-9],m);
        rect(s*30-1,-6+flutter,2,1,hl);
      }
    }else if(k===2){
      poly([-23,-19,-22,-26,-18,-27,-15,-28,-11,-34,-9,-34,-7,-29,-4,-32,-1,-32,0,-27,4,-29,7,-29,9,-23,-7,-22],ink);
      poly([-21,-23,-19,-25,-14,-26,-10,-32,-8,-28,-5,-30,-2,-30,-1,-26,3,-27,7,-27,7,-24,-7,-23],m);
      pip(-9,-31,l);pip(-2,-29,l);pip(6,-26,h);
    }else if(k===3){
      poly([-12,-46,-15,-49,-16,-54,-14,-57,-10,-57,-7,-54,-5,-50,-6,-46],ink);
      poly([-14,-50,-14,-54,-12,-55,-10,-55,-7,-52,-6,-49,-10,-48],m);
      poly([11,-45,12,-52,14,-54,19,-54,22,-52,22,-49,18,-45,15,-43],ink);
      poly([13,-47,14,-51,16,-52,18,-51,20,-52,20,-49,17,-46,15,-45],m);
      rect(-13,-53,2,2,l);rect(17,-50,2,2,l);
    }else if(k===4){
      for(const [x,y,a] of [[-22,-36,6],[-11,-44,7],[1,-45,8],[13,-40,5]]){
        poly([x-4,y+3,x-3,y-a+2,x-1,y-a,x+2,y-a+1,x+4,y-1,x+4,y+3],ink);
        poly([x-3,y+2,x-2,y-a+2,x,y-a+1,x+2,y-a+2,x+3,y,x+2,y+2],m);pip(x,y-a+2,hl);
      }
    }else{
      for(const s of [-1,1]){
        const x=30*s;
        poly([x-5,-26+s*flutter,x-3,-31+s*flutter,x+2,-35+s*flutter,x+4,-34+s*flutter,x+4,-31+s*flutter,x+2,-27+s*flutter],ink);
        poly([x-3,-28+s*flutter,x+2,-34+s*flutter,x+3,-33+s*flutter,x+2,-30+s*flutter,x,-27+s*flutter],l);
      }
    }
  }
  const silhouettes=[lynx,moth,axo,mantis,tortoise,ray];
  function effectGlyph(x,y,c,mode,k){
    if(mode==="drop")poly([x,y-3,x+2,y,x+1,y+2,x-1,y+2,x-2,y],c);
    else if(mode==="leaf"||mode==="petal")poly([x-2,y+2,x-1,y-1,x+2,y-3,x+2,y],c);
    else if(mode==="shard")poly([x,y-3,x+2,y-1,x+1,y+2,x-2,y+1],c);
    else if(mode==="ember")poly([x,y-3,x+2,y,x+1,y+2,x-2,y+2,x-2,y],c);
    else if(mode==="ring"){rect(x-1,y-2,3,1,c);rect(x-2,y-1,1,3,c);rect(x+2,y-1,1,3,c);rect(x-1,y+2,3,1,c);}
    else if(k%2===0)glint(x,y,c);else rect(x,y,2,2,c);
  }
  function FX(t,P,s,b,stage,k){
    const [, , l,h,,hl]=P, mode=fx[b], active=!["idle","sleep"].includes(s.pose);
    if(s.sleep){const p=t%1.75;rect(22+p*4,-46-p*7,4,1,l);rect(23+p*4,-47-p*7,2,1,l);rect(23+p*4,-48-p*7,4,1,h);return;}
    if(stage===0){
      if(active)for(let i=0;i<6;i++){const a=i*TAU/6+t*.9;g.globalAlpha=.36+.19*Math.sin(i+t*4);effectGlyph(Math.cos(a)*23,-21+Math.sin(a)*17,h,mode,i);}
      g.globalAlpha=1;return;
    }
    const samples=active?12:4;
    for(let i=0;i<samples;i++){
      const a=i*TAU/samples + t*(active?1.65:.34);
      const pulse=.5+.5*Math.sin(t*(active?5:3.2)+i*2.8);
      g.globalAlpha=active?.28+.64*pulse:.12+.42*pulse;
      let side=s.pose==="attack"?29:0, dx=Math.cos(a)*(active?48:37), dy=Math.sin(a)*(active?22:15);
      if(s.pose==="attack"){dx=7+i*2.5+12*pulse;dy=-10+13*Math.sin(a);}
      if(s.pose==="feed"){dx=13+i%4*4;dy=-10-pulse*14-i%3*3;}
      if(s.pose==="clean"){dx=Math.cos(a)*36;dy=-16-pulse*17;}
      if(s.pose==="guard"){dx=Math.cos(a)*45;dy=Math.sin(a)*24;}
      effectGlyph(side+dx,-24+dy,i%3===0?hl:i%2?h:l,mode,i);
    }
    g.globalAlpha=1;
    if(s.pose==="attack"||s.pose==="train"){
      for(let i=0;i<3;i++){const y=-29+i*7+Math.sin(t*12)*2;g.globalAlpha=.7-i*.17;poly([31,y,53-i*2,y-7,59-i*2,y-6,40,y+2],h);}
    }else if(s.pose==="evolve"){
      for(let i=0;i<10;i++){const a=i*TAU/10+t;const r=53+i%2*3;g.globalAlpha=.3+i%3*.195;rect(Math.cos(a)*r,-27+Math.sin(a)*21,2,2,hl);}
    }else if(s.pose==="hurt"){g.globalAlpha=.8;effectGlyph(-14,-51,"#ff9895","cross",0);}
    g.globalAlpha=1;
  }
  function draw(ctx,opt){
    opt=opt||{};
    if(!ctx)return;
    if(!sheet){
      sheet=typeof OffscreenCanvas==="function"?new OffscreenCanvas(144,106):document.createElement("canvas");
      sheet.width=144;sheet.height=106;g=sheet.getContext("2d");
    }
    const co=(x,min,max,def)=>Number.isFinite(+x)?Math.max(min,Math.min(max,Math.trunc(+x))):def;
    const k=co(opt.egg,0,5,0),b=co(opt.branch,0,8,0),j=co(opt.stage,0,3,3),p=palettes[b];
    const reduced=!!opt.reduced;
    const clock=Number.isFinite(+opt.t)?Math.max(0,+opt.t):0;
    const t=reduced?.44:clock;
    const pose=opt.pose||"idle",sleep=pose==="sleep";
    const moving=pose==="attack"||pose==="train"||pose==="play";
    const step=moving?8:3.1, loop=t*step;
    const pulse=.5+.5*Math.sin(loop);
    const elapsed=Math.max(0,opt.elapsed??9999), phase=Math.min(1,elapsed/880);
    const weight=reduced?0:Math.sin(Math.PI*phase), settle=reduced?0:Math.sin(phase*Math.PI*3)*(1-phase);
    const tilt=reduced?0:Math.sin(t*(1.45+k*.28)+k*.6);
    const curious=pose==="greet"||pose==="shy", joy=pose==="gift"||pose==="evolve", content=pose==="bond";
    const stretch=curious?(pose==="shy"?-.11:.17)*weight:joy?.16*weight:content?.065*weight:pose==="feed"?-.10*weight:pose==="clean"?.10*weight:0;
    const isFlying=k===1||k===5;
    const state={pose,mood:opt.mood||"neutral",moving:moving&&!reduced,sleep,reduced,
      head:reduced?0:pose==="feed"?Math.round(2+pulse*2):pose==="attack"?6:pose==="hurt"?-3:curious?Math.round(weight*(pose==="shy"?3:-4)):j>0?Math.round(tilt*.7):0};
    const scale = Number.isFinite(+opt.scale) ? Math.max(.08,+opt.scale):1;
    const targetX=Number.isFinite(+opt.x)? +opt.x:240,targetY=Number.isFinite(+opt.y)? +opt.y:180;
    const stageScale=[1,.61,.82,1.06][j];
    const z = scale*stageScale;
    const bob=reduced?0:sleep?0:j===0?Math.round(Math.sin(loop)*.85):
      pose==="play"?Math.round(-Math.abs(Math.sin(loop*.76))*6):isFlying?Math.round(-Math.sin(loop)*3):Math.round(-Math.sin(loop)*.9);
    const float=j>0&&isFlying&&!sleep?14:0;
    const sway=reduced?0:pose==="attack"?3:pose==="play"?Math.round(Math.sin(loop)*2):pose==="hurt"?-2:0;
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,144,106);
    g.imageSmoothingEnabled=false;
    g.save();g.translate(72,84);
    g.globalAlpha=.32;lozenge(0,2,j===0?19:isFlying?29:34,3,black);
    g.globalAlpha=.3;lozenge(0,1,j===0?14:22,2,black);
    g.globalAlpha=1;
    g.translate(sway+Math.round(curious?(pose==="shy"?-4:5)*weight:0),
      bob-float+Math.round(joy?-11*weight+settle*2:content?-5*weight:pose==='clean'?-4*weight:0));
    if(j>0&&stretch)g.scale(1-stretch*.68,1+stretch);
    if(j>0&&!reduced&&!sleep&&pose==='idle'){const breath=.014*Math.sin(loop*.51+k);g.scale(1-breath*.6,1+breath);}
    if(j>0&&curious&&!reduced)g.rotate((pose==="shy"?-.10:.08)*weight);
    if(sleep&&j>0){g.scale(1,.70);}
    if(j===0)egg(t,p,state,k);else {growth(k,t,p,j);silhouettes[k](t,p,state);}
    if(j>=2&&b>0&&!sleep){
      const x=[-13,0,-8,-8,-6,-14][k],y=[-27,-23,-17,-14,-24,-19][k];
      g.globalAlpha=.78;effectGlyph(x,y,p[3],fx[b],2);g.globalAlpha=1;
    }
    FX(t,p,state,b,j,k);g.restore();
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.shadowColor=['#ffe0ac65','#ead9ff77','#99fff47a','#d7ffa965','#ffcfac60','#a5e7ff6b'][k];
    ctx.shadowBlur=opt.reduced?1:2.5;
    ctx.drawImage(sheet,ri(targetX-72*z),ri(targetY-84*z),ri(144*z),ri(106*z));ctx.restore();
  }
  window.FieldCreature=Object.freeze({draw,names:Object.freeze(names),branchNames:Object.freeze(names2)});
})();
