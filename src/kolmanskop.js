const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:1,son:0,you:{must:1},mom:{hair:'wave'}}),{face,asks,two,group,stand,back,hold,walk,sleep,thing,place,town,many,number,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const worker={age:'adult',hair:'crop',skin:K.SK.dark,c:{f:'#8a7a52'}},SA='#b39a68',SB='#6b5636';
const sand=(y,t,o={})=>shape([[-60,y+(o.l||0),1],[220,y-30],[520,y+24],[820,y-36+(o.r||0)*.6],[1140,y+(o.r||0),1],[1140,2000,1],[-60,2000,1]],{f:K.grad(SA,SB,0,y,0,1920),lw:12,in:()=>{for(let i=0;i<14;i++){const x=rnd(i,1)*W,q=y+60+rnd(i,2)*900;line(sm(x-90,q,x,q-14,x+90,q),4,'rgba(8,8,6,.35)')}}});
const blow=(t,n=26)=>{for(let i=0;i<n;i++){const x=((rnd(i,1)*1500+t*(500+rnd(i,3)*500))%1500)-200,y=rnd(i,2)*H;line(sm(x,y,x+90,y-10,x+190,y+8),4+rnd(i,4)*5,'rgba(215,196,140,.55)')}};
const door=(op,lv,o={})=>(t,d,u)=>{L.room(o.night?'#33372c':'#6a7a72',o.night?'#22241b':'#4b3b29');box(270,330,540,970,{f:'#d6c48a',lw:14});fill(pl(284,344,796,344,796,1290,284,1290),o.night?'#1a2430':'#cdbb84');shape(pl(284,980+rnd(1)*10,540,900,796,1000,796,1290,284,1290),{f:SA,lw:8});const e=typeof op==='function'?op(u):op;shape(pl(284,344,mix(796,400,e),mix(344,270,e),mix(796,400,e),mix(1290,1390,e),284,1290),{f:'#4a6a6c',lw:13,sh:50});dot(mix(740,380,e),840,18,'#c9b26a');if(e>.1)blow(t,Math.round(20*e));const q=typeof lv==='function'?lv(u):lv;if(q<1900)sand(q,t,{r:-60})};
const filled=(lv,o={})=>(t,d,u)=>{const q=typeof lv==='function'?lv(u):lv;L.room(o.c||'#5f7a78','#4b3b29');box(120,300,330,480,{f:'#cdbb84',lw:12});line([[285,300],[285,780]],10);line([[120,540],[450,540]],10);box(640,360,300,1000,{f:'#8f9a88',lw:12,sh:40});box(680,410,220,340,{f:'#7a8676',lw:8});if(o.th)at(470,1180,1,o.r||0,()=>TH[o.th](o));sand(q,t,{l:-160,r:120});if(o.gl)glow(400,q+260,700,N,o.gl)};
const gem=(s=1,c='#dfe8e0',gl=0)=>{if(gl)glow(0,0,300*s,N,gl);shape(pl(-150*s,-50*s,-80*s,-130*s,80*s,-130*s,150*s,-50*s,0,150*s),{f:c,lw:11,sh:50*s});line([[-150*s,-50*s],[150*s,-50*s]],6);line([[-80*s,-130*s],[-50*s,-50*s],[0,150*s],[50*s,-50*s],[80*s,-130*s]],6)};
const show=(name,o={})=>(t)=>{BG.desert(t);at(540,1090,1,0,()=>{box(-420,-330,840,660,{f:o.c||'#a59068',lw:13,sh:110,shy:0});shape(pl(-460,-320,-260,-500,260,-500,460,-320),{f:'#6b3f33',lw:12});box(-280,-290,560,130,{f:'#2a2f2c',lw:10});const g=K.g;g.textAlign='center';g.font='96px Hand';g.fillStyle='#e0cf7a';g.fillText(name,0,-192);for(const x of [-300,0,300])shape([[x-70,330,1],[x-70,20],[x,-60],[x+70,20],[x+70,330,1]],{f:'#d6cc96',lw:10})})};
const ice=(t,u)=>{shape(pl(-230,-90,60,-170,250,-80,250,190,-40,290,-230,170),{f:'#a9c4c4',lw:13,sh:50});line([[-230,-90],[-40,0],[250,-80]],8);line([[-40,0],[-40,290]],8);for(let i=0;i<6;i++)dot(-160+i*70,300+((t*.8+rnd(i))%1)*160,9,'#a9c4c4')};
const broom=(w,o={})=>(t,d,u)=>{(o.bg||(()=>L.room('#6a7a72','#4b3b29')))(t);const k=Math.sin(t*6)*.18;person(480,1560,w.age?1040:840,{...w,look:[.3,.7],pose:{armR:[.7+k,.9],armL:[-.2,1.1]}});at(800,1230,1,-.12+k,()=>{tube([[0,-430],[0,250]],[24,24],{f:'#7a5a34',lw:10});shape(pl(-50,240,50,240,110,420,-110,420),{f:'#b09a58',lw:11,in:()=>{for(let i=-4;i<5;i++)line([[i*10,240],[i*24,420]],5)}})});for(let i=0;i<34;i++)dot(720+rnd(i,1)*330+Math.sin(t*6)*40,1500+rnd(i,2)*170,5+rnd(i,3)*9,SA)};
const xray=(g=0)=>(t,d,u)=>{bg('#0c1210','#050806');box(90,170,900,1600,{f:'#0a0f0b',lw:18});glow(540,900,820,N,.35);const c='#8fdc78';at(540,560,1.75,0,()=>{shape(sm(0,-124,66,-90,74,-10,50,40,44,76,-44,76,-50,40,-74,-10,-66,-90),{f:c,lw:6});for(const s of [-1,1])shape(ell(s*30,-14,21,24,9),{f:'#070a07',lw:4});for(let i=0;i<13;i++)box(-13,104+i*42,26,32,{f:c,lw:5});for(let i=0;i<6;i++)for(const s of [-1,1])tube([[s*12,200+i*46],[s*130,206+i*46],[s*142,250+i*46],[s*50,274+i*44]],[17,17,15,11],{f:c,lw:5});for(const s of [-1,1])tube([[s*14,176],[s*180,190],[s*200,420],[s*196,640]],[20,26,24,28],{f:c,lw:6})});if(g){const p=.6+.4*Math.sin(t*9);at(600,1380,out(u*3)*.62,.2,()=>gem(1,'#f3fff0',p))}};
exports.cast=C;exports.props={sand,blow,door,filled,gem,show,xray,broom};
exports.meta={country:'NAMIBIA',city:'Kolmanskop',geo:'Namibia',lon:15.23,lat:-26.7,music:'cello',say:{'Kolmanskop.':'Coal-mans-kop.','Kolmanskop ghost town.':'Coal-mans-kop ghost town.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to close the door.",door(u=>1-out(u*1.3),2000)],
["The desert",t=>{BG.desert(t);blow(t,14)}],
["wants to come in.",door(u=>.2+u*.5,u=>mix(1750,1480,u))],
["There are no trees here.",place('desert',{who:kid})],
["There's no water.",thing((t,u)=>{TH.bucket();shape(ell(0,-130,200,46,16),{f:'#1b1e1c',lw:10});for(let i=0;i<12;i++)dot(-120+rnd(i,1)*240,-150+rnd(i,2)*40,6,SA)},{bg:'desert',s:1.1,y:980})],
["But there are diamonds.",thing((t,u)=>gem(1.5),{bg:'dark',s:1.2,grow:1}),{shake:8}],
["People picked them up",t=>{BG.desert(t);for(let i=0;i<4;i++)person(170+i*250,1440+(i%2)*130,620,{...[worker,dad,worker,sib][i],look:[0,.9],tilt:.1,pose:{armR:[.5+Math.sin(t*5+i)*.25,.2],armL:[-.35,-.1],hy:14}});for(let i=0;i<9;i++)at(120+rnd(i,1)*860,1480+rnd(i,2)*330,.16,0,()=>gem(1))}],
["with their bare hands.",(t,d,u)=>{BG.ground();armTo(540,1010,2.6,0,'cup',{skin:worker.skin,sleeve:worker.c.f});for(let i=0;i<5;i++)at(400+i*70,880-(i%2)*46,.34,rnd(i)-.5,()=>gem(1))}],
["So the desert gets",town({bg:'desert'})],
["a theater,",show('THEATER')],
["a ballroom,",show('BALLROOM',{c:'#8a6f6a'})],
["and a bowling alley.",(t,d,u)=>{L.room('#6b5a40','#3a2c1c',700);shape(pl(330,700,750,700,1040,2000,40,2000),{f:'#a98a56',lw:12,in:()=>{for(let i=0;i<7;i++)line([[370+i*57,700],[110+i*145,2000]],4)}});const e=Math.min(1,u*1.4);for(let i=0;i<6;i++)at(420+i*48,740,.8,e>=1?(rnd(i)-.5)*2.4:0,()=>shape(sm(-20,20,-24,-40,-10,-80,0,-100,10,-80,24,-40,20,20),{f:'#d8d2b4',lw:7}));dot(540,mix(1700,800,e),mix(110,44,e),'#23201b')}],
["Every morning,",use('moynaq',28)],
["the iceman brings you",(t)=>{BG.desert(t);const k=Math.sin(t*8);person(480,1580,1020,{...sib,age:'adult',mouth:'smile',pose:{legL:[k*.15,0],legR:[-k*.15,0],armR:[.9,1.7],armL:[-.3,1.2]}});at(770,1180,.75,0,()=>ice(t,0))}],
["a block of ice.",thing(ice,{bg:'desert',s:1.4})],
["And every morning,",place('desert',{th:(t,u)=>P.house(0,150,2,'#a59068'),y:1050})],
["you sweep.",broom(kid)],
["Sand on the floor.",filled(1560)],
["Sand in your bed.",(t)=>{L.room('#6a7a72','#4b3b29');at(540,1240,1.05,0,()=>TH.bed({c:'#4d5a63'}));shape(sm(300,1286,430,1210,600,1190,760,1230,900,1290),{f:SA,lw:10})}],
["Sand in your soup.",(t,d,u)=>{BG.table();shape(ell(540,900,400,250,26),{f:'#cfcbb2',lw:13,sh:40});shape(ell(540,885,310,180,24),{f:'#8a5a2c',lw:9});shape(sm(420,900,480,810,560,780,640,830,680,900,550,940),{f:SA,lw:9});for(let i=0;i<30;i++)dot(420+rnd(i,1)*250,((rnd(i,2)+t*.8)%1)*800,4+rnd(i,3)*6,SA)}],
["One day,",face({...kid},{bg:'desert',look:[.6,0]})],
["the neighbors are gone.",door(1,1700)],
["Their table is still set.",(t)=>{L.room('#8a6f5a','#4b3b29');shape(pl(120,1080,960,1080,1040,1210,40,1210),{f:'#6b5434',lw:13});for(const x of [130,890])box(x,1210,60,460,{f:'#4b3b29',lw:11});for(const x of [300,540,780]){shape(ell(x,1120,96,34,16),{f:'#cfcbb2',lw:9});box(x+110,1040,34,80,{f:'#a9b0a0',lw:7})}for(const x of [250,830])at(x,1250,.9,0,()=>TH.chair())}],
["They found bigger diamonds",thing((t,u)=>gem(2.1),{bg:'dark',s:1.15,grow:1})],
["in the south.",(t,d,u)=>{bg('#7a6a48','#4b3f28');shape([[-60,-60,1],[260,-60,1],[330,500],[270,1000],[420,1500],[400,2000,1],[-60,2000,1]],{f:'#3f7384',lw:13});const e=out(u*1.4);for(let i=0;i<Math.floor(e*12);i++)fill(ell(560+i*8+Math.sin(i)*24,500+i*85,15,10,8),'#23201b');at(640,1560,.55*e+.05,0,()=>gem(1,'#dfe8e0',.4));for(let i=0;i<3;i++)box(520+i*56,400-(i%2)*24,48,52,{f:'#a59068',lw:7})}],
["When you turn twenty-two,",face(young,{bg:'desert'})],
["the machines go too.",(t,d,u)=>{BG.dusk(t);at(mix(300,800,u),1240,1.05,0,()=>TH.train());blow(t,10)}],
["Now nobody sweeps",(t)=>{L.room('#5f7a78','#4b3b29');at(700,1200,1.1,.35,()=>{tube([[0,-430],[0,250]],[24,24],{f:'#7a5a34',lw:10});shape(pl(-50,240,50,240,110,420,-110,420),{f:'#b09a58',lw:11})});sand(1500,t)}],
["next door.",place('desert',{th:(t,u)=>{P.house(0,150,2.1,'#8a7a5a');shape(sm(-420,190,-260,40,-60,90,160,60,420,190),{f:SA,lw:11})},y:1050})],
["The sand reaches the bed.",filled(u=>mix(1500,1330,u),{th:'bed'})],
["Then the window.",filled(u=>mix(1000,780,u))],
["Then the ceiling.",filled(u=>mix(700,300,u)),{z1:1.14}],
["Because this",face(young,{bg:'dark',wide:1,veins:1})],
["was never your house.",door(1,u=>1500,{night:1})],
["It's the desert's.",filled(620,{gl:.7,c:'#2f3a34'}),{shake:16}],
["And it wants it back.",(t)=>{BG.neon();sand(1180,t);for(let i=0;i<4;i++)armTo(170+i*250,1150-Math.sin(t*3+i)*50,1.2,(i-1.5)*.12,'open',{skin:'#a08a5c'});sand(1290,t)},{z1:1.16}],
...years(you,{bg:'desert',years:place('night',{th:(t,u)=>P.house(0,150,2.1,'#6b5a40'),y:1000}),only:filled(900,{c:'#33372c'}),begin:filled(700,{c:'#2f3a34',gl:.6})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["asks you to close the door.",face(child,{bg:'desert',mouth:'talk',look:[.3,-.4]})],
["You can't.",face(you,{bg:'room',mouth:'sad',look:[.5,.4],brow:1})],
["The sand is holding it open.",door(.95,1230)],
["So you pack one bag,",thing((t,u)=>{shape(sm(-120,-150,-90,-240,90,-240,120,-150),{lw:20});box(-280,-150,560,370,{f:'#6b4a30',lw:14,sh:70});for(const x of [-170,140])box(x,-150,40,370,{f:'#46301f',lw:8});box(-40,-60,80,60,{f:'#c9b26a',lw:7})},{bg:'room',s:1.2,hand:0})],
["and you leave last.",hold(you,child,{bg:t=>{BG.dusk(t);blow(t,16)}})],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["The hospital",show('HOSPITAL',{c:'#a9a58c'})],
["had an X-ray machine.",xray(0)],
["Not just for broken bones.",use('nyos',20)],
["It was used, they say,",face(boss,{bg:'room2',c:{f:'#b9b8a4',v:1,col:1,btn:1},look:[.4,.4],brow:-.3})],
["on the workers.",group([worker,{...worker,hair:'short',c:{f:'#5a5040'}},{...worker,c:{f:'#6b3530'}}],{bg:'room2'})],
["To see who had swallowed",face(worker,{bg:'dark',mouth:'o',look:[0,-.3],wide:.9})],
["a diamond.",xray(1),{z0:1.05,z1:1.3,cy:1300}],
["The houses are still there,",town({bg:'desert'})],
["full of sand.",filled(760)],
["And you still need a permit",thing('paper',{bg:'table',text:'PERMIT',hand:you,s:1.1})],
["to walk in.",door(u=>out(u),1420),{z1:1.15}],
...search('Kolmanskop ghost town'),
];
