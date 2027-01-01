const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:1,girl:1,son:0,kid:{hair:'scarf',sc:'#d4d0b8',pat:'#d4d0b8',c:{f:'#4a4a5c',col:'#d4d0b8'}},mom:{hair:'scarf',sc:'#d4d0b8',pat:'#d4d0b8',c:{f:'#5b3a34',apron:'#c9c5ac'}},dad:{hair:'crop',c:{f:'#3a3630',col:'#d4d0b8'}},you:{hair:'scarf',sc:'#d4d0b8',pat:'#d4d0b8',c:{f:'#3a4038',col:'#d4d0b8'}},child:{hair:'braids',c:{f:'#5b4a34',col:'#d4d0b8'}},boss:{hair:'bob',hc:'#4a4036',must:0,c:{f:'#1f1f1d',col:'#d8d4c0'}},gran:{sc:'#4a443a',pat:'#4a443a',c:{f:'#4b4438'}}}),{face,asks,two,group,stand,back,hold,walk,play,sleep,eye,thing,place,town,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const g1={...kid,hair:'braids',c:{f:'#5b3a34',col:'#d4d0b8'}},g2={...kid,hair:'wave',c:{f:'#3f4a3a',col:'#d4d0b8'}},nb={...mom,sc:'#8a6a4a',pat:'#8a6a4a',c:{f:'#46543f',apron:'#b9b59a'}};
const house=(x,y,s,c='#4b4030',lit=0)=>at(x,y,s,0,()=>{box(-210,-260,420,260,{f:c,lw:11,sh:60,shy:0});for(let i=1;i<6;i++)line([[-208,-260+i*44],[208,-260+i*44]],4,'rgba(10,10,8,.5)');shape(pl(-250,-250,-150,-430,150,-430,250,-250),{f:'#2f2a22',lw:11});box(-30,-500,60,110,{f:'#6b4438',lw:9});box(-36,-140,72,140,{f:'#1f1710',lw:9});for(const q of [-130,130])box(q-32,-200,64,76,{f:lit?'#e0cf7a':'#1a2224',lw:8})});
const salem=(o={})=>t=>{(o.bg||BG.snow)(t);at(830,1040,.5,0,()=>TH.church({lit:o.lit}));house(250,1330,.9,'#4b4030',o.lit);house(800,1420,1,'#54462f',o.lit);house(420,1640,1.05,'#463c2c',o.lit)};
const under=(t,d,u)=>{BG.room();at(540,1120,2.1,0,()=>TH.chair());fill(pl(200,1160,880,1160,920,1900,160,1900),'rgba(8,8,6,.35)');close(540,1500,1.5,{...g1,wide:1,mouth:'scream',tilt:Math.sin(t*9)*.16});for(const x of [-1,1])tube([[540+x*252,1120],[540+x*252,1860]],[60,54],{f:'#4b3b29',lw:12})};
const scream=(t,d,u)=>{BG.nightroom(t);const k=Math.sin(t*22)*8;close(310+k,860,1.9,{...g1,mouth:'scream',wide:1,tilt:-.14});close(780-k,900,1.85,{...g2,mouth:'scream',wide:1,tilt:.14})};
const point=(w)=>(t,d,u)=>{face(w,{bg:'room',y:620,s:2,wide:.5,brow:.8})(t,d,u);for(const [s,g] of [[0,g1],[1,g2]])armTo(mix(s?1100:-20,s?920:160,out(u*3)),1380,1.7,s?-.75:.75,'open',{skin:g.skin,sleeve:g.c.f,...(s?{}:{flip:1})})};
const apples=(t,u)=>{for(let i=0;i<7;i++)at(-190+(i%4)*126+(i>3?60:0),-60-Math.floor(i/4)*90,1,0,()=>{shape(ell(0,0,70,66,16),{f:'#8a2f24',lw:11,sh:40});line([[0,-60],[10,-92]],10)});shape(pl(-310,-20,310,-20,230,250,-230,250),{f:'#8a6a3c',lw:13,sh:80});for(let i=0;i<3;i++)line([[-296+i*20,50+i*62],[296-i*20,50+i*62]],8,'#5b4124')};
const tree=(t,o={})=>{(o.bg||BG.dusk)(t);shape(sm(-60,1500,300,1320,760,1300,1140,1440,1140,2000,-60,2000),{f:'#2f2a1e',lw:12});tube([[540,1420],[520,1000],[560,620]],[90,64,40],{f:'#3a2c20',lw:12});for(const [a,b,c,d] of [[530,1000,240,760],[545,860,860,640],[555,700,380,480],[560,640,720,430],[330,830,210,640],[740,720,920,560]])tube([[a,b],[(a+c)/2,(b+d)/2+20],[c,d]],[34,24,12],{f:'#3a2c20',lw:9});if(o.gl)glow(540,900,800,N,o.gl)};
const bars=(w,o={})=>(t,d,u)=>{bg('#33332c','#0d0d0a');for(let r=0;r<9;r++)for(let i=0;i<5;i++)box(-110+i*270+(r%2)*130,r*205-20,258,194,{f:mc('#4b4a40','#3a392f',rnd(i,r)),lw:7,sh:16});L.ground(1480,'#3a3628',{c2:'#12110c'});glow(540,1200,440,'#e8cf7a',.16);if(w)person(o.x||540,1640,o.h||420,w);if(o.ch)for(const s of [-1,1])for(let i=0;i<7;i++)shape(ell(540+s*(90+i*48),1600+Math.sin(i)*14,32,18,12),{lw:10});for(let i=0;i<7;i++)if(i!==o.skip)box(50+i*160,-20,34,2000,{f:'#23231f',lw:10})};
const pages=(a)=>(t,u)=>{TH.paper({text:a});};
const klass=(t,d,u)=>{L.room('#8a9a92','#6b5d44');box(140,260,800,440,{f:'#2f4a3c',lw:14});const g=K.g;g.textAlign='center';g.fillStyle='#d8dccb';g.font='120px Hand';g.fillText('WHO IS SHE?',540,520);for(let r=0;r<2;r++)for(let i=0;i<4;i++)person(170+i*250+r*50-25,1330+r*330,520,{...[sib,g1,g2,child][(i+r)%4],hair:['short','braids','wave','mess'][(i+r)%4],c:{f:['#8a4a3c','#4a6a8a','#a98a3c','#5a7a5a'][(i+r*2)%4]},back:1,...(i===2&&r===0?{pose:{armR:[2.8,3],armL:[-.1,0]}}:{})})};
exports.cast=C;exports.props={house,salem,under,scream,point,apples,tree,bars,klass};
exports.meta={cover:['Jailed for','witchcraft at 4'],country:'USA',city:'Salem, Massachusetts',geo:'United States of America',lon:-70.9,lat:42.52,music:'box',say:{"It's 1692,":"It's sixteen ninety-two,",'In 2022,':'In twenty twenty-two,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to say your prayers.",face(kid,{bg:'nightroom',mouth:'talk',open:.3,look:[0,.6]})],
["It's 1692,",number('1692')],
["and the winter is long.",salem()],
["In the minister's house,",t=>{salem({bg:BG.night,lit:1})(t);glow(800,1330,320,'#e8cf7a',.3)}],
["two girls start screaming.",scream,{shake:18}],
["They hide under chairs.",under],
["They say something",face(g1,{bg:'nightroom',mouth:'talk',wide:1})],
["is pinching them.",thing((t,u)=>armTo(0,-150+Math.sin(t*6)*20,2,.2,'pinch',{skin:'#5f7a52',sleeve:'#1b1b1a'}),{bg:'dark',s:1,y:900,gl:.35})],
["Nobody else is in the room.",t=>{BG.room();at(540,1240,1.3,0,()=>TH.chair())}],
["The doctor looks at them.",face(boss,{bg:'room2',look:[-.6,.5]})],
["He says it's a witch.",face(boss,{bg:'dark',mouth:'talk',wide:.7}),{z1:1.15}],
["So everybody asks who.",group([dad,mom,boss],{bg:'room2',f:{mouth:'talk'}})],
["The girls point at a beggar.",point({...gran,hair:'mess',hc:'#8a8578',c:{f:'#5b5140'}})],
["Then at an old woman.",point(gran)],
["Then at your neighbor.",point(nb),{shake:10}],
["She used to give you apples.",thing(apples,{bg:'wood',s:1.3})],
["If she says she's innocent,",face(nb,{bg:'room2',mouth:'talk',brow:.9})],
["she can hang.",t=>tree(t)],
["If she says she's a witch,",face(nb,{bg:'dark',mouth:'sad',look:[0,.8]})],
["she lives.",salem({bg:BG.day})],
["But she has to name",face(boss,{bg:'room2',mouth:'talk',look:[0,.3]})],
["somebody else.",(t,d,u)=>{salem({bg:BG.night,lit:1})(t);glow(420,1500,380,N,.5*out(u*2))}],
["Because this",face(kid,{bg:'dark',wide:1,veins:1})],
["isn't a trial.",t=>{BG.room2();at(540,1240,1.3,0,()=>TH.chair());glow(540,900,500,N,.2)}],
["It's a trap.",bars(nb,{h:900,x:612}),{shake:16}],
["Nineteen people hang.",many('grave',19,{bg:'dusk',cols:5,s:.3})],
["And the youngest one in jail",bars()],
["is about four years old.",bars({...kid,hair:'bob',c:{f:'#7a745c'},look:[0,-.4],wide:.6},{h:400,x:612}),{z0:1.1,z1:1.3,cy:1400}],
["They put her in chains.",thing((t,u)=>{for(let i=0;i<7;i++)at(-330+i*110,Math.sin(i*1.1+t)*14,1,i%2?1.57:0,()=>{shape(ell(0,0,76,44,16),{lw:34});line(ell(0,0,76,44,16).concat([[76,0]]),16,'#6b7472')})},{bg:'dark',s:1.15})],
...years(you,{bg:'room',years:salem({bg:BG.night,lit:1}),only:t=>tree(t,{bg:BG.night}),begin:t=>tree(t,{bg:BG.night,gl:.6})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["says she saw a witch.",face(child,{bg:'nightroom',mouth:'talk',wide:.8})],
["You cover her mouth.",(t,d,u)=>{face(child,{bg:'nightroom',wide:1})(t,d,u);armTo(600,1230,1.9,-.5,'open',{skin:you.skin,sleeve:you.c.f})},{shake:8}],
["Never say a name.",face(you,{bg:'dark',mouth:'talk',wide:.8,brow:-.5})],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["One woman's name",thing('paper',{bg:'table',s:1.25})],
["was never cleared.",thing('paper',{bg:'table',s:1.25}),{z0:1.1,z1:1.35}],
["People just forgot her.",place('dusk',{th:'grave',y:1200})],
["For 329 years.",number('329')],
["Then a class",klass],
["of eighth graders found her.",klass,{z0:1.1,z1:1.3}],
["They wrote to the lawmakers.",thing('letter',{bg:'table',s:1.35})],
["In 2022,",number('2022')],
["the last Salem witch",t=>{BG.dusk(t);glow(540,1000,620,'#e8cf7a',.3);person(540,1620,1000,{...nb,back:1})}],
["was finally innocent.",t=>{BG.day(t);glow(540,900,700,'#ffe9a0',.35);person(540,1620,1000,{...nb})}],
...search('last Salem witch'),
];
exports.hook=[
["They put a four-year-old in chains",(t,d,u)=>{bars({...kid,hair:'bob',c:{f:'#7a745c'},look:[0,-.3],wide:1},{h:760,x:546,skip:3})(t,d,u);glow(546,1200,520,'#e8cf7a',.16)},{z0:1.05,z1:1.25,cx:546,cy:1150,shake:16}],
["for being a witch.",face({...kid,hair:'bob',c:{f:'#7a745c'}},{bg:'dark',wide:1,veins:1,gl:.45}),{shake:12}],
];
