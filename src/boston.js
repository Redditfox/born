const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:1,son:0,kid:{hair:'short',c:{f:'#6b5a3a',col:'#b9b8a4'}},mom:{hair:'bun',c:{f:'#4a5a6c',apron:'#c9c5ac'}},dad:{c:{f:'#3a4a56',col:1,btn:1}},young:{hair:'crop',c:{f:'#5a4a34',col:1,btn:1}},you:{hair:'short',c:{f:'#4a4a42',col:1,btn:1}},child:{hair:'braids',c:{f:'#7a3a32'}},boss:{c:{f:'#23262b',v:1,col:1,btn:1}}}),{face,asks,two,group,stand,back,hold,walk,eye,thing,place,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const MO='#3a1f10',ML='#6b3a1c';
const cityB=(t,o={})=>{(o.sky||(()=>{bg(o.s1||'#8a9088',o.s2||'#c3bfa0');L.cloud(240,230,.9,'#cfd0bc')}))(t);for(let i=0;i<5;i++){const x=-60+i*240,y=640+(i%2)*120;box(x,y,228,760,{f:mc('#7a4636','#8a5a42',i%2),lw:10,sh:50,shy:0});box(x-12,y-26,252,34,{f:'#4b3b32',lw:8});for(let r=0;r<4;r++)for(const q of [0,1])box(x+36+q*92,y+50+r*160,62,92,{f:o.lit&&rnd(i,r*2+q)>.4?'#d6cc96':'#2a3234',lw:7})}L.ground(1330,'#6b675a',{c2:'#2a2820'})};
const tank=(x,y,s,o={})=>at(x,y,s,0,()=>{const c=o.c||'#5a6e7a';shape([[-300,0,1],[-300,-640,1],[300,-640,1],[300,0,1]],{f:c,lw:14,sh:150,shy:0});shape(pl(-320,-640,0,-740,320,-640),{f:mc(c,'#1b1b18',.35),lw:12});for(let r=1;r<6;r++){line([[-298,-r*107],[298,-r*107]],8);for(let i=0;i<13;i++)dot(-280+i*46,-r*107+18,5,INK)}for(let i=1;i<4;i++)line([[-300+i*150,0],[-300+i*150,-640]],5);if(o.leak)for(let i=0;i<o.leak;i++){const px=-250+rnd(i,1)*500,py=-580+rnd(i,2)*330,l=(120+rnd(i,3)*260)*(.8+.2*Math.sin((o.t||0)*2+i));tube([[px,py],[px+6,py+l*.5],[px-3,py+l]],[10,22,16],{f:o.lc||MO,lw:7})}if(o.fill!=null)fill(pl(-286,-14,286,-14,286,-620*o.fill,-286,-620*o.fill),'rgba(70,32,12,.72)')});
const yardB=(o={})=>(t,d,u)=>{cityB(t,o);tank(540,1420,o.s||1.05,{...o,t})};
const wave=(o={})=>(t,d,u)=>{cityB(t,{s1:'#9a9a88',s2:'#c9bf98'});const x=typeof o.x==='function'?o.x(u):(o.x??500),hh=o.h||900;const top=1500-hh;if(o.gl)glow(x,top+200,620,N,o.gl);shape([[-80,top-60,1],[x-420,top-40],[x-120,top-20],[x+90,top+70],[x+190,top+230],[x+130,top+330],[x+60,top+300],[x+40,top+430],[x+110,top+640],[x+260,1560],[x+420,1680,0],[x+430,2000,1],[-80,2000,1]],{f:K.grad(ML,'#1f0f07',0,top,0,1900),lw:15,in:()=>{for(let i=0;i<12;i++)line(sm(-80,top+120+i*120,x*.4,top+90+i*120+Math.sin(t*4+i)*16,x-40,top+190+i*120,x+60,top+330+i*110),9,'rgba(190,120,60,.35)')}});for(let i=0;i<16;i++)dot(x+120+rnd(i,1)*330,top+((rnd(i,2)+t*.8)%1)*700,8+rnd(i,3)*20,MO);if(o.f)o.f(t,u,x,top)};
const cup=(f)=>(t,u)=>{shape([[-170,-190,1],[170,-190,1],[140,200,1],[-140,200,1]],{f:'#a9b0a8',lw:13,sh:60});shape(ell(0,-190,170,46,18),{f:f?MO:'#4b524f',lw:10});line(sm(165,-120,270,-110,270,40,150,60),20);if(f){tube([[10,-620],[14,-400],[4,-200]],[26,34,44],{f:MO,lw:8});glow(0,-190,200,'#8a4a1c',.3)}};
const paint=(t,d,u)=>{bg('#5a6e7a','#33424a');for(let r=0;r<5;r++){line([[0,260+r*360],[1080,260+r*360]],9);for(let i=0;i<10;i++)dot(50+i*112,290+r*360,9,INK)}for(let i=0;i<5;i++)tube([[150+i*200,120+rnd(i)*200],[156+i*200,700],[148+i*200,1100+rnd(i,2)*500]],[16,34,24],{f:MO,lw:8});const e=out(u*1.3),n=Math.ceil(e*5),k=Math.sin(t*7)*110;for(let i=0;i<n;i++)shape(pl(-20+i*222,-20,206+i*222,-20,202+i*222,1960,-16+i*222,1960),{f:'#5b3520',lw:5});const x=Math.min(960,120+e*860);box(x-120,720+k,240,90,{f:'#6b3f26',lw:12,sh:30});tube([[x,810+k],[x+24,1010+k]],[18,18],{f:'#8a6a3c',lw:8});armTo(x+46,1090+k,1.5,-.15,'grip',{skin:dad.skin,sleeve:'#5d6250'})};
const gull=(t)=>{for(let i=0;i<3;i++)line(sm(200+i*260,380+i*50,240+i*260,350+i*50+Math.sin(t*6+i)*14,270+i*260,380+i*50,300+i*260,350+i*50+Math.sin(t*6+i)*14,340+i*260,380+i*50),8)};
const horse=(x,y,s)=>at(x,y,s,0,()=>{shape(sm(-230,-60,-180,-150,40,-150,130,-190,190,-330,270,-360,360,-270,340,-230,260,-240,220,-60,160,40,-180,40),{f:'#6b4630',lw:12,sh:70});for(const q of [-170,-100,90,150])tube([[q,20],[q+6,240]],[40,26],{f:'#5b3a28',lw:10});dot(280,-300,10,INK);shape(pl(190,-340,130,-190,90,-170,150,-330),{f:'#2a1c14',lw:8});shape(sm(-230,-80,-300,-20,-290,120,-250,20),{f:'#2a1c14',lw:8})});
const stuck=(w)=>(t,d,u)=>{bg('#9a9a88','#c9bf98');close(540,mix(700,820,u),2.3,{...w,mouth:'o',wide:1,tilt:Math.sin(t*3)*.06});shape(sm(-60,1180,200,1130,420,1170,640,1120,880,1170,1140,1130,1140,2000,-60,2000),{f:K.grad(ML,'#1f0f07',0,1120,0,1900),lw:14,in:()=>{for(let i=0;i<9;i++)line(sm(40+rnd(i,1)*700,1250+i*70,200+rnd(i,1)*700,1230+i*70+Math.sin(t*2+i)*8,360+rnd(i,1)*700,1254+i*70),8,'rgba(190,120,60,.35)')}})};
const paper=(a,b)=>thing('news',{bg:'table',text:[a,b],s:1.15});
const win=(t,d,u)=>{L.room('#5d6250','#3a2f22');L.window(240,380,600,760,()=>{at(540,760,.56,0,()=>{K.g.translate(-540,-960);cityB(t,{s1:'#b9a070',s2:'#d8c890'})})});const e=out(u*1.5);box(240,mix(-420,380,e),600,760,{f:'rgba(190,200,190,.35)',lw:12});line([[540,mix(-420,380,e)],[540,mix(340,1140,e)]],10);armTo(800,mix(560,1180,e),1.5,-.2,'grip',{skin:you.skin,sleeve:you.c.f})};
exports.cast=C;exports.props={cityB,tank,yardB,wave,cup,paint,horse,stuck};
exports.meta={country:'USA',city:'Boston, Massachusetts',geo:'United States of America',lon:-71.06,lat:42.36,music:'piano',say:{'The year is 1915.':'The year is nineteen fifteen.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to bring a cup.",thing(cup(0),{bg:'wood',s:1.35})],
["There's a new tank",yardB()],
["at the end of your street.",t=>{yardB({s:.72})(t,1,0);person(540,1760,480,{...kid,back:1})}],
["It's full of molasses.",yardB({fill:.8})],
["And it leaks.",yardB({leak:6})],
["So every kid on the street",t=>{yardB({leak:7})(t,1,0);for(let i=0;i<4;i++)person(190+i*235,1700,480,{...[kid,child,sib,{...child,hair:'bob',c:{f:'#46543f'}}][i],back:1})}],
["fills a cup.",thing(cup(1),{bg:'brown',s:1.3,y:1000})],
["It's free candy.",face(kid,{bg:t=>cityB(t),mouth:'smile'})],
["At night, the tank groans.",yardB({leak:7,sky:()=>{bg('#141d24','#28342f');L.stars(60,500);L.moon(850,230,64)},lit:1}),{shake:10}],
["People complain.",group([gran,dad,mom],{bg:t=>cityB(t),f:{mouth:'talk',brow:-.5}})],
["So the company",face(boss,{bg:'room2',mouth:'smile'})],
["sends a man with paint.",t=>{cityB(t);person(480,1620,1000,{...dad,c:{f:'#5d6250'},pose:{armR:[.5,.3],armL:[-.2,-.1]}});at(740,1390,.72,0,()=>{TH.bucket();shape(ell(0,-130,200,46,16),{f:'#5b3520',lw:10})})}],
["They paint it brown.",paint],
["Now you can't see it leak.",yardB({c:'#5b3520',leak:7,lc:'#4b2a17'}),{z1:1.14}],
["When you turn twelve,",face({...kid,hair:'crop',c:young.c},{bg:'day'})],
["they fill it to the top.",(t,d,u)=>yardB({c:'#6b4630',fill:mix(.5,1,out(u*1.2))})(t,d,u)],
["It's January,",calendar(1919,'January',15,{first:3})],
["but it's strangely warm.",use('moynaq',13)],
["At lunchtime,",(t,d,u)=>{cityB(t);at(540,820,1.1,0,()=>TH.clock({h:12,m:20+u*20}))}],
["you hear gunshots.",face({...kid,hair:'crop',c:young.c},{bg:t=>cityB(t),wide:1,mouth:'o',look:[.9,-.3]}),{shake:14}],
["But it's not a gun.",(t,d,u)=>{bg('#5b3520','#2a170c');for(let r=0;r<4;r++)for(let i=0;i<5;i++){const e=out(u*3-(r*5+i)*.1),a=rnd(i,r)*TAU;const x=150+i*195,y=330+r*360;dot(x,y,34,'#120a05');if(e<.02)dot(x,y,44,'#8a6a4a');else{dot(x+Math.cos(a)*e*260,y+Math.sin(a)*e*260,40+e*26,'#a9845c')}}},{shake:20}],
["The tank bursts.",(t,d,u)=>{cityB(t);const e=out(u*2);for(const s of [-1,1])at(540+s*mix(150,420,e),1420,1.05,s*mix(0,.5,e),()=>shape(pl(-150,0,-150,-640,150,-640,150,0),{f:'#5b3520',lw:14,sh:60}));shape(sm(-60,2000,-60,mix(1500,1180,e),240,mix(1300,900,e),540,mix(900,620,e),840,mix(1300,900,e),1140,mix(1500,1180,e),1140,2000),{f:K.grad(ML,'#1f0f07',0,700,0,1900),lw:15});for(let i=0;i<22;i++){const a=-Math.PI*rnd(i,1);dot(540+Math.cos(a)*e*(300+rnd(i,2)*400),1000+Math.sin(a)*e*(300+rnd(i,2)*500),12+rnd(i,3)*26,MO)}},{shake:30}],
["A wave comes down the street.",wave({x:u=>mix(100,560,u)}),{shake:16}],
["Twenty-five feet high.",wave({x:420,h:1180,f:t=>person(900,1640,330,{...kid,back:1})})],
["Faster than you can run.",wave({x:u=>mix(120,430,u),h:800,f:(t)=>{const k=Math.sin(t*15);person(840,1640,620,{...kid,hair:'crop',c:young.c,side:1,mouth:'scream',wide:1,pose:{legL:[k*.95,k*.7],legR:[-k*.95,-k*.9],armL:[-k*.9,-k*.6],armR:[k*.9,k],dir:1,bob:-Math.abs(k)*14}})}}),{shake:14}],
["It takes the horses.",wave({x:330,h:620,f:t=>horse(720,1520+Math.sin(t*5)*14,1.05)})],
["It takes the houses.",wave({x:340,h:560,f:(t,u)=>at(720,1560,1.9,.25*u+.1,()=>P.house(0,0,1,'#8a8468'))}),{shake:12}],
["Because this",stuck(dad)],
["isn't candy anymore.",thing(cup(1),{bg:'dark',s:1.3,y:1000,gl:.5})],
["It's a trap.",wave({x:620,h:1250,gl:.6}),{shake:18}],
["The colder it gets,",place('snow',{th:(t,u)=>P.house(0,150,2,'#7a4636'),y:1000})],
["the tighter it holds.",stuck(mom),{z1:1.16}],
["Twenty-one people die.",many('grave',21,{bg:'dusk',cols:5,s:.3})],
...years(you,{bg:'room',years:t=>{cityB(t,{s1:'#8a9496',s2:'#c9ccc2'});gull(t)},only:(t,d,u)=>{BG.brown();for(let i=0;i<7;i++)tube([[110+i*145,-40],[116+i*145,300+rnd(i)*300*u],[108+i*145,500+rnd(i,2)*800*u]],[24,40,30],{f:MO,lw:9})},begin:wave({x:520,h:1100,gl:.7})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["asks what smells so sweet.",face(child,{bg:t=>cityB(t),mouth:'talk',look:[.5,-.5]})],
["You close the window.",win],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["The company said",face(boss,{bg:'room2',mouth:'talk'})],
["it was a bomb.",thing((t,u)=>{shape(ell(0,60,230,230,26),{f:'#23262b',lw:14,sh:90});box(-50,-220,100,70,{f:'#3a3d42',lw:10});line(sm(0,-220,40,-320,120,-330,150,-400),14,'#8a7a52');glow(150,-410,150,'#e8b84a',.8);dot(150,-410,20+Math.sin(t*20)*6,'#ffe9a0')},{bg:'dark',s:1.3})],
["But the tank had leaked",yardB({leak:8})],
["from the very start.",yardB({leak:8}),{z0:1.15,z1:1.35,cy:1000}],
["They didn't fix it.",face(boss,{bg:'room2',look:[.8,0],mouth:'flat'})],
["They just painted it.",paint],
["And for decades,",t=>{cityB(t);gull(t)}],
["people said the street",t=>{cityB(t,{s1:'#b9a070',s2:'#d8c890'});person(540,1700,560,{...child,back:1})}],
["still smelled sweet.",(t,d,u)=>{cityB(t,{s1:'#b9a070',s2:'#d8c890'});for(let i=0;i<9;i++){const x=90+i*115;line(sm(x,1560,x+40,1420+Math.sin(t*2+i)*20,x-20,1290,x+34,1150),13,'rgba(110,60,26,.6)')}for(let i=0;i<6;i++)tube([[120+i*170,1330],[124+i*170,1420],[118+i*170,1470+rnd(i)*120]],[14,24,16],{f:MO,lw:7})},{z1:1.14}],
...search('Boston molasses flood'),
];
