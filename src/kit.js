// Ink-puppet drawing kit: every outline is a variable-width, boiling pen line.
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const F=__dirname+'/../node_modules/@fontsource/';
GlobalFonts.registerFromPath(F+'eb-garamond/files/eb-garamond-latin-700-normal.woff2','Cap');
GlobalFonts.registerFromPath(F+'patrick-hand/files/patrick-hand-latin-400-normal.woff2','Hand');
const W=1080,H=1920,INK='#0c0d0b',TAU=Math.PI*2;
let g=null,B=0,seed=0,S=1;
const K={W,H,INK,TAU,get g(){return g},get B(){return B},get S(){return S}};
K.begin=(ctx,boil,sd=0)=>{g=ctx;B=boil;seed=sd*1000;S=1};
const hash=n=>{let x=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);x^=x>>>16;return (x>>>0)/4294967296};
const noise=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return (hash(i+s*7919)*(1-u)+hash(i+1+s*7919)*u)*2-1};
const rnd=(i,s=0)=>hash(i*131+s*977+5);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=cl(t);return t*t*(3-2*t)},out=t=>1-Math.pow(1-cl(t),3);
const hex=c=>{c=c.replace('#','');if(c.length===3)c=[...c].map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16))};
const mc=(a,b,t)=>{const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(mix(v,y[i],t)).toString(16).padStart(2,'0')).join('')};
const dk=(c,t)=>mc(c,'#0a0b09',t),lt=(c,t)=>mc(c,'#f1efdc',t);
Object.assign(K,{hash,noise,rnd,cl,mix,ease,out,mc,dk,lt});
// --- geometry
function at(x,y,s,rot,fn,flip=1){const o=S;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s*flip,s);S*=s;fn();S=o;g.restore()}
function sample(p,closed){const n=p.length,o=[],st=11/S,m=closed?n:n-1;
  for(let i=0;i<m;i++){const b=p[i],c=p[(i+1)%n];let a=closed?p[(i-1+n)%n]:p[Math.max(0,i-1)],d=closed?p[(i+2)%n]:p[Math.min(n-1,i+2)];
    if(b[2])a=b;if(c[2])d=c;const L=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.max(1,Math.min(60,Math.round(L/st))),line=b[2]&&c[2];
    for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;
      if(line)o.push([mix(b[0],c[0],t),mix(b[1],c[1],t)]);
      else o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}
  if(!closed)o.push(p[n-1].slice(0,2));return o}
function jit(P,amp,sd,closed){const n=P.length,a=amp/S,b=.55/S;return P.map((q,i)=>{const e=closed?Math.min(i,n-i)/6:1,k=Math.min(1,e+.25);
  return [q[0]+(noise(i/7,sd)*a+noise(i/4,sd+B%4*31+9)*b)*k,q[1]+(noise(i/7,sd+3)*a+noise(i/4,sd+B%4*31+12)*b)*k]})}
