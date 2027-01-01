const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:0,girl:1,son:0,kid:{hair:'wave',c:{f:'#8a4a3c'}},mom:{hair:'bun',c:{f:'#4a5a4c',k:'floral',c2:'#b9b59a'}},dad:{c:{f:'#3a5264',col:1}},you:{hair:'bun',c:{f:'#5b3a44',col:1}},child:{hair:'braids',c:{f:'#a98a3c'}}}),{face,asks,two,group,stand,back,hold,walk,play,sleep,eye,thing,place,town,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const COL=['#b98a5a','#a9604a','#c9a86a','#9a7a6a','#8a8a72'];
const pic=(r,o={})=>at(540,o.y||700,o.s||1,r,()=>{line([[-120,-250],[0,-360],[120,-250]],8);box(-270,-250,540,440,{f:'#7a5a34',lw:14,sh:40});box(-220,-200,440,340,{f:'#8fb0b4',lw:9});shape(sm(-210,130,-130,40,-50,-90,50,-90,140,50,210,130),{f:'#5b6a5c',lw:9});box(-216,96,432,40,{f:'#3f7384',lw:7});if(o.gl)glow(0,-90,200,N,o.gl)});
const wallp=(r,o={})=>(t,d,u)=>{BG.room2();const q=typeof r==='function'?r(t,u):r;if(o.cr){const e=o.cr*(o.g?out(u*1.5):1),p=[[820,-20],[760,260],[850,480],[770,760],[860,1010],[790,1300]];shape([...p.map(([x,y])=>[x-20*e,y*1,1]),...p.slice().reverse().map(([x,y])=>[x+20*e,y*1,1])],{f:'#0c0b08',lw:9})}line([[540,320],[540,346]],14);pic(q,o);if(o.h)armTo(mix(1000,800,out(u*2)),mix(1150,900,out(u*2)),1.6,-.5,'grip',{skin:o.h.skin,sleeve:o.h.c.f})};
const crack=(w,k)=>(t,d,u)=>{bg('#8a8a72','#5b5a48');const e=w*(.6+.4*out(u*2)),p=[[560,-40],[480,300],[600,620],[470,960],[590,1300],[500,1700],[560,2000]];shape([...p.map(([x,y])=>[x-e,y,1]),...p.slice().reverse().map(([x,y])=>[x+e,y,1])],{f:'#0c0b08',lw:13});for(const [a,b,c,f] of [[480,300,260,420],[600,620,860,700],[470,960,230,1120],[590,1300,840,1440]])line([[a,b],[(a+c)/2,(b+f)/2-30],[c,f]],11);if(k==='coin')at(540,830,1,.2,()=>{shape(ell(0,0,90,90,20),{f:'#c9a24a',lw:12,sh:30});shape(ell(0,0,60,60,18),{lw:7})});if(k==='hand')armTo(540,930,1.9,.05,'open',{skin:kid.skin,sleeve:kid.c.f})};
const casa=(x,y,s,c,r=0,lit)=>at(x,y,s,r,()=>{box(-120,-360,240,360,{f:c,lw:10,sh:50,shy:0});shape(pl(-146,-350,-90,-420,90,-420,146,-350),{f:'#8a4a34',lw:10});for(let q=0;q<2;q++)for(const k of [-1,1])box(k*56-26,-310+q*130,52,76,{f:lit?'#e0cf7a':'#2a3234',lw:7});box(-28,-80,56,80,{f:'#3a2a1c',lw:7})});
const hill=(t,o={})=>{if(o.night){bg('#141d24','#28342f');L.stars(60,500);L.moon(850,230,64)}else{bg('#7fa0a8','#d8c9a0');L.sun(850,250,76,t);L.cloud(240,260,.9,'#d8d4bc')}const r=o.r||0,S=o.sh?Math.sin(t*18)*.04:0;shape(sm(-60,1340-r,160,1160-r,540,1040-r,900,1140-r,1140,1330-r,1140,2000,-60,2000),{f:'#7a6a4c',lw:12});for(let q=0;q<3;q++)for(let i=0;i<4-(q===0);i++)casa(230+i*220-q*40+(q===0?60:0),1150+q*170-r,.72+q*.06,COL[(i+q*2)%5],S*(i%2?1:-1),o.night&&!o.dark&&(i+q)%2);};
const town2=(o={})=>(t,d,u)=>{hill(t,{...o,r:typeof o.r==='function'?o.r(u):o.r});if(o.sea!==0)L.water(1640,'#3f7f92','#1b3f4c',t)};
const harbor=(t,d,u)=>{bg('#7fa0a8','#d8c9a0');L.sun(850,250,76,t);box(-60,930,1200,44,{f:'#3f7f92',lw:9});shape(pl(-60,972,1140,972,1140,2000,-60,2000),{f:K.grad('#7a6440','#33281a',0,980,0,1900),lw:12});for(let i=0;i<12;i++)line(sm(rnd(i,1)*900,1050+i*70,rnd(i,1)*900+90,1040+i*70,rnd(i,1)*900+190,1052+i*70),6,'rgba(20,14,8,.5)');P.boat(560,1330,1.15,{t,rot:.14,c:'#3f6a8a'});shape(sm(160,1350,360,1320,620,1360,900,1322,980,1400,560,1450,180,1420),{f:'#6b5636',lw:10})};
const cutv=(o={})=>(t,d,u)=>{const r=o.br?Math.sin(t*1.6)*26:0;bg(o.n?'#141d24':'#7fa0a8',o.n?'#28342f':'#d8c9a0');if(o.n)L.stars(50,400);for(let i=0;i<5;i++)casa(110+i*215,760-r*Math.cos((i-2)*.7),.72,COL[i],0,o.n&&i%2);shape(sm(-60,770,220,756-r,540,746-r*1.5,860,756-r,1140,770,1140,2000,-60,2000),{f:'#5b4a34',lw:13});glow(540,1500,860,o.gl||'#e87a2e',.55);shape(sm(40,1500,200,1230-r,540,1150-r*1.5,880,1230-r,1040,1500,900,1830,540,1920,180,1830),{f:K.grad(o.gl?'#8aff5a':'#e8a04a',o.gl?'#2a7a1c':'#8a2a14',0,1150,0,1900),lw:14});for(let i=0;i<10;i++)dot(200+rnd(i,1)*680,1800-((t*.25+rnd(i,2))%1)*500,12+rnd(i,3)*26,o.gl?'#c9ff9a':'#ffd08a');for(let i=0;i<4;i++)tube([[330+i*140,1190-r],[340+i*130,1000],[310+i*150,800-r]],[20,14,8],{f:o.gl?'#8aff5a':'#c9602a',lw:7})};
const cols=(o={})=>(t,d,u)=>{if(o.sea){bg('#2f6a7c','#0f2a34')}else{bg('#7fa0a8','#d8c9a0');L.cloud(240,240,.8,'#d8d4bc')}shape(pl(-60,1560,1140,1560,1140,2000,-60,2000),{f:o.sea?'#4b5a44':'#8a7a58',lw:12});for(let i=0;i<3;i++){const x=250+i*290;box(x-62,360,124,1200,{f:'#c9bfa0',lw:13,sh:50,shy:0});box(x-84,1540,168,60,{f:'#a99f80',lw:12});for(let k=0;k<22;k++)dot(x-44+rnd(k,i+1)*88,760+rnd(k,i+5)*260,7+rnd(k,i+9)*9,'#2a2418')}if(o.sea){for(let i=0;i<7;i++){const x=((rnd(i,1)*1200+t*60*(i%2?1:-1))%1200+1200)%1200-60,y=300+rnd(i,2)*1000,s=i%2?1:-1;shape(sm(x-70,y,x-20,y-34,x+50,y,x-20,y+34),{f:'#b98a5a',lw:9});shape(pl(x-s*66,y,x-s*112,y-32,x-s*112,y+32),{f:'#b98a5a',lw:8})}fill([[0,0],[W,0],[W,H],[0,H]],'rgba(20,90,110,.35)');L.alpha(.5,()=>L.water(mix(900,90,out(u*1.5)),'#3f7f92','#1b3f4c',t))}if(o.who)person(140,1690,420,{...o.who,back:1});if(o.gl)glow(540,900,700,N,o.gl)};
const shell=(t,u)=>{for(let i=0;i<5;i++)at(-240+i*120,(i%2)*130-60,1,.3*(i-2),()=>{shape(sm(-40,-110,0,-140,40,-110,54,20,0,120,-54,20),{f:'#6b4a34',lw:12,sh:40});for(let q=0;q<4;q++)line(sm(-40,-70+q*44,0,-56+q*44,40,-70+q*44),6)})};
const smell=(t,d,u)=>{bg('#8a8a72','#c9c08a');shape(sm(-60,1180,300,1120,760,1130,1140,1190,1140,2000,-60,2000),{f:'#b5ac7c',lw:12});for(let i=0;i<4;i++){const x=180+i*240;shape(ell(x,1360+(i%2)*190,84,30,14),{f:'#3a3620',lw:10});shape(ell(x,1360+(i%2)*190,110,44,16),{lw:5});L.puffs(x,1150+(i%2)*190,120,380,5,t+i,'#dcd8a0',{r:.7})}};
exports.cast=C;exports.props={pic,wallp,crack,hill,harbor,cutv,cols,smell,shell};
exports.meta={ci:1,cover:['They live inside','a volcano'],country:'ITALY',city:'Pozzuoli',geo:'Italy',z:2.1,lon:14.12,lat:40.82,music:'cello',say:{'Pozzuoli.':'Pot-swoh-lee.',"It's 1983.":"It's nineteen eighty-three.",'Campi Flegrei.':'Campee Flegray.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to fix the picture.",wallp(.14)],
["It's crooked again.",wallp(.16),{z0:1.2,z1:1.35,cy:700}],
["You make it straight.",wallp((t,u)=>.16*(1-out(u*1.5)),{h:kid})],
["The next morning,",place('day',{})],
["it's crooked again.",wallp(-.19)],
["And there's a crack",wallp(-.19,{cr:.5,g:1}),{shake:8}],
["in the wall.",wallp(-.2,{cr:.6}),{z0:1.15,z1:1.3,cx:780}],
["First a coin fits in it.",crack(40,'coin')],
["Then your whole hand.",crack(130,'hand')],
["Down at the harbor,",town2()],
["Dad's boat",t=>{P.seaScene(t);P.boat(540,1080+Math.sin(t*2)*14,1.35,{t,c:'#3f6a8a',rot:Math.sin(t*2)*.035})}],
["is sitting in the mud.",harbor],
["The sea didn't go down.",t=>{BG.sea(t)}],
["The town went up.",town2({r:u=>out(u*1.3)*210}),{shake:10}],
["Like bread in an oven.",thing((t,u)=>{glow(0,0,480,'#e8a04a',.5);at(0,60-u*40,1,0,()=>{K.g.scale(1,.8+u*.7);TH.bread()})},{bg:'dark',s:1.4})],
["At night,",town2({night:1})],
["something knocks",face(kid,{bg:'nightroom',look:[0,1],wide:.9})],
["under the floor.",(t,d,u)=>{const k=Math.abs(Math.sin(t*9))*16;BG.nightroom(t);for(let i=0;i<5;i++)box(-20+i*230,1400-(i===2?k*2:0),222,560,{f:'#4b3826',lw:10,sh:20});glow(540,1440,360,N,.25+k*.02)},{shake:22}],
["Hundreds of times a day.",town2({sh:1}),{shake:20}],
["The air smells like eggs.",smell],
["It's 1983.",number('1983')],
["Forty thousand people",number('40,000')],
["have to leave.",(t,d,u)=>{hill(t);for(let i=0;i<5;i++){const k=Math.sin(t*8+i);person(150+i*200+u*60,1680+(i%2)*70,[640,660,460,600,440][i],{...[dad,mom,kid,gran,sib][i],side:1,pose:{legL:[k*.4,k*.3],legR:[-k*.4,-k*.3],armL:[.1,.1],armR:[.1,.1],dir:1}})}}],
["You lock the door.",thing((t,u)=>{box(-230,-460,460,900,{f:'#6b4a30',lw:15,sh:70});for(const y of [-400,20])box(-170,y,340,340,{f:'#5b3f28',lw:10});dot(170,0,32,'#c9a24a')},{bg:'room2',s:1.15,y:960,hand:kid,hx:770,hy:1060,k:'pinch',r:0})],
["Because this",face(kid,{bg:'dark',wide:1,veins:1})],
["isn't a hill.",t=>hill(t)],
["It's a lid.",cutv(),{shake:16}],
["You live inside a volcano.",cutv({n:1}),{z1:1.15}],
["And it's breathing.",cutv({br:1,gl:N}),{z0:1,z1:1.15}],
...years(you,{bg:'room',years:town2({r:80}),only:town2({night:1}),begin:cutv({n:1,br:1,gl:N})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["fixes the picture.",wallp((t,u)=>.16*(1-out(u*1.5)),{h:child})],
["You tell her",face(you,{bg:'room',mouth:'talk',look:[.6,.3]})],
["to leave it crooked.",wallp(.18,{gl:.5,cr:.3})],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["In the middle of town,",t=>hill(t)],
["there are three Roman columns.",cols({who:child})],
["They're full of holes.",cols(),{z0:1.3,z1:1.6,cy:880}],
["Sea creatures made them.",thing(shell,{bg:'sea',s:1.35})],
["Twenty feet up.",cols({who:you}),{z1:1.1}],
["So the whole town",t=>hill(t)],
["sank into the sea",cols({sea:1})],
["and came back up.",cols({gl:.3})],
["And half a million people",town2({night:1})],
["live there right now.",cutv({n:1,br:1}),{z1:1.15}],
...search('Campi Flegrei'),
];
exports.hook=[
["Half a million people",town2({night:1}),{z0:1.05,z1:1.2,cy:1200,shake:14}],
["live inside this volcano.",cutv({n:1,br:1}),{z0:1,z1:1.15,shake:16}],
];
