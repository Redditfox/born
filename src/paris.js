const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:0,girl:1,son:1,kid:{hair:'long',c:{f:'#4a5a6c',col:'#c9c5ac'}},mom:{hair:'scarf',sc:'#d0ccb4',pat:'#d0ccb4',c:{f:'#6b3f3a',apron:'#c9c5ac'}},you:{hair:'bun',c:{f:'#4a3f4c',col:'#b9b8a4'}},child:{hair:'mess',c:{f:'#46543f',col:'#b9b8a4'}},boss:{hair:'bald',must:0,c:{f:'#1f1f1d',col:'#d8d4c0'}}}),{face,asks,two,group,stand,back,hold,walk,eye,thing,place,many,number,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,you,child,sib,boss,gran}=C;
const BO='#cfcab0';
const paris=(t,o={})=>{if(o.night){bg('#141d24','#28342f');L.stars(60,500);L.moon(850,230,64)}else{bg(o.s1||'#8a9088',o.s2||'#c3bfa0');L.cloud(260,240,.8,'#cfd0bc')}for(let i=0;i<5;i++){const x=-50+i*235,y=520+(i%2)*90;shape(pl(x,y,x+22,y-150,x+198,y-150,x+220,y),{f:'#4a5258',lw:10,sh:40});box(x+150,y-230,40,90,{f:'#7a4a38',lw:8});box(x,y,220,800,{f:mc('#a9a284','#8f8a72',i%2),lw:10,sh:46,shy:0});for(let r=0;r<4;r++)for(const q of [0,1])box(x+34+q*92,y+50+r*165,58,104,{f:o.night&&rnd(i,r+q)>.5?'#d6cc96':'#2a3234',lw:7})}L.ground(1290,'#6b675a',{c2:'#2a2820'})};
const cross=(x,y,s,r=0)=>at(x,y,s,r,()=>{box(-16,-150,32,230,{f:'#6b5a40',lw:9});box(-70,-100,140,30,{f:'#6b5a40',lw:9})});
const cem=(n,o={})=>(t,d,u)=>{(o.bg||BG.dusk)(t);const y=o.y||1120;shape(sm(-60,y+60,200,y-20,540,y-60,880,y-10,1140,y+50,1140,2000,-60,2000),{f:'#4b4029',lw:12});const m=o.grow?Math.ceil(n*cl(u*1.4)):n;for(let i=0;i<m;i++){const r=Math.floor(i/6);cross(70+(i%6)*190+(r%2)*80,y+90+r*170,.8,(rnd(i)-.5)*.5)}};
const level=(t,d,u)=>{bg('#8a9088','#c3bfa0');shape(pl(-60,820,600,800,600,2000,-60,2000),{f:'#4b4029',lw:12});for(let i=0;i<3;i++)cross(90+i*190,780,.85,(rnd(i)-.5)*.3);for(let i=0;i<26;i++)at(60+rnd(i,1)*480,930+rnd(i,2)*900,.5,rnd(i,3)*3,()=>bone(0));box(600,640,70,1360,{f:'#8a8a7c',lw:12});L.ground(1560,'#6b675a',{c2:'#2a2820'});fill(pl(-60,820,600,800,600,2000,-60,2000),'rgba(0,0,0,0)');shape(pl(-60,1560,600,1560,600,2000,-60,2000),{f:'#4b4029',lw:0});person(850,1680,620,{...kid,look:[-.8,-.8]})};
const bone=(k)=>{tube([[-70,0],[70,0]],[24,24],{f:BO,lw:8});for(const s of [-1,1])for(const q of [-1,1])dot(s*80,q*13,17,BO)};
const cellar=(o={})=>(t,d,u)=>{bg('#3b382c','#12110c');for(let r=0;r<8;r++)for(let i=0;i<5;i++){const x=-110+i*270+(r%2)*130,y=r*200-20;if(o.hole){const dx=(x+129-540)/340,dy=(y+97-820)/430;if(dx*dx+dy*dy<1)continue}box(x,y,258,188,{f:mc('#6b675a','#57533f',rnd(i,r)),lw:8,sh:20})}if(o.crack){const e=out(u*1.5),p=[[520,260],[600,430],[500,620],[620,800],[520,980],[590,1180]];line(p.slice(0,1+Math.ceil(e*5)),16,'#0a0a07');line([[500,620],[mix(500,330,e),mix(620,720,e)]],11,'#0a0a07');line([[620,800],[mix(620,800,e),mix(800,930,e)]],11,'#0a0a07')}if(o.hole){glow(540,820,480,N,o.gl||0);for(let i=0;i<(o.n||0);i++)at(330+rnd(i,1)*420,700+rnd(i,2)*480,.5+rnd(i,3)*.25,(rnd(i,4)-.5)*1.2,()=>TH.skull())}L.ground(1420,'#4b4636',{c2:'#1a1812'});if(o.hole)for(let i=0;i<12;i++)at(200+rnd(i,5)*680,1420+rnd(i,6)*260,.8,rnd(i)*3,()=>i%3?shape(pl(-60,-30,20,-50,70,0,30,40,-50,36),{f:'#57533f',lw:10}):bone());if(o.bar)for(const x of [150,930])at(x,1480,1,0,()=>{shape(sm(-110,-170,110,-170,150,0,110,170,-110,170,-150,0),{f:'#6b4a30',lw:12,sh:60});for(const y of [-110,110])line([[-124,y],[124,y]],11,'#33302a')})};
const rain=t=>{paris(t,{s1:'#4d5650',s2:'#7d8780'});for(let i=0;i<5;i++)L.cloud(90+i*230,190+(i%2)*110,1.35,i%2?'#59625c':'#4f5852');for(let i=0;i<5;i++){const x=150+i*205,y=1420+(i%2)*210,r=((t*.9+i*.3)%1);shape(ell(x,y,130,36,14),{f:'#5f7478',lw:8});line(ell(x,y,20+r*90,6+r*24,12),4,'rgba(220,230,225,.6)')}};
const cart=(x,y,s,t,o={})=>at(x,y,s,Math.sin(t*9)*.01,()=>{if(!o.cov)for(let i=0;i<12;i++)at(-250+(i%6)*100,-230-Math.floor(i/6)*80,.28,(rnd(i)-.5),()=>TH.skull());box(-360,-190,720,170,{f:'#4b3524',lw:13,sh:50});if(o.cov!==0)shape(sm(-390,-60,-380,-260,-180,-370,60,-390,280,-330,390,-210,390,-50,200,-90,0,-50,-200,-90),{f:'#1b1b1a',lw:13,sh:70});for(const w of [-220,220]){shape(ell(w,50,120,120,20),{f:'#3a2a1c',lw:14});shape(ell(w,50,84,84,18),{f:'#1b1a16',lw:8});for(let i=0;i<4;i++)at(w,50,1,t*1.5+i/4*Math.PI,()=>line([[-86,0],[86,0]],11,'#3a2a1c'))}});
const carts=(n,o={})=>(t,d,u)=>{paris(t,{night:1});for(let i=0;i<n;i++){cart(mix(-100,300,u)+i*560,1480+(i%2)*190,.68,t);glow(mix(-100,300,u)+i*560+270,1280+(i%2)*190,170,'#e8cf7a',.5)}};
const priests=(t,d,u)=>{paris(t,{night:1});for(let i=0;i<4;i++){const x=150+i*250,k=Math.sin(t*6+i);person(x,1660+(i%2)*60,760,{...boss,mouth:'o',pose:{armR:[.8,2.1],armL:[-.3,1.1],legL:[k*.12,0],legR:[-k*.12,0]}});glow(x+110,1200+(i%2)*60,190,'#e8cf7a',.6);box(x+98,1210+(i%2)*60,24,90,{f:'#d8d2b4',lw:7});fill(ell(x+110,1185+(i%2)*60,11,24+Math.sin(t*12+i)*4,10),'#ffe9a0')}};
const wall=(o={})=>(t,d,u)=>{bg('#2b2a22','#0b0b08');for(let r=0;r<9;r++)for(let i=0;i<7;i++){const x=-20+i*185+(r%2)*90,y=90+r*200;if(r%3===2){for(let q=0;q<3;q++)at(x+q*62-60,y-10,.5,1.57+.1*Math.sin(i+q),()=>dot(0,0,54,mc(BO,'#8a846c',rnd(i,q))))}else at(x,y,.36,(rnd(i,r)-.5)*.16,()=>TH.skull())}fill([[0,0],[W,0],[W,H],[0,H]],`rgba(8,8,6,${o.dark??.25})`);if(o.gl)glow(540,900,860,N,o.gl);if(o.hand)armTo(640,1050,1.7,-.4,'open',{skin:o.hand.skin,sleeve:o.hand.c.f})};
const hall=(w)=>(t,d,u)=>{bg('#171610','#070705');for(let i=5;i>=0;i--){const s=1-i*.15,c=mc('#57533f','#12110c',i/5);shape([[540-520*s,1900*s+150*(1-s)*5,1],[540-520*s,700,0],[540,700-420*s],[540+520*s,700,0],[540+520*s,1900*s+150*(1-s)*5,1]],{f:c,lw:10})}for(const s of [-1,1])for(let r=0;r<5;r++)for(let i=0;i<3;i++)at(540+s*(330+i*92),820+r*150,.26-.02*(2-i),0,()=>TH.skull());glow(540,1200,420,'#e8cf7a',.45);if(w)hold(w[0],w[1],{bg:()=>{}})(t,d,u)};
const stairs=(t,d,u)=>{bg('#2b2a22','#080806');for(let i=0;i<10;i++)box(230-i*26,360+i*150,620+i*52,118,{f:mc('#8a8674','#1f1d15',i/9),lw:10});person(470,860,430,{...you,back:1});person(640,870,300,{...child,back:1});glow(540,700,330,'#e8cf7a',.35)};
const cafe=(t,d,u)=>{bg('#7f9490','#c3c19a');for(const x of [120,700]){shape(pl(x-60,360,x+330,360,x+370,470,x-100,470),{f:'#7a2f2a',lw:11});box(x-20,470,310,430,{f:'#a9a284',lw:10,sh:40});box(x+20,520,230,240,{f:'#3a4a4c',lw:8})}shape(pl(-60,900,1140,900,1140,1020,-60,1020),{f:'#8a8674',lw:10});for(const x of [290,790]){person(x-80,905,330,{...[sib,mom][x>500?1:0]});box(x+10,760,130,18,{f:'#d8d2b4',lw:7});box(x+68,778,16,126,{f:'#3a3a32',lw:5});box(x+52,722,42,38,{f:'#e4dfc4',lw:6})}shape(pl(-60,1020,1140,1020,1140,2000,-60,2000),{f:'#2b281c',lw:10});for(let r=0;r<5;r++)for(let i=0;i<8;i++)at(40+i*145+(r%2)*70,1180+r*165,.28,(rnd(i,r)-.5)*.3,()=>TH.skull());glow(540,1550,800,N,.35*out(u*2))};
exports.cast=C;exports.props={paris,cem,cellar,cart,wall,hall,cafe};
exports.meta={country:'FRANCE',city:'Paris',geo:'France',z:2.1,lon:2.35,lat:48.86,music:'cello',say:{"It's 1780.":"It's seventeen eighty."}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to fetch wine from the cellar.",thing((t,u)=>{shape([[-50,-360,1],[50,-360,1],[54,-190],[130,-90],[130,290,1],[-130,290,1],[-130,-90],[-54,-190]],{f:'#3a4a34',lw:13,sh:60});box(-44,-420,88,70,{f:'#8a6a4a',lw:9});box(-110,0,220,150,{f:'#d8d2b4',lw:8})},{bg:'wood',s:1.25})],
["You don't like the cellar.",cellar({bar:1})],
["It smells.",face(kid,{bg:'dark',mouth:'sad',brow:.9,open:.6})],
["Mom says it's the cheese.",face(mom,{bg:'room',mouth:'talk',look:[.7,0]})],
["It's 1780.",number('1780')],
["You live in Paris,",t=>paris(t)],
["next to the biggest cemetery.",cem(18)],
["It's been full for ages.",cem(30,{grow:1})],
["They keep adding people.",t=>{BG.dusk(t);cart(540,1330,1.1,t)}],
["Now the ground in there",cem(12,{y:900,bg:BG.day})],
["is higher than your street.",level],
["Then it rains.",rain],
["For weeks.",rain,{z1:1.16}],
["One night,",t=>paris(t,{night:1})],
["you hear a crack.",cellar({crack:1}),{shake:18}],
["Mom asks you",asks(mom,kid,{bg:'nightroom'})],
["to go and look.",(t,d,u)=>{bg('#2b2a22','#080806');for(let i=0;i<10;i++)box(230-i*26,360+i*150,620+i*52,118,{f:mc('#6b5434','#1f1a10',i/9),lw:10});person(540,780,380,{...kid,back:1});glow(600,620,260,'#e8cf7a',.4)}],
["The cellar wall is gone.",cellar({hole:1})],
["Somebody's in there.",cellar({hole:1,n:3,gl:.25}),{z1:1.2}],
["A lot of somebodies.",cellar({hole:1,n:14,gl:.55}),{shake:14}],
["Because this",face(kid,{bg:'dark',wide:1,veins:1})],
["isn't your cellar anymore.",cellar({hole:1,n:14,gl:.4})],
["It's theirs.",many('skull',16,{bg:'neon',s:.5}),{shake:16}],
["So the city closes the cemetery.",t=>{cem(12,{bg:BG.dusk})(t,1,1);for(let i=0;i<9;i++)box(30+i*126,1180,22,700,{f:'#2a2a24',lw:8});for(const y of [1230,1800])box(-20,y,1120,22,{f:'#2a2a24',lw:8})}],
["And then the carts come.",carts(2)],
["Always at night.",t=>{BG.night(t);cart(540,1400,1.15,t)}],
["Covered in black.",thing((t,u)=>cart(0,120,1.1,t),{bg:'dark',s:1.1,r:0})],
["Priests walk behind them",priests],
["and sing.",face(boss,{bg:'night',mouth:'o',open:.5}),{z1:1.14}],
...years(you,{bg:'room',years:t=>paris(t,{s1:'#8a9496',s2:'#c9ccc2'}),only:hall(),begin:wall({gl:.6})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your son",two(you,child,{bg:'room'})],
["asks where they all went.",face(child,{bg:'room',mouth:'talk',look:[.3,-.5]})],
["So you take him down.",stairs],
["Under the streets.",hall([you,child])],
["He touches the wall.",wall({hand:child,dark:.62})],
["It looks back.",wall({gl:.35}),{z1:1.3,shake:8}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["Six million people",number('6,000,000')],
["are still down there.",wall()],
["That's almost three times",thing((t,u)=>{for(let i=0;i<3;i++)at(-290+i*290,0,.7,0,()=>TH.skull())},{bg:'dark',s:1.15})],
["as many as live in Paris.",t=>paris(t)],
["Nobody knows who is who.",many('skull',20,{bg:'dark',s:.42,cols:4})],
["And right above them,",(t,d,u)=>cafe(t,d,0)],
["people drink coffee.",cafe,{z0:1,z1:1.15}],
...search('Paris Catacombs'),
];