function trace(P,closed=true){g.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)g.lineTo(P[i][0],P[i][1]);if(closed)g.closePath()}
function pen(P,lw,closed,col=INK,sd=0){const n=P.length;if(n<2)return;const w=lw/Math.pow(S,.72)/2,A=[],Z=[];const Q=closed?[...P,P[0],P[1%n]]:P,m=Q.length;
  for(let i=0;i<m;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(m-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
    let k=.72+.4*(closed?mix(noise(i/9,sd+77),noise((i-n)/9,sd+77),cl((i-n+14)/14)):noise(i/9,sd+77))+.18*(dy>0?dx+dy:0);if(!closed)k*=Math.min(1,.25+Math.min(i,m-1-i)/3);k=Math.max(.22,k)*w;A.push([Q[i][0]-dy*k,Q[i][1]+dx*k]);Z.push([Q[i][0]+dy*k,Q[i][1]-dx*k])}
  g.fillStyle=col;g.beginPath();trace(A.concat(Z.reverse()));g.fill()}
// shape: fill + cel shadow + clipped interior + ink outline
function shape(p,o={}){const sd=o.sd??++seed,P=jit(sample(p,true),o.j??1.6,sd,true);
  const path=()=>{g.beginPath();trace(P)};
  if(o.f){path();g.fillStyle=o.f;g.fill()}
  if(o.sh||o.in||o.li){g.save();path();g.clip();
    if(o.li){g.fillStyle=o.lc||'rgba(240,238,215,.16)';g.beginPath();g.rect(-9999,-9999,19998,19998);trace(P.map(q=>[q[0]+o.li,q[1]+(o.liy??o.li*.5)]));g.fill('evenodd')}
    if(o.sh){g.fillStyle=o.sc||'rgba(8,9,7,.34)';g.beginPath();g.rect(-9999,-9999,19998,19998);trace(P.map(q=>[q[0]-o.sh,q[1]-(o.shy??o.sh*.25)]));g.fill('evenodd')}
    if(o.in)o.in();g.restore()}
  if(o.lw!==0){pen(P,o.lw??7,true,o.lc2||INK,sd);if(o.sk)pen(jit(sample(p,true),3.6,sd+500,true),(o.lw??7)*.35,true,o.lc2||INK,sd+5)}
  return P}
function line(p,lw=4,col=INK,o={}){const sd=o.sd??++seed;const q=p.length===2?[[...p[0],1],[...p[1],1]]:p;pen(jit(sample(q,false),o.j??1.5,sd,false),lw,false,col,sd);
  if(o.sk)pen(jit(sample(q,false),4,sd+500,false),lw*.4,false,col,sd+5)}
function seg(x1,y1,x2,y2,lw=4,col=INK){const L=Math.hypot(x2-x1,y2-y1)||1,e=Math.min(9,L*.05)/S,dx=(x2-x1)/L*e,dy=(y2-y1)/L*e;line([[x1-dx,y1-dy],[x2+dx,y2+dy]],lw,col,{sk:1})}
const R=(x,y,w,h)=>[[x,y,1],[x+w,y,1],[x+w,y+h,1],[x,y+h,1]];
const ell=(x,y,rx,ry=rx,n=10)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*rx,y+Math.sin(i/n*TAU)*ry]);
const pl=(...a)=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1],1]);return o};
const sm=(...a)=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
function box(x,y,w,h,o){return shape(R(x,y,w,h),{lw:5,sk:1,...o})}
function fill(p,c){g.beginPath();trace(sample(p,true));g.fillStyle=c;g.fill()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()}
function grad(c1,c2,x0=0,y0=0,x1=0,y1=H){const a=g.createLinearGradient(x0,y0,x1,y1);a.addColorStop(0,c1);a.addColorStop(1,c2);return a}
function bg(c1,c2){g.fillStyle=grad(c1,c2||c1);g.fillRect(-60,-60,W+120,H+120)}
function glow(x,y,r,c,a=1){const q=g.createRadialGradient(x,y,0,x,y,r);const [R1,G1,B1]=hex(c);q.addColorStop(0,`rgba(${R1},${G1},${B1},${a})`);q.addColorStop(.45,`rgba(${R1},${G1},${B1},${a*.38})`);q.addColorStop(1,`rgba(${R1},${G1},${B1},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
// tube: limbs, fingers, ropes. pts smooth, ws widths
function tubePts(p,ws,cap0=1,cap1=1){const P=sample(p,false),n=P.length,A=[],Z=[];const wid=i=>{const u=i/(n-1)*(ws.length-1),k=Math.min(ws.length-2,Math.floor(u));return mix(ws[k],ws[k+1],u-k)/2};
  const nor=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/L,(b[0]-a[0])/L]};
  const stp=Math.max(1,Math.round(n/9));const id=[];for(let i=0;i<n-1;i+=stp)id.push(i);id.push(n-1);
  for(const i of id){const [x,y]=nor(i),w=wid(i);A.push([P[i][0]+x*w,P[i][1]+y*w]);Z.push([P[i][0]-x*w,P[i][1]-y*w])}
  const o=[...A];if(cap1){const [x,y]=nor(n-1),w=wid(n-1);for(const a of [-.8,0,.8])o.push([P[n-1][0]+(y*Math.cos(a)*cap1-x*Math.sin(a))*w*.95,P[n-1][1]+(-x*Math.cos(a)*cap1-y*Math.sin(a))*w*.95])}else{o[o.length-1][2]=1;Z[Z.length-1][2]=1}
  o.push(...Z.reverse());if(cap0){const [x,y]=nor(0),w=wid(0);for(const a of [-.8,0,.8])o.push([P[0][0]+(-y*Math.cos(a)*cap0+-x*-Math.sin(a)*1)*w*.95,P[0][1]+(x*Math.cos(a)*cap0-y*-Math.sin(a)*-1)*w*.95])}else{o[0][2]=1;o[o.length-1][2]=1}
  return o}
const tube=(p,ws,o={})=>shape(tubePts(p,ws,o.c0??1,o.c1??1),o);
Object.assign(K,{at,sample,jit,trace,pen,shape,line,seg,R,ell,pl,sm,box,fill,dot,grad,bg,glow,tube,hex,nseed:()=>++seed,setSeed:v=>{seed=v}});

// ================= FACE =================
const AGE={
 kid:{hw:100,top:-138,chin:126,jw:74,jy:90,eY:2,eX:46,rx:31,ry:28,nY:44,mY:80,br:-42,ear:26},
 teen:{hw:91,top:-140,chin:138,jw:63,jy:100,eY:0,eX:42,rx:27,ry:22,nY:50,mY:88,br:-40,ear:26},
 adult:{hw:86,top:-142,chin:150,jw:64,jy:108,eY:-4,eX:41,rx:25,ry:18,nY:56,mY:98,br:-40,ear:30},
 old:{hw:84,top:-142,chin:156,jw:46,jy:116,eY:-4,eX:41,rx:24,ry:17,nY:58,mY:102,br:-38,ear:33}};
K.SK={mid:'#82817b',dark:'#64615c',pale:'#98978f'};
function face(o={}){const A=AGE[o.age||'kid'],sk=o.skin||K.SK.mid,L=lt(sk,.32),D=dk(sk,.42),DD=dk(sk,.64),hc=o.hc||'#211e1b',lk=o.look||[0,0];
  const {hw,top,chin,jw,jy,eY,eX,nY,mY,br}=A;const wide=o.wide??.6,op=o.open??1,tx=lk[0]*7; // slight feature parallax
  hairBack(o,A,hc);
  if(!/scarf|hood|wrap/.test(o.hair))for(const s of [-1,1])at(s*(hw+2),eY+18,1,0,()=>{shape(sm(-8,-26,10,-A.ear,20,-6,12,24,-6,32),{f:dk(sk,.12),sh:8,lw:7});line(sm(2,-14,11,-6,5,12),3)},s);
  shape([[0,top],[hw*.7,top*.8],[hw,-40],[hw*.99,20],[hw*.88,64],[jw,jy],[jw*.42,chin-4],[0,chin],[-jw*.42,chin-4],[-jw,jy],[-hw*.88,64],[-hw*.99,20],[-hw,-40],[-hw*.7,top*.8]],{f:sk,lw:9,in:()=>{
    fill(pl(-hw-9,18,-hw*.62,44,-hw*.3,60,-hw*.5,mY+4,-jw*.7,jy+30,-hw-20,jy),L);            // lit cheek
    fill(pl(-hw*.55,top*.72,-hw*.05,top*.8,hw*.12,br-14,-hw*.4,br-16),mc(sk,L,.55));
    fill(pl(hw*1.2,-70,hw*.62,-58,hw*.74,10,hw*.52,58,hw*.66,84,jw*.5,jy+20,jw*.3,chin+8,hw*1.2,chin),D);       // shadow side
    fill(pl(-hw*.2,mY+22,hw*.24,mY+20,hw*.3,mY+30,hw*.1,mY+39,-hw*.16,mY+36),mc(sk,D,.6)); // chin
    // sockets
    for(const s of [-1,1]){fill(s<0?sm(-eX-38,eY-10,-eX-10,eY-40,-eX+30,eY-28,-eX+36,eY+8,-eX+18,eY+36,-eX-18,eY+40,-eX-40,eY+20):pl(eX-36,eY-20,eX-8,eY-42,eX+34,eY-32,eX+44,eY+4,eX+30,eY+36,eX-4,eY+44,eX-30,eY+24),s<0?mc(D,DD,.25):DD)}
    fill(pl(tx-9,-34,tx+16,-30,tx+17,nY-8,tx+30,nY+6,tx+10,nY+10),D);
    if(o.age==='old'||o.lines){line(sm(-hw*.6,top*.55,0,top*.6,hw*.55,top*.54),2.5,DD);line(sm(-hw*.55,top*.45,0,top*.49,hw*.5,top*.44),2.5,DD);}
    if(o.stub){g.fillStyle='rgba(15,15,13,.6)';for(let i=0;i<70;i++){const a=rnd(i,3)*Math.PI,r=.72+.26*rnd(i,4);g.fillRect(Math.cos(a)*jw*1.35*r,mY-24+Math.sin(a)*(chin-mY+18)*r,1.8,3.4)}}
    if(o.dirt){fill(sm(-70,40,-40,34,-30,56,-62,66),'rgba(20,18,15,.3)');fill(sm(30,70,60,60,58,88,36,92),'rgba(20,18,15,.35)')}
  }});
  // nose
  fill(sm(tx-6,-18,tx+4,-22,tx+7,nY-20,tx+4,nY-9,tx-6,nY-10),lt(sk,.6));
  line(sm(tx-16,nY-12,tx-27,nY+1,tx-19,nY+11,tx-9,nY+8),4.5);line(sm(tx+15,nY-12,tx+25,nY+1,tx+18,nY+11,tx+8,nY+8),4.5);
  fill(ell(tx-10,nY+5,6.5,4.2,6),INK);fill(ell(tx+10,nY+5,6.5,4.2,6),INK);line(sm(tx-5,nY+11,tx,nY+13,tx+5,nY+11),2.5);
  if(o.age==='old'||o.lines){line(sm(-30,nY+4,-42,nY+24,-38,mY+6),3);line(sm(30,nY+4,42,nY+24,38,mY+6),3)}
  // eyes
  const rx=A.rx*(1+.08*wide),ry=A.ry*(.62+.55*wide);
  for(const s of [-1,1]){const x=s*eX,y=eY;
    if(op<.12){line(sm(x-rx,y+3,x-rx*.4,y+9,x+rx*.4,y+9,x+rx,y+3),6);line(sm(x-rx*.8,y+13,x,y+18,x+rx*.8,y+12),2.5);line(sm(x-rx*.9,y-9,x,y-14,x+rx*.9,y-9),2.5);
      fill(sm(x-rx*.6,y+11,x,y+14,x+rx*.6,y+11,x,y+12.5),lt(sk,.5));continue}
    const up=ry*op,dn=ry*(.75+.25*wide)*Math.min(1,op+.25);
    shape([[x-rx,y+2],[x-rx*.62,y-up*.78],[x,y-up],[x+rx*.62,y-up*.78],[x+rx,y+2],[x+rx*.6,y+dn*.8],[x,y+dn],[x-rx*.6,y+dn*.8]],{f:o.eyeC||'#f4f3e8',lw:5.5,j:.8,in:()=>{
      const ix=x+lk[0]*rx*.5,iy=y+lk[1]*ry*.5+1,ir=o.pin?9:12.5-wide*2;
      if(o.veins)for(let i=0;i<9;i++){const a=i/9*TAU+.3*s,r0=1.05,c=Math.cos(a),q=Math.sin(a);line([[x+c*rx*r0,y+q*ry*r0],[x+c*rx*.8+rnd(i,s+5)*8-4,y+q*ry*.8],[x+c*rx*.62,y+q*ry*.62+rnd(i,s+8)*8-4]],1.9,o.veinC||'#2a2826');if(i%2)line([[x+c*rx*.82,y+q*ry*.82],[x+c*rx*.72+q*8,y+q*ry*.7-c*7]],1.4,'#2a2826')}
      g.fillStyle='rgba(10,10,10,.2)';g.fillRect(x-rx,y-up-3,rx*2,up*.45);
      dot(ix,iy,ir,INK);dot(ix,iy,ir*.82,o.iris||'#5b5a56');for(let i=0;i<8;i++){const a=i/8*TAU;line([[ix+Math.cos(a)*ir*.45,iy+Math.sin(a)*ir*.45],[ix+Math.cos(a)*ir*.8,iy+Math.sin(a)*ir*.8]],1.2,'#2c2b29')}
      dot(ix,iy,ir*(o.pin?.36:.52),'#060606');dot(ix-ir*.28,iy-ir*.36,ir*.2,'#fff');
      if(o.eyeGlow){g.fillStyle=o.eyeGlow;g.globalAlpha=.55;g.fillRect(x-rx,y-ry-9,rx*2,ry*2+20);g.globalAlpha=1}
    }});
    line(sm(x-rx*1.03,y-1,x-rx*.6,y-up*.86,x,y-up*1.06,x+rx*.6,y-up*.86,x+rx*1.03,y-1),7);
    line(sm(x-rx*.9,y-up-5,x,y-up-10,x+rx*.95,y-up-3),2.6);
    line(sm(x-rx*.75,y+dn+6,x,y+dn+11,x+rx*.8,y+dn+4),3);line(sm(x-rx*.5,y+dn+14,x+2,y+dn+17,x+rx*.55,y+dn+11),2.2);
    if(o.lash)for(const k of [.5,.78,1])line([[x+s*rx*k,y-up*(1.15-k*.9)],[x+s*(rx*k+9),y-up*(1.15-k*.9)-8]],3);
    if(o.tear){fill(sm(x-5,y+dn+4,x+5,y+dn+4,x+6,y+dn+34,x,y+dn+42,x-6,y+dn+34),'rgba(225,232,226,.75)')}
  }
  // brows: brow>0 worried, <0 angry
  const bw=o.brow??.3;for(const s of [-1,1]){const x0=s*(eX-27)+tx*.4,x1=s*(eX+30),yi=br-bw*11-wide*6,yo=br+bw*9-wide*4;
    shape([[x0,yi+5],[mix(x0,x1,.45),mix(yi,yo,.35)-9],[x1,yo+3,1],[mix(x0,x1,.45),mix(yi,yo,.35)+1],[x0,yi+13]],{f:o.browC||mc(hc,INK,.3),lw:2,j:1})}
  mouth(o,A,sk,D,DD,tx*.5);
  if(o.must)shape(sm(-34+tx*.5,mY-6,-14,mY-21,tx*.5,mY-17,14,mY-21,34+tx*.5,mY-6,20,mY-9,0,mY-11,-20,mY-9),{f:hc,lw:4});
  if(o.beard)shape([[-hw*.96,16,1],[-hw*.8,58],[-30,mY-12],[0,mY-18],[30,mY-12],[hw*.8,58],[hw*.96,16,1],[hw*.86,86],[jw*.8,chin+4],[18,chin+34],[0,chin+42],[-18,chin+34],[-jw*.8,chin+4],[-hw*.86,86]],{f:o.beard,sh:18,lw:6,in:()=>{for(let i=-5;i<6;i++)line([[i*12,mY+22],[i*10,chin+34]],2,'rgba(12,12,10,.7)');}}),mouth(o,A,sk,D,DD,tx*.5);
  hairFront(o,A,hc,sk);
}
function mouth(o,A,sk,D,DD,x){let m=o.mouth||'flat';const y=A.mY,lip=o.lip||mc(dk(sk,.38),'#4a302b',.25);if(m==='talk')m=['flat','o','ah','o'][(B>>1)%4];
  if(m==='flat'||m==='sad'||m==='grim'){const d=m==='sad'?8:m==='grim'?4:0;
    shape([[x-29,y+d,1],[x-12,y-8],[x,y-5],[x+12,y-8],[x+29,y+d,1],[x+14,y+11],[x,y+13],[x-14,y+11]],{f:lip,lw:3.6,j:.8});line([[x-31,y+d+1],[x-12,y+1],[x,y+3],[x+12,y+1],[x+31,y+d+1]],4.6);
  }else if(m==='smile'){shape([[x-38,y-10,1],[x-18,y+1],[x,y+3],[x+18,y+1],[x+38,y-10,1],[x+20,y+15],[x,y+20],[x-20,y+15]],{f:'#e9e7da',lw:5,j:.8,in:()=>{for(let i=-3;i<4;i++)line([[x+i*10,y-6],[x+i*9,y+20]],2.4)}});line(sm(x-46,y-17,x-40,y-9,x-37,y-4),4);line(sm(x+46,y-17,x+40,y-9,x+37,y-4),4);
    if(o.gap)fill(R(x+2,y+3,9,14),INK)
  }else if(m==='teeth'){shape([[x-32,y-6],[x,y-10],[x+32,y-6],[x+34,y+6],[x,y+14],[x-34,y+6]],{f:'#e4e2d3',lw:5.5,j:.8,in:()=>{for(let i=-3;i<4;i++)line([[x+i*10,y-14],[x+i*10,y+18]],2.4);line([[x-34,y+1],[x+34,y+1]],3)}})
  }else{const w=m==='o'?17:m==='scream'?27:23,h=m==='o'?13:m==='scream'?34:20,yy=y+(m==='scream'?8:2);
    shape(ell(x,yy,w+6,h+6,8),{f:lip,lw:4,j:.8});shape(ell(x,yy,w,h,8),{f:'#120d0c',lw:3,j:.8,in:()=>{fill(R(x-w*.7,yy-h-2,w*1.4,h*.55),'#e4e2d3');for(let i=-1;i<2;i++)line([[x+i*w*.4,yy-h],[x+i*w*.4,yy-h*.45]],1.8);fill(ell(x,yy+h*.8,w*.7,h*.4,8),'#4d2b28')}})}}
const arc=(cx,cy,rx,ry,a0,a1,n,f)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n),k=f?f(i):0;return [cx+Math.cos(a)*(rx+k),cy+Math.sin(a)*(ry+k),1]});
function strands(n,x0,x1,y0,y1,c,b=0){for(let i=0;i<n;i++){const u=(i+.5)/n,x=mix(x0,x1,u);line([[x*.45,y0],[x*.85,mix(y0,y1,.45)],[x+b,y1]],1.8,c)}}
function hairBack(o,A,hc){const h=o.hair,{hw,top,chin}=A;
  if(h==='bob')shape([[0,top-26],[hw+18,top*.6],[hw+34,-10],[hw+30,70],[hw+4,104,1],[hw-10,60],[-hw+10,60],[-hw-4,104,1],[-hw-30,70],[-hw-34,-10],[-hw-18,top*.6]],{f:hc,sh:20});
  if(h==='long')shape([[0,top-24],[hw+20,top*.55],[hw+34,20],[hw+40,150],[hw+26,230,1],[-hw-26,230,1],[-hw-40,150],[-hw-34,20],[-hw-20,top*.55]],{f:hc,sh:24});
  if(h==='bun'){shape(ell(0,top-34,48,42),{f:hc,sh:16,in:()=>{line(sm(-30,top-50,0,top-30,28,top-48),2,lt(hc,.25))}})}
  if(h==='braids')for(const s of [-1,1])at(s*(hw+16),50,1,0,()=>{for(let i=0;i<5;i++)shape(ell(6+i*2,i*36,24-i*2,24,8),{f:hc,sh:10,lw:5,in:()=>line(sm(-14,i*36-10,8,i*36+6,30,i*36-10),2,lt(hc,.25))});shape(sm(2,176,28,176,32,220,12,206,-4,220),{f:hc,lw:5});box(-4,166,36,14,{f:'#6b2a24',lw:4,sk:0})},s);
  if(h==='scarf')shape([[0,top-34],[hw+24,top*.62],[hw+36,0],[hw+26,90],[hw*.7,chin+30],[0,chin+48],[-hw*.7,chin+30],[-hw-26,90],[-hw-36,0],[-hw-24,top*.62]],{f:o.sc||'#23443d',sh:26});
}
function hairFront(o,A,hc,sk){const h=o.hair,{hw,top,chin}=A,hl=lt(hc,.2);
  const fringe=(y0,n,amp,x0=hw,x1=-hw)=>{const p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([mix(x0,x1,u),y0+Math.pow(Math.abs(u-.5)*2,2)*24+(i%2?amp:0)+rnd(i,2)*8,1])}return p};
  if(h==='spiky'||h==='mess')shape([...arc(0,-34,hw+11,-top-8,Math.PI*1.03,TAU-.03*Math.PI,h==='mess'?22:15,i=>(i%2?(h==='mess'?20:15):-3)+rnd(i,6)*7),[hw+3,-6,1],...fringe(-80,12,30,hw-4,-hw+4),[-hw-3,-6,1]],{f:hc,lw:8,in:()=>{shape(sm(-60,-128,0,-146,60,-126,40,-112,0,-120,-46,-110),{f:hl,lw:0});strands(9,-hw,hw,top-14,-62,'rgba(200,195,180,.28)')}});
  if(h==='short'||h==='crop')shape([...arc(0,-36,hw+5,-top-20+(h==='crop'?-8:0),Math.PI*1.02,TAU-.02*Math.PI,20,i=>(i%2?4:0)+rnd(i,6)*3),[hw+1,-8,1],[hw-10,-44,1],[hw-20,-76],[hw*.4,-90],[0,-86],[-hw*.4,-90],[-hw+20,-76],[-hw+10,-44,1],[-hw-1,-8,1]],{f:hc,lw:7.5,in:()=>{fill(sm(-56,-120,-8,-136,38,-126,10,-112,-34,-106),hl);g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<90;i++)g.fillRect((rnd(i,1)*2-1)*hw,top+rnd(i,2)*60,2.4,4)}});
  if(h==='bob'||h==='long')shape([[0,top-28],[hw*.8,top*.86],[hw+20,-50],[hw+18,20],[hw+2,60,1],[hw-8,0],[hw-22,-48],[20,-84],[-14,-100,1],[-34,-74],[-hw+18,-44],[-hw+6,0],[-hw-2,60,1],[-hw-18,20],[-hw-20,-50],[-hw*.8,top*.86]],{f:hc,lw:8,in:()=>{for(let k=0;k<4;k++)line(sm(-hw-10,-90+k*30,-60,-120+k*18,-10,-104+k*4),2.2,hl);for(let k=0;k<5;k++)line(sm(0,-128+k*4,54,-116+k*16,hw+12,-80+k*32),2.2,hl)}});
  if(h==='wave')shape([[0,top-26],[hw*.8,top*.86],[hw+22,-56],[hw+12,-24],[hw+24,8],[hw+12,34],[hw+20,58],[hw-4,74,1],[hw-10,20],[hw-4,-14],[hw-24,-44],[hw*.5,-62],[24,-82],[-20,-104,1],[-50,-76],[-hw+20,-52],[-hw+4,-18],[-hw+10,20],[-hw+4,74,1],[-hw-20,58],[-hw-12,34],[-hw-24,8],[-hw-12,-24],[-hw-22,-56],[-hw*.8,top*.86]],{f:hc,sh:14,lw:8,in:()=>{for(let k=0;k<5;k++){line(sm(-hw-16,-70+k*28,-60,-104+k*20,-22,-112+k*3),2.6,hl);line(sm(-14,-118+k*3,30,-94+k*8,60,-104+k*18,hw+16,-64+k*26),2.6,hl)}}});
  if(h==='bun'||h==='braids')shape([[0,top-14],[hw*.8,top*.84],[hw+10,-40],[hw+4,10,1],[hw-14,-40],[hw*.4,-90],[0,-106,1],[-hw*.4,-90],[-hw+14,-40],[-hw-4,10,1],[-hw-10,-40],[-hw*.8,top*.84]],{f:hc,lw:8,in:()=>{line([[0,top-14],[0,-104]],3,hl);for(let k=1;k<5;k++){line(sm(2,-120+k*2,40,-120+k*10,hw+6,-70+k*18),2,hl);line(sm(-2,-120+k*2,-40,-120+k*10,-hw-6,-70+k*18),2,hl)}}});
  if(h==='scarf'){const c=o.sc||'#23443d';g.save();g.beginPath();g.rect(-400,-400,800,1000);trace(sample([[0,-104],[hw*.62,-84],[hw*.93,-20],[hw*.86,60],[jw2(A),A.jy+6],[0,chin+6],[-jw2(A),A.jy+6],[-hw*.86,60],[-hw*.93,-20],[-hw*.62,-84]],true));g.clip('evenodd');
    shape([[0,top-34],[hw+24,top*.62],[hw+36,0],[hw+26,90],[hw*.7,chin+30],[0,chin+48],[-hw*.7,chin+30],[-hw-26,90],[-hw-36,0],[-hw-24,top*.62]],{f:c,sh:24,lw:8,in:()=>{for(let k=0;k<4;k++){line(sm(-hw-20,60-k*46,-hw*.6,-100-k*10,0,-122-k*10,hw*.6,-100-k*10,hw+20,60-k*46),2.4,'rgba(8,10,8,.75)')}if(o.pat){for(let i=0;i<60;i++){const a=rnd(i,1)*TAU,r=100+rnd(i,2)*70;dot(Math.cos(a)*r,Math.sin(a)*r,4.5,o.pat)}}}});g.restore();
    line([[0,-104],[hw*.62,-84],[hw*.93,-20],[hw*.86,60],[jw2(A),A.jy+6],[0,chin+6],[-jw2(A),A.jy+6],[-hw*.86,60],[-hw*.93,-20],[-hw*.62,-84],[0,-104]],7)}
  if(h==='wrap'){const c=o.sc||'#6b3a22';shape([[-hw-4,-54,1],[-hw*.4,-88],[hw*.4,-86],[hw+4,-54,1],[hw+26,-110],[hw*.72,top-42],[6,top-62],[-hw*.7,top-36],[-hw-24,-108]],{f:c,sh:22,lw:8.5,in:()=>{for(let k=0;k<5;k++)line(sm(-hw-20,-64-k*20,-20,-100-k*20,hw+20,-74-k*24),2.6,'rgba(8,8,6,.7)');for(let i=0;i<26;i++)shape(ell((rnd(i,1)*2-1)*hw*1.15,-80-rnd(i,2)*120,8,6,6),{f:o.pat||'#a08a4c',lw:0})}});
    shape(sm(hw*.3,top-40,hw*.75,top-84,hw*1.08,top-56,hw*.86,top-14,hw*.5,top-14),{f:c,sh:12,lw:7,in:()=>line(sm(hw*.4,top-34,hw*.7,top-52,hw,top-50),2.4)})}
  if(h==='cap'){const c=o.sc||'#33404a';shape([...arc(0,-34,hw+5,60,Math.PI*1.02,TAU*.995,6),[hw-8,-64,1],[-hw+8,-64,1]],{f:hc,lw:6});
    shape([[-hw-10,-74,1],[-hw-26,-128],[-hw*.5,top-34],[hw*.4,top-38],[hw+26,-130],[hw+10,-74,1],[0,-92]],{f:c,sh:26,lw:8.5});shape([[-hw-6,-76],[0,-96],[hw+6,-76],[hw*.8,-52],[0,-66],[-hw*.8,-52]],{f:dk(c,.45),lw:7})}
  if(h==='skull'){const c=o.sc||'#23302b';shape([...arc(0,-34,hw+4,70,Math.PI*1.01,TAU*.997,14,i=>i%2?4:0),[hw-10,-68,1],[0,-80,1],[-hw+10,-68,1]],{f:hc,lw:6});
    shape([[-hw*.96,-84,1],[-hw*.86,-136],[-hw*.4,top-26],[hw*.4,top-26],[hw*.86,-136],[hw*.96,-84,1],[0,-104]],{f:c,sh:22,lw:8,in:()=>{for(let i=-3;i<4;i++){const x=i*30,y=-112+Math.abs(i)*3;line(sm(x-10,y+8,x,y-12,x+10,y+8,x,y+2,x-10,y+8),3.4,'#c9c6b2')}line(sm(-hw,-90,0,-100,hw,-90),3,'#c9c6b2')}})}
  if(h==='bald')strands(0,0,0,0,0,hc);
}
const jw2=A=>A.jw*1.05;
// back of head
K.backHead=(o={})=>{const A=AGE[o.age||'kid'],hw=A.hw,hc=o.hc||'#211e1b',sk=o.skin||K.SK.mid;
  for(const s of [-1,1])at(s*(hw+2),20,1,0,()=>shape(sm(-8,-26,10,-A.ear,20,-6,12,24,-6,32),{f:dk(sk,.25),lw:7}),s);
  shape(sm(-46,60,46,60,50,150,-50,150),{f:dk(sk,.2),sh:26,lw:7});
  if(o.hair==='scarf'){shape([[0,A.top-30],[hw+22,A.top*.6],[hw+34,10],[hw+20,110],[60,170,1],[-60,170,1],[-hw-20,110],[-hw-34,10],[-hw-22,A.top*.6]],{f:o.sc||'#23443d',sh:36,lw:9,in:()=>{for(let k=0;k<5;k++)line(sm(-hw-20,-60+k*40,0,-30+k*40,hw+20,-60+k*40),2.4)}});return}
  const j=o.hair==='mess'||o.hair==='spiky';
  shape([...arc(0,-20,hw+8,-A.top+2,Math.PI*.9,TAU+.1*Math.PI,j?22:18,i=>i%2?(j?18:4):0),[hw-14,86,1],[hw-34,100,1],[24,92,1],[0,106,1],[-24,92,1],[-hw+34,100,1],[-hw+14,86,1]],{f:o.hair==='bob'?hc:hc,sh:30,lw:9,in:()=>{fill(sm(-60,-120,0,-140,40,-120,0,-104,-40,-96),lt(hc,.2));strands(11,-hw,hw,A.top,90,'rgba(200,195,180,.25)')}});
  if(o.hair==='cap')shape([[-hw-12,-30],[-hw-14,-100],[-hw*.4,A.top-34],[hw*.4,A.top-34],[hw+14,-100],[hw+12,-30],[0,-12]],{f:o.sc||'#33404a',sh:30,lw:9});
  if(o.hair==='skull')shape([[-hw*.98,-52,1],[-hw*.86,-130],[-hw*.3,A.top-26],[hw*.3,A.top-26],[hw*.86,-130],[hw*.98,-52,1],[0,-40]],{f:o.sc||'#23302b',sh:26,lw:8.5});
};
// profile head facing right (use flip in at())
K.sideHead=(o={})=>{const A=AGE[o.age||'kid'],hc=o.hc||'#211e1b',sk=o.skin||K.SK.mid,D=dk(sk,.45),e=A.ry/28;
  const c=A.chin,n=A.nY;
  shape([[-20,-140],[50,-122],[84,-72],[86,-30],[82,-8],[104,n-6],[100,n+6],[86,n+12],[90,A.mY-6],[84,A.mY+2],[88,A.mY+12],[76,A.mY+26],[72,c-6],[40,c+4],[-6,c-20],[-60,70],[-96,10],[-90,-80]],{f:sk,lw:9,in:()=>{fill(pl(-120,-160,-40,-60,-30,60,20,c-30,30,c+20,-120,c+20),D);fill(sm(22,-34,70,-38,84,0,70,36,34,34,16,4),dk(sk,.55))}});
  const op=o.open??1;if(op>.1){shape(sm(38,2,54,-26*e*op,76,-20*e*op,84,2,72,22*e*op,52,22*e*op),{f:'#f4f3e8',lw:5,in:()=>{dot(70+(o.look?.[0]||0)*6,(o.look?.[1]||0)*8,10,INK);dot(70+(o.look?.[0]||0)*6,(o.look?.[1]||0)*8,8,'#5b5a56');dot(71+(o.look?.[0]||0)*6,(o.look?.[1]||0)*8,5,'#060606')}})}else line(sm(38,4,58,14,82,4),6);
  line(sm(34,-44,60,-56,84,-46),8);fill(ell(88,n+3,5,3,6),INK);line([[62,A.mY+2],[86,A.mY+3]],5);
  if(o.mouth==='o'||o.mouth==='scream')shape(sm(64,A.mY-6,86,A.mY-10,88,A.mY+16,70,A.mY+14),{f:'#120d0c',lw:4});
  shape(sm(-34,-14,-14,-28,-2,-8,-10,20,-26,28),{f:dk(sk,.15),lw:6});
  if(o.hair==='scarf'){shape([[30,-150,1],[72,-104,1],[30,-60],[14,20],[28,c-4],[44,c+22],[-20,c+50],[-100,90],[-128,0],[-112,-100],[-40,-168]],{f:o.sc||'#23443d',sh:-20,lw:9,in:()=>{for(let k=0;k<4;k++)line(sm(40-k*30,-150,-10-k*24,-40,0-k*26,c+20),2.4)}})}
  else if(o.hair==='bob'||o.hair==='wave'||o.hair==='long')shape([[86,-84,1],[70,-140],[0,-172],[-90,-140],[-124,-40],[-116,60],[-60,96,1],[-30,40],[-6,-10],[30,-60],[60,-70]],{f:hc,sh:-20,lw:8.5,in:()=>{for(let k=0;k<5;k++)line(sm(70-k*14,-140+k*6,-40-k*8,-90+k*14,-90,60-k*10),2.2,lt(hc,.2))}});
  else {const j=o.hair==='short'||o.hair==='crop'?4:16;shape([[88,-66,1],[74,-88,1],[92,-104,1],...arc(-12,-46,96,108,TAU-.7,Math.PI*.86,16,i=>i%2?j:0),[-70,56,1],[-48,30,1],[-40,-30,1],[-10,-44,1],[4,-76,1],[30,-66,1],[44,-92,1],[62,-72,1]],{f:hc,lw:8.5,in:()=>strands(8,-90,60,-150,20,'rgba(200,195,180,.25)')});
    if(o.hair==='cap'||o.hair==='skull')shape([[86,-84],[70,-150],[0,-182],[-84,-150],[-112,-70],[-20,-80]],{f:o.sc||'#33404a',sh:-16,lw:8.5});if(o.hair==='cap')shape([[60,-92],[132,-80],[128,-68],[60,-72]],{f:dk(o.sc||'#33404a',.4),lw:7})}
};
Object.assign(K,{face,AGE,arc,strands});
// ================= CLOTH / BUST =================
K.cloth=(c,x0,y0,x1,y1)=>{ // draws pattern in current clip
  if(c.k==='stripe')for(let y=y0+20,i=0;y<y1;y+=(c.st||46),i++)shape([[x0,y+((i*7)%5)],[(x0+x1)/2,y+9],[x1,y+((i*5)%7)],[x1,y+(c.st||46)*.48],[(x0+x1)/2,y+(c.st||46)*.48+9],[x0,y+(c.st||46)*.48]],{f:c.c2,lw:0});
  if(c.k==='wax')for(let i=0,y=y0;y<y1;y+=58,i++)for(let x=x0+(i%2)*32;x<x1;x+=64){shape(ell(x,y,17,17,8),{f:c.c2,lw:2.5});shape(ell(x,y,7,7,6),{f:c.c3||c.f,lw:0});line([[x+24,y-6],[x+40,y+8]],3,c.c2)}
  if(c.k==='ikat')for(let y=y0,i=0;y<y1;y+=90,i++)for(let x=x0+(i%2)*34;x<x1;x+=68)shape([[x,y-40,1],[x+20,y,1],[x,y+40,1],[x-20,y,1]],{f:i%2?c.c2:(c.c3||c.c2),lw:2});
  if(c.k==='floral')for(let i=0;i<Math.round((x1-x0)*(y1-y0)/3800);i++){const x=mix(x0,x1,rnd(i,3)),y=mix(y0,y1,rnd(i,4));for(let k=0;k<4;k++)dot(x+Math.cos(k*1.57)*6,y+Math.sin(k*1.57)*6,4.6,c.c2);dot(x,y,3.4,c.c3||c.f)}
};
K.bust=(o={})=>{const kid=o.age==='kid'||!o.age,sw=o.sw||(kid?112:o.age==='teen'?130:158),nw=o.nw||(kid?30:o.age==='teen'?34:44),A=AGE[o.age||'kid'],c=o.c||{f:'#5c5a50'},sk=o.skin||K.SK.mid,y=A.chin+(kid?34:30),b=o.h||760;
  shape([[-nw,A.jy-10,1],[nw,A.jy-10,1],[nw+4,y],[nw+26,y+36,1],[-nw-26,y+36,1],[-nw-4,y]],{f:dk(sk,.3),lw:8,in:()=>{fill(pl(-nw-30,A.chin+14,0,A.chin+34,nw,A.chin+18,nw+30,y+60,-nw-30,y+60),sk);fill(pl(6,A.chin,nw+40,A.chin,nw+40,y+60,20,y+60),dk(sk,.5))}});
  if(c.v)shape([[-nw-30,y+20,1],[nw+30,y+20,1],[0,y+120,1]],{f:sk,lw:5,in:()=>{fill(pl(0,y,90,y,40,y+140),dk(sk,.4));line(sm(-16,y+30,-6,y+54,-12,y+84),3)}});
  const neck=c.v?[[-nw-22,y+6,1],[0,y+112,1],[nw+22,y+6,1]]:[[-nw-14,y+8,1],[0,y+34],[nw+14,y+8,1]];
  shape([...neck,[sw*.7,y+30],[sw,y+80],[sw*1.13,y+220],[sw*1.2,b,1],[-sw*1.2,b,1],[-sw*1.13,y+220],[-sw,y+80],[-sw*.7,y+30]],{f:c.f,lw:9.5,sh:sw*.45,shy:0,in:()=>{K.cloth(c,-sw*1.3,y,sw*1.3,b);
    line(sm(-sw*.72,y+120,-sw*.78,y+240,-sw*.74,y+390),5);line(sm(sw*.72,y+120,sw*.78,y+240,sw*.74,y+390),5);line(sm(-30,y+200,-22,y+290,-34,y+360),2.6,'rgba(8,8,6,.6)');line(sm(40,y+240,34,y+330,44,y+420),2.6,'rgba(8,8,6,.6)');
    if(c.btn){line([[0,y+(c.v?112:34)],[0,b]],4);for(let k=0;k<6;k++)shape(ell(10,y+(c.v?140:70)+k*72,6,6,6),{f:lt(c.f,.4),lw:2.5})}
    if(c.apron){shape([[-sw*.5,y+110,1],[sw*.5,y+110,1],[sw*.66,b,1],[-sw*.66,b,1]],{f:c.apron,lw:6,sh:30,shy:0});line([[-sw*.5,y+110],[-nw-18,y+14]],9,dk(c.apron,.2));line([[sw*.5,y+110],[nw+18,y+14]],9,dk(c.apron,.2))}
  }});
  if(c.col)for(const s of [-1,1])shape([[s*(nw-2),y-14,1],[s*(nw+40),y+22,1],[s*(nw+26),y+72,1],[s*2,y+(c.v?104:44),1]],{f:c.col===1?lt(c.f,.12):c.col,lw:7});
  else if(!c.v)line(sm(-nw-20,y+16,0,y+48,nw+20,y+16),4.5);
  if(c.turt)shape([[-nw-10,A.chin+6],[0,A.chin+16],[nw+10,A.chin+6],[nw+18,y+26],[0,y+44],[-nw-18,y+26]],{f:lt(c.f,.2),lw:7,in:()=>{for(let i=-5;i<6;i++)line([[i*8,A.chin],[i*9,y+50]],2)}});
};
// close-up: face+bust. x,y = face centre
K.close=(x,y,s,o)=>at(x,y,s,o.rot||0,()=>{K.bust(o);at(0,0,1,o.tilt||0,()=>face(o))},o.flip||1);
// ================= FULL FIGURE ================= feet at (x,y), total height h
K.person=(x,y,h,o)=>{const kid=(o.age||'kid')==='kid',teen=o.age==='teen',U=kid?800:teen?980:1080,hs=o.hs||(kid?1:teen?.92:.88),s=h/U,p=o.pose||{},c=o.c||{f:'#5c5a50'},sk=o.skin||K.SK.mid,sw=kid?74:teen?82:104,hipY=kid?-250:teen?-370:-430,shY=kid?-500:teen?-690:-770,ll=-hipY,ul=ll/2,al=kid?112:teen?150:175,lw=kid?46:52,aw=kid?44:50;
  const L=(px,py,a1,a2,l)=>{const k=[px+Math.sin(a1)*l,py+Math.cos(a1)*l];return [[px,py],k,[k[0]+Math.sin(a2)*l,k[1]+Math.cos(a2)*l]]};
  at(x,y,s,o.rot||0,()=>{const pc=o.pants||'#3d3a33',bob=p.bob||0;g.translate(0,bob);
    const leg=(sd,ang)=>{const [a,k,f]=L(sd*sw*.45,hipY-10,ang[0],ang[1],ul);
      if(o.long){ // skirt covers most
        tube([[a[0],a[1]],k,f],[lw*.8,lw*.7,lw*.6],{f:sk,sh:10,lw:7,c1:0})}
      else if(o.shorts){tube([a,k,f],[lw*.85,lw*.75,lw*.62],{f:sk,sh:12,lw:8});tube([a,[mix(a[0],k[0],.95),mix(a[1],k[1],.95)]],[lw*1.5,lw*1.5],{f:pc,sh:14,lw:8,c1:0})}
      else tube([a,k,f],[lw*1.45,lw*1.2,lw*1.05],{f:pc,sh:16,lw:8.5,c1:0});
      if(!o.nofeet)at(f[0],f[1],1,(ang[2]||0),()=>shape([[-22,-10],[16,-14],[34,2],[54,12],[52,22],[-22,22]],{f:o.shoe||dk(sk,.1),lw:7.5}),p.dir||sd)};
    const armD=(sd,ang,fr)=>{const [a,e,f]=L(sd*(sw+4),shY+36,ang[0],ang[1],al);if(c.sl==='short'){tube([a,e,f],[aw*.8,aw*.72,aw*.6],{f:sk,sh:10,lw:8});tube([a,[mix(a[0],e[0],.7),mix(a[1],e[1],.7)]],[aw*1.35,aw*1.3],{f:c.f,sh:12,lw:8,c1:0})}
      else tube([a,e,f],[aw*1.2,aw*1.1,aw*.95],{f:c.f,sh:12,lw:8.5,c1:0});
      const d=Math.atan2(f[0]-e[0],f[1]-e[1]);at(f[0],f[1],1,-d,()=>{shape(sm(-17,-4,17,-4,22,22,12,44,-10,46,-22,24),{f:sk,sh:9,lw:7});line([[-4,28],[-5,44]],3);line([[6,28],[7,43]],3);if(ang[2])ang[2]()})};
    const al1=p.armL||[-.18,-.08],ar1=p.armR||[.18,.08];
    if(p.backL)armD(-1,al1);if(p.backR)armD(1,ar1);
    leg(-1,p.legL||[-.04,-.02]);leg(1,p.legR||[.04,.02]);
    const nk=()=>shape([[-24,shY-44,1],[24,shY-44,1],[30,shY+20,1],[-30,shY+20,1]],{f:dk(sk,.35),lw:7});nk();
    const hem=o.long?(o.long===1?-ll*.18:o.long):hipY+34,hw=o.long?sw*1.5:sw*1.02;
    shape([[-30,shY+2,1],[0,shY+16],[30,shY+2,1],[sw*.8,shY+12],[sw+10,shY+46],[sw*.98,hipY-90],[hw,hem,1],[-hw,hem,1],[-sw*.98,hipY-90],[-sw-10,shY+46],[-sw*.8,shY+12]],{f:c.f,sh:sw*.5,shy:0,lw:9,in:()=>{K.cloth({...c,st:(c.st||46)*.8},-hw-20,shY,hw+20,hem);if(c.btn){line([[0,shY+16],[0,hem]],4);for(let k=0;k<4;k++)dot(9,shY+60+k*56,5,lt(c.f,.45))}if(o.long)for(let i=-2;i<3;i++)line([[i*sw*.4,hipY-40],[i*sw*.62,hem]],3);if(c.apron)shape([[-sw*.5,shY+70,1],[sw*.5,shY+70,1],[hw*.66,hem-20,1],[-hw*.66,hem-20,1]],{f:c.apron,lw:6})}});
    if(c.col)for(const q of [-1,1])shape([[q*16,shY-14,1],[q*48,shY+14,1],[q*34,shY+46,1],[0,shY+24,1]],{f:c.col===1?lt(c.f,.12):c.col,lw:6});
    if(!p.backL)armD(-1,al1);if(!p.backR)armD(1,ar1);
    const hd=()=>at((p.hx||0),shY-(kid?146:150)*hs+(p.hy||0),hs,o.tilt||0,()=>{o.back?K.backHead(o):o.side?K.sideHead(o):face(o)},o.side?o.side:1);hd();
  },o.flip||1)};
// ================= HANDS ================= local size ~200, wrist at bottom (0,120) pointing up
const nail=(x,y,r,rot,sk)=>at(x,y,1,rot,()=>shape(sm(-r*.62,r*.5,-r*.6,-r*.5,0,-r,r*.6,-r*.5,r*.62,r*.5,0,r*.7),{f:lt(sk,.42),lw:3.2,j:.6}));
const finger=(p,w,sk,o={})=>{tube(p,[w,w*.98,w*.9],{f:sk,sh:w*.3,lw:7.5,c0:0});const n=p.length,a=p[n-2],b=p[n-1],r=Math.atan2(b[0]-a[0],-(b[1]-a[1]));if(o.nail!==0)nail(b[0]+Math.sin(r)*w*.12,b[1]-Math.cos(r)*w*.12,w*.32,r,sk);
  for(let i=1;i<n-1;i++){const q=p[i],t=Math.atan2(p[i+1][0]-p[i-1][0],-(p[i+1][1]-p[i-1][1]));at(q[0],q[1],1,t,()=>{line(sm(-w*.3,2,0,-3,w*.3,2),2.6);line(sm(-w*.22,8,0,5,w*.22,8),2)})}};
const sleeve=(o,x,y,len=700)=>{const w=o.aw||86,sk=o.skin||K.SK.mid;if(o.sleeve){tube([[x,y+16],[x,y+140],[x,y+len]],[w,w*1.04,w*1.2],{f:sk,sh:26,lw:9,c1:0});tube([[x,y+(o.sy||120)],[x,y+len]],[w*1.45,w*1.9],{f:o.sleeve,sh:34,lw:9.5,c0:0,c1:0});}else tube([[x,y+16],[x,y+160],[x,y+len]],[w,w*1.12,w*1.45],{f:sk,sh:30,lw:9,c1:0})};
K.hand=(k,o={})=>{const sk=o.skin||K.SK.mid;
  if(k==='open'){ // back of hand, fingers up; o.sp spread
    const q=o.sp??1;sleeve(o,0,86);
    const f=[[-58,-30,-84*q,-104,-100*q,-168],[-22,-50,-32*q,-140,-38*q,-212],[16,-52,18*q,-144,22*q,-218],[52,-38,66*q,-116,78*q,-180]];
    for(const a of f)finger([[a[0],a[1]],[mix(a[0],a[2],1),a[3]],[a[4],a[5]]],40,sk);
    finger([[66,60],[108,14],[134,-48]],44,sk);
    shape([[-78,-24],[-56,-58],[-20,-68],[20,-70],[60,-54],[80,-10],[82,50],[56,112],[-48,112],[-78,50]],{f:sk,sh:36,lw:8,in:()=>{fill(pl(-90,-20,-40,-50,-50,80,-90,90),lt(sk,.22));for(const a of [[-46,-22],[-14,-30],[22,-30],[52,-18]])line([[a[0],a[1]-16],[a[0]*.75,a[1]+56]],2.4,'rgba(10,10,8,.6)')}});
    fill(R(-39,100,58,34),sk);fill(R(18,100,20,34),dk(sk,.34));
  }else if(k==='fist'){ // knocking / gripping, knuckles to left-up
    sleeve(o,20,78);
    shape([[-60,-60],[-10,-96],[60,-84],[92,-30],[84,50],[56,108],[-26,108],[-62,60]],{f:sk,sh:40,lw:9,in:()=>{fill(pl(-20,-90,30,-86,10,-10,-40,0),lt(sk,.2));line(sm(40,-60,52,0,44,60),2.6)}});
    for(let i=0;i<4;i++){const y=-70+i*42;finger([[8,y-6],[-62,y-10],[-92+i*4,y+12],[-48,y+26]],43-i*2,sk,{nail:0})}
    finger([[40,84],[-20,76],[-56,30]],46,sk);
  }else if(k==='grip'){ // four stacked fingers wrapping a vertical thing at x=0 (viewer sees fingers)
    if(o.arm!==0){at(96,40,1,-.9,()=>sleeve(o,0,-20))}
    shape([[40,-90],[96,-70],[120,0],[104,80],[60,110],[20,80]],{f:sk,sh:30,lw:9});
    for(let i=0;i<4;i++){const y=-78+i*46;finger([[84,y+2],[10,y-10],[-58,y+4],[-66,y+12]],45-i*2,sk,{nail:1})}
  }else if(k==='pinch'){ // pinching something at (0,-190)
    sleeve(o,20,90);
    finger([[70,-20],[96,-90],[70,-150]],38,sk,{nail:0});finger([[44,-40],[66,-120],[36,-176]],39,sk,{nail:0});
    shape([[-50,-30],[-10,-62],[60,-52],[88,0],[80,70],[60,116],[-20,116],[-52,60]],{f:sk,sh:34,lw:8.5,in:()=>{fill(pl(-70,-30,-10,-60,-20,60,-60,80),lt(sk,.2));}});
    finger([[14,-36],[30,-128],[4,-186]],42,sk);finger([[-36,40],[-62,-50],[-20,-166]],46,sk);
  }else if(k==='cup'){ // palm up bowl, wrist from below
    sleeve(o,0,60);
    for(let i=0;i<4;i++)finger([[-60+i*36,-6],[-86+i*44,-70],[-74+i*46,-122]],38,sk,{nail:0});
    shape([[-96,-34],[-40,-20],[30,-22],[96,-40],[104,20],[62,92],[-54,92],[-100,24]],{f:sk,sh:36,lw:9,in:()=>{line(sm(-70,-6,-10,30,30,70),3);line(sm(-50,-14,10,10,70,4),3)}});finger([[92,10],[118,-50],[100,-104]],42,sk,{nail:0})}
};
// arm coming from off-screen to (x,y); ang = direction hand points (0=up)
K.armTo=(x,y,s,ang,k,o={})=>at(x,y,s,ang,()=>K.hand(k,o),o.flip||1);
// eye extreme closeup
K.bigEye=(o={})=>{const sk=o.skin||K.SK.mid;bg(sk,dk(sk,.35));const cx=540+(o.dx||0),cy=760,rx=500,ry=360*(o.open??1);
  fill(sm(-80,300,300,150,760,130,1160,330,1160,1120,700,1330,300,1310,-80,1120),dk(sk,.55));
  for(let i=0;i<4;i++)line(sm(-20,1140+i*70,540,1330+i*84,1100,1110+i*72),7-i,'rgba(10,10,8,.8)');
  for(let i=0;i<7;i++){const u=(i-3)/3.2;line([[540+u*470,400+u*u*150],[540+u*640,200+u*u*190],[540+u*760,110+u*u*230]],16)}
  shape([[cx-rx-20,cy+20,1],[cx-rx*.6,cy-ry*.8],[cx,cy-ry],[cx+rx*.6,cy-ry*.8],[cx+rx+20,cy+20,1],[cx+rx*.6,cy+ry*.86],[cx,cy+ry*1.04],[cx-rx*.6,cy+ry*.86]],{f:'#efeee2',lw:20,in:()=>{
    for(let i=0;i<18;i++){const a=i/18*TAU+rnd(i)*.2,c=Math.cos(a),q=Math.sin(a);if(Math.abs(q)>.97)continue;const p=k=>[cx+c*rx*k+(rnd(i,k*10)*2-1)*24,cy+q*ry*k+(rnd(i,k*20)*2-1)*24];line([p(1.1),p(.95),p(.82),p(.72)],7);line([p(.9),[p(.8)[0]+30*q,p(.8)[1]-30*c]],4)}
    const r=o.r||236,ix=cx+(o.look?.[0]||0)*90,iy=cy+(o.look?.[1]||0)*60;dot(ix,iy,r+12,INK);dot(ix,iy,r,'#4a4946');for(let i=0;i<46;i++){const a=i/46*TAU;line([[ix+Math.cos(a)*r*.6,iy+Math.sin(a)*r*.6],[ix+Math.cos(a+.02)*r*(.84+rnd(i)*.13),iy+Math.sin(a+.02)*r*(.84+rnd(i)*.13)]],4,'#1d1c1b')}
    const pr=r*.62;g.save();g.beginPath();g.arc(ix,iy,pr,0,TAU);g.clip();g.fillStyle='#070707';g.fillRect(ix-pr,iy-pr,pr*2,pr*2);if(o.refl)at(ix,iy,pr/200,0,o.refl);g.restore();
    line(ell(ix,iy,pr,pr,16).concat([[ix+pr,iy]]),12);dot(ix-r*.42,iy-r*.46,30,'#fff');dot(ix+r*.3,iy+r*.42,13,'#fff');
    g.fillStyle='rgba(8,8,8,.22)';g.fillRect(0,cy-ry-20,W,ry*.34)}})};
// ================= REUSE ================= while K.swap is set, people of an old episode are drawn as the new cast
K.swap=null;
const sub=o=>{const m=K.swap&&o&&o.c&&K.swap.who.get(o.c);if(!m)return o;const r={...o};
  for(const k of ['hair','hc','sc','pat','age','stub','must','beard','lines','lash','gap'])if(o[k]===m.o[k]){if(m.n[k]===undefined)delete r[k];else r[k]=m.n[k]}
  if(o.skin===m.o.skin)r.skin=m.n.skin;r.c=m.n.c;return r};
for(const f of ['close','person'])K[f]=(q=>(x,y,s,o)=>q(x,y,s,sub(o)))(K[f]);
for(const f of ['face','bust','backHead','sideHead'])K[f]=(q=>o=>q(sub(o)))(K[f]);
K.armTo=(q=>(x,y,s,a,k,o={})=>{const w=K.swap;if(w)o={...o,skin:w.skin.has(o.skin)?w.skin.get(o.skin):o.skin,sleeve:w.sleeve.get(o.sleeve)||o.sleeve};return q(x,y,s,a,k,o)})(K.armTo);
module.exports=K;
