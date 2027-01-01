const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const {cityB}=require('./boston').props,{shoes}=require('./lovecanal').props;
const C=cast({ward:2,girl:1,son:1,kid:{hair:'braids',c:{f:'#4a5a6c',col:'#c9c5ac'}},gran:{c:{f:'#5a4a5c',k:'floral',c2:'#a9a38a'}}}),{face,asks,two,group,stand,back,hold,walk,play,sleep,eye,thing,place,town,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const fog=(t,a=1)=>{fill([[0,0],[W,0],[W,H],[0,H]],`rgba(150,134,70,${.5*a})`);for(let i=0;i<16;i++)glow(((rnd(i,1)*1500+t*(20+rnd(i,3)*40))%1500)-200,120+i*118,420,'#c9b468',.42*a)};
const F=(f,a=1,g)=>(t,d,u)=>{f(t,d,u);fog(t,typeof a==='function'?a(u):a);if(g)g(t,d,u)};
const city=o=>t=>cityB(t,{s1:'#6b706a',s2:'#9a9a84',...o});
const flame=(x,y,s,t)=>{for(let i=0;i<5;i++){const h=(150+rnd(i)*110+Math.sin(t*9+i*2)*26)*s;shape(sm(x+(i-2)*66*s-44*s,y,x+(i-2)*66*s-30*s,y-h*.5,x+(i-2)*66*s,y-h,x+(i-2)*66*s+32*s,y-h*.45,x+(i-2)*66*s+44*s,y),{f:i%2?'#e8a04a':'#d0762e',lw:8*s})}};
const coal=(x,y,s,n=9)=>{for(let i=0;i<n;i++)at(x+(i%5-2)*84*s+rnd(i,2)*20,y-Math.floor(i/5)*60*s,s,rnd(i)*3,()=>shape(pl(-50,-26,-6,-46,48,-22,52,24,4,44,-46,26),{f:'#23231f',lw:9}))};
const hearth=(lit,o={})=>(t,d,u)=>{BG.room();box(150,620,780,960,{f:'#6b4438',lw:13,sh:60});box(100,540,880,100,{f:'#5b4a30',lw:12});box(290,800,500,700,{f:'#12100c',lw:12});if(lit){glow(540,1300,520,'#e8a04a',.55);flame(540,1420,1,t)}coal(540,1450,.9);if(o.h)armTo(mix(930,720,out(u*2)),mix(1400,1290,out(u*2)),1.6,-.6,'grip',{skin:o.h.skin,sleeve:o.h.c.f})};
const bus=(t,u)=>{box(-400,-420,800,620,{f:'#8a2a22',lw:14,sh:90,shy:0});for(let r=0;r<2;r++)for(let i=0;i<5;i++)box(-360+i*148,-370+r*270,122,130,{f:'#2a3234',lw:9});box(-400,-170,800,40,{f:'#c9b98a',lw:8});for(const x of [-240,240])shape(ell(x,210,88,88,16),{f:'#23231f',lw:13});for(const x of [-370,370])glow(x,120,130,'#ffe9a0',.5)};
const cinema=(a)=>(t,d,u)=>{bg('#1a1814','#080706');box(120,300,840,560,{f:'#c9c7b4',lw:13});glow(540,580,620,'#e4e0c4',.35);person(420,850,420,{...sib,c:{f:'#5a5a52'}});person(660,850,440,{...boss,c:{f:'#33332e'}});fog(t,a);for(let r=0;r<2;r++)for(let i=0;i<5;i++)person(110+i*215+r*90,2160+r*150,1000,{...[dad,mom,sib,boss,gran][(i+r)%5],back:1})};
const wallwalk=(t,d,u)=>{bg('#6b5d3a','#33301f');for(let r=0;r<11;r++)for(let i=0;i<6;i++)box(-100+i*230+(r%2)*110-u*120,r*180-20,220,170,{f:mc('#7a4636','#5f382c',rnd(i,r)),lw:7,sh:14});L.ground(1560,'#5b574a',{c2:'#23221a'});const k=Math.sin(t*6);person(560,1680,1000,{...dad,side:1,pose:{armR:[1.5,1.6],armL:[-k*.2,.1],legL:[k*.3,k*.2],legR:[-k*.3,-k*.2],dir:1}});fog(t,.75)};
const feet=(a)=>(t,d,u)=>{bg('#5b574a','#33301f');for(let i=0;i<30;i++)line([[rnd(i,1)*W,rnd(i,2)*H],[rnd(i,1)*W+60,rnd(i,2)*H+6]],5,'rgba(10,10,8,.5)');at(540,1120,1.5,0,()=>shoes(0)(t,u));fog(t,a);if(a>.2){fog(t+5,a);fog(t+9,a)}};
const coffin=()=>{shape(pl(-130,-400,130,-400,220,-170,130,420,-130,420,-220,-170),{f:'#6b4a30',lw:16,sh:90});line([[0,-290],[0,40]],20,'#c9b26a');line([[-80,-190],[80,-190]],20,'#c9b26a')};
const stacks=(o={})=>(t,d,u)=>{city()(t);for(let i=0;i<5;i++)L.puffs(60+i*240,470+(i%2)*120,150,260+u*120,4,t+i,'#4b4a40',{r:.8})};
exports.cast=C;exports.props={fog,hearth,bus,cinema,wallwalk,feet,coffin,stacks};
exports.meta={cover:['This fog','killed thousands'],country:'ENGLAND',city:'London',geo:'United Kingdom',z:2.1,lon:-.12,lat:51.5,music:'cello',say:{"It's December 1952,":"It's December, nineteen fifty-two,",'London smog 1952.':'London smog, nineteen fifty-two.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to put coal on the fire.",hearth(1,{h:kid})],
["It's December 1952,",calendar(1952,'December',5,{first:1})],
["and it's freezing.",place('snow',{th:(t,u)=>P.house(0,150,2,'#7a4636'),y:1000})],
["Everybody in London",city()],
["burns coal.",stacks()],
["On Friday,",city()],
["the fog comes in.",F(city(),u=>.2+u*.6)],
["You've seen fog before.",face(kid,{bg:F(city(),.5),look:[.5,-.3]})],
["But this one is yellow.",F(city(),.95)],
["And it burns your throat.",F(face(kid,{bg:'brown',mouth:'sad',brow:.9}),.5)],
["By Saturday,",(t,d,u)=>{F(city({sky:()=>bg('#3a3a2c','#5b5636')}),.95)(t,d,u)}],
["you can't see your feet.",feet(.62)],
["The buses stop.",F(thing(bus,{bg:city(),s:1,y:1180,r:0}),.75)],
["Even the ambulances stop.",F(thing((t,u)=>{TH.car();box(-90,-300,180,110,{f:'#d8d4bc',lw:10});box(-16,-290,32,90,{f:'#8a1f1a',lw:0});box(-60,-262,120,32,{f:'#8a1f1a',lw:0})},{bg:city(),s:1.3,y:1260,r:0}),.8)],
["Dad walks home",F(walk(dad,{bg:city()}),.7)],
["with one hand on the wall.",wallwalk],
["At the movies,",cinema(.1)],
["nobody can see the screen.",cinema(1)],
["The fog is inside.",F((t,d,u)=>{BG.room();at(540,1250,1.2,0,()=>TH.chair())},u=>.3+u*.6)],
["It's in your house too.",F((t,d,u)=>{L.room('#4a4d3a','#3a2f22');L.window(240,360,600,760,()=>{bg('#a9965a','#8a7a42')})},.5)],
["Grandma starts to cough.",F(face(gran,{bg:'room',mouth:'o',brow:.9}),.45),{shake:10}],
["So you close the window",F(use('boston',42,{you:'kid'}),.45)],
["and put on more coal.",hearth(1,{h:kid}),{z1:1.16}],
["Because this",face(kid,{bg:'dark',wide:1,veins:1})],
["isn't fog.",F(city(),.9)],
["It's smoke.",stacks(),{shake:14}],
["And you're making it.",(t,d,u)=>{hearth(1)(t,d,u);L.puffs(540,700,620,700,12,t,'#4b4a40',{r:1.3});glow(540,900,700,N,.3)},{z1:1.18}],
["On Tuesday,",calendar(1952,'December',9,{first:1})],
["the wind comes back.",F(city(),u=>.9*(1-cl(u*1.2)))],
["The sky is blue.",t=>cityB(t,{s1:'#6f9ab0',s2:'#c9d4c8'})],
["Grandma's chair is empty.",(t,d,u)=>{BG.room();glow(540,1100,460,'#e8cf7a',.2);at(540,1240,1.4,0,()=>TH.chair())},{z1:1.16}],
...years(you,{bg:'room',years:t=>cityB(t,{s1:'#8a9496',s2:'#c9ccc2'}),only:F(city(),u=>.3+u*.6),begin:(t,d,u)=>{F(city(),.9)(t,d,u);glow(540,1000,900,N,.5)}}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your son",two(you,child,{bg:'room'})],
["wants to light a fire.",hearth(0,{h:child})],
["You say no.",face(you,{bg:'room',mouth:'talk',wide:.6})],
["You look down.",face(you,{bg:'room',look:[0,1],open:.5})],
["You can still see your feet.",feet(.06)],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["Nobody noticed",F(group([dad,mom,sib],{bg:city(),f:{mouth:'flat'}}),.35)],
["how many were dying.",many('grave',16,{bg:'dusk',s:.34,grow:1})],
["Until the city",t=>cityB(t,{s1:'#6b706a',s2:'#9a9a84',lit:1})],
["ran out of coffins.",many(coffin,8,{bg:'dark',cols:4,s:.5})],
["The government said four thousand.",number('4,000')],
["Now they think it could be",face(boss,{bg:'room2',mouth:'talk',look:[.5,0]})],
["twelve thousand.",number('12,000',{c:'#e0cf7a'}),{shake:14}],
["From five days of fog.",F(city({lit:1}),.85)],
...search('London smog 1952'),
];
exports.hook=[
["This fog killed thousands,",F((t,d,u)=>{cityB(t,{s1:'#3a3a2c',s2:'#6b6136',lit:1});person(540,1640,900,{...kid,wide:1,mouth:'o'})},.62),{z0:1.05,z1:1.25,cy:1000,shake:16}],
["and nobody noticed.",F(many('grave',16,{bg:'dusk',s:.34}),.55),{z0:1,z1:1.15,shake:10}],
];
