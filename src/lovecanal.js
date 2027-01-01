const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:0,girl:1,son:0,kid:{hair:'braids'},mom:{hair:'wave',hc:'#4a3426'},child:{hair:'bob'}}),{face,asks,two,group,stand,back,hold,walk,play,thing,place,town,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const TAR='#14130f';
// chemical drum: no radiation sign, this dump was chemicals
const drum=(x,y,s,rot,gl=1)=>at(x,y,s,rot,()=>{if(gl)glow(0,0,190,N,.4*gl);shape(pl(-80,-120,80,-120,80,120,-80,120),{f:'#5a5244',lw:10,sh:50,shy:0});for(const q of [-60,60])line([[-82,q],[82,q]],8);shape(ell(0,-120,80,22,12),{f:'#6f6856',lw:8});tube([[20,-118],[26,-40],[18,40]],[14,24,16],{f:N,lw:6});shape(sm(-80,112,-40,92,10,104,50,90,82,116,82,122,-80,122),{f:N,lw:6})});
const shoes=(blk=1)=>(t,u)=>{for(const s of [-1,1])at(s*150,0,1,s*.06,()=>{shape([[-95,-170,1],[70,-170,1],[80,0],[110,120],[70,190],[-70,190],[-105,110]],{f:'#a9a58c',lw:12,sh:60});for(let i=0;i<3;i++)line([[-55,-120+i*52],[45,-112+i*52]],8,'#5b3d1f');if(blk){shape(sm(-108,70,-60,40,-20,84,30,50,104,90,74,194,-74,194),{f:TAR,lw:9});for(let i=0;i<3;i++)tube([[-50+i*48,180],[-50+i*48,220+((t*.5+rnd(i))%1)*90]],[14,9],{f:TAR,lw:5})}})};
const school=(t,o={})=>{at(o.x||540,o.y||900,o.s||1,0,()=>TH.school({c:'#7a4a38'}))};
const yard=(t,o={})=>{BG.field(t);school(t,{y:880,s:.72});if(o.p)for(let i=0;i<4;i++){const x=170+i*250,y=1330+(i%2)*230;glow(x,y,170,N,.35+.2*Math.sin(t*3+i));shape(ell(x,y,120,38,14),{f:['#5a7a3a','#7a4a5c','#8a5a2c','#4a6a7a'][i],lw:9});fill(ell(x-20,y-6,60,14,10),'rgba(190,255,150,.4)')}};
const rock=(s=1)=>{shape(pl(-90*s,-30*s,-30*s,-90*s,70*s,-60*s,100*s,30*s,20*s,90*s,-80*s,60*s),{f:'#b9a878',lw:11,sh:50*s});line([[-40*s,-20*s],[30*s,-50*s]],6);dot(20*s,20*s,10*s,'#7a6a44')};
const boom=(t,d,u)=>{bg('#4a3a2c','#171310');for(let r=0;r<9;r++)for(let i=0;i<5;i++)box(-60+i*250+(r%2)*120,r*215,236,200,{f:mc('#7a4a38','#5b3a2e',rnd(i,r)),lw:8,sh:20});const e=out(u*3);glow(540,850,900*e,'#ffe9a0',.9*(1-u*.5));const p=[];for(let i=0;i<22;i++){const a=i/22*TAU,r=(i%2?420:190)*e*(1+.1*Math.sin(t*20+i));p.push([540+Math.cos(a)*r,850+Math.sin(a)*r,1])}shape(p,{f:'#e8c95a',lw:12});fill(ell(540,850,120*e,120*e,14),'#fff6d0');for(let i=0;i<14;i++){const a=rnd(i,1)*TAU,r=e*(300+rnd(i,2)*420);dot(540+Math.cos(a)*r,850+Math.sin(a)*r+u*u*260,9+rnd(i,3)*12,'#f3dc8a')}};
const wall=(lv,o={})=>(t,d,u)=>{const q=typeof lv==='function'?lv(u):lv;bg(o.c||'#8a8a7a','#3f3f36');for(let r=0;r<7;r++)for(let i=0;i<5;i++)box(-110+i*270+(r%2)*130,r*205-20,258,194,{f:mc('#9a9a88','#83836f',rnd(i,r)),lw:7,sh:16});L.ground(1400,'#57574a',{c2:'#24241c'});for(let i=0;i<7;i++){const x=120+i*140+rnd(i,1)*50,l=(300+rnd(i,2)*760)*q;if(l>30){if(o.gl)glow(x,500+l*.6,190,N,.35);tube([[x,300+rnd(i,3)*260],[x+12,300+rnd(i,3)*260+l*.5],[x-4,300+rnd(i,3)*260+l]],[20,46,34],{f:TAR,lw:8});line([[x-8,340+rnd(i,3)*260],[x-4,300+rnd(i,3)*260+l*.5]],6,o.gl?N:'#4a4a3c')}}if(q>.7)shape(sm(80,1480,300,1430,640,1440,980,1490,900,1600,500,1640,160,1590),{f:TAR,lw:10})};
const paint=(w,left)=>(t,d,u)=>{wall(1)(t,d,0);const e=out(u*1.3),k=Math.sin(t*7)*120;const n=Math.ceil(e*5);for(let i=0;i<n;i++)shape(pl(40+i*210,180,250+i*210,190,246+i*210,1330,44+i*210,1322),{f:'#d8d4bc',lw:4});const x=Math.min(980,120+e*880);box(x-110,760+k,220,90,{f:'#e8e4cc',lw:11,sh:30});tube([[x,850+k],[x+30,1040+k]],[18,18],{f:'#5b4630',lw:8});armTo(x+50,1120+k,1.5,-.15,'grip',{skin:w.skin,sleeve:w.c.f})};
const cut=(o={})=>(t,d,u)=>{bg('#7f8a72','#bdb890');L.cloud(260,240,.9,'#c4c8b2');shape(pl(-60,820,1140,820,1140,2000,-60,2000),{f:'#4b4029',lw:12});shape(pl(110,900,970,900,880,1840,200,1840),{f:'#171410',lw:12});if(o.gl)glow(540,1380,760,N,o.gl*(o.grow?u:1));const n=Math.ceil(18*(o.grow?cl(u*1.6):1));for(let i=0;i<n;i++)drum(250+(i%5)*145+(Math.floor(i/5)%2)*40,1740-Math.floor(i/5)*210,.78,(rnd(i,4)-.5)*1.4,o.gl?1:.3);if(o.th)at(540,o.ty||560,o.s||.95,0,()=>typeof o.th==='string'?TH[o.th]({...o,t}):o.th(t,u))};
const fence=(f,gl=0)=>(t,d,u)=>{f(t,d,u);if(gl)glow(540,1300,800,N,gl);for(let i=0;i<9;i++)box(30+i*128,900,18,860,{f:'#8a8f88',lw:8});for(const y of [930,1700])box(-20,y,1120,16,{f:'#8a8f88',lw:7});for(let i=-4;i<12;i++){line([[i*110,940],[i*110+760,1700]],4,'rgba(30,32,28,.75)');line([[i*110+760-700,940],[i*110-700,1700]],4,'rgba(30,32,28,.75)')}at(560,1260,.62,0,()=>{shape(pl(-300,-180,300,-190,306,130,-304,136),{f:'#a9905a',lw:12,sh:70});const g=K.g;g.textAlign='center';g.fillStyle='#6b1f18';g.font='130px Hand';g.fillText('DANGER',0,20)})};
const home=(t,o={})=>{BG.day(t);shape(pl(-60,1150,1140,1150,1140,2000,-60,2000),{f:'#6f8a3f',lw:9});at(540,1210,2.5,0,()=>P.house(0,0,1,o.c||'#d8d4bc'))};
const lawn=(t,d,u)=>{bg('#8fa84a','#3f5a24');for(let i=0;i<150;i++){const x=rnd(i,1)*W,y=rnd(i,2)*H;line(sm(x,y+50,x+6,y+10,x+Math.sin(t*2+i)*12,y-36),7,i%2?'#a9c45a':'#5b7a30')}};
exports.cast=C;exports.props={shoes,wall,paint,cut,fence,boom,yard};
exports.meta={country:'USA',city:'Love Canal, New York',geo:'United States of America',lon:-78.95,lat:43.08,music:'piano',say:{'In 1990,':'In nineteen ninety,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to take your shoes off.",thing(shoes(0),{bg:'wood',s:1.35})],
["The bottoms are black again.",thing(shoes(1),{bg:'wood',s:1.35})],
["You play behind the school.",t=>{yard(t);for(let i=0;i<3;i++){const k=Math.sin(t*6+i);person(270+i*270,1640-Math.abs(k)*36,520,{...[kid,sib,{...kid,hair:'short',c:{f:'#3f5a66'}}][i],mouth:'smile',pose:{armL:[-1.9+k*.3,-2.3],armR:[1.9+k*.3,2.3]}})}}],
["There's a big empty field.",t=>BG.field(t)],
["After it rains,",t=>{BG.snow(t);fill([[0,0],[W,0],[W,H],[0,H]],'rgba(30,40,38,.45)');for(let i=0;i<3;i++)L.cloud(200+i*340,260+(i%2)*90,1.3,'#5a645f')}],
["the puddles change color.",t=>yard(t,{p:1})],
["And rocks come up",(t,d,u)=>{BG.ground();for(let i=0;i<5;i++)at(210+(i%3)*330,760+Math.floor(i/3)*460+(1-out(u*1.5))*120,.95+rnd(i)*.4,rnd(i)*2,()=>rock())}],
["out of the ground.",t=>{yard(t);for(let i=0;i<6;i++)at(140+i*165,1450+(i%2)*200,.5,rnd(i)*2,()=>rock());person(540,1700,560,{...kid,back:1})}],
["You throw one",(t,d,u)=>{yard(t);person(330,1640,780,{...kid,mouth:'smile',pose:{armR:[mix(2.9,1.5,out(u*2)),mix(3.4,1.5,out(u*2))],armL:[-.5,-.2]}});at(mix(480,960,out(u*1.4)),mix(840,640,out(u*1.4)),.6,t*9,()=>rock())}],
["at the wall.",boom,{shake:26}],
["It explodes.",face(kid,{bg:'dark',mouth:'o',wide:1,gl:0}),{shake:12}],
["You call them fire rocks.",(t,d,u)=>{BG.dark();glow(540,900,620,'#e8c95a',.5+.15*Math.sin(t*9));armTo(540,1060,2.6,0,'cup',{skin:kid.skin,sleeve:kid.c.f});at(540,880,1.3,.1,()=>rock());for(let i=0;i<9;i++){const q=(t*.8+rnd(i,1))%1;dot(440+rnd(i,2)*200,820-q*340,(1-q)*14,'#f3dc8a')}}],
["They burn your hands.",(t,d,u)=>{BG.brown();armTo(540,1010,2.7,0,'open',{skin:kid.skin,sleeve:kid.c.f});for(let i=0;i<7;i++){const x=450+rnd(i,1)*190,y=720+rnd(i,2)*250;shape(ell(x,y,22+rnd(i,3)*20,18+rnd(i,3)*14,9),{f:'#8a2f24',lw:6})}}],
["Nobody asks why.",group([mom,{...boss,must:0},dad],{bg:'room2',f:{open:.5,mouth:'flat'}})],
["When you turn twenty-eight,",face({...you,lines:0},{bg:'day'})],
["you have your own house.",t=>home(t)],
["And in the basement,",(t,d,u)=>{bg('#2b2a22','#0b0b08');for(let i=0;i<9;i++)box(200-i*18,420+i*150,680+i*36,120,{f:mc('#6b5434','#1f1a10',i/8),lw:10});person(540,800,420,{...you,back:1})}],
["something black",wall(u=>u*.45)],
["is coming through the wall.",wall(u=>.45+u*.35),{z1:1.14}],
["You paint over it.",paint(you)],
["It comes back.",wall(u=>u*.9,{c:'#b9b5a0'})],
["You paint over it again.",paint(you)],
["It comes back faster.",wall(u=>.4+.7*out(u*2),{gl:1}),{shake:10}],
["Because this",wall(1)],
["isn't mud.",(t,d,u)=>{BG.dark();armTo(540,1010,2.7,0,'open',{skin:you.skin,sleeve:you.c.f});shape(sm(440,760,520,690,620,720,650,860,560,960,450,900),{f:TAR,lw:9});for(let i=0;i<3;i++)tube([[470+i*70,900],[470+i*70,960+((t*.5+rnd(i))%1)*420]],[22,12],{f:TAR,lw:6})}],
["It's poison.",cut({gl:.75,grow:1}),{shake:16}],
["Twenty thousand tons.",many((t,u,i)=>drum(0,0,1.7,(rnd(i)-.5)*.5),12,{bg:'neon',cols:3,s:.95})],
["A company buried it there.",(t,d,u)=>{cut({})(t,d,u);at(540,690,.8,0,()=>TH.shovel());for(let i=0;i<24;i++)dot(280+rnd(i,1)*520,820+((rnd(i,2)+t)%1)*260,8+rnd(i,3)*14,'#5b4d30')}],
["Then it sold the land",two(boss,{...gran,hair:'bun',hc:'#8f8a78',c:{f:'#4a3f4c',col:'#b9b8a4'}},{bg:'room2',a:{mouth:'smile'}})],
["for one dollar.",number('$1')],
["And the city",town({bg:'day'})],
["built your school on it.",cut({gl:.6,th:'school',ty:580})],
["In August 1978,",calendar(1978,'August',2,{first:2})],
["they close it.",t=>{BG.dusk(t);at(540,1000,1,0,()=>TH.school({c:'#5b4038'}));for(const a of [-.35,.35])at(540,1170,1,a,()=>box(-330,-34,660,68,{f:'#6b5434',lw:11}))}],
["Hundreds of families leave.",town({bg:'dusk',gone:1})],
...years(you,{bg:'room',years:t=>{BG.snow(t);at(540,1210,2.2,0,()=>P.house(0,0,1,'#8a8468'));for(const a of [-.3,.3])at(540,1060,1,a,()=>box(-230,-20,460,40,{f:'#6b5434',lw:9}))},only:wall(.7,{gl:1}),begin:cut({gl:.9,th:(t,u)=>P.house(0,180,1.8,'#8a8468'),ty:610})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["finds the perfect house.",t=>home(t)],
["It's cheap.",thing('money',{bg:'table',s:1.5,hand:0})],
["The grass is so green.",lawn],
["She asks you",face(child,{bg:'day',mouth:'talk',look:[.4,-.6]})],
["why there's a fence.",fence(t=>BG.field(t))],
["You tell her",face(you,{bg:'day',mouth:'talk',brow:.6,wide:.6})],
["to take her shoes off.",thing(shoes(1),{bg:'dark',s:1.35,gl:.5})],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["In 1990,",number('1990')],
["they gave the place a new name",thing((t,u)=>TH.sign({text:['BLACK CREEK','VILLAGE'],c:'#d8d2b4',tc:'#2f4a2a'}),{bg:'day',s:1.3,y:900})],
["and sold the houses again.",t=>{home(t,{c:'#a9b9b4'});at(830,1330,.62,0,()=>TH.sign({text:['FOR','SALE']}))}],
["Over two hundred of them.",town({bg:'day'})],
["The poison is still there.",cut({gl:.8,th:(t,u)=>P.house(0,180,1.8,'#d8d4bc'),ty:610})],
["Under the grass.",(t,d,u)=>{lawn(t,d,u);glow(540,1150,900,N,.55*u)}],
["Behind the fence.",fence(t=>BG.night(t),.5),{z1:1.15}],
...search('Love Canal'),
];
