/* Lantern Below: animated 480×240 pixel-art location atlas. No dependencies. */
(() => {
  'use strict';
  const W=480,H=240,TAU=2*Math.PI;
  const p=[
    ['#102a38','#477c78','#225663','#89b69b','#75e9be','#dcea9c'],
    ['#19213f','#594c79','#344164','#afadd6','#a6effb','#efdaf3'],
    ['#29233c','#71523f','#51413d','#ad946b','#c6e088','#fdcb77'],
    ['#382739','#985949','#604253','#d8956b','#7dd8d6','#ffd49b'],
    ['#20373a','#52755a','#2b5150','#a0ab69','#d0e68f','#ffd473'],
    ['#15263d','#435686','#2a486b','#9b70ac','#a6ecef','#ffd3cd'],
    ['#1d2948','#454e79','#303d6b','#7672a8','#b1d7ff','#f9e281'],
    ['#33283c','#a56858','#654c62','#e5ae78','#ffdc92','#cce0de'],
    ['#292d4a','#5b7182','#42546b','#9fa7c9','#87f1da','#e9aef0'],
    ['#192b46','#526985','#3c506a','#839cb3','#bff4fa','#e7eafd'],
    ['#291f35','#654459','#49384f','#a58b95','#e6cfaa','#f6e483'],
    ['#132740','#47617e','#2c456a','#7b96a8','#a6f1c9','#f1c7ef']
  ];
  function rand(seed){let z=Math.sin(seed*127.1+92.13)*43758.5453123;return z-Math.floor(z)}
  function R(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))}
  function P(c,col,pts){c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i++)c[i?'lineTo':'moveTo'](Math.round(pts[i][0]),Math.round(pts[i][1]));c.closePath();c.fill()}
  function line(c,col,x,y,xx,yy,k=2){
    let n=Math.max(1,Math.ceil(Math.max(Math.abs(xx-x),Math.abs(yy-y))/k));
    for(let i=0;i<=n;i++)R(c,col,x+(xx-x)*i/n,y+(yy-y)*i/n,k,k);
  }
  function diamond(c,col,x,y,a,b){P(c,col,[[x,y-b],[x+a,y],[x,y+b],[x-a,y]])}
  function disc(c,col,x,y,r){for(let i=-r;i<=r;i+=2){let q=Math.sqrt(Math.max(0,r*r-i*i));R(c,col,x-q,y+i,q*2,2)}}
  function yscape(c,col,start,amp,seed,step=7){
    let pts=[[0,H],[0,start]];
    for(let x=0;x<=W+step;x+=step){let y=start+Math.sin(x*.019+seed)*amp+Math.cos(x*.043+seed)*amp*.35+(rand(x*.4+seed)-.5)*amp*.49;pts.push([x,y],[x+step,y]);}
    pts.push([W,H]);P(c,col,pts);
  }
  function ridge(c,col,hi,x,y,w,h,z){
    let v=[[x-w,y],[x-w*.46,y-h*.45],[x-w*.12,y-h*.55],[x+w*.16,y-h],[x+w*.56,y-h*.49],[x+w,y]];
    P(c,col,v);P(c,hi,[v[2],v[3],v[4],[x+w*.3,y],[x+w*.08,y-h*.49]]);
    for(let j=0;j<6;j++){let u=rand(z+j*12);R(c,hi,x-w*.35+u*w*.64,y-h*.36+j*h*.05,Math.round(w*.075)+j%3,1)}
  }
  function stone(c,a,b,x,y,w,h){P(c,a,[[x-w,y],[x-w*.7,y-h*.66],[x-w*.28,y-h],[x+w*.56,y-h*.82],[x+w,y-h*.36],[x+w*.93,y]]);line(c,b,x-w*.58,y-h*.74,x-w*.23,y-h,1);R(c,b,x-w*.12,y-h*.83,w*.48,1)}
  function crystal(c,a,b,hi,x,y,s,lean=0){
    const dx=lean*s;P(c,a,[[x-s*.30,y],[x-s*.42+dx,y-s*.69],[x+dx,y-s*1.18],[x+s*.37+dx,y-s*.65],[x+s*.24,y]]);
    P(c,b,[[x+dx,y-s*1.18],[x+s*.37+dx,y-s*.65],[x+s*.24,y],[x,y-s*.12]]);
    line(c,hi,x+dx,y-s*1.15,x-s*.12+dx,y-s*.65,Math.max(1,s*.032));R(c,hi,x+s*.24+dx,y-s*.66,2,2);
  }
  function mushroom(c,PAL,x,y,s,t,seed){
    let dx=Math.sin(t*1.1+seed)*s*.06;line(c,PAL[2],x,y,x+dx,y-s*.72,s*.17);
    P(c,PAL[3],[[x+dx-s*.57,y-s*.66],[x+dx-s*.41,y-s*.94],[x+dx+s*.27,y-s],[x+dx+s*.54,y-s*.69]]);
    R(c,PAL[5],x+dx-s*.33,y-s*.92,s*.48,2);R(c,PAL[4],x+dx-s*.38,y-s*.68,s*.74,2);
    for(let i=0;i<4;i++)R(c,PAL[0],x+dx-s*.3+i*s*.18,y-s*(.75+(i%2)*.07),2,2);
  }
  function reed(c,PAL,x,y,h,s,t,kind=0){
    let last=[x,y], wind=Math.sin(t*(.85+s*.1)+s)*(.06*h);
    for(let j=1;j<=7;j++){let f=j/7,nx=x+f*f*(wind+h*.31*Math.sin(s)),ny=y-f*h;line(c,j<3?PAL[2]:PAL[3],...last,nx,ny,j>5?1:2);last=[nx,ny];if(j===3||j===5){let sign=j===3?-1:1;P(c,PAL[3],[[nx,ny],[nx+sign*h*.31,ny-h*.13],[nx+sign*h*.14,ny+h*.04]])}}
    if(kind){diamond(c,PAL[4],last[0]+1,last[1]-1,kind+1,kind*2);R(c,PAL[5],last[0],last[1]-1,1,2)}
  }
  function timber(c,base,hi,x,y,h,bend,t){
    let sx=x,sy=y;
    for(let i=1;i<=8;i++){let f=i/8,nx=x+bend*f*f+Math.sin(t*.64+i*.15)*f*2,ny=y-f*h;line(c,base,sx,sy,nx,ny,Math.round(h*(.1-f*.053)));if(i%2===0)line(c,hi,nx,ny,nx-2+bend*.05,ny-5,1);sx=nx;sy=ny;}
    return [sx,sy];
  }
  function wave(c,col,y,t,s,drift,start=0,lim=W){
    for(let x=start;x<lim;x+=7){let loc=y+Math.sin(x*.033/tScale(s)+t*drift)*s;R(c,col,x,loc,8,1)}
  }
  function tScale(s){return Math.max(.4,s*.23)}
  function world(c,i,t,L){
    const edge=[20,48,72,100,363,394,433,466];
    switch(i){
      case 0:
        for(let j=0;j<18;j++){let x=(j<9?rand(j+20)*137:W-rand(j+20)*134),y=183+(j%5)*8,sz=18+rand(j+44)*38;mushroom(c,L,x,y,sz,t,j)}
        for(let j=0;j<24;j++)R(c,j%6===0?L[4]:L[3],rand(j+18)*W,179+rand(j+221)*55,1+j%4,1);
        wave(c,L[4],192,t,1.8,.93,124,354);break;
      case 1:
        for(let j=0;j<edge.length;j++){const s=46+rand(j+31)*85,x=edge[j],y=204+j%3*7;crystal(c,L[2],L[3],L[4],x,y,s,.10-(j%3)*.14);if(j%2)crystal(c,L[2],L[3],L[5],x+14,y+5,.54*s,.28)}
        c.globalAlpha=.35;
        for(let j=0;j<4;j++)P(c,L[4+j%2],[[79+j*11,65+j*8],[94+j*11,71+j*7],[159+j*41,170],[142+j*39,167]]);
        c.globalAlpha=1;
        for(let j=0;j<12;j++){let x=(j%2?395:68)+Math.sin(t*.64+j)*27;R(c,L[j%2+4],x,67+j*8+Math.cos(t*1.2+j)*5,2,2)}break;
      case 2:
        for(let j=0;j<7;j++){let x=j<4?-5+j*30:365+(j-4)*42,[xx,yy]=timber(c,L[2],L[3],x,215,130+j%4*14,j<4?46:-49,t);line(c,L[2],xx,yy,xx+(j<4?70:-70),yy-34,8);
          for(let k=0;k<5;k++){let qx=xx+(j<4?1:-1)*(k*15+11),qy=yy-k*7+Math.sin(t*.7+j+k)*3;line(c,L[3],qx,qy-4,qx,qy+9+k%2*3,1);R(c,k%2?L[4]:L[5],qx-4,qy+8+k%2*3,8,5);R(c,L[2],qx-2,qy+10+k%2*3,4,1)}
        }
        for(let j=0;j<6;j++)stone(c,L[2],L[3],edge[j],210,14+j%3*4,10+j%3*4);break;
      case 3:
        for(let j=0;j<8;j++)ridge(c,L[2],L[3],edge[j],215,25,36+rand(j+44)*58,j);
        P(c,L[2],[[0,182],[91,181],[211,174],[383,178],[480,169],[480,239],[0,239]]);
        for(let j=0;j<11;j++){const y=181+j*5;wave(c,j%4===0?L[4]:j%3===0?L[3]:L[1],y,t,1.4+j*.09,2.4+j*.1);}
        for(let j=0;j<18;j++){const x=(rand(j+22)*W+t*(41+j%4*10))%(W+53)-24;R(c,j%4?L[4]:L[5],x,181+rand(j+65)*50,5+j%6,1);}
        for(let k=0;k<2;k++){let x=k===0?88:394,y=185;stone(c,L[2],L[3],x,y+5,29,32);line(c,L[3],x-16,y-26,x-7,y-17,3)}break;
      case 4:
        for(let j=0;j<6;j++){const x=j<3?15+j*44:374+(j-3)*41, y=209+j%2*8,[xx,yy]=timber(c,L[2],L[3],x,y,95+j%3*13,j<3?17:-13,t);
          disc(c,L[2],xx-9,yy,26);disc(c,L[1],xx+9,yy-4,17);disc(c,L[2],xx-22,yy+7,15);
          for(let k=0;k<8;k++){let qx=xx-25+rand(j*13+k+71)*46,qy=yy-12+rand(j*13+k+999)*35;R(c,L[3],qx,qy,5,2);if(k%2===0){line(c,L[3],qx,qy,qx+1,qy+12,1);c.globalAlpha=.75+.25*Math.sin(t*1.2+qX(k,j));diamond(c,L[5],qx+1,qy+12,4,6);R(c,L[4],qx,qy+11,2,2);c.globalAlpha=1}}
        }break;
      case 5:
        for(let j=0;j<10;j++){let x=j<5?j*24+5:W-6-(j-5)*24,y=220+j%2*8;
          for(let k=0;k<6;k++){let a=(k-2.5)*.38,b=27+rand(j*13+k+63)*47,xx=x+Math.sin(a)*b,yy=y-Math.cos(a)*b;line(c,k%2?L[2]:L[3],x,y,xx,yy,3+(k%2));line(c,L[3],xx,yy,xx+Math.sin(a)*10,yy-11,2);R(c,L[5],xx+Math.sin(a)*10,yy-11,3,2)}
          stone(c,L[2],L[3],x,y,17,14);
        }
        for(let j=0;j<7;j++){let x=((t*12+j*59)%519)-19,y=89+j%3*17+Math.sin(t+j)*5;P(c,j%2?L[4]:L[3],[[x-9,y],[x-3,y-3],[x+5,y-1],[x+6,y+2],[x-3,y+3]]);P(c,L[3],[[x-7,y],[x-13,y-4+Math.sin(t*4+j)*3],[x-13,y+4]])}
        break;
      case 6:
        for(let j=0;j<edge.length;j++){
          let x=edge[j],y=212,hh=81+j%3*22,[xx,yy]=timber(c,L[2],L[3],x,y,hh,(j%2?-21:17),t);
          line(c,L[2],x,y-41,x+(j%2?-7:19),y-58,5);
          R(c,L[3],xx-11,yy-1,22,4);line(c,L[3],xx,yy,xx+5,yy-15,2);
          c.globalAlpha=.42+.52*(.5+.5*Math.sin(t*3.2+j));disc(c,L[4+j%2],xx+5,yy-15,2+j%3);c.globalAlpha=1;
          if(j<edge.length-1&&j!==3){let dest=edge[j+1],from=yy+2;for(let u=0;u<15;u++)R(c,L[3],xx+(dest-xx)*u/15,from+Math.sin(Math.PI*u/15)*12+(j%2?0:6)*u/15,3,1)}
        }break;
      case 7:
        for(let j=0;j<5;j++)wave(c,j%2?L[2]:L[3],160+j*12,t,4+j*.4,.3,0,W);
        for(let j=0;j<6;j++){let x=j<3?18+j*40:382+(j-3)*38,y=205+j%2*8;let flip=Math.sin(t*.83+j)*7;
          line(c,L[2],x-24,y,x-20,y-55-j%3*8,5);line(c,L[2],x+19,y,x+19,y-55-j%3*8,5);line(c,L[3],x-21,y-57-j%3*8,x+20,y-57-j%3*8,4);
          line(c,L[3],x,y-54-j%3*8,x+flip,y-38-j%3*8,1);let by=y-40-j%3*8;
          P(c,L[3],[[x+flip-5,by],[x+flip+5,by],[x+flip+10,by+17],[x+flip-10,by+17]]);R(c,L[5],x+flip-9,by+16,18,2);R(c,L[4],x+flip-2,by+17,4,4);
        }break;
      case 8:
        for(let j=0;j<edge.length;j++){let q=j%3,x=edge[j];crystal(c,q===1?L[1]:L[2],L[3],L[q%2+4],x,192+j%3*10,24+rand(j+17)*65,(q-1)*.47);}
        for(let j=0;j<7;j++){let pos=(t*13+36+48*j)%W;R(c,L[j%2+4],pos,186+j%3*6,10,1);R(c,L[3],W-pos,211+j%3*4,8,1)}
        for(let j=0;j<21;j++){let x=j<10?rand(j+32)*113:W-rand(j+32)*117;reed(c,L,x,217+j%5*4,10+rand(j+77)*28,j,t,j%4===0?2:0)}break;
      case 9:
        for(let j=0;j<9;j++)ridge(c,L[2],L[3],j*63-24,203,48,39+rand(j+72)*97,j+11);
        for(let j=0;j<9;j++){let x=j*62-18;line(c,L[4],x,194-(j%3)*11,x+17,211-(j%3)*9,1);line(c,L[3],x+17,211-(j%3)*9,x+46,219,1)}
        for(let j=0;j<22;j++){let x=rand(j+25)*W,y=191+rand(j+78)*41;R(c,j%5===1?L[4]:L[3],x,y,4+rand(j+85)*18,1);if(j%5===1)R(c,L[5],x+2,y-2,2,1)}break;
      case 10:
        for(let j=0;j<edge.length;j++){let x=edge[j],h=47+rand(j+67)*76,y=217+j%2*7,w=18+j%4*3;
          P(c,L[2],[[x-w,y],[x-w*.66,y-h*.54],[x-w*.56,y-h],[x+w*.53,y-h*.96],[x+w*.76,y-h*.58],[x+w,y]]);
          R(c,L[3],x-w*.47,y-h*.86,w*.74,3);line(c,L[3],x-w*.58,y-h*.49,x-w*.74,y-2,2);
          for(let k=0;k<5;k++){let ny=y-h*.71+k*9;R(c,L[0],x-w*.47,ny,w*.88,3);if((k+j)%3===0){let xx=x-2+Math.sin(t*.61+j+k)*7;R(c,L[4],xx,ny,3,2);}}
        }
        for(let j=0;j<26;j++){let x=rand(j+46)*W,y=192+rand(j+9)*28;diamond(c,j%3===0?L[4]:L[3],x,y,2+j%3,1+j%2)}break;
      case 11:
        for(let j=0;j<8;j++)ridge(c,L[2],L[3],edge[j],220,34,46+rand(j+73)*72,j+11);
        for(let j=0;j<5;j++){let x=j<2?29+j*44:348+(j-2)*46,y=210;line(c,L[2],x,y,x+1,y-67,6);line(c,L[3],x+1,y-67,x+1,y-90,3);let px=x+2,py=y-90+Math.sin(t*.7+j)*2;diamond(c,L[4],px,py,4,6);diamond(c,L[5],px,py,2,3);
          for(let k=0;k<3;k++){R(c,L[3],x-7+k*4,y-34+k*3,3,2)}}
        break;
    }
  }
  function qX(k,j){return k*.82+j*.46}
  function ribbon(c,L,t,strength){
    for(let a=0;a<4;a++){c.globalAlpha=strength*(.32-a*.046);for(let x=0;x<W;x+=4){let y=42+a*9+15*Math.sin(x*.017+t*.43+a*.25)+10*Math.cos(x*.027+t*.16);let h=7+4*Math.sin(x*.036+t*.6);R(c,a%2?L[5]:L[4],x,y,5,h);if(a%2===0)R(c,L[4],x,y-7,4,h*.38)}}c.globalAlpha=1;
  }
  function atmos(c,L,t,w,r,fx){
    if(w==='Clear'){
      c.globalAlpha=.48;
      for(let j=0;j<13;j++)R(c,L[4+j%2],(rand(j+50)*W+t*(3+j%5))%W,62+rand(j+91)*130+Math.sin(t*.84+j)*4,1+j%2,1);
    }else if(w==='Rain'){
      c.globalAlpha=.53;
      for(let j=0;j<57;j++){let x=(rand(j+491)*W+t*(W-57))%W,y=(rand(j+935)*H+t*(103+j%4*13))%H;line(c,j%5?L[4]:L[5],x,y,x-3,y+6+j%5,1);if(j<17&&y>182)R(c,L[4],x-7,y+2,9,1)}
    }else if(w==='Static'){
      c.globalAlpha=.62;
      for(let j=0;j<22;j++){let x=(rand(j*7+Math.floor(t*3)+189)*W),y=rand(j*12+97)*H;R(c,L[j%2+4],x,y,2+j%8,1);if(j%7===0)R(c,L[4],x+8,y+2,5,1)}
      if(fx&&!r&&Math.floor(t*5)%17===4){c.globalAlpha=.14;R(c,L[4],0,22+(Math.floor(t*4)%6)*24,W,1)}
    }else if(w==='Fog'){
      for(let j=0;j<9;j++){c.globalAlpha=.11-j*.007;
        for(let x=0;x<W;x+=8){let y=89+j*14+Math.sin(x*.016+t*.39+j)*9+Math.cos(x*.031-t*.28)*6;R(c,L[3],x,y,9,15+j%3*5)}}
    }else if(w==='Aurora')ribbon(c,L,t,.78);
    c.globalAlpha=1;
  }
  function draw(c, state={}){
    const {weather='Clear',mode='Home',reduced=false,eventIndex=0,eventActive=false,weatherFx=true}=state;
    const i=Math.max(0,Math.min(p.length-1,Math.trunc(Number(state.region)||0))),L=p[i],t=reduced?2.36:Math.max(0,Number(state.t)||0)*.001, tm=t%(TAU*256);
    c.save();c.imageSmoothingEnabled=false;c.globalAlpha=1;c.globalCompositeOperation='source-over';
    const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,L[0]);sky.addColorStop(.68,L[1]);sky.addColorStop(1,L[2]);c.fillStyle=sky;c.fillRect(0,0,W,H);
    for(let j=0;j<40;j++){const x=rand(j+123+i*9)*W,y=15+rand(j+734)*115;const dim=.22+.18*Math.sin(tm*.81+j);c.globalAlpha=dim;R(c,j%5?L[3]:L[5],x,y,j%7===0?3:1,j%7===0?2:1)}
    c.globalAlpha=1;
    if(i===11&&weather!=='Aurora')ribbon(c,L,tm,.69);
    c.globalAlpha=.53;disc(c,L[3],384-i%4*19,60+i%3*7,18+i%4*4);c.globalAlpha=.43;disc(c,L[5],381-i%4*19,57+i%3*7,13+i%4*4);c.globalAlpha=1;
    c.globalAlpha=.37;yscape(c,L[0],128+i%3*3,19+i%5*3,i+1,7);c.globalAlpha=.67;yscape(c,L[2],156+i%3*4,13+i%4*3,i+35,6);c.globalAlpha=1;
    yscape(c,L[2],182+i%3,5,i+48,4);
    c.globalAlpha=.48;yscape(c,L[0],218,7,i+73,5);c.globalAlpha=1;
    for(let j=0;j<89;j++){const x=rand(j+161+i*28)*W,y=178+rand(j+184)*H*.26;c.globalAlpha=j%7===0?.51:.25;R(c,j%9===0?L[4]:L[3],x,y,2+rand(j+441)*6,1+(j%9===0?1:0));}
    c.globalAlpha=1;world(c,i,tm,L);
    c.globalAlpha=.50;for(let j=0;j<30;j++){let a=rand(i*20+j+913),x=j<15?a*114:W-a*114,y=227+rand(j+733)*17;stone(c,L[0],L[2],x,y,3+j%4*2,2+j%4*2)}c.globalAlpha=1;
    if(weatherFx!==false)atmos(c,L,tm,weather,reduced,weatherFx);
    if(eventActive){c.globalAlpha=.07+.024*Math.sin(tm*1.3+eventIndex);R(c,L[(Math.abs(Number(eventIndex)||0)%2)+4],0,0,W,H);c.globalAlpha=1}
    if(mode==='Map'||mode==='Lab'||mode==='Board'||mode==='Cup'||mode==='Journal'){
      const a=mode==='Map'?.14:mode==='Lab'?.23:mode==='Board'?.22:mode==='Cup'?.10:.19;
      c.globalAlpha=a;R(c,L[0],0,0,W,H);c.globalAlpha=1;
      if(mode==='Lab'){for(let y=8;y<H;y+=12){c.globalAlpha=.12;R(c,L[4],5,y,12,1);R(c,L[4],463,y,12,1)}}
      else if(mode==='Board'){for(let x=0;x<W;x+=25){c.globalAlpha=.18;R(c,L[3],x,222,11,2)}}
      else if(mode==='Cup'){c.globalAlpha=.27;for(let x=9;x<W;x+=12)diamond(c,x%3?L[5]:L[4],x,14+(x%17),2,3)}
      else if(mode==='Journal'){c.globalAlpha=.15;for(let y=20;y<224;y+=15){R(c,L[5],18,y,10,1);R(c,L[5],452,y,10,1)}}
    }
    c.restore();
  }
  window.FieldWorld={draw};
})();
